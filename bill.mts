import { runAgent } from "@future-agi/omega-core";

const bill = `City Hospital (SAMPLE)
Patient: Test Patient
Total bill: 50000
Insurance paid: 20000
Already paid: 10000`;

const result = await runAgent({
  name: "BillReader",
  instructions: 'Reply only with JSON: {"total":0,"insurance":0,"paid":0}',
  model: "google:gemini-3.5-flash"
}, bill);

const data = JSON.parse(result.content.match(/\{[\s\S]*\}/)[0]);
console.log(data);
console.log("Baaki amount:", data.total - data.insurance - data.paid);
