# Checklist Técnico — Setup Google Workspace + Gemini
**Plano:** Diagnóstico & Setup Rápido · **Consultor:** Kaio Andrade

---

## 1. Verificação de Conta & Plano
- [ ] Identificar o tipo de conta: Gmail gratuito, Google AI Pro ou Google Workspace (Business Starter / Standard / Plus).
- [ ] Se conta Workspace: confirmar no **Admin Console** (`admin.google.com`) que o app **Gemini** está ativado para a unidade organizacional do cliente.
- [ ] Confirmar elegibilidade para **Ações Agendadas (Scheduled Actions)** (requer plano pago Google AI Pro ou Workspace qualificado).

## 2. Ativação das Extensões Workspace no Gemini
- [ ] Acessar `gemini.google.com/app` → **Configurações → Extensões (Apps)**.
- [ ] Ativar **Google Workspace** (Gmail, Google Drive, Google Docs).
- [ ] Ativar **Google Agenda (Calendar)** e **Google Tasks / Keep** (se utilizados).
- [ ] Executar prompt de teste rápido: *"Liste meus próximos 3 compromissos no @Google Calendar e os 2 e-mails mais recentes no @Gmail."*

## 3. Higiene de Segurança & Privacidade
- [ ] Verificação em 2 etapas (2FA / Passkey) ativa na Conta Google.
- [ ] Em contas pessoais: revisar configurações de **Atividade nos apps do Gemini** conforme preferência de privacidade do cliente.
- [ ] Em contas Workspace: confirmar que os dados da empresa não são usados para treinar modelos públicos (proteção padrão Workspace Enterprise/Business).
- [ ] Orientar regra de ouro: **nunca** incluir senhas, dados bancários ou números de cartão em prompts; sempre revisar rascunhos antes do envio.

## 4. Organização Mínima para Melhor Resposta da IA
- [ ] Criar (ou padronizar) 3 pastas-chave no Google Drive: `01-Clientes`, `02-Propostas-e-Contratos`, `03-Processos-POPs`.
- [ ] Padronizar nomes de arquivos (ex.: `2026-03_Proposta_ClienteX.pdf`) para o Gemini localizar com precisão via `@Google Drive`.
- [ ] Configurar o **Meu Contexto** no *Gemini Workspace Guide* (`automation-ai-guide.cloud.run`) e fixar a profissão do cliente como página inicial.

## 5. Ativação das 5 Rotinas
- [ ] Rotina 1 testada e salva (Piloto Automático ou Sob Demanda)
- [ ] Rotina 2 testada e salva
- [ ] Rotina 3 testada e salva
- [ ] Rotina 4 testada e salva
- [ ] Rotina 5 testada e salva
