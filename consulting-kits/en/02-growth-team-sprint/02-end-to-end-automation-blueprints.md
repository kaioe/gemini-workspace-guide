# Technical Blueprints — 3 Production End-to-End Automations
**Tier:** Workspace Automation Sprint · **Stack:** Google Workspace + Apps Script / Gemini API / Make or n8n

---

## Blueprint 1 — Smart Lead Triage (Gmail → Sheets/CRM + Reply Draft)
**Problem:** Inbound enquiries sit in Gmail for hours and require manual copying into spreadsheets or CRMs.  
**Architecture:**
1. **Trigger:** Google Apps Script time-driven trigger (every 10 min) scans unread threads labelled `Leads` (or website form emails).
2. **AI Processing (Gemini Flash):** Extracts structured JSON `{ name, company, phone, need, urgency: "high|medium|low", summary }` and drafts a warm, on-brand reply.
3. **Automated Actions:**
   - Appends a clean row to the **Sales Pipeline Sheet** (or fires a webhook to HubSpot / Pipedrive / Xero).
   - Creates a **ready-to-review Gmail draft** inside the thread (human-in-the-loop = zero risk).
   - If `urgency == "high"`, sends an instant alert via Google Chat / WhatsApp / manager email.
   - Applies `Lead-Processed` label to prevent duplicates.

---

## Blueprint 2 — Meeting Transcripts → Action Items & Follow-Up
**Problem:** Teams run productive calls, yet action items and deadlines slip through the cracks.  
**Architecture:**
1. **Trigger:** New transcript or Google Meet Notes doc saved in `/Meetings-Transcripts` on Google Drive.
2. **AI Processing (Gemini):** Parses the document and outputs:
   - Top 3 key decisions;
   - Structured action table (`Owner`, `Deliverable`, `Due Date`);
   - Risks or blockers raised;
   - Clean follow-up email draft for attendees.
3. **Automated Actions:**
   - Saves formatted summary into `/Meetings-Summaries`.
   - Creates a Gmail follow-up draft addressed to participants.
   - Logs open tasks to a central team tracker Sheet (or Google Tasks).

---

## Blueprint 3 — Auto-Pilot Weekly Executive Digest
**Problem:** Every Friday, directors spend 2–4 hours stitching spreadsheets and emails together for leadership updates.  
**Architecture:**
1. **Trigger:** Scheduled every Friday at 4:00 PM AEST (Apps Script / Make / Cloud Scheduler).
2. **Collection:** Reads summary tabs from Sales, Finance, and Operations Sheets + flagged urgent threads in Gmail.
3. **AI Processing (Gemini):** Compiles a **1-Page Pyramid-Principle Executive Memo** (Headline, 3 Wins, 3 Risks/Blockers, Next Week's Top Priorities).
4. **Delivery:** Sends a cleanly formatted email digest (or saves a Google Doc ready for Monday's 8:30 AM leadership stand-up).
