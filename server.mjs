import http from "node:http";
import fs from "node:fs";
import crypto from "node:crypto";
import { execFile } from "node:child_process";

const page = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>OpenCare</title>
<body style="font-family:sans-serif;max-width:600px;margin:30px auto;padding:0 16px">
<h1>OpenCare</h1>
<p>Hospital bill (.txt) upload karo ya paste karo</p>
<input type="file" id="f" accept=".txt"><br><br>
<textarea id="t" rows="10" style="width:100%"></textarea><br><br>
<button id="b">Check bill</button>
<pre id="o" style="white-space:pre-wrap"></pre>
<script>
f.onchange = async () => t.value = await f.files[0].text();
b.onclick = async () => {
  b.disabled = true;
  o.textContent = "Agent kaam kar raha hai...";
  try {
    const r = await fetch("/check", { method: "POST", body: t.value });
    o.textContent = await r.text();
  } catch { o.textContent = "Server se connection nahi hua"; }
  b.disabled = false;
};
</script>`;

http.createServer((req, res) => {
  if (req.method !== "POST") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    return res.end(page);
  }
  let bill = "";
  req.setEncoding("utf8");
  req.on("data", d => { bill += d; if (bill.length > 20000) req.destroy(); });
  req.on("end", () => {
    res.setHeader("content-type", "text/plain; charset=utf-8");
    if (!bill.trim()) return res.end("Pehle bill daalo");
    const name = "upload-" + crypto.createHash("sha256").update(bill).digest("hex").slice(0, 12) + ".txt";
    fs.writeFileSync(name, bill);
    execFile(process.execPath, ["agent.mts", name], { timeout: 180000 },
      (err, out, errOut) => { const f = out.match(/draft-[a-f0-9]+\.txt/); res.end(err ? "Error:\n" + out + errOut : f ? out + "\n--- DONOR DRAFT ---\n" + fs.readFileSync(f[0], "utf8") : out); });
  });
}).listen(3000, () => console.log("Kholo: http://localhost:3000"));
