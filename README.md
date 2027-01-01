# OpenCare

An agent that helps patients who cannot pay costly hospital bills. It reads a bill, checks it for problems, subtracts insurance and already-paid amounts, and writes a donor request draft.

Built for Future AGI Hacks (Track 1: Best agent for a real job) with Omega and Gemini.

## How it works

1. Read: Gemini extracts the bill details.
2. Calculate: total - insurance - paid.
3. Write: a donor draft, or a SUSPICIOUS flag for admin review.

A checkpoint is saved after each step, so an interrupted run continues where it stopped.

## Checks

- Not a hospital bill
- Text that tries to instruct the AI
- Missing hospital, patient or total
- Negative insurance or paid amount, or nothing left to pay
- Future date
- Items do not add up to the total
- Same bill submitted again, or same bill number with changed text

## Setup

Requires Node.js 26 (tested on Ubuntu in WSL) and a Gemini API key.

    git clone <this repository URL>
    cd <repository folder>
    npm install
    echo "GEMINI_API_KEY=your_key" > .env

## Run

Web page at http://localhost:3000

    ADMIN_KEY=choose_a_password node --env-file=.env site.mjs

Admin page: http://localhost:3000/admin?key=choose_a_password

Patients upload a bill, the admin approves it, NGOs donate by QR, and the admin confirms each payment before the remaining amount drops.

Command line

    node --env-file=.env agent.mts bill4.txt

Resume test: press Ctrl+C during step 2, then run the same command again.

## Limitations

The website accepts photo, PDF or text bills; the command line takes text only. The checks catch inconsistencies but cannot prove a bill is real, so every request stays "admin verification pending".

## Tracing

Each agent step is traced in Future AGI.

Live demo: https://opencare-sufy.onrender.com
