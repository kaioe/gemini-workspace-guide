# Arquitetura de Referência — Agentes de IA & Integrações Corporativas
**Plano:** Parceiro de IA & Agentes Exclusivos · **Arquiteto:** Kaio Andrade

---

## 1. Visão Geral da Arquitetura (Google Cloud Native)
```
[Canais: WhatsApp Business / Gmail / Web App Interno / CRM Webhooks]
                                │
                                ▼
             [Cloud Run — API & Orquestrador de Agentes]
             • Autenticação (Firebase Auth / IAM / Webhook HMAC)
             • Validação de entrada + Rate Limiting + Logs estruturados
                                │
          ┌─────────────────────┼─────────────────────┐
          ▼                     ▼                     ▼
 [Gemini API / Vertex AI]  [Firestore / Cloud SQL]  [Integrações Externas]
 • Roteamento Flash vs Pro • Estado de conversas    • Google Workspace APIs
 • Structured JSON Output  • Base de conhecimento   • ERP / CRM / Pagamentos
 • Grounding / RAG         • Auditoria & Métricas   • WhatsApp Cloud API
```

## 2. Princípios de Engenharia & Segurança
1. **Princípio do Menor Privilégio (IAM):** Contas de serviço dedicadas por microsserviço; chaves e tokens exclusivamente no **Google Secret Manager** (nunca em código-fonte).
2. **Isolamento de Dados:** Dados do cliente processados em projeto Google Cloud dedicado do próprio cliente, sem treinamento de modelos públicos.
3. **Human-in-the-Loop em Ações Críticas:** Ações financeiras, envios em massa ou alterações irreversíveis no ERP exigem confirmação humana ou fila de aprovação.
4. **Roteamento Inteligente de Modelos (Controle de Custo):**
   - Tarefas de triagem, extração JSON e resumos rápidos → **Gemini Flash** (custo baixíssimo, latência < 1s).
   - Análises complexas, redação estratégica ou raciocínio jurídico/financeiro → **Gemini Pro**.
5. **Observabilidade & Alertas:**
   - Cloud Logging + alertas automáticos de erro 5xx.
   - **Budget Alerts** no Google Cloud Billing (50%, 80%, 100% do teto mensal) para evitar surpresas na fatura.
