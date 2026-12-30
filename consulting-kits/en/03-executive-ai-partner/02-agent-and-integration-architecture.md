# Reference Architecture — Custom AI Agents & Enterprise Integrations
**Tier:** Fractional AI Partner & Custom Agents · **Architect:** Kaio Andrade

---

## 1. Google Cloud Native Reference Architecture
```
[Channels: WhatsApp Business / Gmail / Internal Web App / CRM Webhooks]
                                │
                                ▼
             [Cloud Run — Agent API & Orchestrator]
             • Auth (Firebase Auth / IAM / Webhook HMAC)
             • Input validation + Rate limiting + Structured logging
                                │
          ┌─────────────────────┼─────────────────────┐
          ▼                     ▼                     ▼
 [Gemini API / Vertex AI]  [Firestore / Cloud SQL]  [External Systems]
 • Flash vs Pro routing    • Conversation state     • Google Workspace APIs
 • Structured JSON output  • Knowledge base / RAG   • ERP / CRM / Xero
 • Grounding & citations   • Audit logs & metrics   • WhatsApp Cloud API
```

## 2. Engineering, Security & Cost-Control Standards
1. **Least-Privilege IAM:** Dedicated service accounts per workload; all API keys and webhook secrets stored exclusively in **Google Secret Manager** (zero hardcoded secrets).
2. **Data Isolation:** Workloads run inside the client's own Google Cloud project with zero public model training on proprietary data.
3. **Human-in-the-Loop Guardrails:** Financial transactions, bulk outreach, or irreversible ERP writes require explicit human approval queues.
4. **Smart Model Routing (Token Efficiency):**
   - Classification, JSON extraction, and high-volume triage → **Gemini Flash** (sub-second latency, ultra-low cost).
   - Deep synthesis, complex drafting, and legal/financial reasoning → **Gemini Pro**.
5. **Observability & Budget Protection:**
   - Cloud Logging + automated 5xx error alerts.
   - **GCP Billing Budget Alerts** at 50%, 80%, and 100% of monthly cap to guarantee predictable cloud spend.
