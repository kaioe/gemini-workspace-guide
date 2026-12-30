# Technical Setup Checklist — Google Workspace + Gemini
**Tier:** AI Quick-Start Audit & Setup · **Advisor:** Kaio Andrade

---

## 1. Account & Plan Verification
- [ ] Confirm account type: Personal Free Gmail, Google AI Pro, or Google Workspace (Business Starter / Standard / Plus).
- [ ] For Google Workspace: verify in **Admin Console** (`admin.google.com`) that the **Gemini** app is enabled for the user's Organisational Unit.
- [ ] Confirm eligibility for **Gemini Scheduled Actions (Auto-Pilot)** (requires paid Google AI Pro or qualifying Google Workspace).

## 2. Enabling Workspace Extensions in Gemini
- [ ] Open `gemini.google.com/app` → **Settings → Extensions (Apps)**.
- [ ] Enable **Google Workspace** (Gmail, Google Drive, Google Docs).
- [ ] Enable **Google Calendar** and **Google Tasks / Keep** (if used).
- [ ] Run live smoke-test prompt: *"List my next 3 meetings on @Google Calendar and the 2 latest emails in @Gmail."*

## 3. Security & Privacy Hygiene
- [ ] Verify 2-Step Verification (2FA / Passkey) is active on the Google Account.
- [ ] Personal accounts: review **Gemini Apps Activity** settings according to the client's privacy preference.
- [ ] Workspace accounts: confirm business data is not used to train public models (standard Workspace enterprise protection).
- [ ] Establish the golden rule: **never** paste passwords, bank credentials, or card numbers into prompts; always review drafts before hitting send.

## 4. Minimum Drive Structure for High-Accuracy AI
- [ ] Create or standardise 3 core Drive folders: `01-Clients`, `02-Proposals-Contracts`, `03-SOPs-Templates`.
- [ ] Adopt clean file naming (e.g. `2026-03_Proposal_ClientName.pdf`) so `@Google Drive` locates documents accurately.
- [ ] Configure **My Context** in *Gemini Workspace Guide* (`automation-ai-guide.cloud.run`) and pin the client's profession as their start page.

## 5. Activation of the 5 Tailored Workflows
- [ ] Workflow 1 tested & saved (Auto-Pilot or On-Demand)
- [ ] Workflow 2 tested & saved
- [ ] Workflow 3 tested & saved
- [ ] Workflow 4 tested & saved
- [ ] Workflow 5 tested & saved
