# Blueprints Técnicos — 3 Automações Ponta a Ponta Prontas para Implantar
**Plano:** Sprint de Automação de Equipe · **Stack:** Google Workspace + Apps Script / Gemini API / Make ou n8n

---

## Blueprint 1 — Triagem Inteligente de Leads (Gmail → Sheets/CRM + Rascunho)
**Problema:** Leads chegam por e-mail/formulário, ficam horas sem resposta e precisam ser copiados manualmente para o CRM/Planilha.  
**Arquitetura:**
1. **Gatilho:** Google Apps Script (trigger a cada 10 min) busca e-mails não lidos com marcador `Leads` (ou vindos do formulário do site).
2. **Processamento IA (Gemini Flash):** Extrai JSON estruturado `{ nome, empresa, telefone, necessidade, urgencia: "alta|media|baixa", resumo_1_linha }` e redige um rascunho cordial de resposta no tom da empresa.
3. **Ações Automáticas:**
   - Adiciona nova linha na planilha **Pipeline Comercial** (Google Sheets) ou envia via webhook para Pipedrive/HubSpot/RD Station.
   - Cria um **rascunho pronto** na conversa do Gmail (revisão humana antes do envio = risco zero).
   - Se `urgencia == "alta"`, envia alerta instantâneo no Google Chat / WhatsApp / e-mail do gestor.
   - Aplica marcador `Lead-Processado` para evitar duplicidade.

---

## Blueprint 2 — Atas de Reunião → Lista de Tarefas & Follow-Up Automático
**Problema:** A equipe faz reuniões produtivas, mas ninguém consolida decisões e prazos no mesmo dia.  
**Arquitetura:**
1. **Gatilho:** Novo documento ou transcrição salvo na pasta `/Reuniões-Transcricoes` no Google Drive (ex.: Google Meet Notes / Tactiq / Fathom).
2. **Processamento IA (Gemini):** Lê o documento e retorna:
   - 3 decisões principais tomadas;
   - Tabela de tarefas (`Responsável`, `Ação`, `Prazo`);
   - Riscos ou bloqueios citados;
   - E-mail de follow-up pronto para participantes.
3. **Ações Automáticas:**
   - Salva o resumo padronizado na pasta `/Reuniões-Resumos`.
   - Cria rascunho de e-mail para todos os participantes.
   - Registra tarefas pendentes em uma planilha central de acompanhamento (ou Google Tasks).

---

## Blueprint 3 — Relatório Executivo Semanal no Piloto Automático
**Problema:** Toda sexta-feira gestores perdem 2–4 horas juntando números de planilhas e e-mails para atualizar sócios/diretoria.  
**Arquitetura:**
1. **Gatilho:** Agendamento toda sexta-feira às 16h00 (Apps Script / Make / Cloud Scheduler).
2. **Coleta:** Lê abas de resumo de Vendas, Financeiro e Operações no Google Sheets + alertas críticos da semana no Gmail.
3. **Processamento IA (Gemini):** Gera um **Memorando Executivo de 1 Página** (Princípio da Pirâmide: Manchete da Semana, 3 Vitórias, 3 Alertas/Gargalos, Prioridades da Próxima Semana).
4. **Entrega:** Envia por e-mail formatado (ou salva em Google Docs pronto para a reunião de segunda-feira às 8h30).
