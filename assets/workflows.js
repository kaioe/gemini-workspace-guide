// Auto-generated modular profession & workflow library (EN / PT-BR)
const PROFESSIONS = [
  {
    "id": "general",
    "name": {
      "en": "General",
      "pt": "Geral"
    },
    "subtitle": {
      "en": "Everyday Use",
      "pt": "Uso no Dia a Dia"
    },
    "icon": "sparkles",
    "accent": "from-indigo-500/25 to-sky-500/10 border-indigo-400/35"
  },
  {
    "id": "legal",
    "name": {
      "en": "Lawyers & Legal",
      "pt": "Advogados & Jurídico"
    },
    "subtitle": {
      "en": "Attorneys & Firms",
      "pt": "Escritórios e Prazos"
    },
    "icon": "scale",
    "accent": "from-amber-500/25 to-orange-500/10 border-amber-400/35"
  },
  {
    "id": "healthcare",
    "name": {
      "en": "Healthcare",
      "pt": "Saúde & Clínicas"
    },
    "subtitle": {
      "en": "Doctors & Clinics",
      "pt": "Médicos e Dentistas"
    },
    "icon": "stethoscope",
    "accent": "from-rose-500/25 to-pink-500/10 border-rose-400/30"
  },
  {
    "id": "realestate",
    "name": {
      "en": "Real Estate",
      "pt": "Imobiliário"
    },
    "subtitle": {
      "en": "Agents & Brokers",
      "pt": "Corretores e Gestão"
    },
    "icon": "home",
    "accent": "from-emerald-500/25 to-teal-500/10 border-emerald-400/30"
  },
  {
    "id": "marketing",
    "name": {
      "en": "Marketing",
      "pt": "Marketing & Criação"
    },
    "subtitle": {
      "en": "Creative & Content",
      "pt": "Agências e Conteúdo"
    },
    "icon": "megaphone",
    "accent": "from-fuchsia-500/25 to-purple-500/10 border-fuchsia-400/30"
  },
  {
    "id": "engineering",
    "name": {
      "en": "Software & Tech",
      "pt": "Tecnologia & Dev"
    },
    "subtitle": {
      "en": "Devs & PMs",
      "pt": "Devs e Produto"
    },
    "icon": "code-2",
    "accent": "from-indigo-500/25 to-blue-500/10 border-indigo-400/30"
  },
  {
    "id": "sales",
    "name": {
      "en": "Sales & Founders",
      "pt": "Vendas & Gestão"
    },
    "subtitle": {
      "en": "BD & Leadership",
      "pt": "Comercial e Sócios"
    },
    "icon": "trending-up",
    "accent": "from-sky-500/25 to-cyan-500/10 border-sky-400/30"
  },
  {
    "id": "education",
    "name": {
      "en": "Education",
      "pt": "Educação & Ensino"
    },
    "subtitle": {
      "en": "Teachers & Coaches",
      "pt": "Professores e Treinadores"
    },
    "icon": "graduation-cap",
    "accent": "from-teal-500/25 to-emerald-500/10 border-teal-400/30"
  },
  {
    "id": "operations",
    "name": {
      "en": "Ops & HR",
      "pt": "Operações & RH"
    },
    "subtitle": {
      "en": "Managers & Admin",
      "pt": "Administrativo e Gente"
    },
    "icon": "clipboard-check",
    "accent": "from-violet-500/25 to-indigo-500/10 border-violet-400/30"
  },
  {
    "id": "accounting",
    "name": {
      "en": "Accountants",
      "pt": "Contadores"
    },
    "subtitle": {
      "en": "Tax & Finance",
      "pt": "Fiscal e Contábil"
    },
    "icon": "calculator",
    "accent": "from-cyan-500/25 to-sky-500/10 border-cyan-400/30"
  },
  {
    "id": "architecture",
    "name": {
      "en": "Architects",
      "pt": "Arquitetos"
    },
    "subtitle": {
      "en": "Design & Projects",
      "pt": "Projetos e Obras"
    },
    "icon": "compass",
    "accent": "from-stone-500/25 to-slate-500/10 border-stone-400/30"
  },
  {
    "id": "consulting",
    "name": {
      "en": "Consultants",
      "pt": "Consultores"
    },
    "subtitle": {
      "en": "Strategy & Advisory",
      "pt": "Estratégia e Gestão"
    },
    "icon": "briefcase",
    "accent": "from-indigo-500/25 to-violet-500/10 border-indigo-400/30"
  },
  {
    "id": "freelance",
    "name": {
      "en": "Freelancers",
      "pt": "Autônomos"
    },
    "subtitle": {
      "en": "Solo & Independent",
      "pt": "Projetos e Clientes"
    },
    "icon": "user-check",
    "accent": "from-emerald-500/25 to-lime-500/10 border-emerald-400/30"
  },
  {
    "id": "growers",
    "name": {
      "en": "Growers",
      "pt": "Produtores Rurais"
    },
    "subtitle": {
      "en": "Farms & Horticulture",
      "pt": "Agronegócio e Lavoura"
    },
    "icon": "sprout",
    "accent": "from-emerald-500/25 to-lime-500/10 border-emerald-400/30"
  },
  {
    "id": "indoorgrowers",
    "name": {
      "en": "Indoor Growers",
      "pt": "Cultivo Indoor"
    },
    "subtitle": {
      "en": "CEA, Hydro & Greenhouses",
      "pt": "Estufas e Hidroponia"
    },
    "icon": "leaf",
    "accent": "from-teal-500/25 to-emerald-500/10 border-teal-400/30"
  }
];

const WORKFLOW_LIBRARY = {
  "general": {
    "en": [
      {
        "id": "gn-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Morning Inbox, Calendar & Drive Briefing",
        "timeSaved": "15 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Every weekday morning, pulls today's schedule, highlights urgent emails from the last 24 hours, and links any Drive files tied to today's meetings.",
        "template": "Every weekday at 7:30 AM, review my @Google Calendar events for today, scan @Gmail from the last 24 hours for urgent messages or {keyword}, and link the latest matching notes or documents in @Google Drive. Group the briefing into Must-Do Today, Meetings & Prep, and Waiting on Others.",
        "vars": {
          "keyword": "action required"
        },
        "simSteps": [
          "Checks today's Calendar events",
          "Scans last 24h of Gmail for urgent threads",
          "Matches meeting topics to Drive files"
        ],
        "simOutput": "Morning Briefing:\n• 3 meetings today (prep notes linked from Drive)\n• 2 urgent emails needing replies\n• 1 follow-up due before 5:00 PM"
      },
      {
        "id": "gn-auto-bills",
        "mode": "auto",
        "trigger": "Daily · 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Bill, Invoice & Due-Date Scanner",
        "timeSaved": "10 min/day",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Scans the last 24 hours of emails and PDF attachments for bills, invoices, subscriptions, and payment deadlines, then prepares Calendar reminder entries.",
        "template": "Every day at 8:00 AM, scan @Gmail messages and PDF attachments received in the last 24 hours for bills, invoices, renewals, or {keyword}. Extract vendor, amount, and due date, cross-check recent receipts in @Google Drive, and prepare @Google Calendar reminders set 3 days before each due date.",
        "vars": {
          "keyword": "due date OR invoice OR receipt"
        },
        "simSteps": [
          "Scans last 24h Gmail + attachments",
          "Extracts vendor, amount & due date",
          "Drafts Calendar reminders 3 days ahead"
        ],
        "simOutput": "Bills & Dates Found:\n• Electricity Bill: $142.80 due in 9 days\n• Cloud Storage Renewal: $9.99 due in 5 days\n• Calendar reminder drafts ready"
      },
      {
        "id": "gn-auto-unsub",
        "mode": "auto",
        "trigger": "Weekly · Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Newsletter & Subscription Audit",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail"
        ],
        "summary": "Every Monday morning, groups promotional newsletters and recurring senders from the past 7 days so you can spot clutter and decide what to unsubscribe from.",
        "template": "Every Monday at 9:00 AM, review @Gmail messages from the past 7 days that look like newsletters, promotions, or {keyword}. Group them by sender with message count, highlight senders I have not opened or replied to, and output a clean Unsubscribe Shortlist.",
        "vars": {
          "keyword": "newsletter OR unsubscribe"
        },
        "simSteps": [
          "Scans past 7 days of Gmail",
          "Counts messages per bulk sender",
          "Builds Unsubscribe Shortlist"
        ],
        "simOutput": "Weekly Unsubscribe Audit:\n• 14 promo senders found (38 emails)\n• Top 3 noisy senders flagged for removal"
      },
      {
        "id": "gn-auto-waiting",
        "mode": "auto",
        "trigger": "Weekly · Thu 4:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Important Emails Radar",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags personal or work emails from the past 7 days that still need a reply and suggests open Calendar slots if a call is needed.",
        "template": "Every Thursday at 4:00 PM, scan @Gmail from the past 7 days for non-promotional threads matching {keyword} that I have not replied to yet. Rank them by urgency and suggest 3 free 30-minute windows from @Google Calendar next week for follow-up calls.",
        "vars": {
          "keyword": "important OR follow up"
        },
        "simSteps": [
          "Filters past 7 days of unanswered Gmail",
          "Ranks threads by urgency",
          "Checks next week's free Calendar slots"
        ],
        "simOutput": "Pending Replies:\n• 3 threads waiting 3+ days\n• Open slots next week: Mon 10:00, Tue 14:30, Thu 11:00"
      },
      {
        "id": "gn-auto-travel",
        "mode": "auto",
        "trigger": "Weekly · Sun 6:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Upcoming Travel & Reservation Check",
        "timeSaved": "10 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Checks the next 14 days for flights, hotels, tickets, and bookings, catching confirmation emails or missing details before departure.",
        "template": "Every Sunday at 6:00 PM, scan @Google Calendar for trips or bookings in the next 14 days, match confirmation emails and PDF tickets in @Gmail for {keyword}, and verify any itinerary docs in @Google Drive. Flag missing check-in details, confirmation codes, or conflicts.",
        "vars": {
          "keyword": "flight OR hotel OR booking"
        },
        "simSteps": [
          "Scans next 14 days on Calendar",
          "Matches Gmail tickets & bookings",
          "Flags missing info or overlaps"
        ],
        "simOutput": "Next 14 Days Travel Check:\n• 1 confirmed hotel booking (check-in 15:00)\n• Missing seat confirmation flagged on return flight"
      },
      {
        "id": "gn-auto-eow",
        "mode": "auto",
        "trigger": "Weekly · Fri 4:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Friday Weekly Wrap-Up & Next-Week Plan",
        "timeSaved": "20 min/week",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Summarizes what you completed this week, pulls open commitments from emails, and maps out priorities for the next 7 days.",
        "template": "Every Friday at 4:30 PM, review my @Google Calendar and sent @Gmail messages from the past 7 days plus recently updated docs in @Google Drive about {keyword}. Summarize key wins, unresolved action items, and a top-5 priority list for the next 7 days.",
        "vars": {
          "keyword": "projects OR tasks"
        },
        "simSteps": [
          "Reviews past 7 days Calendar & Gmail",
          "Checks updated Drive docs",
          "Builds next week's top 5"
        ],
        "simOutput": "Weekly Wrap-Up:\n• 4 key milestones completed\n• 2 open threads carried to Monday\n• Top 5 focus items ranked"
      },
      {
        "id": "gn-auto-renewals",
        "mode": "auto",
        "trigger": "Monthly · 1st 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Recurring Subscriptions & Contracts",
        "timeSaved": "20 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Reviews the past 30 days of receipts and saved agreements to track recurring charges, upcoming price hikes, and annual renewals.",
        "template": "On the 1st of every month at 8:30 AM, scan @Gmail receipts and notices from the past 30 days and agreement PDFs in @Google Drive mentioning {keyword}. List active subscriptions, amounts, billing cycles, and any renewal dates in the next 60 days to log in @Google Calendar.",
        "vars": {
          "keyword": "subscription OR renewal OR membership"
        },
        "simSteps": [
          "Scans past 30 days of Gmail receipts",
          "Cross-checks Drive agreements",
          "Flags next 60-day renewals"
        ],
        "simOutput": "Monthly Subscriptions Report:\n• 8 active recurring charges ($194/mo total)\n• 1 annual plan renewing in 28 days"
      },
      {
        "id": "gn-auto-warranty",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Warranties, Returns & Document Expiry Check",
        "timeSaved": "15 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Checks receipts, IDs, insurance policies, and warranties mentioned in Gmail or Drive for return windows and expiration dates in the next 90 days.",
        "template": "On the 15th of every month at 9:00 AM, search @Gmail from the past 30 days and documents in @Google Drive for {keyword} (warranties, insurance, memberships, return windows). List any expiry date in the next 90 days and suggest @Google Calendar reminders 14 days prior.",
        "vars": {
          "keyword": "warranty OR expires OR return policy"
        },
        "simSteps": [
          "Scans Gmail & Drive for expiry terms",
          "Filters dates within next 90 days",
          "Prepares 14-day advance reminders"
        ],
        "simOutput": "Expiry Watchlist:\n• Car insurance renews in 42 days\n• Laptop return window closes in 9 days"
      },
      {
        "id": "gn-auto-birthdays",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Personal Occasions & Prep Reminder",
        "timeSaved": "10 min/biweekly",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Looks ahead 21 days for birthdays, anniversaries, and personal events so you have time to RSVP, buy gifts, or book tables.",
        "template": "Every two weeks on Monday at 8:00 AM, check @Google Calendar for birthdays, anniversaries, or personal events in the next 21 days matching {keyword}, and check @Gmail for related invitations or RSVP requests. Summarize dates, pending RSVPs, and prep steps.",
        "vars": {
          "keyword": "birthday OR dinner OR RSVP"
        },
        "simSteps": [
          "Checks next 21 days on Calendar",
          "Finds pending Gmail invitations",
          "Lists RSVP deadlines"
        ],
        "simOutput": "Upcoming Occasions (21d):\n• 2 birthdays (reminders set)\n• 1 dinner invite waiting for RSVP"
      },
      {
        "id": "gn-auto-reading",
        "mode": "auto",
        "trigger": "Weekly · Sat 9:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekend Saved Reading & Notes Digest",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Curates saved articles, clipped newsletters, and long notes from the past 7 days into a 5-bullet weekend reading summary.",
        "template": "Every Saturday at 9:30 AM, gather long-form newsletters in @Gmail and notes or PDFs saved in @Google Drive over the past 7 days about {keyword}. Summarize the top 5 insights with links so I can review them in 5 minutes.",
        "vars": {
          "keyword": "guide OR report OR article"
        },
        "simSteps": [
          "Collects past 7 days newsletters & Drive PDFs",
          "Synthesizes top 5 takeaways",
          "Links original sources"
        ],
        "simOutput": "Weekend Digest:\n• 5 top insights from 4 newsletters and 2 Drive PDFs"
      },
      {
        "id": "gn-man-event",
        "mode": "manual",
        "title": "Add Event or Reservation from Email",
        "timeSaved": "10 min",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Turn any flight, hotel, appointment, or dinner confirmation email directly into a Google Calendar event.",
        "template": "Find the email in @Gmail about {keyword} and add the confirmed date, time, address, and confirmation code to @Google Calendar.",
        "vars": {
          "keyword": "flight OR reservation"
        },
        "simSteps": [
          "Finds confirmation email in Gmail",
          "Extracts time, place & code",
          "Creates Calendar event"
        ],
        "simOutput": "Event Created: Flight / Reservation details added cleanly."
      },
      {
        "id": "gn-man-doc",
        "mode": "manual",
        "title": "Summarize Any PDF or Document in Drive",
        "timeSaved": "15 min",
        "apps": [
          "drive"
        ],
        "summary": "Get a quick 5-bullet summary of any long manual, lease, policy, or guide saved in your Google Drive.",
        "template": "@Google Drive find the document about {keyword} and summarize the key points, deadlines, and amounts in 5 concise bullets.",
        "vars": {
          "keyword": "rental agreement"
        },
        "simSteps": [
          "Searches Google Drive",
          "Reads document & summarizes"
        ],
        "simOutput": "5 key points & deadlines extracted with source link."
      },
      {
        "id": "gn-man-reply",
        "mode": "manual",
        "title": "Draft a Diplomatic Email Reply",
        "timeSaved": "10 min",
        "apps": [
          "gmail"
        ],
        "summary": "Reads a tricky or long email thread and drafts a calm, clear, ready-to-send response matching your goal.",
        "template": "Find the recent email thread in @Gmail about {topic}, summarize the sender's main concern in 2 bullets, and draft a polite, concise reply that says: {goal}.",
        "vars": {
          "topic": "schedule change OR refund",
          "goal": "we can accommodate next Tuesday afternoon"
        },
        "simSteps": [
          "Reads latest thread in Gmail",
          "Extracts sender concern",
          "Drafts clear diplomatic reply"
        ],
        "simOutput": "Draft Reply Ready:\n• Concise 4-sentence response\n• Polite tone with clear next step"
      },
      {
        "id": "gn-man-meeting",
        "mode": "manual",
        "title": "Extract Action Items from Meeting Notes",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "calendar"
        ],
        "summary": "Turns any raw meeting notes doc in Drive into an owner-by-owner task checklist with target dates.",
        "template": "Open the meeting notes document in @Google Drive matching {doc_name}, list every decision made and every action item with owner and due date, and check @Google Calendar for any follow-up meeting already booked.",
        "vars": {
          "doc_name": "Weekly Sync Notes"
        },
        "simSteps": [
          "Reads meeting notes in Drive",
          "Extracts decisions & owners",
          "Checks Calendar for follow-up"
        ],
        "simOutput": "Action Items Extracted:\n• 3 decisions logged\n• 5 action items with owners & dates"
      },
      {
        "id": "gn-man-receipts",
        "mode": "manual",
        "title": "Find Receipts & Warranty Docs for an Item",
        "timeSaved": "12 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Locates purchase receipts, order numbers, and warranty PDFs across Gmail and Drive in seconds.",
        "template": "Search @Gmail and @Google Drive for receipts, invoices, or warranty documents related to {item}. List purchase date, vendor, amount, order number, and any return or warranty deadline.",
        "vars": {
          "item": "laptop OR appliance"
        },
        "simSteps": [
          "Searches Gmail for receipts",
          "Checks Drive for warranty PDFs",
          "Compiles purchase summary"
        ],
        "simOutput": "Purchase Record Found:\n• Order #88412 · Purchased 8 months ago\n• 12-month warranty active"
      }
    ],
    "pt": [
      {
        "id": "gn-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 07h30",
        "autoKind": "Ação Agendada",
        "title": "Resumo Matinal de Agenda, E-mails e Drive",
        "timeSaved": "15 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Toda manhã útil, reúne seus compromissos do dia, destaca e-mails urgentes das últimas 24 horas e indica arquivos do Drive ligados às reuniões.",
        "template": "Todo dia útil às 7h30, revise meus eventos de hoje no @Google Calendar, analise o @Gmail das últimas 24 horas buscando mensagens urgentes ou {keyword}, e vincule as notas ou documentos mais recentes no @Google Drive. Organize em: Prioridades de Hoje, Reuniões e Preparo, e Aguardando Retorno.",
        "vars": {
          "keyword": "ação necessária"
        },
        "simSteps": [
          "Consulta eventos de hoje na Agenda",
          "Varre últimas 24h no Gmail",
          "Localiza arquivos ligados no Drive"
        ],
        "simOutput": "Resumo Matinal:\n• 3 reuniões hoje (notas vinculadas do Drive)\n• 2 e-mails urgentes para responder\n• 1 acompanhamento com prazo hoje"
      },
      {
        "id": "gn-auto-bills",
        "mode": "auto",
        "trigger": "Diário · 08h00",
        "autoKind": "Ação Agendada",
        "title": "Scanner Diário de Boletos, Faturas e Prazos",
        "timeSaved": "10 min/dia",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Verifica e-mails e anexos PDF das últimas 24 horas em busca de boletos, faturas, assinaturas e vencimentos, preparando lembretes na Agenda.",
        "template": "Todos os dias às 8h00, verifique mensagens e anexos PDF no @Gmail das últimas 24 horas buscando boletos, faturas, renovações ou {keyword}. Extraia fornecedor, valor e vencimento, confira comprovantes no @Google Drive e prepare lembretes no @Google Calendar para 3 dias antes de cada prazo.",
        "vars": {
          "keyword": "vencimento OR fatura OR boleto"
        },
        "simSteps": [
          "Varre Gmail + anexos das últimas 24h",
          "Extrai fornecedor, valor e vencimento",
          "Prepara lembretes 3 dias antes"
        ],
        "simOutput": "Contas Encontradas:\n• Conta de energia: R$ 248,50 vence em 9 dias\n• Assinatura em nuvem: R$ 19,90 vence em 5 dias\n• Lembretes prontos para confirmar"
      },
      {
        "id": "gn-auto-unsub",
        "mode": "auto",
        "trigger": "Semanal · Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Auditoria Semanal de Newsletters e Promoções",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail"
        ],
        "summary": "Toda segunda-feira, agrupa newsletters e remetentes promocionais dos últimos 7 dias para você limpar sua caixa de entrada.",
        "template": "Toda segunda-feira às 9h00, analise as mensagens do @Gmail dos últimos 7 dias que sejam newsletters, promoções ou {keyword}. Agrupe por remetente com a quantidade de e-mails, destaque os que não respondi nem abri recentemente e monte uma Lista de Cancelamento.",
        "vars": {
          "keyword": "newsletter OR cancelar inscrição"
        },
        "simSteps": [
          "Analisa últimos 7 dias no Gmail",
          "Conta envios por remetente",
          "Gera Lista de Cancelamento"
        ],
        "simOutput": "Auditoria de Inscrições:\n• 14 remetentes promocionais (38 e-mails)\n• 3 remetentes mais frequentes destacados"
      },
      {
        "id": "gn-auto-waiting",
        "mode": "auto",
        "trigger": "Semanal · Qui 16h00",
        "autoKind": "Ação Agendada",
        "title": "Radar de E-mails Importantes Sem Resposta",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Identifica conversas importantes dos últimos 7 dias que ainda aguardam sua resposta e sugere horários livres na semana seguinte.",
        "template": "Toda quinta-feira às 16h00, verifique no @Gmail threads não promocionais dos últimos 7 dias sobre {keyword} que ainda não respondi. Ordene por urgência e sugira 3 horários livres de 30 minutos no @Google Calendar na próxima semana para retorno.",
        "vars": {
          "keyword": "importante OR retorno"
        },
        "simSteps": [
          "Filtra threads sem resposta (7 dias)",
          "Ordena por urgência",
          "Busca horários livres na Agenda"
        ],
        "simOutput": "Respostas Pendentes:\n• 3 conversas aguardando há 3+ dias\n• Horários livres: Seg 10h, Ter 14h30, Qui 11h"
      },
      {
        "id": "gn-auto-travel",
        "mode": "auto",
        "trigger": "Semanal · Dom 18h00",
        "autoKind": "Ação Agendada",
        "title": "Checagem Semanal de Viagens e Reservas",
        "timeSaved": "10 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Revisa os próximos 14 dias buscando voos, hotéis e reservas, apontando códigos faltantes ou conflitos antes do embarque.",
        "template": "Todo domingo às 18h00, verifique no @Google Calendar viagens ou reservas nos próximos 14 dias, cruze com e-mails de confirmação e bilhetes PDF no @Gmail sobre {keyword} e confira roteiros no @Google Drive. Alerte sobre check-in faltante, códigos ou conflitos.",
        "vars": {
          "keyword": "voo OR hotel OR reserva"
        },
        "simSteps": [
          "Consulta próximos 14 dias na Agenda",
          "Cruza passagens e confirmações no Gmail",
          "Aponta pendências ou conflitos"
        ],
        "simOutput": "Viagens (Próximos 14 dias):\n• 1 reserva de hotel confirmada (check-in 15h)\n• Confirmação de assento pendente no voo de volta"
      },
      {
        "id": "gn-auto-eow",
        "mode": "auto",
        "trigger": "Semanal · Sex 16h30",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Semanal e Prioridades",
        "timeSaved": "20 min/sem",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Resume o que você concluiu nos últimos 7 dias, lista pendências em e-mails e define as 5 prioridades da próxima semana.",
        "template": "Toda sexta-feira às 16h30, revise meu @Google Calendar e e-mails enviados no @Gmail nos últimos 7 dias, mais arquivos atualizados no @Google Drive sobre {keyword}. Resuma conquistas, itens abertos e um top 5 de prioridades para os próximos 7 dias.",
        "vars": {
          "keyword": "projetos OR tarefas"
        },
        "simSteps": [
          "Revisa 7 dias de Agenda e Gmail",
          "Checa arquivos recentes no Drive",
          "Define top 5 da próxima semana"
        ],
        "simOutput": "Fechamento da Semana:\n• 4 marcos concluídos\n• 2 pendências levadas para segunda\n• Top 5 prioridades organizadas"
      },
      {
        "id": "gn-auto-renewals",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Revisão Mensal de Assinaturas e Contratos",
        "timeSaved": "20 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Verifica recibos dos últimos 30 dias e contratos salvos no Drive para monitorar cobranças recorrentes e renovações próximas.",
        "template": "No dia 1º de cada mês às 8h30, examine recibos no @Gmail dos últimos 30 dias e contratos em PDF no @Google Drive sobre {keyword}. Liste assinaturas ativas, valores, periodicidade e renovações nos próximos 60 dias para registrar no @Google Calendar.",
        "vars": {
          "keyword": "assinatura OR renovação OR mensalidade"
        },
        "simSteps": [
          "Varre recibos dos últimos 30 dias",
          "Confere contratos no Drive",
          "Alerta renovações em 60 dias"
        ],
        "simOutput": "Relatório Mensal de Assinaturas:\n• 8 cobranças recorrentes ativas\n• 1 plano anual renovando em 28 dias"
      },
      {
        "id": "gn-auto-warranty",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Garantias, Devoluções e Validades",
        "timeSaved": "15 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Acompanha prazos de devolução, seguros, garantias e documentos com vencimento nos próximos 90 dias.",
        "template": "No dia 15 de cada mês às 9h00, pesquise no @Gmail dos últimos 30 dias e em documentos do @Google Drive sobre {keyword} (garantias, seguros, devoluções, validades). Liste tudo que vence nos próximos 90 dias e sugira lembretes no @Google Calendar 14 dias antes.",
        "vars": {
          "keyword": "garantia OR vencimento OR devolução"
        },
        "simSteps": [
          "Busca prazos em Gmail e Drive",
          "Filtra vencimentos em 90 dias",
          "Prepara lembretes com 14 dias"
        ],
        "simOutput": "Lista de Validades:\n• Seguro auto renova em 42 dias\n• Prazo de troca de equipamento acaba em 9 dias"
      },
      {
        "id": "gn-auto-birthdays",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Lembrete de Datas Pessoais e Convites",
        "timeSaved": "10 min/quinz",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Olha os próximos 21 dias em busca de aniversários e compromissos pessoais para você confirmar presença ou se organizar com antecedência.",
        "template": "A cada duas semanas na segunda-feira às 8h00, verifique no @Google Calendar aniversários ou eventos pessoais nos próximos 21 dias sobre {keyword} e busque convites ou pedidos de RSVP no @Gmail. Liste datas, confirmações pendentes e próximos passos.",
        "vars": {
          "keyword": "aniversário OR jantar OR convite"
        },
        "simSteps": [
          "Revisa próximos 21 dias na Agenda",
          "Localiza convites no Gmail",
          "Lista prazos de RSVP"
        ],
        "simOutput": "Próximas Datas (21 dias):\n• 2 aniversários próximos\n• 1 convite aguardando confirmação"
      },
      {
        "id": "gn-auto-reading",
        "mode": "auto",
        "trigger": "Semanal · Sáb 09h30",
        "autoKind": "Ação Agendada",
        "title": "Curadoria Semanal de Leituras e Notas",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Reúne newsletters longas e PDFs salvos nos últimos 7 dias em um resumo rápido de 5 pontos para ler no fim de semana.",
        "template": "Todo sábado às 9h30, reúna newsletters no @Gmail e notas ou PDFs salvos no @Google Drive nos últimos 7 dias sobre {keyword}. Resuma os 5 principais aprendizados com links para leitura rápida.",
        "vars": {
          "keyword": "guia OR relatório OR artigo"
        },
        "simSteps": [
          "Coleta materiais dos últimos 7 dias",
          "Sintetiza 5 insights principais",
          "Inclui links originais"
        ],
        "simOutput": "Leitura do Fim de Semana:\n• 5 destaques de 4 newsletters e 2 PDFs do Drive"
      },
      {
        "id": "gn-man-event",
        "mode": "manual",
        "title": "Adicionar Reserva ou Viagem do E-mail",
        "timeSaved": "10 min",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Transforme qualquer confirmação de voo, hotel, consulta ou jantar em evento no Google Calendar.",
        "template": "Encontre no @Gmail o e-mail sobre {keyword} e adicione a data, horário, endereço e código de confirmação ao @Google Calendar.",
        "vars": {
          "keyword": "voo OR reserva"
        },
        "simSteps": [
          "Busca confirmação no Gmail",
          "Extrai horário, local e código",
          "Cria evento na Agenda"
        ],
        "simOutput": "Evento Criado com os detalhes da reserva."
      },
      {
        "id": "gn-man-doc",
        "mode": "manual",
        "title": "Resumir Qualquer PDF ou Documento no Drive",
        "timeSaved": "15 min",
        "apps": [
          "drive"
        ],
        "summary": "Gere um resumo em 5 tópicos de qualquer manual, contrato, apólice ou documento no Google Drive.",
        "template": "@Google Drive encontre o documento sobre {keyword} e resuma os pontos principais, datas e valores em 5 tópicos curtos.",
        "vars": {
          "keyword": "contrato de aluguel"
        },
        "simSteps": [
          "Busca no Google Drive",
          "Resume o documento"
        ],
        "simOutput": "5 pontos principais e datas extraídos com link."
      },
      {
        "id": "gn-man-reply",
        "mode": "manual",
        "title": "Redigir Resposta Diplomática de E-mail",
        "timeSaved": "10 min",
        "apps": [
          "gmail"
        ],
        "summary": "Lê uma conversa longa ou delicada no Gmail e redige uma resposta educada, objetiva e pronta para enviar.",
        "template": "Encontre a conversa recente no @Gmail sobre {topic}, resuma o ponto principal do remetente em 2 tópicos e redija uma resposta educada e objetiva comunicando: {goal}.",
        "vars": {
          "topic": "reagendamento OU reembolso",
          "goal": "podemos atender na próxima terça-feira à tarde"
        },
        "simSteps": [
          "Lê conversa recente no Gmail",
          "Identifica pedido principal",
          "Redige resposta diplomática"
        ],
        "simOutput": "Rascunho Pronto:\n• Resposta objetiva em 4 frases\n• Tom cordial com próximo passo claro"
      },
      {
        "id": "gn-man-meeting",
        "mode": "manual",
        "title": "Extrair Tarefas de Atas de Reunião",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "calendar"
        ],
        "summary": "Transforma anotações brutas no Drive em lista de decisões e tarefas por responsável com prazos.",
        "template": "Abra o documento de ata no @Google Drive chamado {doc_name}, liste cada decisão tomada e cada tarefa com responsável e prazo, e verifique no @Google Calendar se já existe reunião de acompanhamento.",
        "vars": {
          "doc_name": "Ata Reunião Semanal"
        },
        "simSteps": [
          "Lê ata no Google Drive",
          "Extrai decisões e responsáveis",
          "Confere retorno na Agenda"
        ],
        "simOutput": "Tarefas Extraídas:\n• 3 decisões registradas\n• 5 tarefas com responsáveis e prazos"
      },
      {
        "id": "gn-man-receipts",
        "mode": "manual",
        "title": "Localizar Recibos e Garantias de uma Compra",
        "timeSaved": "12 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Encontra notas fiscais, números de pedido e termos de garantia no Gmail e no Drive em segundos.",
        "template": "Pesquise no @Gmail e no @Google Drive recibos, notas fiscais ou garantias relacionados a {item}. Liste data da compra, loja, valor, número do pedido e prazo de garantia.",
        "vars": {
          "item": "notebook OU eletrodoméstico"
        },
        "simSteps": [
          "Busca recibos no Gmail",
          "Verifica PDFs de garantia no Drive",
          "Consolida dados da compra"
        ],
        "simOutput": "Compra Localizada:\n• Pedido #88412 · Comprado há 8 meses\n• Garantia de 12 meses ativa"
      }
    ]
  },
  "legal": {
    "en": [
      {
        "id": "lg-auto-deadlines",
        "mode": "auto",
        "trigger": "Weekdays · 7:45 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Filing Deadlines & Court Notice Scan",
        "timeSaved": "20 min/day",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Every weekday morning, scans court notices, opposing counsel emails, and PDF attachments from the last 24 hours for filing deadlines and prepares Calendar alerts.",
        "template": "Every weekday at 7:45 AM, scan @Gmail messages and PDF attachments received in the last 24 hours matching {keyword} (court notices, orders, statutory dates). Extract case number, deadline, and required action, cross-reference related case memos in @Google Drive, and prepare @Google Calendar deadline entries plus 5-day internal review alerts.",
        "vars": {
          "keyword": "filing deadline OR court notice OR hearing"
        },
        "simSteps": [
          "Scans last 24h Gmail & PDF notices",
          "Extracts case #, due date & action",
          "Drafts Calendar deadline + 5-day buffer"
        ],
        "simOutput": "Deadlines Detected:\n• Motion Response Due: 14 days out\n• Internal Draft Review: 5 days prior\n• Case memo linked from Drive"
      },
      {
        "id": "lg-auto-docket",
        "mode": "auto",
        "trigger": "Weekly · Mon 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Monday Hearing & Matter Preparation Digest",
        "timeSaved": "30 min/week",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Compiles this week's hearings, depositions, and client meetings alongside the latest counsel emails and Drive briefs.",
        "template": "Every Monday at 7:30 AM, list all hearings, depositions, and deadlines for the next 7 days on @Google Calendar, summarize new opposing-counsel emails from the past 7 days in @Gmail about {keyword}, and link the latest briefs or pleadings in @Google Drive.",
        "vars": {
          "keyword": "hearing OR deposition OR counsel"
        },
        "simSteps": [
          "Pulls 7-day docket from Calendar",
          "Summarizes opposing-counsel emails",
          "Links latest Drive briefs"
        ],
        "simOutput": "Weekly Legal Digest:\n• 3 hearings scheduled next 7 days\n• 2 unread counsel replies summarized\n• Latest signed briefs linked"
      },
      {
        "id": "lg-auto-unanswered",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Client & Counsel Thread Radar",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags active client or opposing-counsel threads waiting 3+ days for a response and pairs them with next week's open consultation slots.",
        "template": "Every Friday at 3:30 PM, review @Gmail from the past 7 days for client or counsel threads matching {keyword} with no reply from me in 3+ days. Rank by risk/urgency and suggest 3 open slots on @Google Calendar for the next 7 days.",
        "vars": {
          "keyword": "client matter OR counsel"
        },
        "simSteps": [
          "Finds unanswered threads (3+ days)",
          "Ranks by legal risk",
          "Matches open Calendar slots"
        ],
        "simOutput": "Pending Legal Replies:\n• 2 client matters waiting 4+ days\n• Slots: Mon 10:00, Tue 14:30, Thu 11:00"
      },
      {
        "id": "lg-auto-contracts",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Contract Renewal & Termination Notice Audit",
        "timeSaved": "25 min/biweekly",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Checks active agreements in Drive and recent vendor/client emails for renewal or opt-out notice windows in the next 60 days.",
        "template": "Every two weeks on Monday at 8:30 AM, scan @Google Drive agreements updated or referenced recently and @Gmail notices from the past 14 days mentioning {keyword}. List any renewal, auto-renew, or termination notice deadline within the next 60 days and propose @Google Calendar alert dates.",
        "vars": {
          "keyword": "renewal OR termination notice OR auto-renew"
        },
        "simSteps": [
          "Checks Drive contracts & 14d Gmail",
          "Extracts 60-day notice windows",
          "Prepares Calendar alert entries"
        ],
        "simOutput": "Notice Windows (Next 60 Days):\n• Vendor MSA opt-out closes in 19 days\n• Client retainer renewal in 44 days"
      },
      {
        "id": "lg-auto-intake",
        "mode": "auto",
        "trigger": "Weekdays · 5:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Daily New-Client Intake & Conflict Check Summary",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Summarizes new inquiry emails received in the last 24 hours, flags potential party names for conflict checks, and links your engagement template.",
        "template": "Every weekday at 5:00 PM, summarize new inquiry emails received in @Gmail during the last 24 hours matching {keyword}. List sender, opposing/related parties mentioned for conflict screening, key facts, and link our engagement letter template from @Google Drive. Note any upcoming consultations on @Google Calendar.",
        "vars": {
          "keyword": "consultation OR new inquiry OR representation"
        },
        "simSteps": [
          "Reads last 24h intake emails",
          "Extracts party names for conflict check",
          "Links engagement template & consults"
        ],
        "simOutput": "Daily Intake Summary:\n• 2 new inquiries logged\n• 4 party names extracted for conflict screen\n• Engagement template ready"
      },
      {
        "id": "lg-auto-evidence",
        "mode": "auto",
        "trigger": "Weekly · Wed 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Discovery & Attachment Inventory",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Produces an inventory of all PDF, Doc, and spreadsheet attachments received over the past 7 days so nothing gets missed before filing.",
        "template": "Every Wednesday at 8:00 AM, list all @Gmail messages with document attachments received in the past 7 days regarding {keyword}. Group by sender/matter with filename, date received, and key topic, and flag any items that still do not appear in the related @Google Drive matter summary.",
        "vars": {
          "keyword": "discovery OR exhibit OR attachment"
        },
        "simSteps": [
          "Audits past 7 days of Gmail attachments",
          "Groups by matter & sender",
          "Cross-checks Drive matter logs"
        ],
        "simOutput": "Discovery Inventory:\n• 9 attachments received across 3 matters\n• 2 exhibits not yet noted in Drive log"
      },
      {
        "id": "lg-auto-billing",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Matter Activity & Billing Prep",
        "timeSaved": "30 min/month",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reconstructs your client touchpoints across meetings, emails, and edited documents over the past 30 days to support accurate time entry.",
        "template": "On the 1st business day of each month at 9:00 AM, review my @Google Calendar meetings, @Gmail threads, and @Google Drive documents modified in the past 30 days matching {keyword}. Group billable touchpoints by client/matter with dates and concise descriptions so I can finalize invoices.",
        "vars": {
          "keyword": "client OR matter"
        },
        "simSteps": [
          "Aggregates 30d Calendar, Gmail & Drive",
          "Groups activity by matter",
          "Outputs billing prep sheet"
        ],
        "simOutput": "Monthly Billing Prep:\n• 6 active matters reconstructed\n• 24 meetings & 18 document reviews listed"
      },
      {
        "id": "lg-auto-compliance",
        "mode": "auto",
        "trigger": "Monthly · 15th 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Regulatory & Bar-Requirement Watch",
        "timeSaved": "20 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Scans regulatory bulletins, bar association updates, and CLE notices from the past 30 days for deadlines or rule changes.",
        "template": "On the 15th of every month at 8:30 AM, scan @Gmail from the past 30 days and compliance checklists in @Google Drive for {keyword} (bar updates, CLE credits, regulatory circulars). Summarize actionable changes and propose @Google Calendar dates for any compliance deadlines in the next 90 days.",
        "vars": {
          "keyword": "CLE OR compliance OR regulatory update"
        },
        "simSteps": [
          "Scans 30d bulletins & Drive checklists",
          "Summarizes rule changes",
          "Flags next 90-day deadlines"
        ],
        "simOutput": "Compliance Watch:\n• 1 CLE requirement due in 54 days\n• 2 rule updates summarized"
      },
      {
        "id": "lg-auto-redlines",
        "mode": "auto",
        "trigger": "Weekly · Thu 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Open Redlines & Pending Signature Tracker",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Tracks contract drafts and signature requests still awaiting opposing counsel or client approval from the past 14 days.",
        "template": "Every Thursday at 9:00 AM, check @Gmail from the past 14 days and active draft agreements in @Google Drive for {keyword}. List each document awaiting redlines, counterparty comments, or signature, with days elapsed since last activity.",
        "vars": {
          "keyword": "redline OR signature OR draft agreement"
        },
        "simSteps": [
          "Scans 14d Gmail & Drive drafts",
          "Calculates days since last touch",
          "Builds signature chase list"
        ],
        "simOutput": "Open Redlines:\n• NDA v3 waiting 6 days on counterparty\n• SOW addendum awaiting client signature"
      },
      {
        "id": "lg-auto-retainer",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Matter Status & Retainer Review",
        "timeSaved": "35 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews active legal matters, retainer agreements, and last 90 days of correspondence to flag stalled matters or upcoming expirations.",
        "template": "On the 1st Monday of each quarter at 8:00 AM, review @Google Drive retainer agreements, @Gmail threads from the past 90 days, and upcoming milestones on @Google Calendar for {keyword}. Highlight stalled matters, retainer renewal dates in the next 90 days, and recommended client check-ins.",
        "vars": {
          "keyword": "retainer OR active matter"
        },
        "simSteps": [
          "Audits 90d correspondence & Drive retainers",
          "Identifies stalled matters",
          "Lists next-quarter renewals"
        ],
        "simOutput": "Quarterly Legal Review:\n• 4 retainers up for renewal next quarter\n• 2 matters flagged with no update in 30+ days"
      },
      {
        "id": "lg-man-clause",
        "mode": "manual",
        "title": "Contract Clause & Redline Check",
        "timeSaved": "20 min",
        "apps": [
          "drive"
        ],
        "summary": "Run anytime you need to extract term, renewal window, termination notice, liability cap, governing law, and unusual clauses from a contract in Drive.",
        "template": "Find the most recent agreement regarding {keyword} in @Google Drive and extract the term, renewal window, termination notice period, liability cap, governing law, and unusual clauses.",
        "vars": {
          "keyword": "master services agreement"
        },
        "simSteps": [
          "Locating latest PDF/Doc in Drive",
          "Extracting core risk & date clauses",
          "Formatting review summary"
        ],
        "simOutput": "Clause Highlights:\n• Term: 24 months (60-day renewal notice)\n• Liability Cap: 12 months fees\n• Flagged: Mutual exclusivity wording in Sec. 8.2"
      },
      {
        "id": "lg-man-recap",
        "mode": "manual",
        "title": "Case Email Timeline Recap",
        "timeSaved": "15 min",
        "apps": [
          "gmail"
        ],
        "summary": "Turn a long back-and-forth thread into a chronological memo separating agreed terms from open questions.",
        "template": "@Gmail summarize all emails exchanged about {keyword} over {timeframe} chronologically, separating agreed items, open questions, and items awaiting client sign-off.",
        "vars": {
          "keyword": "settlement offer",
          "timeframe": "this month"
        },
        "simSteps": [
          "Ordering thread chronologically",
          "Separating agreed vs. open items",
          "Listing client sign-offs"
        ],
        "simOutput": "Chronological Recap:\n• 3 settlement terms agreed\n• 2 redlines pending opposing counsel"
      },
      {
        "id": "lg-man-intake",
        "mode": "manual",
        "title": "New Client Consultation Prep",
        "timeSaved": "15 min",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Pull initial inquiry notes and your engagement letter template right before a specific intake meeting.",
        "template": "Find my next consultation on @Google Calendar about {keyword}. Read the intake notes in @Gmail and pull our engagement letter template from @Google Drive.",
        "vars": {
          "keyword": "new client consultation"
        },
        "simSteps": [
          "Finding consultation on Calendar",
          "Summarizing intake email in Gmail",
          "Locating template in Drive"
        ],
        "simOutput": "Consultation Brief:\n• Key facts & timeline from prospect email\n• Engagement letter template ready in Drive"
      },
      {
        "id": "lg-man-discovery",
        "mode": "manual",
        "title": "Evidence & Exhibit Cross-Reference Pack",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compiles all emails and Drive files tied to a matter into a clean chronological exhibit index.",
        "template": "Search @Gmail and @Google Drive for all correspondence and documents related to {matter}. Build a chronological index with date, sender/author, document title, and 1-line relevance note.",
        "vars": {
          "matter": "Acme v. Northstar"
        },
        "simSteps": [
          "Scans matter emails in Gmail",
          "Finds exhibits in Drive",
          "Builds chronological index"
        ],
        "simOutput": "Exhibit Index Ready:\n• 9 emails & 6 Drive exhibits sorted chronologically\n• Key gaps flagged for review"
      },
      {
        "id": "lg-man-client-update",
        "mode": "manual",
        "title": "Plain-English Client Status Update",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Translates recent filings, emails, and upcoming hearings into a clear, reassuring client update email.",
        "template": "Review recent @Gmail threads, latest notes in @Google Drive, and upcoming @Google Calendar hearings for {client_matter}. Draft a clear, plain-English client update covering current status, next milestone, and anything needed from the client.",
        "vars": {
          "client_matter": "Smith Estate / Case #402"
        },
        "simSteps": [
          "Reviews recent case emails & notes",
          "Checks upcoming hearings",
          "Drafts plain-English client update"
        ],
        "simOutput": "Client Update Drafted:\n• Current status in 3 clear bullets\n• Next hearing date & 1 client action item"
      }
    ],
    "pt": [
      {
        "id": "lg-auto-deadlines",
        "mode": "auto",
        "trigger": "Dias úteis · 07h45",
        "autoKind": "Ação Agendada",
        "title": "Scanner Diário de Prazos e Intimações",
        "timeSaved": "20 min/dia",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Toda manhã útil, verifica intimações, e-mails da parte contrária e anexos PDF das últimas 24 horas para extrair prazos e preparar alertas na Agenda.",
        "template": "Todo dia útil às 7h45, verifique mensagens e anexos PDF no @Gmail das últimas 24 horas sobre {keyword} (intimações, despachos, prazos processuais). Extraia número do processo, prazo fatal e providência, cruze com resumos no @Google Drive e prepare eventos no @Google Calendar com alerta interno 5 dias antes.",
        "vars": {
          "keyword": "intimação OR prazo OR audiência"
        },
        "simSteps": [
          "Varre Gmail e PDFs das últimas 24h",
          "Extrai processo, prazo e ação",
          "Prepara prazo + alerta 5 dias antes"
        ],
        "simOutput": "Prazos Detectados:\n• Manifestação fatal em 14 dias\n• Revisão interna sugerida 5 dias antes\n• Petição vinculada no Drive"
      },
      {
        "id": "lg-auto-docket",
        "mode": "auto",
        "trigger": "Semanal · Seg 07h30",
        "autoKind": "Ação Agendada",
        "title": "Pauta Semanal de Audiências e Processos",
        "timeSaved": "30 min/sem",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reúne audiências e prazos dos próximos 7 dias com e-mails recentes da parte contrária e as peças mais atuais no Drive.",
        "template": "Toda segunda-feira às 7h30, liste todas as audiências, reuniões e prazos dos próximos 7 dias no @Google Calendar, resuma e-mails recentes dos últimos 7 dias no @Gmail sobre {keyword} e vincule as últimas peças ou pareceres no @Google Drive.",
        "vars": {
          "keyword": "audiência OR despacho OR patrono"
        },
        "simSteps": [
          "Lista pauta de 7 dias na Agenda",
          "Resume e-mails dos últimos 7 dias",
          "Vincula peças recentes no Drive"
        ],
        "simOutput": "Briefing Jurídico Semanal:\n• 3 audiências nos próximos 7 dias\n• 2 respostas da parte contrária resumidas"
      },
      {
        "id": "lg-auto-unanswered",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Clientes e Patronos Sem Resposta",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Destaca conversas de clientes ou advogados aguardando resposta há 3+ dias e sugere horários livres na próxima semana.",
        "template": "Toda sexta-feira às 15h30, revise no @Gmail conversas dos últimos 7 dias sobre {keyword} sem resposta minha há 3+ dias. Ordene por risco/urgência e sugira 3 horários livres no @Google Calendar nos próximos 7 dias.",
        "vars": {
          "keyword": "cliente processo OR advogado"
        },
        "simSteps": [
          "Busca conversas sem retorno (3+ dias)",
          "Ordena por risco",
          "Sugere horários livres"
        ],
        "simOutput": "Retornos Pendentes:\n• 2 clientes aguardando há 4+ dias\n• Horários: Seg 10h, Ter 14h30, Qui 11h"
      },
      {
        "id": "lg-auto-contracts",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Auditoria de Renovações e Avisos Prévios",
        "timeSaved": "25 min/quinz",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Confere contratos no Drive e avisos no Gmail buscando janelas de renovação automática ou rescisão nos próximos 60 dias.",
        "template": "A cada duas semanas na segunda-feira às 8h30, analise contratos no @Google Drive e avisos no @Gmail dos últimos 14 dias mencionando {keyword}. Liste prazos de renovação ou denúncia nos próximos 60 dias e sugira alertas no @Google Calendar.",
        "vars": {
          "keyword": "renovação OR aviso prévio OR rescisão"
        },
        "simSteps": [
          "Confere contratos no Drive e 14d Gmail",
          "Extrai janelas de 60 dias",
          "Prepara alertas na Agenda"
        ],
        "simOutput": "Janelas de Aviso (60 dias):\n• Rescisão de fornecedor fecha em 19 dias\n• Renovação de honorários em 44 dias"
      },
      {
        "id": "lg-auto-intake",
        "mode": "auto",
        "trigger": "Dias úteis · 17h00",
        "autoKind": "Ação Agendada",
        "title": "Triagem Diária de Novos Clientes e Conflitos",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Resume consultas recebidas nas últimas 24 horas, extrai nomes de partes para checagem de conflito e vincula seu modelo de contrato.",
        "template": "Todo dia útil às 17h00, resuma novos e-mails de consulta recebidos no @Gmail nas últimas 24 horas sobre {keyword}. Liste remetente, partes mencionadas para checagem de conflito, resumo fático e o link do modelo de honorários no @Google Drive. Note consultas futuras no @Google Calendar.",
        "vars": {
          "keyword": "consulta OR novo caso OR contratação"
        },
        "simSteps": [
          "Lê e-mails de triagem (24h)",
          "Lista partes para checagem de conflito",
          "Vincula modelo de honorários"
        ],
        "simOutput": "Triagem do Dia:\n• 2 novas consultas registradas\n• 4 nomes extraídos para conflito"
      },
      {
        "id": "lg-auto-evidence",
        "mode": "auto",
        "trigger": "Semanal · Qua 08h00",
        "autoKind": "Ação Agendada",
        "title": "Inventário Semanal de Documentos e Anexos",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Lista todos os PDFs e planilhas recebidos por e-mail nos últimos 7 dias e aponta o que ainda não consta no resumo do Drive.",
        "template": "Toda quarta-feira às 8h00, liste todos os e-mails no @Gmail com anexos recebidos nos últimos 7 dias sobre {keyword}. Agrupe por caso/remetente com nome do arquivo, data e assunto, e indique itens ainda ausentes no controle do @Google Drive.",
        "vars": {
          "keyword": "prova OR anexo OR documento"
        },
        "simSteps": [
          "Audita anexos dos últimos 7 dias",
          "Agrupa por processo/remetente",
          "Compara com registro no Drive"
        ],
        "simOutput": "Inventário Semanal:\n• 9 anexos em 3 processos\n• 2 documentos pendentes no índice do Drive"
      },
      {
        "id": "lg-auto-billing",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Mensal de Atividades e Honorários",
        "timeSaved": "30 min/mês",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reconstitui reuniões, e-mails e revisões de documentos dos últimos 30 dias agrupados por cliente para fechar honorários.",
        "template": "No 1º dia útil de cada mês às 9h00, revise reuniões no @Google Calendar, threads no @Gmail e arquivos editados no @Google Drive nos últimos 30 dias sobre {keyword}. Agrupe as atividades por cliente/caso com datas e descrições curtas para conferência de faturamento.",
        "vars": {
          "keyword": "cliente OR processo"
        },
        "simSteps": [
          "Consolida 30 dias de Agenda, Gmail e Drive",
          "Agrupa por cliente/caso",
          "Prepara base de faturamento"
        ],
        "simOutput": "Base de Faturamento:\n• 6 casos ativos consolidados\n• 24 reuniões e 18 revisões listadas"
      },
      {
        "id": "lg-auto-compliance",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Monitor Mensal de Normas e Obrigações",
        "timeSaved": "20 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Varre boletins regulatórios, comunicados da OAB e prazos de conformidade dos últimos 30 dias.",
        "template": "No dia 15 de cada mês às 8h30, verifique no @Gmail dos últimos 30 dias e em checklists no @Google Drive informações sobre {keyword} (atualizações normativas, OAB, compliance). Resuma mudanças relevantes e sugira datas no @Google Calendar para prazos nos próximos 90 dias.",
        "vars": {
          "keyword": "OAB OR resolução OR compliance"
        },
        "simSteps": [
          "Varre boletins de 30 dias",
          "Resume alterações normativas",
          "Aponta prazos em 90 dias"
        ],
        "simOutput": "Monitor Normativo:\n• 1 obrigação vence em 54 dias\n• 2 alterações resumidas"
      },
      {
        "id": "lg-auto-redlines",
        "mode": "auto",
        "trigger": "Semanal · Qui 09h00",
        "autoKind": "Ação Agendada",
        "title": "Controle de Minutas e Assinaturas Pendentes",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Acompanha minutas e contratos aguardando retorno, ajustes ou assinatura nos últimos 14 dias.",
        "template": "Toda quinta-feira às 9h00, verifique no @Gmail dos últimos 14 dias e minutas ativas no @Google Drive sobre {keyword}. Liste cada documento aguardando revisão, contraproposta ou assinatura, indicando quantos dias se passaram sem movimento.",
        "vars": {
          "keyword": "minuta OR assinatura OR contrato"
        },
        "simSteps": [
          "Checa Gmail (14d) e minutas no Drive",
          "Conta dias sem atualização",
          "Gera lista de cobrança"
        ],
        "simOutput": "Minutas em Aberto:\n• NDA v3 parado há 6 dias\n• Aditivo aguardando assinatura"
      },
      {
        "id": "lg-auto-retainer",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Carteira e Contratos",
        "timeSaved": "35 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Analisa contratos ativos, histórico dos últimos 90 dias e marcos futuros para apontar casos parados ou renovações.",
        "template": "Na 1ª segunda-feira de cada trimestre às 8h00, revise contratos no @Google Drive, conversas do @Gmail dos últimos 90 dias e marcos no @Google Calendar sobre {keyword}. Destaque casos sem movimento há 30+ dias, renovações nos próximos 90 dias e check-ins recomendados.",
        "vars": {
          "keyword": "contrato OR carteira ativa"
        },
        "simSteps": [
          "Audita 90 dias de histórico e contratos",
          "Aponta casos parados",
          "Lista renovações do trimestre"
        ],
        "simOutput": "Revisão Trimestral:\n• 4 contratos vencem no próximo trimestre\n• 2 casos sem atualização há 30+ dias"
      },
      {
        "id": "lg-man-clause",
        "mode": "manual",
        "title": "Revisão Rápida de Cláusulas Contratuais",
        "timeSaved": "20 min",
        "apps": [
          "drive"
        ],
        "summary": "Execute quando precisar extrair vigência, aviso prévio, multa, foro e riscos de um contrato específico no Drive.",
        "template": "Encontre o contrato mais recente sobre {keyword} no @Google Drive e extraia: vigência, renovação automática, prazo de rescisão, multa, foro e cláusulas de atenção.",
        "vars": {
          "keyword": "contrato de prestação de serviços"
        },
        "simSteps": [
          "Localizando versão mais recente no Drive",
          "Extraindo cláusulas principais",
          "Gerando resumo de revisão"
        ],
        "simOutput": "Resumo Contratual:\n• Vigência: 24 meses (aviso de 60 dias)\n• Multa rescisória e foro extraídos\n• Atenção na cláusula 8.2"
      },
      {
        "id": "lg-man-recap",
        "mode": "manual",
        "title": "Linha do Tempo de E-mails do Caso",
        "timeSaved": "15 min",
        "apps": [
          "gmail"
        ],
        "summary": "Organize uma longa troca de e-mails separando acordos fechados e pendências.",
        "template": "@Gmail resuma em ordem cronológica os e-mails sobre {keyword} em {timeframe}, separando itens acordados, dúvidas em aberto e aprovações do cliente.",
        "vars": {
          "keyword": "acordo extrajudicial",
          "timeframe": "este mês"
        },
        "simSteps": [
          "Ordenando mensagens",
          "Separando acordos e pendências",
          "Listando próximos passos"
        ],
        "simOutput": "Resumo Cronológico:\n• 3 condições acordadas\n• 2 pontos aguardando resposta"
      },
      {
        "id": "lg-man-intake",
        "mode": "manual",
        "title": "Preparação para Atendimento Inicial",
        "timeSaved": "15 min",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reúna o relato inicial do cliente e sua minuta de honorários antes da primeira consulta.",
        "template": "Encontre minha próxima consulta no @Google Calendar sobre {keyword}. Resuma o e-mail inicial no @Gmail e localize o modelo de honorários no @Google Drive.",
        "vars": {
          "keyword": "consulta novo cliente"
        },
        "simSteps": [
          "Buscando consulta na Agenda",
          "Resumindo relato no Gmail",
          "Localizando minuta no Drive"
        ],
        "simOutput": "Preparação:\n• Resumo dos fatos enviado pelo cliente\n• Minuta de honorários pronta no Drive"
      },
      {
        "id": "lg-man-discovery",
        "mode": "manual",
        "title": "Dossiê Cronológico de Provas e Documentos",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Reúne e-mails e arquivos do Drive ligados a um processo em um índice cronológico pronto para revisão.",
        "template": "Pesquise no @Gmail e no @Google Drive todas as mensagens e documentos ligados a {matter}. Monte um índice cronológico com data, remetente/autor, título do arquivo e 1 linha de relevância.",
        "vars": {
          "matter": "Processo Silva vs. Construtora"
        },
        "simSteps": [
          "Busca e-mails do caso no Gmail",
          "Localiza peças e provas no Drive",
          "Organiza índice cronológico"
        ],
        "simOutput": "Índice de Provas Pronto:\n• 9 e-mails e 6 documentos em ordem cronológica\n• Lacunas sinalizadas para revisão"
      },
      {
        "id": "lg-man-client-update",
        "mode": "manual",
        "title": "Atualização Clara de Andamento para Cliente",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Traduz movimentações, e-mails e audiências futuras em um e-mail claro e sem juridiquês para o cliente.",
        "template": "Revise os e-mails recentes no @Gmail, notas no @Google Drive e audiências no @Google Calendar referentes a {client_matter}. Redija uma atualização clara e acessível para o cliente com status atual, próximo marco e pendências.",
        "vars": {
          "client_matter": "Inventário Oliveira / Proc. 402"
        },
        "simSteps": [
          "Revê movimentações no Gmail e Drive",
          "Confere próximas audiências",
          "Redige atualização sem juridiquês"
        ],
        "simOutput": "Atualização Pronta:\n• Resumo claro em 3 tópicos\n• Próxima audiência e 1 documento solicitado"
      }
    ]
  },
  "healthcare": {
    "en": [
      {
        "id": "hc-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 7:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Clinic Schedule & Intake Readiness",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Every weekday morning, reviews today's clinic appointments, flags new cancellation or prep emails from the last 24 hours, and links relevant protocol docs.",
        "template": "Every weekday at 7:00 AM, review today's @Google Calendar schedule, check @Gmail from the last 24 hours for appointment changes, cancellations, or {keyword}, and link matching clinic protocols from @Google Drive. Exclude unnecessary personal identifiers.",
        "vars": {
          "keyword": "reschedule OR cancellation OR intake"
        },
        "simSteps": [
          "Pulls today's clinic Calendar",
          "Checks 24h Gmail for changes",
          "Links active Drive protocols"
        ],
        "simOutput": "Daily Clinic Brief:\n• 12 appointments scheduled today\n• 1 reschedule email flagged\n• Protocol checklist linked"
      },
      {
        "id": "hc-auto-labs",
        "mode": "auto",
        "trigger": "Weekdays · 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Pending Lab Notices & Follow-Up Tracker",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Checks the last 24 hours of administrative lab/imaging notifications and flags follow-up slots needed on the schedule.",
        "template": "Every weekday at 8:30 AM, scan @Gmail from the last 24 hours for administrative notices matching {keyword} (results ready, referral confirmations, imaging schedules) and list follow-up dates to verify or block on @Google Calendar.",
        "vars": {
          "keyword": "results ready OR referral OR lab notice"
        },
        "simSteps": [
          "Scans last 24h Gmail notices",
          "Extracts pending follow-up dates",
          "Suggests Calendar review blocks"
        ],
        "simOutput": "Admin Notices (24h):\n• 3 result-ready notices flagged\n• 2 referral confirmations need Calendar blocks"
      },
      {
        "id": "hc-auto-supplies",
        "mode": "auto",
        "trigger": "Weekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Medical Supply & Vendor Invoice Check",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Scans supplier emails, PDF invoices, and reorder spreadsheets from the past 7 days for low-stock notices and payment deadlines.",
        "template": "Every Monday at 8:00 AM, review @Gmail supplier messages and PDF invoices from the past 7 days about {keyword}, cross-check the supply sheet in @Google Drive, and prepare @Google Calendar reminders for payment due dates and reorder deadlines.",
        "vars": {
          "keyword": "supply order OR invoice OR backorder"
        },
        "simSteps": [
          "Checks 7d supplier emails & PDFs",
          "Cross-checks Drive inventory sheet",
          "Drafts Calendar payment reminders"
        ],
        "simOutput": "Supply & Invoice Check:\n• 1 backorder notice (ETA 6 days)\n• 2 supplier invoices due within 10 days"
      },
      {
        "id": "hc-auto-cancellations",
        "mode": "auto",
        "trigger": "Weekly · Thu 4:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Next-Week Open Slots & Waitlist Summary",
        "timeSaved": "15 min/week",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Identifies open appointment blocks in the next 7 days and matches them with pending scheduling inquiries in Gmail.",
        "template": "Every Thursday at 4:30 PM, check @Google Calendar for open clinic slots in the next 7 days and scan @Gmail from the past 7 days for scheduling requests or {keyword}. List open windows alongside priority outreach notes.",
        "vars": {
          "keyword": "waitlist OR appointment request"
        },
        "simSteps": [
          "Maps free slots next 7 days",
          "Matches pending Gmail requests",
          "Builds call-back list"
        ],
        "simOutput": "Open Slot Match:\n• 5 open slots next week\n• 4 scheduling inquiries ready to book"
      },
      {
        "id": "hc-auto-creds",
        "mode": "auto",
        "trigger": "Monthly · 1st 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Credential, License & Insurance Renewal Watch",
        "timeSaved": "20 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Audits clinician licenses, malpractice policies, and clinic certifications for expiration dates within the next 90 days.",
        "template": "On the 1st of every month at 8:30 AM, check @Google Drive compliance files and @Gmail notices from the past 30 days mentioning {keyword}. List any license, insurance, or certification expiring in the next 90 days and draft @Google Calendar reminders 30 days prior.",
        "vars": {
          "keyword": "license OR certification OR malpractice"
        },
        "simSteps": [
          "Audits Drive compliance docs & 30d Gmail",
          "Flags expirations within 90 days",
          "Drafts 30-day advance reminders"
        ],
        "simOutput": "Credential Watch:\n• 1 BLS certification due in 48 days\n• Clinic liability policy renews in 71 days"
      },
      {
        "id": "hc-auto-billing",
        "mode": "auto",
        "trigger": "Biweekly · Fri 3:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Biweekly Insurance & Claim Follow-Up Digest",
        "timeSaved": "20 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Summarizes payer correspondence, claim denials, and reimbursement notices from the past 14 days so nothing ages out.",
        "template": "Every two weeks on Friday at 3:00 PM, summarize @Gmail messages from the past 14 days about {keyword} (claim denials, prior authorizations, payer notices) and compare against the billing tracker in @Google Drive. Flag overdue appeals.",
        "vars": {
          "keyword": "claim OR prior authorization OR denial"
        },
        "simSteps": [
          "Scans 14d payer correspondence",
          "Cross-checks Drive billing log",
          "Flags appeals needing action"
        ],
        "simOutput": "Claim Follow-Up:\n• 2 prior-auth approvals logged\n• 1 claim requiring resubmission within 12 days"
      },
      {
        "id": "hc-auto-staff",
        "mode": "auto",
        "trigger": "Weekly · Wed 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Staff Shift Changes & Time-Off Summary",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Collects staff PTO requests, shift-swap emails, and coverage notes from the past 7 days against the upcoming schedule.",
        "template": "Every Wednesday at 8:00 AM, check @Gmail from the past 7 days for staff requests matching {keyword} and compare them with @Google Calendar coverage for the next 14 days. Flag any understaffed shifts.",
        "vars": {
          "keyword": "time off OR shift swap OR coverage"
        },
        "simSteps": [
          "Reads 7d staff emails",
          "Checks next 14d Calendar coverage",
          "Flags uncovered shifts"
        ],
        "simOutput": "Coverage Check:\n• 2 approved swaps noted\n• Next Thursday PM flagged for backup coverage"
      },
      {
        "id": "hc-auto-equipment",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Equipment Maintenance & Calibration Check",
        "timeSaved": "15 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Tracks calibration dates, service visits, and equipment warranty notices due in the next 60 days.",
        "template": "On the 15th of every month at 9:00 AM, review maintenance logs in @Google Drive and vendor service emails from the past 30 days in @Gmail about {keyword}. List equipment due for calibration or preventive service in the next 60 days and propose @Google Calendar booking dates.",
        "vars": {
          "keyword": "calibration OR maintenance OR inspection"
        },
        "simSteps": [
          "Checks Drive equipment logs",
          "Reviews 30d service emails",
          "Proposes service dates"
        ],
        "simOutput": "Equipment Schedule:\n• Autoclave inspection due in 27 days\n• HVAC filter service confirmed"
      },
      {
        "id": "hc-auto-sops",
        "mode": "auto",
        "trigger": "Monthly · 25th 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly SOP & Policy Update Digest",
        "timeSaved": "15 min/month",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Finds clinic SOPs, memos, and safety protocols updated in the past 30 days so the team stays aligned.",
        "template": "On the 25th of every month at 10:00 AM, list @Google Drive policy documents modified in the past 30 days and related admin emails in @Gmail about {keyword}. Summarize key changes in a short team-huddle briefing.",
        "vars": {
          "keyword": "SOP OR protocol OR policy update"
        },
        "simSteps": [
          "Finds updated Drive SOPs (30d)",
          "Matches internal memo threads",
          "Creates huddle summary"
        ],
        "simOutput": "Monthly Policy Brief:\n• 2 SOPs updated this month\n• 5-bullet team huddle summary ready"
      },
      {
        "id": "hc-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Clinic Operations & Vendor Review",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Pulls past 90 days of vendor contracts, supply trends, and training schedules into a quarterly clinic review.",
        "template": "On the 1st Monday of each quarter at 8:30 AM, review @Google Drive vendor agreements and checklists, @Gmail threads from the past 90 days about {keyword}, and upcoming training dates on @Google Calendar. Highlight renewals and top 3 operational fixes.",
        "vars": {
          "keyword": "vendor OR training OR clinic operations"
        },
        "simSteps": [
          "Audits 90d vendor & ops notes",
          "Checks upcoming training on Calendar",
          "Lists top 3 action items"
        ],
        "simOutput": "Quarterly Clinic Review:\n• 2 service contracts up for renegotiation\n• Staff refresher due next month"
      },
      {
        "id": "hc-man-followup",
        "mode": "manual",
        "title": "Schedule Follow-Up from Email",
        "timeSaved": "10 min",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Turn a one-off referral or confirmation email directly into a Calendar event.",
        "template": "Check @Gmail for the latest email about {keyword} and add the agreed follow-up appointment to @Google Calendar with key notes.",
        "vars": {
          "keyword": "referral appointment"
        },
        "simSteps": [
          "Finds matching Gmail thread",
          "Extracts date & notes",
          "Prepares Calendar event"
        ],
        "simOutput": "Proposed Event: Referral Follow-Up (Tue 11:00 AM)"
      },
      {
        "id": "hc-man-sop",
        "mode": "manual",
        "title": "Summarize SOP & Staff Updates",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compare a specific procedure document in Drive against recent staff questions in Gmail.",
        "template": "Summarize the latest document about {keyword} in @Google Drive in 5 bullets, and check @Gmail for team questions sent this month.",
        "vars": {
          "keyword": "sanitization SOP"
        },
        "simSteps": [
          "Reads SOP in Drive",
          "Checks staff emails in Gmail",
          "Lists 5 key updates"
        ],
        "simOutput": "5 Key SOP Updates summarized with source links."
      },
      {
        "id": "hc-man-referral",
        "mode": "manual",
        "title": "Draft Specialist Referral Letter",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Uses your clinic referral template in Drive to draft a structured specialist referral letter (de-identified or ready for EHR).",
        "template": "Locate my referral letter template in @Google Drive matching {template_name} and draft a concise specialist referral to {specialty} covering reason for referral, relevant history placeholders, and requested evaluation. Keep it structured and ready for final review.",
        "vars": {
          "template_name": "Referral Template",
          "specialty": "Cardiology"
        },
        "simSteps": [
          "Finds clinic template in Drive",
          "Structures referral sections",
          "Prepares review-ready draft"
        ],
        "simOutput": "Referral Draft Ready:\n• Structured Reason, History & Requested Workup\n• Ready for clinician sign-off"
      },
      {
        "id": "hc-man-patient-handout",
        "mode": "manual",
        "title": "Patient-Friendly Post-Visit Instructions",
        "timeSaved": "12 min",
        "apps": [
          "drive"
        ],
        "summary": "Converts dense clinical guidelines in Drive into an easy-to-read patient care sheet with warning signs.",
        "template": "Read the clinical protocol in @Google Drive matching {protocol} and rewrite it as a warm, 6th-grade reading level patient handout with: daily care steps, what is normal, and when to call the clinic immediately.",
        "vars": {
          "protocol": "Post-Op Knee Care Protocol"
        },
        "simSteps": [
          "Reads clinical protocol in Drive",
          "Simplifies medical jargon",
          "Formats care steps & red flags"
        ],
        "simOutput": "Patient Care Sheet Ready:\n• Clear 4-step daily routine\n• Highlighted \"When to Call\" warning box"
      },
      {
        "id": "hc-man-cme",
        "mode": "manual",
        "title": "CME Credits & License Renewal Audit",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Finds CME certificates across Gmail and Drive and checks renewal deadlines on your Calendar.",
        "template": "Search @Gmail and @Google Drive for CME certificates, board renewal notices, or malpractice insurance docs matching {keyword}. Summarize total credits found, missing docs, and upcoming @Google Calendar renewal dates.",
        "vars": {
          "keyword": "CME OR license renewal OR certificate"
        },
        "simSteps": [
          "Finds CME certificates in Gmail & Drive",
          "Totals credit hours logged",
          "Checks Calendar renewal dates"
        ],
        "simOutput": "Credential Audit:\n• 24 CME credits located across 6 PDFs\n• Board renewal deadline in 45 days"
      }
    ],
    "pt": [
      {
        "id": "hc-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 07h00",
        "autoKind": "Ação Agendada",
        "title": "Agenda Diária da Clínica e Preparo",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Toda manhã útil, revisa as consultas do dia, aponta alterações recebidas nas últimas 24 horas e vincula protocolos do Drive.",
        "template": "Todo dia útil às 7h00, revise os compromissos de hoje no @Google Calendar, verifique o @Gmail das últimas 24 horas buscando remarcações, cancelamentos ou {keyword} e vincule protocolos correspondentes no @Google Drive. Omita dados pessoais desnecessários.",
        "vars": {
          "keyword": "remarcação OR cancelamento OR triagem"
        },
        "simSteps": [
          "Consulta agenda do dia",
          "Checa alterações (24h) no Gmail",
          "Vincula protocolos no Drive"
        ],
        "simOutput": "Resumo Diário:\n• 12 consultas agendadas hoje\n• 1 pedido de remarcação sinalizado"
      },
      {
        "id": "hc-auto-labs",
        "mode": "auto",
        "trigger": "Dias úteis · 08h30",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Avisos de Exames e Retornos",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Verifica avisos administrativos de laboratórios e encaminhamentos das últimas 24 horas e lista retornos a confirmar.",
        "template": "Todo dia útil às 8h30, verifique no @Gmail mensagens das últimas 24 horas sobre {keyword} (laudos prontos, autorizações, encaminhamentos) e liste datas de retorno para conferir ou reservar no @Google Calendar.",
        "vars": {
          "keyword": "laudo pronto OR encaminhamento OR exame"
        },
        "simSteps": [
          "Varre avisos administrativos (24h)",
          "Extrai retornos pendentes",
          "Sugere blocos na Agenda"
        ],
        "simOutput": "Avisos (24h):\n• 3 avisos de laudo pronto\n• 2 encaminhamentos aguardando agenda"
      },
      {
        "id": "hc-auto-supplies",
        "mode": "auto",
        "trigger": "Semanal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Checagem Semanal de Insumos e Faturas",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Analisa e-mails de fornecedores, notas fiscais e a planilha de estoque dos últimos 7 dias para evitar faltas e atrasos.",
        "template": "Toda segunda-feira às 8h00, revise e-mails e faturas PDF de fornecedores no @Gmail nos últimos 7 dias sobre {keyword}, compare com a planilha de estoque no @Google Drive e prepare lembretes de vencimento no @Google Calendar.",
        "vars": {
          "keyword": "insumo OR nota fiscal OR reposição"
        },
        "simSteps": [
          "Checa fornecedores e PDFs (7d)",
          "Cruza com estoque no Drive",
          "Prepara lembretes de pagamento"
        ],
        "simOutput": "Controle de Insumos:\n• 1 item em atraso de entrega (6 dias)\n• 2 faturas vencem nos próximos 10 dias"
      },
      {
        "id": "hc-auto-cancellations",
        "mode": "auto",
        "trigger": "Semanal · Qui 16h30",
        "autoKind": "Ação Agendada",
        "title": "Horários Livres e Lista de Espera",
        "timeSaved": "15 min/sem",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Mapeia horários vagos nos próximos 7 dias e cruza com pedidos de encaixe ou agendamento recebidos por e-mail.",
        "template": "Toda quinta-feira às 16h30, verifique horários vagos nos próximos 7 dias no @Google Calendar e pesquise pedidos de agendamento ou {keyword} no @Gmail dos últimos 7 dias. Liste as vagas junto dos contatos prioritários.",
        "vars": {
          "keyword": "lista de espera OR encaixe"
        },
        "simSteps": [
          "Mapeia vagas nos próximos 7 dias",
          "Cruza pedidos no Gmail",
          "Gera lista de retorno"
        ],
        "simOutput": "Horários Livres:\n• 5 horários vagos na próxima semana\n• 4 pedidos prontos para confirmar"
      },
      {
        "id": "hc-auto-creds",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Licenças, Registros e Seguros",
        "timeSaved": "20 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Confere licenças, alvarás e apólices de seguro com vencimento nos próximos 90 dias.",
        "template": "No dia 1º de cada mês às 8h30, confira arquivos de conformidade no @Google Drive e avisos no @Gmail dos últimos 30 dias sobre {keyword}. Liste registros, alvarás ou seguros que vencem nos próximos 90 dias e prepare lembretes no @Google Calendar 30 dias antes.",
        "vars": {
          "keyword": "alvará OR licença OR seguro"
        },
        "simSteps": [
          "Audita documentos de conformidade",
          "Filtra vencimentos em 90 dias",
          "Cria alertas com 30 dias"
        ],
        "simOutput": "Alerta de Licenças:\n• 1 certificação vence em 48 dias\n• Seguro da clínica renova em 71 dias"
      },
      {
        "id": "hc-auto-billing",
        "mode": "auto",
        "trigger": "Quinzenal · Sex 15h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo Quinzenal de Convênios e Glosas",
        "timeSaved": "20 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Resume retornos de operadoras, guias negadas e prazos de recurso dos últimos 14 dias.",
        "template": "A cada duas semanas na sexta-feira às 15h00, resuma mensagens no @Gmail dos últimos 14 dias sobre {keyword} (glosas, autorizações, repasses) e compare com o controle no @Google Drive. Destaque recursos perto do prazo.",
        "vars": {
          "keyword": "glosa OR autorização OR convênio"
        },
        "simSteps": [
          "Varre comunicados de 14 dias",
          "Cruza com controle no Drive",
          "Sinaliza recursos urgentes"
        ],
        "simOutput": "Convênios e Glosas:\n• 2 autorizações confirmadas\n• 1 recurso com prazo em 12 dias"
      },
      {
        "id": "hc-auto-staff",
        "mode": "auto",
        "trigger": "Semanal · Qua 08h00",
        "autoKind": "Ação Agendada",
        "title": "Controle Semanal de Escalas e Trocas",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Reúne pedidos de folga e trocas de plantão dos últimos 7 dias e compara com a cobertura dos próximos 14 dias.",
        "template": "Toda quarta-feira às 8h00, verifique pedidos da equipe no @Gmail dos últimos 7 dias sobre {keyword} e compare com a escala no @Google Calendar para os próximos 14 dias. Aponte horários sem cobertura.",
        "vars": {
          "keyword": "folga OR troca de plantão OR escala"
        },
        "simSteps": [
          "Lê pedidos dos últimos 7 dias",
          "Confere cobertura na Agenda (14d)",
          "Alarma turnos descobertos"
        ],
        "simOutput": "Escala da Equipe:\n• 2 trocas confirmadas\n• Quinta à tarde precisa de reforço"
      },
      {
        "id": "hc-auto-equipment",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Manutenção e Calibração de Equipamentos",
        "timeSaved": "15 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Monitora calibrações, revisões preventivas e garantias de equipamentos nos próximos 60 dias.",
        "template": "No dia 15 de cada mês às 9h00, revise registros no @Google Drive e e-mails técnicos do @Gmail dos últimos 30 dias sobre {keyword}. Liste equipamentos com revisão nos próximos 60 dias e sugira datas no @Google Calendar.",
        "vars": {
          "keyword": "calibração OR manutenção OR vistoria"
        },
        "simSteps": [
          "Checa registros no Drive",
          "Revisa e-mails técnicos (30d)",
          "Propõe datas de serviço"
        ],
        "simOutput": "Agenda Técnica:\n• Vistoria de equipamento em 27 dias\n• Manutenção de climatização confirmada"
      },
      {
        "id": "hc-auto-sops",
        "mode": "auto",
        "trigger": "Mensal · Dia 25 às 10h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo Mensal de Protocolos e SOPs",
        "timeSaved": "15 min/mês",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Identifica protocolos clínicos e normas internas alterados nos últimos 30 dias para alinhar a equipe.",
        "template": "No dia 25 de cada mês às 10h00, liste documentos de normas atualizados no @Google Drive nos últimos 30 dias e comunicados ligados no @Gmail sobre {keyword}. Resuma as mudanças em 5 tópicos para reunião rápida.",
        "vars": {
          "keyword": "protocolo OR SOP OR norma"
        },
        "simSteps": [
          "Localiza SOPs alterados (30d)",
          "Cruza comunicados internos",
          "Gera pauta rápida"
        ],
        "simOutput": "Atualização Mensal:\n• 2 protocolos atualizados\n• Resumo de 5 tópicos pronto"
      },
      {
        "id": "hc-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Operações da Clínica",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reúne contratos de fornecedores, histórico de 90 dias e treinamentos futuros em um panorama trimestral.",
        "template": "Na 1ª segunda-feira de cada trimestre às 8h30, revise contratos no @Google Drive, conversas do @Gmail dos últimos 90 dias sobre {keyword} e treinamentos futuros no @Google Calendar. Liste renovações e 3 melhorias prioritárias.",
        "vars": {
          "keyword": "fornecedor OR treinamento OR clínica"
        },
        "simSteps": [
          "Audita histórico de 90 dias",
          "Checa treinamentos futuros",
          "Define 3 melhorias"
        ],
        "simOutput": "Revisão Trimestral:\n• 2 contratos para renegociar\n• Reciclagem da equipe no próximo mês"
      },
      {
        "id": "hc-man-followup",
        "mode": "manual",
        "title": "Agendar Retorno a partir de E-mail",
        "timeSaved": "10 min",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Transforme um e-mail de encaminhamento específico em evento na Agenda.",
        "template": "Verifique no @Gmail o último e-mail sobre {keyword} e adicione o retorno ao @Google Calendar com as observações.",
        "vars": {
          "keyword": "encaminhamento paciente"
        },
        "simSteps": [
          "Busca thread no Gmail",
          "Extrai data e notas",
          "Prepara evento"
        ],
        "simOutput": "Evento Sugerido: Retorno (Ter 11h00)"
      },
      {
        "id": "hc-man-sop",
        "mode": "manual",
        "title": "Resumir Protocolos e Avisos da Equipe",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compare um protocolo do Drive com dúvidas enviadas pela equipe neste mês.",
        "template": "Resuma o documento sobre {keyword} no @Google Drive em 5 tópicos e cheque no @Gmail dúvidas da equipe este mês.",
        "vars": {
          "keyword": "protocolo de atendimento"
        },
        "simSteps": [
          "Lê protocolo no Drive",
          "Checa e-mails no Gmail",
          "Resume 5 pontos"
        ],
        "simOutput": "5 atualizações resumidas com links."
      },
      {
        "id": "hc-man-referral",
        "mode": "manual",
        "title": "Redigir Carta de Encaminhamento a Especialista",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Usa seu modelo no Drive para estruturar um encaminhamento clínico objetivo pronto para revisão final.",
        "template": "Localize meu modelo de encaminhamento no @Google Drive chamado {template_name} e redija uma carta objetiva para {specialty} com motivo do encaminhamento, campos de histórico relevante e avaliação solicitada.",
        "vars": {
          "template_name": "Modelo Encaminhamento",
          "specialty": "Cardiologia"
        },
        "simSteps": [
          "Localiza modelo no Drive",
          "Estrutura seções clínicas",
          "Prepara rascunho para revisão"
        ],
        "simOutput": "Encaminhamento Estruturado:\n• Motivo, histórico e exames sugeridos\n• Pronto para conferência e assinatura"
      },
      {
        "id": "hc-man-patient-handout",
        "mode": "manual",
        "title": "Orientações Pós-Consulta em Linguagem Simples",
        "timeSaved": "12 min",
        "apps": [
          "drive"
        ],
        "summary": "Converte protocolos técnicos do Drive em instruções acolhedoras e fáceis de entender para o paciente.",
        "template": "Leia o protocolo clínico no @Google Drive chamado {protocol} e reescreva como um guia simples e acolhedor para o paciente contendo: cuidados diários, o que é esperado e sinais de alerta para retornar imediatamente.",
        "vars": {
          "protocol": "Protocolo Pós-Operatório"
        },
        "simSteps": [
          "Lê protocolo técnico no Drive",
          "Traduz jargão médico",
          "Destaca rotina e sinais de alerta"
        ],
        "simOutput": "Guia do Paciente Pronto:\n• Passo a passo diário claro\n• Quadro destacado de sinais de alerta"
      },
      {
        "id": "hc-man-cme",
        "mode": "manual",
        "title": "Auditoria de Certificados e Renovação de Registro",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Localiza certificados de congressos, cursos e avisos de anuidade/registro no Gmail, Drive e Agenda.",
        "template": "Pesquise no @Gmail e no @Google Drive certificados de cursos/congressos, avisos de conselho ou apólices com {keyword}. Liste horas comprovadas, documentos faltantes e prazos no @Google Calendar.",
        "vars": {
          "keyword": "certificado OR CRM OR anuidade OR congresso"
        },
        "simSteps": [
          "Localiza certificados no Gmail e Drive",
          "Soma carga horária encontrada",
          "Confere vencimentos na Agenda"
        ],
        "simOutput": "Auditoria de Registros:\n• 6 certificados localizados (24h)\n• Renovação prevista em 45 dias"
      }
    ]
  },
  "realestate": {
    "en": [
      {
        "id": "re-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Showings, Leads & Closing Dates Brief",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Every morning, pairs today's property showings with new buyer/seller inquiries from the last 24 hours and active listing sheets in Drive.",
        "template": "Every weekday at 8:00 AM, review today's showings and calls on @Google Calendar, summarize new inquiries or offers from @Gmail in the last 24 hours matching {keyword}, and link the matching listing sheets or disclosures in @Google Drive.",
        "vars": {
          "keyword": "offer OR showing OR buyer inquiry"
        },
        "simSteps": [
          "Pulls today's showings",
          "Scans 24h Gmail for leads & offers",
          "Links listing docs from Drive"
        ],
        "simOutput": "Morning Agent Brief:\n• 3 showings today (sheets linked)\n• 2 new buyer inquiries flagged"
      },
      {
        "id": "re-auto-deadlines",
        "mode": "auto",
        "trigger": "Daily · 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Inspection, Appraisal & Closing Deadline Scan",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Checks incoming transaction emails and PDF addenda from the last 24 hours for contingency, inspection, or closing dates.",
        "template": "Every day at 8:30 AM, scan @Gmail messages and PDF attachments from the last 24 hours matching {keyword}. Extract property address, contingency/closing date, and responsible party, cross-check active deal files in @Google Drive, and draft @Google Calendar alerts 3 days before each deadline.",
        "vars": {
          "keyword": "closing date OR inspection OR contingency"
        },
        "simSteps": [
          "Scans 24h transaction emails",
          "Extracts key escrow dates",
          "Prepares 3-day Calendar alerts"
        ],
        "simOutput": "Escrow Dates Found:\n• Inspection deadline in 6 days\n• Appraisal delivery target in 11 days"
      },
      {
        "id": "re-auto-leads",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Buyer & Seller Lead Radar",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags property inquiries from the past 7 days without a reply and suggests open showing/call windows next week.",
        "template": "Every Friday at 3:30 PM, find @Gmail inquiries from the past 7 days matching {keyword} that have not received a reply from me. Rank by urgency and suggest 3 open slots from @Google Calendar next week for calls or tours.",
        "vars": {
          "keyword": "buyer OR seller OR tour request"
        },
        "simSteps": [
          "Finds unanswered leads (7d)",
          "Ranks by buying readiness",
          "Suggests next-week slots"
        ],
        "simOutput": "Warm Leads Pending:\n• 3 unanswered inquiries\n• Open slots: Sat 10:00, Sun 14:00, Tue 17:00"
      },
      {
        "id": "re-auto-openhouse",
        "mode": "auto",
        "trigger": "Weekly · Thu 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekend Open House & Marketing Prep",
        "timeSaved": "20 min/week",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Prepares your weekend showing schedule, pulling flyers, comps, and HOA disclosures from Drive plus agent RSVP emails.",
        "template": "Every Thursday at 10:00 AM, check @Google Calendar for open houses or tours over the next 4 days, gather flyers and comp sheets in @Google Drive for {keyword}, and list confirming agents or questions from @Gmail in the past 7 days.",
        "vars": {
          "keyword": "open house OR disclosure OR comps"
        },
        "simSteps": [
          "Reads next 4 days of tours",
          "Links Drive flyers & comps",
          "Summarizes agent questions"
        ],
        "simOutput": "Weekend Prep Ready:\n• 2 open houses scheduled\n• Disclosure PDFs & comps linked"
      },
      {
        "id": "re-auto-leases",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Lease Expiration & Renewal Watch",
        "timeSaved": "20 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Tracks rental agreements expiring in the next 90 days so landlords and tenants get timely renewal notices.",
        "template": "On the 1st of every month at 9:00 AM, scan lease PDFs in @Google Drive and tenant emails from the past 30 days in @Gmail mentioning {keyword}. List leases expiring or adjusting in the next 90 days and suggest @Google Calendar notice reminders.",
        "vars": {
          "keyword": "lease renewal OR rent adjustment OR move-out"
        },
        "simSteps": [
          "Checks Drive leases",
          "Reviews 30d tenant emails",
          "Flags 90-day renewals"
        ],
        "simOutput": "Lease Watch:\n• 2 leases expiring within 60 days\n• 1 renewal notice due this week"
      },
      {
        "id": "re-auto-listings",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Active Listing Status & Feedback Digest",
        "timeSaved": "20 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compiles agent showing feedback, price-reduction notes, and vendor repairs from the past 14 days by property.",
        "template": "Every two weeks on Monday at 8:30 AM, review @Gmail showing feedback and contractor updates from the past 14 days matching {keyword} alongside listing trackers in @Google Drive. Group takeaways by property with recommended seller updates.",
        "vars": {
          "keyword": "feedback OR price reduction OR listing"
        },
        "simSteps": [
          "Aggregates 14d feedback emails",
          "Cross-checks Drive trackers",
          "Drafts seller talking points"
        ],
        "simOutput": "Listing Feedback Summary:\n• 3 properties summarized\n• Price-positioning note flagged on 1 listing"
      },
      {
        "id": "re-auto-vendors",
        "mode": "auto",
        "trigger": "Weekly · Tue 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Staging, Photography & Repair Coordination",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Checks contractor quotes, staging confirmations, and photographer schedules for the next 14 days.",
        "template": "Every Tuesday at 9:00 AM, scan @Gmail from the past 7 days for vendor quotes or confirmations matching {keyword} and compare them against @Google Calendar appointments for the next 14 days. Flag unconfirmed jobs or missing invoices.",
        "vars": {
          "keyword": "staging OR photographer OR contractor"
        },
        "simSteps": [
          "Checks 7d vendor threads",
          "Matches next 14d Calendar slots",
          "Flags unconfirmed jobs"
        ],
        "simOutput": "Vendor Prep:\n• Photographer confirmed Thu 10:00\n• Painter quote still awaiting approval"
      },
      {
        "id": "re-auto-commissions",
        "mode": "auto",
        "trigger": "Monthly · 25th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Closed Deals & Commission Prep",
        "timeSaved": "25 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Lists properties closed or scheduled to close over the past/next 30 days along with broker splits and pending paperwork.",
        "template": "On the 25th of every month at 9:00 AM, cross-check closing dates on @Google Calendar, settlement statements in @Google Drive, and escrow emails from the past 30 days in @Gmail for {keyword}. Summarize closed volume and missing closing docs.",
        "vars": {
          "keyword": "closing statement OR commission OR escrow"
        },
        "simSteps": [
          "Checks 30d closing activity",
          "Reviews settlement PDFs in Drive",
          "Flags missing paperwork"
        ],
        "simOutput": "Monthly Closing Rollup:\n• 3 deals closing this month\n• 1 signed disclosure pending"
      },
      {
        "id": "re-auto-hoa",
        "mode": "auto",
        "trigger": "Monthly · 15th 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "HOA, Tax & Property Maintenance Notices",
        "timeSaved": "15 min/month",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Tracks HOA dues notices, municipal tax bills, and inspection reminders arriving over the past 30 days.",
        "template": "On the 15th of every month at 8:30 AM, scan @Gmail messages and PDF attachments from the past 30 days for {keyword} (HOA dues, property tax, inspection notices). Match with property folders/sheets in @Google Drive and propose @Google Calendar payment reminders.",
        "vars": {
          "keyword": "HOA OR property tax OR assessment"
        },
        "simSteps": [
          "Scans 30d bills & HOA notices",
          "Matches properties in Drive",
          "Drafts Calendar due-date alerts"
        ],
        "simOutput": "Property Notices:\n• 2 HOA quarterly dues detected\n• Annual tax notice due in 29 days"
      },
      {
        "id": "re-auto-sphere",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Past-Client Check-In List",
        "timeSaved": "25 min/quarter",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Identifies past buyers/sellers celebrating home-purchase anniversaries or needing a market-value check-in next quarter.",
        "template": "On the 1st Monday of each quarter at 9:00 AM, review closing records in @Google Drive, past-client threads from the past 90 days in @Gmail, and upcoming anniversaries on @Google Calendar matching {keyword}. Build a prioritized check-in outreach list.",
        "vars": {
          "keyword": "home anniversary OR past client"
        },
        "simSteps": [
          "Checks Drive closing records",
          "Reviews 90d touchpoints",
          "Outputs outreach list"
        ],
        "simOutput": "Quarterly Sphere List:\n• 8 home anniversaries next quarter\n• 3 referral follow-ups prioritized"
      },
      {
        "id": "re-man-showing",
        "mode": "manual",
        "title": "Property Showing Prep Pack",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Pull listing PDFs and buyer email notes right before a specific property tour.",
        "template": "@Google Calendar list my showings for {timeframe}. Pull the listing sheet for {keyword} from @Google Drive and buyer notes from @Gmail.",
        "vars": {
          "timeframe": "today",
          "keyword": "Oak Street listing"
        },
        "simSteps": [
          "Reads Calendar invite",
          "Summarizes Drive PDF",
          "Pulls buyer must-haves"
        ],
        "simOutput": "Showing Briefing ready with HOA, sq. ft. & buyer notes."
      },
      {
        "id": "re-man-lease",
        "mode": "manual",
        "title": "Compare Lease or Offer Terms",
        "timeSaved": "25 min",
        "apps": [
          "drive"
        ],
        "summary": "Extract price, deposit, contingencies, and renewal dates from a specific contract in Drive.",
        "template": "Find the latest document about {keyword} in @Google Drive and list price, deposit, deadlines, and special conditions.",
        "vars": {
          "keyword": "lease agreement"
        },
        "simSteps": [
          "Locating contract",
          "Extracting key terms"
        ],
        "simOutput": "Contract Summary extracted cleanly."
      },
      {
        "id": "re-man-listing",
        "mode": "manual",
        "title": "Draft Property Listing Description & Highlights",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Turns property spec sheets and seller notes into a polished MLS listing plus short social media copy.",
        "template": "Read the property specs and seller notes in @Google Drive and @Gmail for {property}. Write: (1) an editorial 150-word listing description, (2) 6 scannable highlight bullets, and (3) a 3-sentence Instagram caption.",
        "vars": {
          "property": "42 Harbor View Terrace"
        },
        "simSteps": [
          "Reads property specs in Drive",
          "Checks seller notes in Gmail",
          "Writes MLS + social copy"
        ],
        "simOutput": "Listing Copy Ready:\n• 150-word luxury MLS description\n• 6 highlight bullets + social caption"
      },
      {
        "id": "re-man-inspection",
        "mode": "manual",
        "title": "Inspection Report Red-Flag & Repair Summary",
        "timeSaved": "25 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Distills a 40-page home inspection PDF into urgent safety/structural items vs. minor cosmetic notes.",
        "template": "Review the inspection report in @Google Drive matching {property_report}. Group findings into: (1) Safety/Structural Must-Fixes, (2) Negotiable Repair Credits, and (3) Minor Cosmetic Items, then draft a clear summary email for the client.",
        "vars": {
          "property_report": "Inspection Report"
        },
        "simSteps": [
          "Analyzes inspection PDF in Drive",
          "Separates major vs. minor issues",
          "Drafts client summary email"
        ],
        "simOutput": "Inspection Triage:\n• 2 priority items (roof flashing, GFCI)\n• 4 negotiable items · Client summary ready"
      },
      {
        "id": "re-man-followup",
        "mode": "manual",
        "title": "Post-Open-House Buyer Follow-Up Drafts",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Drafts tailored follow-up messages for open-house leads with your next available private showing slots.",
        "template": "Check @Gmail for recent inquiries about {property} and check @Google Calendar for 3 open private-showing slots in the next 4 days. Draft a warm, non-pushy follow-up email offering those exact times.",
        "vars": {
          "property": "Oakridge 3BR"
        },
        "simSteps": [
          "Finds buyer inquiries in Gmail",
          "Finds 3 open Calendar slots",
          "Drafts tailored follow-up"
        ],
        "simOutput": "Follow-Up Ready:\n• Warm check-in email\n• 3 private showing slots embedded"
      }
    ],
    "pt": [
      {
        "id": "re-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 08h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo Diário de Visitas, Leads e Prazos",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Toda manhã, reúne as visitas do dia, resume novos interessados das últimas 24 horas e vincula fichas dos imóveis no Drive.",
        "template": "Todo dia útil às 8h00, revise as visitas e reuniões de hoje no @Google Calendar, resuma novos contatos ou propostas das últimas 24 horas no @Gmail sobre {keyword} e vincule as fichas ou documentos do imóvel no @Google Drive.",
        "vars": {
          "keyword": "proposta OR visita OR comprador"
        },
        "simSteps": [
          "Consulta visitas do dia",
          "Varre leads e propostas (24h)",
          "Vincula fichas no Drive"
        ],
        "simOutput": "Resumo do Corretor:\n• 3 visitas hoje (fichas vinculadas)\n• 2 novos interessados priorizados"
      },
      {
        "id": "re-auto-deadlines",
        "mode": "auto",
        "trigger": "Diário · 08h30",
        "autoKind": "Ação Agendada",
        "title": "Scanner de Prazos de Vistoria e Escritura",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Analisa e-mails e anexos PDF das últimas 24 horas em busca de prazos de vistoria, financiamento, sinal ou escritura.",
        "template": "Todos os dias às 8h30, verifique mensagens e anexos PDF no @Gmail das últimas 24 horas sobre {keyword}. Extraia endereço do imóvel, prazo e responsável, cruze com dossiês no @Google Drive e prepare alertas no @Google Calendar 3 dias antes de cada data.",
        "vars": {
          "keyword": "escritura OR vistoria OR financiamento"
        },
        "simSteps": [
          "Varre e-mails e anexos (24h)",
          "Extrai prazos contratuais",
          "Prepara alertas 3 dias antes"
        ],
        "simOutput": "Prazos Encontrados:\n• Vistoria agendada em 6 dias\n• Prazo de aprovação bancária em 11 dias"
      },
      {
        "id": "re-auto-leads",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Compradores e Vendedores Sem Retorno",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Lista interessados dos últimos 7 dias ainda sem resposta e sugere horários livres para visitas na próxima semana.",
        "template": "Toda sexta-feira às 15h30, encontre no @Gmail contatos dos últimos 7 dias sobre {keyword} que ainda não respondi. Ordene por prioridade e sugira 3 horários livres no @Google Calendar para ligações ou visitas na próxima semana.",
        "vars": {
          "keyword": "comprador OR vendedor OR visita"
        },
        "simSteps": [
          "Identifica leads sem resposta (7d)",
          "Ordena por urgência",
          "Sugere horários livres"
        ],
        "simOutput": "Leads Pendentes:\n• 3 contatos aguardando retorno\n• Horários: Sáb 10h, Dom 14h, Ter 17h"
      },
      {
        "id": "re-auto-openhouse",
        "mode": "auto",
        "trigger": "Semanal · Qui 10h00",
        "autoKind": "Ação Agendada",
        "title": "Preparo de Visitas e Open House do Fim de Semana",
        "timeSaved": "20 min/sem",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Organiza o roteiro de visitas dos próximos 4 dias com apresentações, comparativos e perguntas recebidas por e-mail.",
        "template": "Toda quinta-feira às 10h00, confira visitas e open houses no @Google Calendar nos próximos 4 dias, reúna materiais e comparativos no @Google Drive sobre {keyword} e liste dúvidas ou confirmações recebidas no @Gmail nos últimos 7 dias.",
        "vars": {
          "keyword": "open house OR matrícula OR comparativo"
        },
        "simSteps": [
          "Lê agenda dos próximos 4 dias",
          "Vincula materiais no Drive",
          "Resume dúvidas recentes"
        ],
        "simOutput": "Roteiro Pronto:\n• 2 visitas confirmadas\n• Documentação e comparativos anexados"
      },
      {
        "id": "re-auto-leases",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor Mensal de Vencimento de Locações",
        "timeSaved": "20 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Acompanha contratos de locação vencendo ou com reajuste nos próximos 90 dias.",
        "template": "No dia 1º de cada mês às 9h00, verifique contratos de locação em PDF no @Google Drive e e-mails de inquilinos no @Gmail dos últimos 30 dias sobre {keyword}. Liste contratos com vencimento ou reajuste nos próximos 90 dias e sugira alertas no @Google Calendar.",
        "vars": {
          "keyword": "renovação aluguel OR reajuste OR desocupação"
        },
        "simSteps": [
          "Analisa contratos no Drive",
          "Checa e-mails de 30 dias",
          "Sinaliza prazos em 90 dias"
        ],
        "simOutput": "Locações (90 dias):\n• 2 contratos vencem em 60 dias\n• 1 aviso de reajuste pendente"
      },
      {
        "id": "re-auto-listings",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Resumo de Feedbacks dos Imóveis Ativos",
        "timeSaved": "20 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Agrupa impressões de visitas e sugestões de preço dos últimos 14 dias por imóvel para atualizar os proprietários.",
        "template": "A cada duas semanas na segunda-feira às 8h30, revise feedbacks de visitas no @Gmail dos últimos 14 dias sobre {keyword} junto aos controles no @Google Drive. Agrupe por imóvel com sugestões de posicionamento.",
        "vars": {
          "keyword": "feedback OR ajuste de preço OR captação"
        },
        "simSteps": [
          "Reúne feedbacks (14d)",
          "Cruza controles no Drive",
          "Gera pontos para proprietário"
        ],
        "simOutput": "Feedbacks de Carteira:\n• 3 imóveis resumidos\n• 1 alerta de posicionamento de preço"
      },
      {
        "id": "re-auto-vendors",
        "mode": "auto",
        "trigger": "Semanal · Ter 09h00",
        "autoKind": "Ação Agendada",
        "title": "Coordenação de Fotos, Reformas e Staging",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Monitora orçamentos e confirmações de fotógrafos e prestadores para os próximos 14 dias.",
        "template": "Toda terça-feira às 9h00, verifique no @Gmail dos últimos 7 dias orçamentos ou confirmações sobre {keyword} e compare com os horários no @Google Calendar para os próximos 14 dias. Destaque serviços ainda sem confirmação.",
        "vars": {
          "keyword": "fotógrafo OR reforma OR pintura"
        },
        "simSteps": [
          "Checa e-mails de prestadores",
          "Cruza agenda (14d)",
          "Alerta pendências"
        ],
        "simOutput": "Prestadores:\n• Fotógrafo confirmado qui 10h\n• Orçamento de pintura aguardando aceite"
      },
      {
        "id": "re-auto-commissions",
        "mode": "auto",
        "trigger": "Mensal · Dia 25 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Mensal de Vendas e Comissões",
        "timeSaved": "25 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Consolida vendas fechadas e previstas no mês, com conferência de documentação e repasses.",
        "template": "No dia 25 de cada mês às 9h00, cruze datas de fechamento no @Google Calendar, demonstrativos no @Google Drive e e-mails dos últimos 30 dias no @Gmail sobre {keyword}. Resuma volume fechado e documentos pendentes.",
        "vars": {
          "keyword": "comissão OR fechamento OR escritura"
        },
        "simSteps": [
          "Confere fechamentos (30d)",
          "Revisa demonstrativos no Drive",
          "Lista pendências"
        ],
        "simOutput": "Resumo de Fechamentos:\n• 3 negócios neste mês\n• 1 assinatura pendente"
      },
      {
        "id": "re-auto-hoa",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Condomínio, IPTU e Manutenção",
        "timeSaved": "15 min/mês",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Monitora boletos de condomínio, guias de IPTU e avisos de manutenção recebidos nos últimos 30 dias.",
        "template": "No dia 15 de cada mês às 8h30, verifique no @Gmail mensagens e anexos PDF dos últimos 30 dias sobre {keyword} (condomínio, IPTU, taxa extra). Cruze com planilhas no @Google Drive e prepare lembretes no @Google Calendar.",
        "vars": {
          "keyword": "condomínio OR IPTU OR taxa extra"
        },
        "simSteps": [
          "Varre guias dos últimos 30 dias",
          "Associa aos imóveis no Drive",
          "Prepara alertas de vencimento"
        ],
        "simOutput": "Avisos de Imóveis:\n• 2 boletos de condomínio encontrados\n• Guia anual de IPTU vence em 29 dias"
      },
      {
        "id": "re-auto-sphere",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Lista Trimestral de Reativação de Clientes",
        "timeSaved": "25 min/trim",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Identifica clientes antigos com aniversário de compra ou oportunidade de nova avaliação no próximo trimestre.",
        "template": "Na 1ª segunda-feira de cada trimestre às 9h00, revise registros de vendas no @Google Drive, conversas do @Gmail dos últimos 90 dias e aniversários no @Google Calendar sobre {keyword}. Monte uma lista priorizada de relacionamento.",
        "vars": {
          "keyword": "aniversário de compra OR ex-cliente"
        },
        "simSteps": [
          "Consulta histórico no Drive",
          "Checa contatos dos últimos 90d",
          "Gera lista priorizada"
        ],
        "simOutput": "Relacionamento Trimestral:\n• 8 aniversários de compra no trimestre\n• 3 indicações para acompanhar"
      },
      {
        "id": "re-man-showing",
        "mode": "manual",
        "title": "Briefing para Visita a Imóvel",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Puxe a ficha do imóvel no Drive e as preferências do comprador antes de uma visita específica.",
        "template": "@Google Calendar liste minhas visitas de {timeframe}. Puxe a ficha de {keyword} no @Google Drive e notas do comprador no @Gmail.",
        "vars": {
          "timeframe": "hoje",
          "keyword": "apartamento Jardim da Penha"
        },
        "simSteps": [
          "Lê convite na Agenda",
          "Resume ficha PDF no Drive"
        ],
        "simOutput": "Briefing pronto com metragem, condomínio e preferências."
      },
      {
        "id": "re-man-lease",
        "mode": "manual",
        "title": "Comparar Propostas e Locações",
        "timeSaved": "25 min",
        "apps": [
          "drive"
        ],
        "summary": "Extraia valores, garantia, prazos e condições de um contrato específico no Drive.",
        "template": "Encontre o documento sobre {keyword} no @Google Drive e liste valor, garantia, prazos e condições especiais.",
        "vars": {
          "keyword": "contrato de locação"
        },
        "simSteps": [
          "Localiza contrato",
          "Extrai termos principais"
        ],
        "simOutput": "Resumo extraído com links de fonte."
      },
      {
        "id": "re-man-listing",
        "mode": "manual",
        "title": "Criar Descrição Persuasiva de Imóvel",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Transforma ficha técnica e notas do proprietário em anúncio elegante para portais e legenda de Instagram.",
        "template": "Leia a ficha do imóvel no @Google Drive e e-mails no @Gmail sobre {property}. Escreva: (1) uma descrição editorial de 150 palavras para portais, (2) 6 diferenciais em tópicos e (3) uma legenda curta para Instagram.",
        "vars": {
          "property": "Cobertura Jardins 3 Suítes"
        },
        "simSteps": [
          "Lê ficha técnica no Drive",
          "Confere notas no Gmail",
          "Gera anúncio + legenda social"
        ],
        "simOutput": "Anúncio Pronto:\n• Descrição de 150 palavras alto padrão\n• 6 diferenciais + legenda Instagram"
      },
      {
        "id": "re-man-inspection",
        "mode": "manual",
        "title": "Resumo de Vistoria e Reparos Prioritários",
        "timeSaved": "25 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Resume laudos longos de vistoria separando itens críticos de ajustes estéticos e redige e-mail ao cliente.",
        "template": "Analise o laudo de vistoria no @Google Drive referente a {property_report}. Separe os achados em: (1) Prioritários/Estruturais, (2) Itens para Negociação e (3) Ajustes Cosméticos, e redija um resumo claro para o cliente.",
        "vars": {
          "property_report": "Laudo Vistoria"
        },
        "simSteps": [
          "Analisa laudo PDF no Drive",
          "Classifica urgência dos reparos",
          "Redige e-mail ao cliente"
        ],
        "simOutput": "Triagem da Vistoria:\n• 2 itens prioritários (infiltração, quadro elétrico)\n• 4 itens negociáveis · Resumo pronto"
      },
      {
        "id": "re-man-followup",
        "mode": "manual",
        "title": "Follow-Up Personalizado Pós-Visita de Imóvel",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Cria e-mails de acompanhamento pós-visita já sugerindo 3 horários livres da sua Agenda para segunda visita.",
        "template": "Verifique no @Gmail os contatos recentes interessados em {property} e consulte no @Google Calendar 3 horários livres nos próximos 4 dias. Redija um e-mail cordial de follow-up sugerindo esses horários.",
        "vars": {
          "property": "Casa Condomínio Alphaville"
        },
        "simSteps": [
          "Localiza interessados no Gmail",
          "Busca 3 horários livres na Agenda",
          "Redige follow-up cordial"
        ],
        "simOutput": "Follow-Up Pronto:\n• Mensagem elegante sem pressão\n• 3 opções de horário já preenchidas"
      }
    ]
  },
  "marketing": {
    "en": [
      {
        "id": "mk-auto-calendar",
        "mode": "auto",
        "trigger": "Weekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Campaign & Content Calendar Brief",
        "timeSaved": "20 min/week",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Aligns this week's scheduled launches, briefs in Drive, and stakeholder feedback emails from the past 7 days.",
        "template": "Every Monday at 8:00 AM, list all launches and campaign milestones for the next 7 days on @Google Calendar, link matching creative briefs in @Google Drive for {keyword}, and summarize new feedback received in @Gmail over the past 7 days.",
        "vars": {
          "keyword": "campaign OR launch"
        },
        "simSteps": [
          "Pulls 7-day launch calendar",
          "Links Drive creative briefs",
          "Summarizes 7d feedback emails"
        ],
        "simOutput": "Weekly Campaign Brief:\n• 3 posts & 1 email blast scheduled\n• 2 creative briefs linked\n• 1 copy tweak requested"
      },
      {
        "id": "mk-auto-approvals",
        "mode": "auto",
        "trigger": "Weekdays · 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Pending Creative Approvals & Deadlines Scan",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Checks the last 24 hours of emails for stakeholder sign-offs, revisions, or go-live date changes.",
        "template": "Every weekday at 9:00 AM, scan @Gmail from the last 24 hours for messages matching {keyword} (approval, revision, legal sign-off, go-live). Flag blockers and note any date changes to update on @Google Calendar.",
        "vars": {
          "keyword": "approval OR revision OR go-live"
        },
        "simSteps": [
          "Scans 24h approval threads",
          "Identifies launch blockers",
          "Flags Calendar date updates"
        ],
        "simOutput": "Daily Approvals:\n• Hero banner approved for launch\n• Legal review still pending on landing page"
      },
      {
        "id": "mk-auto-invoices",
        "mode": "auto",
        "trigger": "Weekly · Thu 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Creator, Agency & Ad-Spend Invoice Scanner",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Extracts payment due dates from influencer, agency, and ad-platform PDF invoices received in the past 7 days.",
        "template": "Every Thursday at 10:00 AM, scan @Gmail messages and PDF attachments from the past 7 days matching {keyword}. Extract vendor, campaign, amount, and due date, cross-check the budget sheet in @Google Drive, and prepare @Google Calendar reminders 3 days prior.",
        "vars": {
          "keyword": "invoice OR ad spend OR creator fee"
        },
        "simSteps": [
          "Scans 7d invoice attachments",
          "Checks Drive budget tracker",
          "Drafts 3-day payment reminders"
        ],
        "simOutput": "Marketing Invoices:\n• Influencer payout due in 6 days\n• Ad platform receipt matched to Q4 budget"
      },
      {
        "id": "mk-auto-trends",
        "mode": "auto",
        "trigger": "Weekly · Fri 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Competitor & Industry Newsletter Digest",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Synthesizes marketing newsletters, press alerts, and clipped research from the past 7 days into content angles.",
        "template": "Every Friday at 8:30 AM, summarize newsletters and alerts in @Gmail from the past 7 days about {keyword} alongside strategy notes updated in @Google Drive. Output 5 takeaways and 3 content ideas for next week.",
        "vars": {
          "keyword": "industry OR competitor OR newsletter"
        },
        "simSteps": [
          "Reads 7d newsletters & alerts",
          "Cross-references Drive notes",
          "Outputs 3 content ideas"
        ],
        "simOutput": "Weekly Insights:\n• 5 industry trends summarized\n• 3 LinkedIn/blog angles proposed"
      },
      {
        "id": "mk-auto-metrics",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Performance Deck & KPI Prep",
        "timeSaved": "30 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Collects monthly campaign spreadsheets, agency reports, and upcoming review meeting dates into a readout outline.",
        "template": "On the 1st business day of each month at 9:00 AM, gather analytics sheets or report decks updated in the past 30 days in @Google Drive and agency emails in @Gmail about {keyword}. Draft a 5-slide readout outline ahead of the review on @Google Calendar.",
        "vars": {
          "keyword": "KPI OR monthly report OR analytics"
        },
        "simSteps": [
          "Finds 30d report docs in Drive",
          "Summarizes agency email notes",
          "Outlines 5-slide review deck"
        ],
        "simOutput": "Monthly KPI Prep:\n• 3 channel reports pulled from Drive\n• Readout outline ready for Thursday review"
      },
      {
        "id": "mk-auto-assets",
        "mode": "auto",
        "trigger": "Biweekly · Tue 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Biweekly Deliverable & Asset Gap Audit",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compares upcoming campaign briefs against delivered copy/design docs in Drive to catch missing assets early.",
        "template": "Every two weeks on Tuesday at 9:00 AM, check active campaign briefs in @Google Drive and recent asset-delivery emails from the past 14 days in @Gmail for {keyword}. List deliverables still missing final copy, specs, or links.",
        "vars": {
          "keyword": "deliverable OR brief OR asset"
        },
        "simSteps": [
          "Checks Drive briefs vs. 14d emails",
          "Flags missing copy or specs",
          "Lists owner & status"
        ],
        "simOutput": "Asset Gap Check:\n• 2 social sets ready\n• Email header copy missing for next week"
      },
      {
        "id": "mk-auto-pr",
        "mode": "auto",
        "trigger": "Weekly · Wed 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Media Inquiries & Partnership Follow-Up Radar",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Tracks journalist, podcast, or sponsorship threads from the past 7 days that need a response.",
        "template": "Every Wednesday at 9:00 AM, scan @Gmail from the past 7 days for unanswered messages matching {keyword} (press, podcast, sponsorship, co-marketing). Suggest response priority and 3 free @Google Calendar slots next week.",
        "vars": {
          "keyword": "press OR podcast OR sponsorship"
        },
        "simSteps": [
          "Finds unanswered PR threads (7d)",
          "Ranks opportunity value",
          "Suggests free Calendar slots"
        ],
        "simOutput": "PR & Partnerships:\n• 1 podcast invite waiting 4 days\n• 2 co-marketing replies queued"
      },
      {
        "id": "mk-auto-events",
        "mode": "auto",
        "trigger": "Biweekly · Thu 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Upcoming Webinars, Events & Booth Deadlines",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Checks the next 30 days for webinars, sponsorships, and trade shows along with speaker or submission deadlines.",
        "template": "Every two weeks on Thursday at 8:30 AM, check @Google Calendar for events or webinars in the next 30 days, scan @Gmail from the past 14 days for organizer emails matching {keyword}, and link run-of-show docs in @Google Drive. Flag upcoming submission deadlines.",
        "vars": {
          "keyword": "webinar OR conference OR speaker"
        },
        "simSteps": [
          "Checks next 30d event calendar",
          "Scans 14d organizer emails",
          "Flags submission deadlines"
        ],
        "simOutput": "Event Prep (30d):\n• Slide submission due in 9 days\n• Run-of-show doc linked from Drive"
      },
      {
        "id": "mk-auto-ugc",
        "mode": "auto",
        "trigger": "Weekly · Tue 11:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Customer Quotes & Case-Study Signal Digest",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Mines positive customer replies, testimonials, and review alerts from the past 7 days for marketing proof.",
        "template": "Every Tuesday at 11:00 AM, search @Gmail from the past 7 days for positive customer feedback or {keyword} and compare against the testimonial log in @Google Drive. Extract publishable quotes and note which need permission follow-up.",
        "vars": {
          "keyword": "testimonial OR review OR love using"
        },
        "simSteps": [
          "Scans 7d positive replies",
          "Compares with Drive proof log",
          "Lists quotes needing permission"
        ],
        "simOutput": "Proof Harvest:\n• 3 strong customer quotes found\n• 1 case-study candidate flagged"
      },
      {
        "id": "mk-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Brand, Tools & Contract Renewal Audit",
        "timeSaved": "25 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews marketing SaaS renewals, agency retainers, and campaign performance docs from the past 90 days.",
        "template": "On the 1st Monday of each quarter at 9:00 AM, review vendor contracts in @Google Drive, renewal notices in @Gmail from the past 90 days about {keyword}, and upcoming campaign launches on @Google Calendar. Flag renewals and budget shifts.",
        "vars": {
          "keyword": "agency retainer OR SaaS renewal"
        },
        "simSteps": [
          "Audits 90d vendor & retainer docs",
          "Checks upcoming quarter calendar",
          "Flags renewals & savings"
        ],
        "simOutput": "Quarterly Marketing Audit:\n• 2 tool renewals in next 60 days\n• Agency SOW up for review"
      },
      {
        "id": "mk-man-deliverables",
        "mode": "manual",
        "title": "Creator Deliverables Audit",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "List all deliverables, review dates, and talking points for a specific sponsorship.",
        "template": "From @Gmail and @Google Drive, list deliverables, review dates, and talking points for {keyword}.",
        "vars": {
          "keyword": "partner sponsorship"
        },
        "simSteps": [
          "Reads Drive brief",
          "Checks Gmail revisions"
        ],
        "simOutput": "Deliverables checklist extracted cleanly."
      },
      {
        "id": "mk-man-feedback",
        "mode": "manual",
        "title": "Client Feedback Summary",
        "timeSaved": "10 min",
        "apps": [
          "gmail"
        ],
        "summary": "Condense a long client email thread into a priority-grouped revision list.",
        "template": "@Gmail summarize all client feedback on {keyword} from the past 14 days grouped by priority.",
        "vars": {
          "keyword": "homepage redesign"
        },
        "simSteps": [
          "Clusters Gmail thread",
          "Groups edits by priority"
        ],
        "simOutput": "Revision list grouped High / Medium / Approved."
      },
      {
        "id": "mk-man-repurpose",
        "mode": "manual",
        "title": "Repurpose One Doc into Multi-Channel Posts",
        "timeSaved": "25 min",
        "apps": [
          "drive"
        ],
        "summary": "Turns a single blog post, webinar transcript, or case study in Drive into LinkedIn, newsletter, and short-video hooks.",
        "template": "Read the document in @Google Drive matching {doc_name}. Repurpose it into: (1) a punchy LinkedIn post with a strong hook, (2) a 120-word newsletter blurb, and (3) 3 short-form video hooks tailored for {audience}.",
        "vars": {
          "doc_name": "Q2 Case Study",
          "audience": "B2B founders"
        },
        "simSteps": [
          "Reads source document in Drive",
          "Extracts key stats & story",
          "Generates 3 channel formats"
        ],
        "simOutput": "Content Pack Ready:\n• 1 LinkedIn post · 1 newsletter blurb\n• 3 short-form video hooks"
      },
      {
        "id": "mk-man-brief",
        "mode": "manual",
        "title": "Generate Creative Campaign Brief from Emails",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Pulls scattered stakeholder emails and asset links into a structured one-page creative brief.",
        "template": "Scan @Gmail threads and @Google Drive files about {campaign}. Assemble a 1-page creative brief with: Objective, Target Audience, Key Message, Deliverables, Deadlines, and Open Questions.",
        "vars": {
          "campaign": "Spring Launch"
        },
        "simSteps": [
          "Collects stakeholder emails",
          "Links existing assets in Drive",
          "Formats 1-page creative brief"
        ],
        "simOutput": "Creative Brief Ready:\n• Objective, deliverables & timeline locked\n• 2 open stakeholder questions flagged"
      },
      {
        "id": "mk-man-competitor",
        "mode": "manual",
        "title": "Summarize Competitor & Launch Notes in Drive",
        "timeSaved": "18 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Synthesizes competitor tear-downs and sales-team emails into positioning angles you can use immediately.",
        "template": "Review competitor notes in @Google Drive and recent field feedback in @Gmail mentioning {competitor}. Summarize their main positioning, 3 gaps we can exploit, and 3 messaging angles for our next campaign.",
        "vars": {
          "competitor": "Competitor X OR pricing"
        },
        "simSteps": [
          "Reads competitor notes in Drive",
          "Cross-checks Gmail feedback",
          "Outputs 3 positioning angles"
        ],
        "simOutput": "Positioning Brief:\n• 3 competitor blind spots identified\n• 3 differentiation hooks ready"
      }
    ],
    "pt": [
      {
        "id": "mk-auto-calendar",
        "mode": "auto",
        "trigger": "Semanal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Pauta Semanal de Campanhas e Conteúdo",
        "timeSaved": "20 min/sem",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Alinha lançamentos dos próximos 7 dias, briefings no Drive e feedbacks recebidos por e-mail.",
        "template": "Toda segunda-feira às 8h00, liste lançamentos e marcos dos próximos 7 dias no @Google Calendar, vincule briefings no @Google Drive sobre {keyword} e resuma feedbacks recebidos no @Gmail nos últimos 7 dias.",
        "vars": {
          "keyword": "campanha OR lançamento"
        },
        "simSteps": [
          "Lista calendário de 7 dias",
          "Vincula briefings no Drive",
          "Resume feedbacks recentes"
        ],
        "simOutput": "Pauta da Semana:\n• 3 posts e 1 disparo agendados\n• 2 briefings vinculados\n• 1 ajuste de copy pedido"
      },
      {
        "id": "mk-auto-approvals",
        "mode": "auto",
        "trigger": "Dias úteis · 09h00",
        "autoKind": "Ação Agendada",
        "title": "Aprovações Criativas e Alterações de Prazo",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Monitora e-mails das últimas 24 horas buscando aprovações, pedidos de ajuste ou mudanças de data de publicação.",
        "template": "Todo dia útil às 9h00, verifique o @Gmail das últimas 24 horas buscando mensagens sobre {keyword} (aprovação, revisão, ajuste, go-live). Aponte bloqueios e mudanças de data para atualizar no @Google Calendar.",
        "vars": {
          "keyword": "aprovação OR revisão OR publicação"
        },
        "simSteps": [
          "Varre e-mails das últimas 24h",
          "Sinaliza bloqueios",
          "Indica datas a atualizar"
        ],
        "simOutput": "Status de Aprovações:\n• Banner principal aprovado\n• Revisão jurídica pendente na landing"
      },
      {
        "id": "mk-auto-invoices",
        "mode": "auto",
        "trigger": "Semanal · Qui 10h00",
        "autoKind": "Ação Agendada",
        "title": "Scanner de Faturas de Mídia, Agência e Creators",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Extrai vencimentos de faturas PDF de influenciadores, agências e mídia paga recebidas nos últimos 7 dias.",
        "template": "Toda quinta-feira às 10h00, analise e-mails e anexos PDF no @Gmail dos últimos 7 dias sobre {keyword}. Extraia fornecedor, campanha, valor e vencimento, confira a planilha de verba no @Google Drive e prepare lembretes no @Google Calendar 3 dias antes.",
        "vars": {
          "keyword": "fatura OR mídia paga OR cachê"
        },
        "simSteps": [
          "Varre anexos de faturas (7d)",
          "Confere planilha de verba",
          "Prepara alertas 3 dias antes"
        ],
        "simOutput": "Faturas de Marketing:\n• Pagamento de creator vence em 6 dias\n• Nota de mídia conferida no orçamento"
      },
      {
        "id": "mk-auto-trends",
        "mode": "auto",
        "trigger": "Semanal · Sex 08h30",
        "autoKind": "Ação Agendada",
        "title": "Resumo de Newsletters e Tendências de Mercado",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Transforma newsletters e alertas dos últimos 7 dias em aprendizados e pautas para a próxima semana.",
        "template": "Toda sexta-feira às 8h30, resuma newsletters e alertas no @Gmail dos últimos 7 dias sobre {keyword} junto a notas estratégicas no @Google Drive. Gere 5 insights e 3 ideias de conteúdo para a próxima semana.",
        "vars": {
          "keyword": "mercado OR concorrente OR newsletter"
        },
        "simSteps": [
          "Lê newsletters dos últimos 7d",
          "Cruza notas no Drive",
          "Propõe 3 ideias de pauta"
        ],
        "simOutput": "Insights da Semana:\n• 5 tendências resumidas\n• 3 pautas sugeridas"
      },
      {
        "id": "mk-auto-metrics",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Preparo Mensal de Relatório e KPIs",
        "timeSaved": "30 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reúne planilhas, relatórios de agência e datas de reunião dos últimos 30 dias em um roteiro pronto.",
        "template": "No 1º dia útil de cada mês às 9h00, reúna planilhas ou apresentações atualizadas nos últimos 30 dias no @Google Drive e e-mails de agência no @Gmail sobre {keyword}. Monte um roteiro de 5 slides para a reunião no @Google Calendar.",
        "vars": {
          "keyword": "KPI OR relatório mensal OR métricas"
        },
        "simSteps": [
          "Coleta relatórios (30d) no Drive",
          "Resume pontos da agência",
          "Cria roteiro de 5 slides"
        ],
        "simOutput": "Preparo de KPIs:\n• 3 relatórios reunidos\n• Roteiro pronto para revisão"
      },
      {
        "id": "mk-auto-assets",
        "mode": "auto",
        "trigger": "Quinzenal · Ter 09h00",
        "autoKind": "Ação Agendada",
        "title": "Auditoria Quinzenal de Entregáveis e Peças",
        "timeSaved": "15 min/quinz",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compara briefings ativos no Drive com entregas recebidas por e-mail para detectar peças faltantes cedo.",
        "template": "A cada duas semanas na terça-feira às 9h00, compare briefings ativos no @Google Drive com e-mails de entrega dos últimos 14 dias no @Gmail sobre {keyword}. Liste o que ainda falta copy final, arte ou links.",
        "vars": {
          "keyword": "entrega OR briefing OR criativo"
        },
        "simSteps": [
          "Cruza briefings e e-mails (14d)",
          "Aponta peças faltantes",
          "Lista responsáveis"
        ],
        "simOutput": "Checagem de Entregáveis:\n• 2 kits sociais prontos\n• Falta copy do header de e-mail"
      },
      {
        "id": "mk-auto-pr",
        "mode": "auto",
        "trigger": "Semanal · Qua 09h00",
        "autoKind": "Ação Agendada",
        "title": "Radar de Imprensa, Podcasts e Parcerias",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Monitora convites de mídia, podcasts e patrocínios dos últimos 7 dias ainda sem resposta.",
        "template": "Toda quarta-feira às 9h00, verifique no @Gmail dos últimos 7 dias mensagens sem resposta sobre {keyword} (imprensa, podcast, patrocínio, parceria). Priorize e sugira 3 horários livres no @Google Calendar na próxima semana.",
        "vars": {
          "keyword": "imprensa OR podcast OR patrocínio"
        },
        "simSteps": [
          "Busca convites sem retorno (7d)",
          "Prioriza oportunidades",
          "Sugere horários livres"
        ],
        "simOutput": "PR e Parcerias:\n• 1 convite de podcast pendente\n• 2 parcerias na fila"
      },
      {
        "id": "mk-auto-events",
        "mode": "auto",
        "trigger": "Quinzenal · Qui 08h30",
        "autoKind": "Ação Agendada",
        "title": "Agenda de Webinars, Eventos e Submissões",
        "timeSaved": "15 min/quinz",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Verifica os próximos 30 dias em busca de webinars e eventos, prazos de envio e roteiros no Drive.",
        "template": "A cada duas semanas na quinta-feira às 8h30, verifique eventos ou webinars nos próximos 30 dias no @Google Calendar, busque comunicados dos últimos 14 dias no @Gmail sobre {keyword} e vincule roteiros no @Google Drive. Alerte prazos de envio.",
        "vars": {
          "keyword": "webinar OR evento OR palestrante"
        },
        "simSteps": [
          "Consulta próximos 30 dias",
          "Lê e-mails de organização (14d)",
          "Sinaliza prazos"
        ],
        "simOutput": "Eventos (30 dias):\n• Envio de slides em 9 dias\n• Roteiro vinculado no Drive"
      },
      {
        "id": "mk-auto-ugc",
        "mode": "auto",
        "trigger": "Semanal · Ter 11h00",
        "autoKind": "Ação Agendada",
        "title": "Radar de Depoimentos e Provas Sociais",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Captura elogios e depoimentos de clientes nos últimos 7 dias para alimentar cases e anúncios.",
        "template": "Toda terça-feira às 11h00, pesquise no @Gmail dos últimos 7 dias feedbacks positivos ou {keyword} e compare com o registro de depoimentos no @Google Drive. Destaque frases publicáveis e quais precisam de autorização.",
        "vars": {
          "keyword": "depoimento OR avaliação OR adorei"
        },
        "simSteps": [
          "Varre feedbacks positivos (7d)",
          "Cruza registro no Drive",
          "Marca pedidos de permissão"
        ],
        "simOutput": "Provas Sociais:\n• 3 frases fortes coletadas\n• 1 candidato a case"
      },
      {
        "id": "mk-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Ferramentas e Contratos",
        "timeSaved": "25 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Audita renovações de SaaS, contratos de agência e calendário de lançamentos dos próximos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 9h00, revise contratos no @Google Drive, avisos de renovação no @Gmail dos últimos 90 dias sobre {keyword} e lançamentos no @Google Calendar. Aponte renovações e ajustes de verba.",
        "vars": {
          "keyword": "agência OR renovação SaaS"
        },
        "simSteps": [
          "Audita contratos (90d)",
          "Confere lançamentos",
          "Sinaliza renovações"
        ],
        "simOutput": "Revisão Trimestral:\n• 2 ferramentas renovam em 60 dias\n• Contrato de agência em revisão"
      },
      {
        "id": "mk-man-deliverables",
        "mode": "manual",
        "title": "Auditoria de Entregáveis e Parcerias",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Liste entregáveis, datas de revisão e mensagens-chave de uma campanha específica.",
        "template": "Usando @Gmail e @Google Drive, liste entregáveis, datas de revisão e pontos-chave de {keyword}.",
        "vars": {
          "keyword": "patrocínio parceiro"
        },
        "simSteps": [
          "Lê briefing no Drive",
          "Checa revisões no Gmail"
        ],
        "simOutput": "Checklist de entregáveis pronto."
      },
      {
        "id": "mk-man-feedback",
        "mode": "manual",
        "title": "Resumo de Feedbacks de Cliente",
        "timeSaved": "10 min",
        "apps": [
          "gmail"
        ],
        "summary": "Transforme longas threads de e-mail em uma lista organizada por prioridade.",
        "template": "@Gmail resuma feedbacks sobre {keyword} dos últimos 14 dias por prioridade.",
        "vars": {
          "keyword": "novo site"
        },
        "simSteps": [
          "Agrupa mensagens",
          "Ordena por prioridade"
        ],
        "simOutput": "Lista dividida em Alta / Média / Aprovado."
      },
      {
        "id": "mk-man-repurpose",
        "mode": "manual",
        "title": "Transformar um Documento em Posts Multicanal",
        "timeSaved": "25 min",
        "apps": [
          "drive"
        ],
        "summary": "Converte um artigo, transcrição ou case do Drive em post de LinkedIn, newsletter e ganchos de Reels.",
        "template": "Leia o documento no @Google Drive chamado {doc_name}. Reaproveite o conteúdo criando: (1) um post de LinkedIn com gancho forte, (2) um bloco de newsletter de 120 palavras e (3) 3 ganchos para Reels focados em {audience}.",
        "vars": {
          "doc_name": "Estudo de Caso Q2",
          "audience": "empreendedores B2B"
        },
        "simSteps": [
          "Lê material base no Drive",
          "Extrai dados e argumentos",
          "Gera 3 formatos prontos"
        ],
        "simOutput": "Pacote de Conteúdo Pronto:\n• 1 post LinkedIn · 1 bloco newsletter\n• 3 ganchos curtos para Reels"
      },
      {
        "id": "mk-man-brief",
        "mode": "manual",
        "title": "Montar Briefing de Campanha a partir de E-mails",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Organiza e-mails soltos de stakeholders e links do Drive em um briefing criativo de 1 página.",
        "template": "Analise os e-mails no @Gmail e arquivos no @Google Drive sobre {campaign}. Monte um briefing criativo de 1 página com: Objetivo, Público-Alvo, Mensagem Central, Entregáveis, Prazos e Dúvidas em Aberto.",
        "vars": {
          "campaign": "Lançamento Primavera"
        },
        "simSteps": [
          "Reúne e-mails de alinhamento",
          "Vincula referências do Drive",
          "Estrutura briefing de 1 página"
        ],
        "simOutput": "Briefing Criativo Pronto:\n• Objetivo, entregas e prazos organizados\n• 2 definições pendentes sinalizadas"
      },
      {
        "id": "mk-man-competitor",
        "mode": "manual",
        "title": "Consolidar Notas de Concorrentes e Posicionamento",
        "timeSaved": "18 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Cruza anotações de concorrentes no Drive com feedbacks do Gmail para gerar ângulos de diferenciação.",
        "template": "Revise as notas de concorrência no @Google Drive e feedbacks recentes no @Gmail citando {competitor}. Resuma o posicionamento deles, 3 lacunas que podemos explorar e 3 ângulos de campanha.",
        "vars": {
          "competitor": "Concorrente X OU preço"
        },
        "simSteps": [
          "Lê análises no Drive",
          "Cruza feedbacks do Gmail",
          "Gera 3 ângulos de diferenciação"
        ],
        "simOutput": "Mapa de Posicionamento:\n• 3 brechas da concorrência mapeadas\n• 3 ganchos prontos para anúncios"
      }
    ]
  },
  "engineering": {
    "en": [
      {
        "id": "en-auto-standup",
        "mode": "auto",
        "trigger": "Weekdays · 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Standup, Calendar & Blocker Brief",
        "timeSaved": "15 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Prepares a crisp standup update from yesterday's meetings, urgent alerts in Gmail, and active tech specs in Drive.",
        "template": "Every weekday at 8:30 AM, review today's @Google Calendar meetings, scan @Gmail from the last 24 hours for CI/CD, incident, or {keyword} emails, and link active RFCs/specs in @Google Drive. Format into Yesterday/Done, Today, and Blockers.",
        "vars": {
          "keyword": "incident OR PR review OR blocker"
        },
        "simSteps": [
          "Checks today's Calendar",
          "Scans 24h alerts & PR emails",
          "Links active Drive RFCs"
        ],
        "simOutput": "Standup Brief:\n• 2 design reviews today\n• 1 flaky test alert flagged\n• Auth RFC v2 linked"
      },
      {
        "id": "en-auto-incidents",
        "mode": "auto",
        "trigger": "Weekdays · 7:45 AM",
        "autoKind": "Scheduled Action",
        "title": "Overnight Alerts & Postmortem Follow-Up Scan",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Summarizes overnight monitoring alerts, outage threads, and pending postmortem action dates from the last 24 hours.",
        "template": "Every weekday at 7:45 AM, check @Gmail from the last 24 hours for alerts, outages, or {keyword}. Extract severity, affected service, and any promised fix dates to track on @Google Calendar, linking relevant runbooks in @Google Drive.",
        "vars": {
          "keyword": "alert OR outage OR postmortem"
        },
        "simSteps": [
          "Scans 24h incident emails",
          "Extracts severity & dates",
          "Links matching Drive runbooks"
        ],
        "simOutput": "Overnight Alert Summary:\n• 1 P2 latency spike (resolved)\n• Postmortem review date noted"
      },
      {
        "id": "en-auto-sprint",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Sprint Kickoff & Spec Readiness Check",
        "timeSaved": "20 min/biweekly",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Gathers sprint ceremonies, updated architecture specs, and open stakeholder questions before sprint planning.",
        "template": "Every two weeks on Monday at 8:00 AM, review sprint ceremonies for the next 14 days on @Google Calendar, list updated specs or PRDs in @Google Drive matching {keyword}, and summarize open scope questions from @Gmail over the past 14 days.",
        "vars": {
          "keyword": "sprint OR PRD OR RFC"
        },
        "simSteps": [
          "Checks 14d sprint schedule",
          "Lists updated Drive specs",
          "Summarizes open questions"
        ],
        "simOutput": "Sprint Readiness:\n• 4 updated specs linked\n• 2 scope questions unresolved"
      },
      {
        "id": "en-auto-vendors",
        "mode": "auto",
        "trigger": "Weekly · Wed 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Cloud Bills, API Notices & Deprecation Watch",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Catches breaking API changes, EOL announcements, and cloud billing invoices from the past 7 days.",
        "template": "Every Wednesday at 9:00 AM, scan @Gmail messages and PDF invoices from the past 7 days matching {keyword} (deprecation, EOL, security advisory, cloud bill). Extract sunset/due dates to log on @Google Calendar and compare against our stack doc in @Google Drive.",
        "vars": {
          "keyword": "deprecation OR EOL OR security advisory OR cloud bill"
        },
        "simSteps": [
          "Scans 7d technical notices",
          "Extracts sunset & due dates",
          "Cross-checks stack doc"
        ],
        "simOutput": "Tech Notices:\n• API v2 deprecation in 74 days\n• Cloud bill variance flagged (+8%)"
      },
      {
        "id": "en-auto-reviews",
        "mode": "auto",
        "trigger": "Weekly · Thu 3:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Design Review & Stakeholder Threads",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags architecture questions, vendor emails, or PM asks from the past 7 days awaiting your reply.",
        "template": "Every Thursday at 3:30 PM, find @Gmail threads from the past 7 days matching {keyword} with no reply from me. Prioritize blockers and suggest 3 open 30-minute @Google Calendar slots next week for syncs.",
        "vars": {
          "keyword": "architecture OR RFC OR technical question"
        },
        "simSteps": [
          "Finds unanswered tech threads (7d)",
          "Ranks by blocker impact",
          "Suggests free Calendar slots"
        ],
        "simOutput": "Pending Tech Replies:\n• 2 RFC questions waiting\n• Slots: Mon 11:00, Tue 15:00, Thu 10:30"
      },
      {
        "id": "en-auto-release",
        "mode": "auto",
        "trigger": "Weekly · Fri 2:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Release Notes & Changelog Digest",
        "timeSaved": "20 min/week",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Pulls launch updates, QA sign-offs, and bug-bash notes from the past 7 days into a draft release digest.",
        "template": "Every Friday at 2:00 PM, gather release docs updated in the past 7 days in @Google Drive and QA/deploy emails in @Gmail about {keyword}. Draft a structured release summary noting any upcoming freeze windows on @Google Calendar.",
        "vars": {
          "keyword": "release OR changelog OR deploy"
        },
        "simSteps": [
          "Checks 7d Drive release notes",
          "Summarizes QA sign-offs",
          "Flags upcoming freeze dates"
        ],
        "simOutput": "Release Digest:\n• 3 features shipped this week\n• Freeze window starts Tuesday 18:00"
      },
      {
        "id": "en-auto-security",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Security, Cert & Access Renewal Check",
        "timeSaved": "20 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Monitors TLS certificate expiries, token rotations, SOC 2 requests, and vendor security notices from the past 30 days.",
        "template": "On the 1st of every month at 9:00 AM, check @Gmail from the past 30 days and security trackers in @Google Drive for {keyword} (certificate expiry, key rotation, pen test, SOC 2). List deadlines in the next 90 days for @Google Calendar.",
        "vars": {
          "keyword": "certificate OR SOC 2 OR security OR rotation"
        },
        "simSteps": [
          "Scans 30d security alerts",
          "Checks Drive compliance sheet",
          "Flags 90d rotation deadlines"
        ],
        "simOutput": "Security Watch:\n• Staging cert expires in 31 days\n• Quarterly access review due in 18 days"
      },
      {
        "id": "en-auto-hiring",
        "mode": "auto",
        "trigger": "Weekly · Tue 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Upcoming Tech Interviews & Debrief Prep",
        "timeSaved": "15 min/week",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Matches next week's interviews with recruiter briefs and interview rubrics stored in Drive.",
        "template": "Every Tuesday at 8:30 AM, check @Google Calendar for engineering interviews in the next 7 days, pull candidate/recruiter notes from @Gmail for {keyword}, and link the relevant rubric in @Google Drive.",
        "vars": {
          "keyword": "interview OR candidate OR rubric"
        },
        "simSteps": [
          "Finds next 7d interviews",
          "Links recruiter emails",
          "Attaches rubric docs"
        ],
        "simOutput": "Interview Prep:\n• 3 technical interviews scheduled\n• System-design rubric linked"
      },
      {
        "id": "en-auto-retro",
        "mode": "auto",
        "trigger": "Biweekly · Fri 3:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Biweekly Action Items & Tech-Debt Check",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Collects unresolved retro action items and tech-debt notes from the past 14 days so nothing slips.",
        "template": "Every two weeks on Friday at 3:00 PM, review retro docs updated in the past 14 days in @Google Drive and follow-up threads in @Gmail about {keyword}. List open owners, completed wins, and stalled items.",
        "vars": {
          "keyword": "retrospective OR tech debt OR action item"
        },
        "simSteps": [
          "Reviews 14d retro notes",
          "Tracks completed vs. open items",
          "Flags stalled debt tasks"
        ],
        "simOutput": "Retro Tracker:\n• 4 items completed\n• 2 reliability tasks still open"
      },
      {
        "id": "en-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Infrastructure & Roadmap Review",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Consolidates cloud cost trends, roadmap docs, and key architecture decisions from the past 90 days.",
        "template": "On the 1st Monday of each quarter at 8:30 AM, review architecture docs in @Google Drive, cloud/vendor notices in @Gmail from the past 90 days matching {keyword}, and major launches on @Google Calendar. Summarize risks and next-quarter priorities.",
        "vars": {
          "keyword": "roadmap OR infrastructure OR cloud cost"
        },
        "simSteps": [
          "Audits 90d docs & notices",
          "Checks upcoming launches",
          "Outlines Q priorities"
        ],
        "simOutput": "Quarterly Tech Review:\n• 2 legacy migrations flagged\n• Cost-saving targets listed"
      },
      {
        "id": "en-man-rfc",
        "mode": "manual",
        "title": "Sprint & Architecture Prep",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Summarize one specific RFC doc and open email questions right before a design review.",
        "template": "@Google Calendar find my next meeting about {keyword}. Summarize the RFC in @Google Drive and open questions in @Gmail.",
        "vars": {
          "keyword": "API migration"
        },
        "simSteps": [
          "Finds meeting",
          "Summarizes RFC & threads"
        ],
        "simOutput": "Design Review Brief ready."
      },
      {
        "id": "en-man-roadmap",
        "mode": "manual",
        "title": "Quarterly Roadmap Summary",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compare a roadmap Doc against recent stakeholder scope-change emails.",
        "template": "Summarize my {keyword} doc in @Google Drive and flag timeline shifts mentioned in @Gmail.",
        "vars": {
          "keyword": "Q4 engineering roadmap"
        },
        "simSteps": [
          "Reads roadmap",
          "Checks scope changes in Gmail"
        ],
        "simOutput": "4 milestones summarized + 1 shifted deadline flagged."
      },
      {
        "id": "en-man-postmortem",
        "mode": "manual",
        "title": "Draft Incident Postmortem from Thread & Docs",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Turns incident alert emails and war-room notes into a blameless postmortem with timeline and action items.",
        "template": "Find incident emails in @Gmail and troubleshooting notes in @Google Drive matching {incident}. Draft a blameless postmortem with: Impact Summary, Timeline, Root Cause, What Went Well, and Preventive Action Items.",
        "vars": {
          "incident": "checkout outage OR latency spike"
        },
        "simSteps": [
          "Gathers incident emails & notes",
          "Builds chronological timeline",
          "Drafts blameless postmortem"
        ],
        "simOutput": "Postmortem Draft Ready:\n• Timeline + Root Cause structured\n• 4 preventive follow-up tickets listed"
      },
      {
        "id": "en-man-release",
        "mode": "manual",
        "title": "Generate User-Friendly Release Notes",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Translates technical changelog docs or sprint notes into crisp release notes for customers and leadership.",
        "template": "Read the changelog or sprint notes in @Google Drive matching {release_doc}. Write two versions of release notes: (1) customer-facing highlights focusing on benefits, and (2) an internal engineering summary of key fixes.",
        "vars": {
          "release_doc": "v2.4 Sprint Notes"
        },
        "simSteps": [
          "Reads technical changelog in Drive",
          "Translates commits to benefits",
          "Outputs external + internal notes"
        ],
        "simOutput": "Release Notes Ready:\n• Customer highlights (4 bullets)\n• Internal technical summary included"
      },
      {
        "id": "en-man-onboarding",
        "mode": "manual",
        "title": "New Engineer Onboarding Pack Lookup",
        "timeSaved": "18 min",
        "apps": [
          "drive",
          "calendar"
        ],
        "summary": "Compiles architecture docs, setup guides, and key recurring ceremonies for a new teammate's first week.",
        "template": "Search @Google Drive for architecture docs, runbooks, and setup guides matching {team_keyword}, and check @Google Calendar for recurring team ceremonies. Compile a clean Day-1 to Day-5 onboarding checklist.",
        "vars": {
          "team_keyword": "onboarding OR architecture OR runbook"
        },
        "simSteps": [
          "Finds setup & architecture docs",
          "Lists recurring team rituals",
          "Builds 5-day onboarding plan"
        ],
        "simOutput": "Onboarding Pack Ready:\n• 6 essential Drive docs linked\n• Week-1 ceremony schedule compiled"
      }
    ],
    "pt": [
      {
        "id": "en-auto-standup",
        "mode": "auto",
        "trigger": "Dias úteis · 08h30",
        "autoKind": "Ação Agendada",
        "title": "Briefing Diário de Daily, PRs e Bloqueios",
        "timeSaved": "15 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Prepara sua atualização diária com reuniões do dia, alertas das últimas 24 horas e specs ativas no Drive.",
        "template": "Todo dia útil às 8h30, revise reuniões de hoje no @Google Calendar, verifique o @Gmail das últimas 24 horas buscando alertas, PRs ou {keyword}, e vincule RFCs ou specs no @Google Drive. Organize em: Feito, Hoje e Bloqueios.",
        "vars": {
          "keyword": "incidente OR PR OR bloqueio"
        },
        "simSteps": [
          "Consulta agenda de hoje",
          "Varre alertas (24h)",
          "Vincula RFCs no Drive"
        ],
        "simOutput": "Resumo da Daily:\n• 2 design reviews hoje\n• 1 alerta de teste instável\n• RFC v2 vinculada"
      },
      {
        "id": "en-auto-incidents",
        "mode": "auto",
        "trigger": "Dias úteis · 07h45",
        "autoKind": "Ação Agendada",
        "title": "Alertas Noturnos e Prazos de Postmortem",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Resume incidentes da madrugada, threads de outage e datas de ação combinadas nas últimas 24 horas.",
        "template": "Todo dia útil às 7h45, verifique no @Gmail das últimas 24 horas alertas, quedas ou {keyword}. Extraia severidade, serviço afetado e prazos de correção para acompanhar no @Google Calendar, vinculando runbooks no @Google Drive.",
        "vars": {
          "keyword": "alerta OR incidente OR postmortem"
        },
        "simSteps": [
          "Varre alertas (24h)",
          "Extrai severidade e prazos",
          "Vincula runbooks"
        ],
        "simOutput": "Resumo da Madrugada:\n• 1 pico de latência resolvido\n• Revisão de postmortem pendente"
      },
      {
        "id": "en-auto-sprint",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Início de Sprint e Checagem de Specs",
        "timeSaved": "20 min/quinz",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Reúne rituais da sprint, especificações atualizadas e dúvidas abertas antes do planning.",
        "template": "A cada duas semanas na segunda-feira às 8h00, revise os rituais dos próximos 14 dias no @Google Calendar, liste specs/PRDs atualizados no @Google Drive sobre {keyword} e resuma dúvidas em aberto no @Gmail dos últimos 14 dias.",
        "vars": {
          "keyword": "sprint OR PRD OR RFC"
        },
        "simSteps": [
          "Consulta agenda da sprint",
          "Lista specs no Drive",
          "Resume dúvidas abertas"
        ],
        "simOutput": "Prontidão de Sprint:\n• 4 specs vinculadas\n• 2 dúvidas de escopo abertas"
      },
      {
        "id": "en-auto-vendors",
        "mode": "auto",
        "trigger": "Semanal · Qua 09h00",
        "autoKind": "Ação Agendada",
        "title": "Faturas Cloud, APIs e Avisos de Depreciação",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Monitora mudanças de API, fim de suporte (EOL) e faturas cloud recebidas nos últimos 7 dias.",
        "template": "Toda quarta-feira às 9h00, verifique no @Gmail mensagens e faturas PDF dos últimos 7 dias sobre {keyword} (depreciação, EOL, segurança, fatura cloud). Extraia datas limite para o @Google Calendar e compare com a doc de stack no @Google Drive.",
        "vars": {
          "keyword": "depreciação OR EOL OR segurança OR fatura cloud"
        },
        "simSteps": [
          "Varre avisos técnicos (7d)",
          "Extrai prazos",
          "Cruza doc de arquitetura"
        ],
        "simOutput": "Avisos Técnicos:\n• API v2 será descontinuada em 74 dias\n• Fatura cloud +8% no período"
      },
      {
        "id": "en-auto-reviews",
        "mode": "auto",
        "trigger": "Semanal · Qui 15h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Dúvidas Técnicas Sem Resposta",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Lista threads de arquitetura ou pedidos de stakeholders dos últimos 7 dias sem retorno.",
        "template": "Toda quinta-feira às 15h30, encontre threads no @Gmail dos últimos 7 dias sobre {keyword} ainda sem resposta minha. Priorize bloqueios e sugira 3 horários livres no @Google Calendar na próxima semana.",
        "vars": {
          "keyword": "arquitetura OR RFC OR dúvida técnica"
        },
        "simSteps": [
          "Busca pendências (7d)",
          "Prioriza impacto",
          "Sugere horários livres"
        ],
        "simOutput": "Respostas Técnicas:\n• 2 dúvidas de RFC pendentes\n• Horários: Seg 11h, Ter 15h, Qui 10h30"
      },
      {
        "id": "en-auto-release",
        "mode": "auto",
        "trigger": "Semanal · Sex 14h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo Semanal de Releases e Changelog",
        "timeSaved": "20 min/sem",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Consolida notas de versão, validações de QA e janelas de deploy dos últimos 7 dias.",
        "template": "Toda sexta-feira às 14h00, reúna notas de release atualizadas nos últimos 7 dias no @Google Drive e e-mails de QA/deploy no @Gmail sobre {keyword}. Monte um resumo estruturado destacando janelas de freeze no @Google Calendar.",
        "vars": {
          "keyword": "release OR changelog OR deploy"
        },
        "simSteps": [
          "Coleta docs de release (7d)",
          "Resume aprovações de QA",
          "Alerta freeze windows"
        ],
        "simOutput": "Resumo de Release:\n• 3 funcionalidades entregues\n• Freeze começa terça 18h"
      },
      {
        "id": "en-auto-security",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Certificados, Chaves e Segurança",
        "timeSaved": "20 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Acompanha vencimento de certificados TLS, rotação de chaves e auditorias nos últimos 30 dias.",
        "template": "No dia 1º de cada mês às 9h00, verifique no @Gmail dos últimos 30 dias e controles no @Google Drive sobre {keyword} (certificados, rotação de chaves, pentest, auditoria). Liste prazos dos próximos 90 dias para o @Google Calendar.",
        "vars": {
          "keyword": "certificado OR segurança OR rotação"
        },
        "simSteps": [
          "Varre alertas de segurança (30d)",
          "Confere controles no Drive",
          "Aponta prazos em 90 dias"
        ],
        "simOutput": "Segurança:\n• Certificado de staging vence em 31 dias\n• Revisão trimestral de acessos em 18 dias"
      },
      {
        "id": "en-auto-hiring",
        "mode": "auto",
        "trigger": "Semanal · Ter 08h30",
        "autoKind": "Ação Agendada",
        "title": "Preparo de Entrevistas Técnicas da Semana",
        "timeSaved": "15 min/sem",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Vincula entrevistas dos próximos 7 dias a notas do recrutamento e roteiros técnicos no Drive.",
        "template": "Toda terça-feira às 8h30, confira entrevistas técnicas no @Google Calendar nos próximos 7 dias, puxe notas do @Gmail sobre {keyword} e vincule o roteiro de avaliação no @Google Drive.",
        "vars": {
          "keyword": "entrevista OR candidato OR avaliação"
        },
        "simSteps": [
          "Lista entrevistas (7d)",
          "Vincula e-mails de RH",
          "Anexa roteiro técnico"
        ],
        "simOutput": "Entrevistas:\n• 3 entrevistas técnicas agendadas\n• Roteiro vinculado"
      },
      {
        "id": "en-auto-retro",
        "mode": "auto",
        "trigger": "Quinzenal · Sex 15h00",
        "autoKind": "Ação Agendada",
        "title": "Acompanhamento de Retro e Débito Técnico",
        "timeSaved": "15 min/quinz",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Reúne itens abertos de retrospectivas e débito técnico dos últimos 14 dias.",
        "template": "A cada duas semanas na sexta-feira às 15h00, revise atas de retro atualizadas nos últimos 14 dias no @Google Drive e threads no @Gmail sobre {keyword}. Liste itens concluídos, pendentes e parados.",
        "vars": {
          "keyword": "retrospectiva OR débito técnico"
        },
        "simSteps": [
          "Revisa atas de 14 dias",
          "Compara concluídos vs. abertos",
          "Destaca itens parados"
        ],
        "simOutput": "Controle de Retro:\n• 4 ações concluídas\n• 2 tarefas de confiabilidade abertas"
      },
      {
        "id": "en-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Infra e Roadmap",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Consolida custos cloud, decisões técnicas e roadmap dos últimos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 8h30, revise documentos de arquitetura no @Google Drive, comunicados cloud no @Gmail dos últimos 90 dias sobre {keyword} e lançamentos no @Google Calendar. Resuma riscos e prioridades.",
        "vars": {
          "keyword": "roadmap OR infraestrutura OR custo cloud"
        },
        "simSteps": [
          "Audita 90 dias de docs e avisos",
          "Confere lançamentos",
          "Define prioridades"
        ],
        "simOutput": "Revisão Trimestral:\n• 2 migrações legadas priorizadas\n• Metas de otimização listadas"
      },
      {
        "id": "en-man-rfc",
        "mode": "manual",
        "title": "Preparação para Reunião Técnica / RFC",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Resuma uma RFC específica e dúvidas do Gmail antes da reunião de arquitetura.",
        "template": "@Google Calendar encontre minha próxima reunião sobre {keyword}. Resuma a RFC no @Google Drive e dúvidas abertas no @Gmail.",
        "vars": {
          "keyword": "migração de API"
        },
        "simSteps": [
          "Busca reunião",
          "Resume RFC e threads"
        ],
        "simOutput": "Briefing técnico pronto."
      },
      {
        "id": "en-man-roadmap",
        "mode": "manual",
        "title": "Resumo de Roadmap Trimestral",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compare o roadmap do Drive com alterações de escopo enviadas por e-mail.",
        "template": "Resuma {keyword} no @Google Drive e destaque alterações de prazo mencionadas no @Gmail.",
        "vars": {
          "keyword": "roadmap Q4"
        },
        "simSteps": [
          "Lê roadmap",
          "Checa e-mails"
        ],
        "simOutput": "4 marcos resumidos + 1 desvio destacado."
      },
      {
        "id": "en-man-postmortem",
        "mode": "manual",
        "title": "Redigir Postmortem de Incidente com Base em E-mails",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Transforma alertas de incidente no Gmail e notas no Drive em um postmortem estruturado e sem caça às bruxas.",
        "template": "Encontre e-mails de incidente no @Gmail e anotações no @Google Drive sobre {incident}. Redija um postmortem objetivo com: Impacto, Linha do Tempo, Causa Raiz, O que Funcionou Bem e Ações Preventivas.",
        "vars": {
          "incident": "instabilidade checkout OU pico de latência"
        },
        "simSteps": [
          "Reúne alertas e notas do incidente",
          "Monta linha do tempo",
          "Estrutura postmortem e ações"
        ],
        "simOutput": "Postmortem Pronto:\n• Linha do tempo e causa raiz claros\n• 4 ações preventivas priorizadas"
      },
      {
        "id": "en-man-release",
        "mode": "manual",
        "title": "Gerar Release Notes Claras para Clientes e Time",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Traduz changelogs técnicos do Drive em comunicados de atualização claros para clientes e liderança.",
        "template": "Leia as notas da sprint ou changelog no @Google Drive chamado {release_doc}. Gere duas versões: (1) novidades voltadas ao cliente focadas em valor e (2) resumo técnico interno das principais correções.",
        "vars": {
          "release_doc": "Notas Sprint v2.4"
        },
        "simSteps": [
          "Lê changelog técnico no Drive",
          "Traduz entregas em benefícios",
          "Gera versão externa e interna"
        ],
        "simOutput": "Release Notes Prontas:\n• Destaques para clientes (4 tópicos)\n• Resumo técnico interno anexado"
      },
      {
        "id": "en-man-onboarding",
        "mode": "manual",
        "title": "Pacote de Onboarding para Novo Desenvolvedor",
        "timeSaved": "18 min",
        "apps": [
          "drive",
          "calendar"
        ],
        "summary": "Reúne docs de arquitetura, guias de ambiente e ritos recorrentes para a primeira semana de um novo dev.",
        "template": "Pesquise no @Google Drive docs de arquitetura, runbooks e guias de setup com {team_keyword}, e confira no @Google Calendar os ritos recorrentes do time. Monte um checklist enxuto do Dia 1 ao Dia 5.",
        "vars": {
          "team_keyword": "onboarding OR arquitetura OR runbook"
        },
        "simSteps": [
          "Busca guias e arquitetura no Drive",
          "Lista ritos recorrentes na Agenda",
          "Cria checklist de 5 dias"
        ],
        "simOutput": "Guia de Onboarding Pronto:\n• 6 documentos essenciais vinculados\n• Agenda de ritos da 1ª semana pronta"
      }
    ]
  },
  "sales": {
    "en": [
      {
        "id": "sl-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 7:45 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Call Prep & Active Deal Brief",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Preps today's prospect calls with recent email replies from the last 24 hours and matching proposals in Drive.",
        "template": "Every weekday at 7:45 AM, list today's prospect and client meetings on @Google Calendar, summarize new replies from @Gmail in the last 24 hours matching {keyword}, and link the latest proposals or decks in @Google Drive.",
        "vars": {
          "keyword": "proposal OR pricing OR demo"
        },
        "simSteps": [
          "Lists today's sales calls",
          "Summarizes 24h prospect replies",
          "Links active proposals"
        ],
        "simOutput": "Morning Sales Brief:\n• 4 calls today (decks linked)\n• 2 pricing replies overnight"
      },
      {
        "id": "sl-auto-stale",
        "mode": "auto",
        "trigger": "Weekly · Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Stalled Deal & No-Reply Pipeline Radar",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Finds open prospects or proposal threads quiet for 7+ days so deals don't go cold.",
        "template": "Every Monday at 8:30 AM, scan @Gmail from the past 14 days for active threads matching {keyword} with no response in 7+ days. Cross-check deal notes in @Google Drive and draft a concise check-in angle for each.",
        "vars": {
          "keyword": "proposal OR quote OR follow up"
        },
        "simSteps": [
          "Scans 14d deal threads",
          "Flags 7+ days silent",
          "Suggests re-engagement angles"
        ],
        "simOutput": "Stalled Deals:\n• 3 proposals quiet 7+ days\n• Tailored bump hooks drafted"
      },
      {
        "id": "sl-auto-renewals",
        "mode": "auto",
        "trigger": "Monthly · 1st 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "90-Day Contract Renewal & Expansion Watch",
        "timeSaved": "25 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Flags customer contracts renewing in the next 90 days so you can start QBR and expansion conversations early.",
        "template": "On the 1st of every month at 8:30 AM, check signed agreements in @Google Drive and customer threads from the past 30 days in @Gmail for {keyword}. List renewals due within 90 days and suggest @Google Calendar outreach dates.",
        "vars": {
          "keyword": "renewal OR expansion OR annual contract"
        },
        "simSteps": [
          "Checks Drive contracts",
          "Reviews 30d account emails",
          "Flags 90d renewals"
        ],
        "simOutput": "Renewal Watch:\n• 3 accounts renewing within 60 days\n• 1 expansion signal flagged"
      },
      {
        "id": "sl-auto-invoices",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Signed SOW, PO & Payment Milestone Check",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Extracts PO approvals, signed order dates, and invoice due dates from emails and PDFs in the past 7 days.",
        "template": "Every Friday at 3:00 PM, scan @Gmail messages and PDF attachments from the past 7 days matching {keyword}. Extract customer, amount, and key billing/kickoff dates, match with Drive folders/sheets, and draft @Google Calendar reminders.",
        "vars": {
          "keyword": "purchase order OR signed SOW OR invoice"
        },
        "simSteps": [
          "Scans 7d POs & signed PDFs",
          "Extracts billing dates",
          "Prepares Calendar milestones"
        ],
        "simOutput": "Closed/Billing Milestones:\n• 2 POs received this week\n• Kickoff & billing reminders ready"
      },
      {
        "id": "sl-auto-leads",
        "mode": "auto",
        "trigger": "Weekdays · 4:30 PM",
        "autoKind": "Scheduled Action",
        "title": "End-of-Day Inbound Lead Triage",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Groups new inbound inquiries from the last 24 hours by fit and suggests next available demo slots.",
        "template": "Every weekday at 4:30 PM, review inbound messages from the last 24 hours in @Gmail matching {keyword}. Rank by apparent intent/company context and pair with 3 open demo slots from @Google Calendar in the next 3 business days.",
        "vars": {
          "keyword": "demo request OR pricing inquiry OR contact us"
        },
        "simSteps": [
          "Reads 24h inbound leads",
          "Ranks intent",
          "Matches next 3-day demo slots"
        ],
        "simOutput": "Inbound Triage:\n• 3 demo requests summarized\n• Next open slots paired"
      },
      {
        "id": "sl-auto-qbr",
        "mode": "auto",
        "trigger": "Biweekly · Thu 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Upcoming QBR & Exec Briefing Prep",
        "timeSaved": "20 min/biweekly",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Prepares executive check-ins scheduled in the next 14 days by pulling account notes and recent support escalations.",
        "template": "Every two weeks on Thursday at 9:00 AM, check @Google Calendar for QBRs or exec calls in the next 14 days, gather account decks in @Google Drive for {keyword}, and flag any recent risks or escalations from @Gmail in the past 30 days.",
        "vars": {
          "keyword": "QBR OR executive review OR escalation"
        },
        "simSteps": [
          "Finds next 14d QBRs",
          "Links Drive account decks",
          "Flags 30d escalations"
        ],
        "simOutput": "QBR Prep:\n• 2 executive reviews ahead\n• 1 open support item noted"
      },
      {
        "id": "sl-auto-forecast",
        "mode": "auto",
        "trigger": "Weekly · Fri 4:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Pipeline Wins & Commit Recap",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Summarizes closed deals, key objections, and next-week meetings for your Friday forecast update.",
        "template": "Every Friday at 4:00 PM, summarize prospect activity from the past 7 days in @Gmail, meetings held/upcoming on @Google Calendar, and updated pipeline sheets in @Google Drive for {keyword}. Output Wins, Risks, and Next Week's Top 5.",
        "vars": {
          "keyword": "forecast OR commit OR deal"
        },
        "simSteps": [
          "Aggregates 7d emails & calls",
          "Reads Drive forecast sheet",
          "Outputs manager-ready recap"
        ],
        "simOutput": "Weekly Forecast Recap:\n• 2 deals moved to Verbal Commit\n• Top 3 objections logged"
      },
      {
        "id": "sl-auto-competitors",
        "mode": "auto",
        "trigger": "Biweekly · Tue 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Competitor Mention & Objection Digest",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Collects every prospect email mentioning competitors or pricing pushback from the past 14 days.",
        "template": "Every two weeks on Tuesday at 10:00 AM, search @Gmail from the past 14 days for mentions of {keyword} (competitor names, discounting, objections). Compare against battlecards in @Google Drive and highlight repeated patterns.",
        "vars": {
          "keyword": "competitor OR alternative OR too expensive"
        },
        "simSteps": [
          "Scans 14d prospect emails",
          "Matches Drive battlecards",
          "Summarizes objection trends"
        ],
        "simOutput": "Competitive Signal:\n• Competitor X mentioned in 3 threads\n• New ROI counter-point needed"
      },
      {
        "id": "sl-auto-events",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Trade Shows, Dinners & Prospect Follow-Ups",
        "timeSaved": "15 min/month",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Lists upcoming field events in the next 30 days and ensures recent event contacts received follow-ups.",
        "template": "On the 15th of every month at 9:00 AM, check @Google Calendar for trade shows or client dinners in the next 30 days and verify @Gmail threads from the past 30 days matching {keyword} to flag any event leads without follow-up.",
        "vars": {
          "keyword": "conference OR dinner OR event lead"
        },
        "simSteps": [
          "Checks next 30d field events",
          "Audits 30d event leads",
          "Flags missed follow-ups"
        ],
        "simOutput": "Event Pipeline:\n• 1 summit in 19 days\n• 4 event intros awaiting follow-up"
      },
      {
        "id": "sl-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Territory & Win/Loss Digest",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews closed-won/lost notes and pipeline docs from the past 90 days to sharpen next quarter's play.",
        "template": "On the 1st Monday of each quarter at 9:00 AM, analyze pipeline docs in @Google Drive, key prospect threads from the past 90 days in @Gmail about {keyword}, and milestone dates on @Google Calendar. Summarize top win themes and loss reasons.",
        "vars": {
          "keyword": "closed-won OR closed-lost OR territory"
        },
        "simSteps": [
          "Reviews 90d pipeline docs",
          "Synthesizes win/loss themes",
          "Proposes next-Q focus"
        ],
        "simOutput": "Quarterly Sales Digest:\n• Top 3 win drivers identified\n• 2 pricing lessons highlighted"
      },
      {
        "id": "sl-man-call",
        "mode": "manual",
        "title": "Deal Room Call Prep",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Brief yourself on one specific prospect’s last objection and pricing before dialing in.",
        "template": "@Google Calendar find my next call with {keyword}. Summarize our @Gmail thread and proposal pricing in @Google Drive.",
        "vars": {
          "keyword": "Northstar prospect"
        },
        "simSteps": [
          "Finds call",
          "Summarizes objection & pricing"
        ],
        "simOutput": "Call Prep Sheet ready."
      },
      {
        "id": "sl-man-board",
        "mode": "manual",
        "title": "Investor / Board Update Prep",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "calendar"
        ],
        "summary": "Condense metrics from Drive ahead of a specific review meeting.",
        "template": "Summarize highlights and risks in {keyword} from @Google Drive ahead of the next review on @Google Calendar.",
        "vars": {
          "keyword": "monthly investor metrics"
        },
        "simSteps": [
          "Reads metrics doc",
          "Formats 5 talking points"
        ],
        "simOutput": "Executive outline ready."
      },
      {
        "id": "sl-man-proposal",
        "mode": "manual",
        "title": "Draft Custom Follow-Up Proposal Email",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Combines discovery email context with your proposal deck in Drive to draft a sharp executive follow-up.",
        "template": "Review my recent @Gmail thread with {prospect} and reference the matching proposal or pricing doc in @Google Drive. Draft a crisp, high-value follow-up email recapping their 3 main pain points, our proposed solution, and a clear next step.",
        "vars": {
          "prospect": "Acme Corp"
        },
        "simSteps": [
          "Reads prospect thread in Gmail",
          "Links proposal details from Drive",
          "Drafts tailored executive follow-up"
        ],
        "simOutput": "Proposal Email Ready:\n• Recaps 3 buyer priorities\n• Clear CTA to confirm kickoff date"
      },
      {
        "id": "sl-man-objection",
        "mode": "manual",
        "title": "Pull Proof Points & Case Studies for Objections",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Finds matching customer case studies, ROI stats, and security docs in Drive to answer a tough buyer objection.",
        "template": "Search @Google Drive for case studies, ROI metrics, or FAQ docs that address the buyer objection: {objection}. Give me 3 concise talking points plus a short email reply I can send right now.",
        "vars": {
          "objection": "implementation timeline and data security"
        },
        "simSteps": [
          "Searches case studies & FAQs in Drive",
          "Extracts relevant proof points",
          "Drafts objection-handling reply"
        ],
        "simOutput": "Objection Playbook:\n• 3 backed proof points from Drive\n• Short, confident email response ready"
      },
      {
        "id": "sl-man-handoff",
        "mode": "manual",
        "title": "Client Kickoff & CS Handoff Summary",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Packages every promise, stakeholder, and timeline from the sales cycle into a clean Customer Success handoff brief.",
        "template": "Review @Gmail threads, signed scope in @Google Drive, and upcoming @Google Calendar kickoff for {account}. Create a 1-page Sales-to-CS handoff brief listing key stakeholders, goals, promised deliverables, and risks to watch.",
        "vars": {
          "account": "Northstar Logistics"
        },
        "simSteps": [
          "Reads closed-won emails & scope",
          "Checks kickoff call on Calendar",
          "Builds CS handoff brief"
        ],
        "simOutput": "CS Handoff Brief Ready:\n• Stakeholders, KPIs & scope summarized\n• Kickoff agenda ready"
      }
    ],
    "pt": [
      {
        "id": "sl-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 07h45",
        "autoKind": "Ação Agendada",
        "title": "Preparo Diário de Ligações e Propostas",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Prepara as reuniões comerciais de hoje com respostas das últimas 24 horas e propostas atualizadas no Drive.",
        "template": "Todo dia útil às 7h45, liste reuniões comerciais de hoje no @Google Calendar, resuma respostas das últimas 24 horas no @Gmail sobre {keyword} e vincule as últimas propostas ou apresentações no @Google Drive.",
        "vars": {
          "keyword": "proposta OR orçamento OR demo"
        },
        "simSteps": [
          "Lista reuniões de hoje",
          "Resume respostas (24h)",
          "Vincula propostas no Drive"
        ],
        "simOutput": "Briefing Comercial:\n• 4 reuniões hoje (decks vinculados)\n• 2 retornos de preço recebidos"
      },
      {
        "id": "sl-auto-stale",
        "mode": "auto",
        "trigger": "Semanal · Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Negócios Parados Sem Resposta",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Encontra propostas ou negociações paradas há 7+ dias para reativar antes que esfriem.",
        "template": "Toda segunda-feira às 8h30, verifique no @Gmail dos últimos 14 dias conversas sobre {keyword} sem resposta há 7+ dias. Cruze com notas no @Google Drive e sugira um gancho curto de retorno para cada.",
        "vars": {
          "keyword": "proposta OR cotação OR retorno"
        },
        "simSteps": [
          "Varre negociações (14d)",
          "Sinaliza 7+ dias parados",
          "Sugere ganchos de follow-up"
        ],
        "simOutput": "Pipeline Parado:\n• 3 propostas paradas há 7+ dias\n• Abordagens curtas sugeridas"
      },
      {
        "id": "sl-auto-renewals",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Renovações e Expansão (90 dias)",
        "timeSaved": "25 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Aponta contratos renovando nos próximos 90 dias para antecipar negociações e upsell.",
        "template": "No dia 1º de cada mês às 8h30, confira contratos no @Google Drive e conversas dos últimos 30 dias no @Gmail sobre {keyword}. Liste renovações nos próximos 90 dias e sugira datas de contato no @Google Calendar.",
        "vars": {
          "keyword": "renovação OR expansão OR contrato anual"
        },
        "simSteps": [
          "Checa contratos no Drive",
          "Revisa conversas (30d)",
          "Alerta renovações em 90 dias"
        ],
        "simOutput": "Renovações:\n• 3 contas vencem em 60 dias\n• 1 oportunidade de expansão"
      },
      {
        "id": "sl-auto-invoices",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h00",
        "autoKind": "Ação Agendada",
        "title": "Scanner de Pedidos Assinados e Faturamento",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Extrai datas de aprovação, kickoff e cobrança de pedidos/contratos PDF dos últimos 7 dias.",
        "template": "Toda sexta-feira às 15h00, verifique e-mails e PDFs no @Gmail dos últimos 7 dias sobre {keyword}. Extraia cliente, valor e datas de faturamento/kickoff, cruze com planilhas no @Google Drive e prepare lembretes no @Google Calendar.",
        "vars": {
          "keyword": "pedido de compra OR contrato assinado OR fatura"
        },
        "simSteps": [
          "Varre PDFs assinados (7d)",
          "Extrai datas de cobrança",
          "Prepara lembretes na Agenda"
        ],
        "simOutput": "Marcos de Venda:\n• 2 pedidos aprovados\n• Datas de faturamento prontas"
      },
      {
        "id": "sl-auto-leads",
        "mode": "auto",
        "trigger": "Dias úteis · 16h30",
        "autoKind": "Ação Agendada",
        "title": "Triagem Diária de Novos Leads",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Classifica novos pedidos comerciais das últimas 24 horas e sugere horários livres para reunião.",
        "template": "Todo dia útil às 16h30, revise mensagens recebidas nas últimas 24 horas no @Gmail sobre {keyword}. Priorize por intenção de compra e associe 3 horários livres no @Google Calendar nos próximos 3 dias úteis.",
        "vars": {
          "keyword": "demonstração OR orçamento OR contato"
        },
        "simSteps": [
          "Lê leads das últimas 24h",
          "Classifica intenção",
          "Sugere horários livres"
        ],
        "simOutput": "Triagem do Dia:\n• 3 novos pedidos resumidos\n• Horários disponíveis sugeridos"
      },
      {
        "id": "sl-auto-qbr",
        "mode": "auto",
        "trigger": "Quinzenal · Qui 09h00",
        "autoKind": "Ação Agendada",
        "title": "Preparo de Reuniões Executivas e QBRs",
        "timeSaved": "20 min/quinz",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Reúne apresentações de conta e alertas recentes antes de revisões executivas nos próximos 14 dias.",
        "template": "A cada duas semanas na quinta-feira às 9h00, confira QBRs ou reuniões executivas nos próximos 14 dias no @Google Calendar, vincule decks no @Google Drive sobre {keyword} e sinalize riscos ou escalonamentos no @Gmail dos últimos 30 dias.",
        "vars": {
          "keyword": "QBR OR revisão executiva OR escalonamento"
        },
        "simSteps": [
          "Lista QBRs (14d)",
          "Vincula decks no Drive",
          "Sinaliza riscos recentes"
        ],
        "simOutput": "Preparo QBR:\n• 2 revisões executivas próximas\n• 1 pendência de suporte destacada"
      },
      {
        "id": "sl-auto-forecast",
        "mode": "auto",
        "trigger": "Semanal · Sex 16h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Semanal de Pipeline e Forecast",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolida ganhos, objeções e reuniões da semana para atualizar sua previsão comercial.",
        "template": "Toda sexta-feira às 16h00, resuma a atividade comercial dos últimos 7 dias no @Gmail, reuniões no @Google Calendar e planilhas no @Google Drive sobre {keyword}. Organize em: Ganhos, Riscos e Top 5 da próxima semana.",
        "vars": {
          "keyword": "forecast OR meta OR negócio"
        },
        "simSteps": [
          "Consolida 7 dias de atividade",
          "Lê planilha de pipeline",
          "Gera resumo gerencial"
        ],
        "simOutput": "Resumo Semanal:\n• 2 negócios avançaram para fechamento\n• Top 3 objeções registradas"
      },
      {
        "id": "sl-auto-competitors",
        "mode": "auto",
        "trigger": "Quinzenal · Ter 10h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Concorrentes e Objeções",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Agrupa menções a concorrentes e pedidos de desconto dos últimos 14 dias.",
        "template": "A cada duas semanas na terça-feira às 10h00, busque no @Gmail dos últimos 14 dias menções a {keyword} (concorrentes, desconto, objeções). Compare com materiais de apoio no @Google Drive e destaque padrões.",
        "vars": {
          "keyword": "concorrente OR desconto OR caro"
        },
        "simSteps": [
          "Varre conversas (14d)",
          "Cruza battlecards no Drive",
          "Destaca tendências"
        ],
        "simOutput": "Inteligência Comercial:\n• Concorrente X citado 3 vezes\n• Argumento de ROI recomendado"
      },
      {
        "id": "sl-auto-events",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Eventos Comerciais e Follow-up de Feiras",
        "timeSaved": "15 min/mês",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Verifica eventos dos próximos 30 dias e aponta leads de eventos anteriores ainda sem retorno.",
        "template": "No dia 15 de cada mês às 9h00, confira feiras ou jantares com clientes nos próximos 30 dias no @Google Calendar e revise o @Gmail dos últimos 30 dias sobre {keyword} para listar leads de eventos sem acompanhamento.",
        "vars": {
          "keyword": "feira OR jantar OR evento"
        },
        "simSteps": [
          "Checa próximos 30 dias",
          "Audita leads recentes",
          "Sinaliza retornos pendentes"
        ],
        "simOutput": "Eventos:\n• 1 evento em 19 dias\n• 4 contatos aguardando retorno"
      },
      {
        "id": "sl-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Análise Trimestral de Ganhos e Perdas",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Revisa os últimos 90 dias de pipeline para destacar motivos de vitória e perda.",
        "template": "Na 1ª segunda-feira de cada trimestre às 9h00, analise documentos de pipeline no @Google Drive, conversas dos últimos 90 dias no @Gmail sobre {keyword} e marcos no @Google Calendar. Resuma padrões de vitória e perda.",
        "vars": {
          "keyword": "ganho OR perdido OR território"
        },
        "simSteps": [
          "Analisa 90 dias de histórico",
          "Sintetiza padrões",
          "Propõe foco trimestral"
        ],
        "simOutput": "Análise Trimestral:\n• 3 fatores de vitória identificados\n• 2 lições de preço destacadas"
      },
      {
        "id": "sl-man-call",
        "mode": "manual",
        "title": "Preparação para Reunião Comercial",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Revise a última objeção e o preço de uma proposta específica antes de ligar.",
        "template": "@Google Calendar encontre minha reunião com {keyword}. Resuma nossa troca no @Gmail e a proposta no @Google Drive.",
        "vars": {
          "keyword": "cliente Alpha"
        },
        "simSteps": [
          "Busca reunião",
          "Resume objeção e preços"
        ],
        "simOutput": "Briefing comercial pronto."
      },
      {
        "id": "sl-man-board",
        "mode": "manual",
        "title": "Atualização para Sócios / Investidores",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "calendar"
        ],
        "summary": "Extraia KPIs e riscos do Drive antes de uma reunião de resultados.",
        "template": "Resuma destaques e riscos de {keyword} no @Google Drive antes da próxima revisão no @Google Calendar.",
        "vars": {
          "keyword": "métricas mensais"
        },
        "simSteps": [
          "Lê métricas",
          "Gera tópicos"
        ],
        "simOutput": "Pauta executiva pronta."
      },
      {
        "id": "sl-man-proposal",
        "mode": "manual",
        "title": "Redigir E-mail de Proposta Comercial Personalizada",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Combina o histórico de descoberta no Gmail com sua proposta no Drive para redigir um envio executivo.",
        "template": "Revise minha conversa recente no @Gmail com {prospect} e consulte a proposta ou tabela no @Google Drive. Redija um e-mail executivo recapitulando as 3 dores principais, nossa solução proposta e um próximo passo claro.",
        "vars": {
          "prospect": "Grupo Horizonte"
        },
        "simSteps": [
          "Lê histórico do lead no Gmail",
          "Consulta proposta no Drive",
          "Redige envio personalizado"
        ],
        "simOutput": "E-mail de Proposta Pronto:\n• Retoma 3 prioridades do comprador\n• CTA direto para alinhar início"
      },
      {
        "id": "sl-man-objection",
        "mode": "manual",
        "title": "Buscar Cases e Argumentos para Quebrar Objeções",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Localiza cases, métricas de ROI e documentos de segurança no Drive para responder objeções com embasamento.",
        "template": "Pesquise no @Google Drive estudos de caso, dados de ROI ou FAQs que respondam à objeção: {objection}. Traga 3 argumentos objetivos e uma resposta curta pronta para enviar por e-mail.",
        "vars": {
          "objection": "prazo de implantação e segurança de dados"
        },
        "simSteps": [
          "Busca cases e FAQs no Drive",
          "Extrai provas concretas",
          "Redige resposta segura"
        ],
        "simOutput": "Argumentário Pronto:\n• 3 provas reais extraídas do Drive\n• Resposta curta e confiante pronta"
      },
      {
        "id": "sl-man-handoff",
        "mode": "manual",
        "title": "Resumo de Passagem de Bastão (Vendas → CS)",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolida promessas, stakeholders e escopo fechado em um dossiê limpo para o time de implantação/CS.",
        "template": "Revise os e-mails no @Gmail, escopo no @Google Drive e reunião de kickoff no @Google Calendar de {account}. Monte um briefing de 1 página de passagem para CS com decisores, metas, entregas combinadas e pontos de atenção.",
        "vars": {
          "account": "Logística Estrela"
        },
        "simSteps": [
          "Lê histórico da venda e escopo",
          "Confere kickoff na Agenda",
          "Gera dossiê para CS"
        ],
        "simOutput": "Passagem de Bastão Pronta:\n• Decisores, metas e escopo consolidados\n• Pauta de kickoff sugerida"
      }
    ]
  },
  "education": {
    "en": [
      {
        "id": "ed-auto-weekly",
        "mode": "auto",
        "trigger": "Weekly · Sun 6:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Lesson Plan & Schedule Briefing",
        "timeSaved": "25 min/week",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Pulls next week's classes, links matching lesson plans in Drive, and summarizes parent/admin emails from the past 7 days.",
        "template": "Every Sunday at 6:30 PM, list all classes, meetings, and deadlines for the next 7 days on @Google Calendar, link lesson plans or slides in @Google Drive for {keyword}, and summarize parent or admin emails from the past 7 days in @Gmail.",
        "vars": {
          "keyword": "class OR parent OR curriculum"
        },
        "simSteps": [
          "Reads next 7d class schedule",
          "Links Drive lesson plans",
          "Summarizes 7d emails"
        ],
        "simOutput": "Sunday Prep Brief:\n• 5 lesson plans linked\n• 2 parent questions flagged"
      },
      {
        "id": "ed-auto-grading",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Grading Deadlines & Submission Tracker",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Tracks assignment due dates, late-work requests, and grading milestones over the past/next 7 days.",
        "template": "Every Friday at 3:00 PM, scan @Gmail from the past 7 days for student extension requests or {keyword}, cross-check grading sheets in @Google Drive, and highlight grading deadlines on @Google Calendar for the next 7 days.",
        "vars": {
          "keyword": "assignment OR extension OR grading"
        },
        "simSteps": [
          "Checks 7d student emails",
          "Cross-checks Drive gradebook notes",
          "Flags upcoming deadlines"
        ],
        "simOutput": "Grading Radar:\n• 3 extension requests noted\n• Term grades due in 8 days"
      },
      {
        "id": "ed-auto-parents",
        "mode": "auto",
        "trigger": "Weekly · Thu 4:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Parent & Student Emails",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags unanswered emails from families or students over the past 7 days and matches office-hour slots.",
        "template": "Every Thursday at 4:00 PM, review @Gmail from the past 7 days for unanswered threads matching {keyword}. Rank by urgency and pair with 3 open office-hour slots from @Google Calendar next week.",
        "vars": {
          "keyword": "parent OR student OR conference"
        },
        "simSteps": [
          "Finds unanswered threads (7d)",
          "Ranks urgency",
          "Pairs office-hour slots"
        ],
        "simOutput": "Pending Replies:\n• 2 parent threads waiting 3+ days\n• Office hours matched"
      },
      {
        "id": "ed-auto-admin",
        "mode": "auto",
        "trigger": "Weekdays · 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily School Notices & Policy Alerts",
        "timeSaved": "10 min/day",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Summarizes last 24 hours of school memos, room changes, assembly schedules, and bell-schedule updates.",
        "template": "Every weekday at 7:30 AM, check @Gmail from the last 24 hours for school announcements matching {keyword}. Summarize action items and flag any event date changes for @Google Calendar.",
        "vars": {
          "keyword": "memo OR schedule change OR staff"
        },
        "simSteps": [
          "Scans 24h admin memos",
          "Extracts schedule changes",
          "Flags Calendar updates"
        ],
        "simOutput": "Morning School Brief:\n• Room change noted for Period 4\n• Assembly Friday 10:00 AM"
      },
      {
        "id": "ed-auto-forms",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Field Trips, Permission Slips & Budgets",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Tracks permission deadlines, vendor invoices, and trip dates across the next 30 days.",
        "template": "Every two weeks on Monday at 8:00 AM, check @Google Calendar for upcoming trips or events in the next 30 days, scan @Gmail for vendor quotes or permission notices matching {keyword}, and link planning docs in @Google Drive.",
        "vars": {
          "keyword": "field trip OR permission OR bus"
        },
        "simSteps": [
          "Checks next 30d trips",
          "Reviews vendor & form emails",
          "Links Drive trip docs"
        ],
        "simOutput": "Trip Check:\n• Bus confirmation received\n• 4 permission slips reminder drafted"
      },
      {
        "id": "ed-auto-pd",
        "mode": "auto",
        "trigger": "Monthly · 1st 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly PD, Grants & Accreditation Deadlines",
        "timeSaved": "20 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Collects continuing-education notices, grant windows, and compliance dates in the next 60 days.",
        "template": "On the 1st of every month at 8:30 AM, scan @Gmail from the past 30 days and PD trackers in @Google Drive for {keyword}. List deadlines in the next 60 days to add to @Google Calendar.",
        "vars": {
          "keyword": "professional development OR grant OR accreditation"
        },
        "simSteps": [
          "Scans 30d PD & grant notices",
          "Cross-checks Drive logs",
          "Flags 60d deadlines"
        ],
        "simOutput": "PD & Grants:\n• 1 grant draft due in 34 days\n• Workshop registration closes soon"
      },
      {
        "id": "ed-auto-resources",
        "mode": "auto",
        "trigger": "Biweekly · Wed 4:00 PM",
        "autoKind": "Scheduled Action",
        "title": "New Teaching Materials & Reading Digest",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Summarizes newly shared worksheets, newsletters, and curriculum PDFs from the past 14 days.",
        "template": "Every two weeks on Wednesday at 4:00 PM, gather @Google Drive documents updated in the past 14 days and educator newsletters in @Gmail about {keyword}. Summarize the top 5 reusable resources.",
        "vars": {
          "keyword": "worksheet OR curriculum OR resource"
        },
        "simSteps": [
          "Collects 14d Drive materials",
          "Scans educator newsletters",
          "Lists top 5 resources"
        ],
        "simOutput": "Resource Digest:\n• 3 new PDFs & 2 activity ideas highlighted"
      },
      {
        "id": "ed-auto-meetings",
        "mode": "auto",
        "trigger": "Weekly · Tue 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Department & IEP Meeting Prep",
        "timeSaved": "15 min/week",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Gathers agendas, shared notes, and prior emails ahead of department or student-support meetings.",
        "template": "Every Tuesday at 8:00 AM, check @Google Calendar for committee or support meetings in the next 7 days, link related agendas in @Google Drive for {keyword}, and summarize relevant emails from @Gmail over the past 14 days.",
        "vars": {
          "keyword": "department OR IEP OR committee"
        },
        "simSteps": [
          "Finds next 7d meetings",
          "Links Drive agendas",
          "Summarizes 14d context"
        ],
        "simOutput": "Meeting Prep Ready:\n• 2 meetings with agendas linked"
      },
      {
        "id": "ed-auto-supplies",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Classroom Supply & Receipt Rollup",
        "timeSaved": "15 min/month",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Collects supply receipts, purchase requests, and reimbursement emails from the past 30 days.",
        "template": "On the 15th of every month at 9:00 AM, scan @Gmail receipts and order PDFs from the past 30 days matching {keyword} and compare against your budget sheet in @Google Drive. Flag anything missing a receipt.",
        "vars": {
          "keyword": "classroom receipt OR supply order OR reimbursement"
        },
        "simSteps": [
          "Scans 30d receipts",
          "Matches Drive budget sheet",
          "Flags missing receipts"
        ],
        "simOutput": "Supply Rollup:\n• $186.40 tracked across 4 receipts\n• 1 PDF pending submission"
      },
      {
        "id": "ed-auto-term",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Term Review & Syllabus Check",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "calendar",
          "gmail"
        ],
        "summary": "Reviews syllabus pacing, exam windows, and recurring parent/admin themes from the past 90 days.",
        "template": "On the 1st Monday of each quarter at 8:00 AM, review syllabus docs in @Google Drive, key term dates on @Google Calendar, and recurring feedback threads from the past 90 days in @Gmail about {keyword}. Suggest 3 pacing adjustments.",
        "vars": {
          "keyword": "syllabus OR exam OR term"
        },
        "simSteps": [
          "Checks syllabus & exam calendar",
          "Reviews 90d themes",
          "Suggests pacing tweaks"
        ],
        "simOutput": "Term Review:\n• 2 units need extra review buffer\n• Exam calendar verified"
      },
      {
        "id": "ed-man-trip",
        "mode": "manual",
        "title": "Field Trip & Event Coordinator",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Check itinerary PDF, pending forms, and departure time for a single event.",
        "template": "Pull the itinerary for {keyword} from @Google Drive, pending emails in @Gmail, and departure time on @Google Calendar.",
        "vars": {
          "keyword": "science field trip"
        },
        "simSteps": [
          "Checks itinerary, emails & time"
        ],
        "simOutput": "Event status summarized."
      },
      {
        "id": "ed-man-syllabus",
        "mode": "manual",
        "title": "Syllabus & Rubric Quick Lookup",
        "timeSaved": "10 min",
        "apps": [
          "drive"
        ],
        "summary": "Extract grading weights and deadlines from a specific syllabus doc.",
        "template": "@Google Drive find {keyword} and summarize grading weights, exam dates, and late-work policy.",
        "vars": {
          "keyword": "fall course syllabus"
        },
        "simSteps": [
          "Reads syllabus doc"
        ],
        "simOutput": "Grading table extracted cleanly."
      },
      {
        "id": "ed-man-lesson",
        "mode": "manual",
        "title": "Differentiated Lesson Plan from Drive Notes",
        "timeSaved": "25 min",
        "apps": [
          "drive"
        ],
        "summary": "Adapts an existing Drive lesson outline into tiered activities for foundational, standard, and advanced learners.",
        "template": "Open my unit notes in @Google Drive matching {topic}. Build a 50-minute lesson plan with warm-up, core activity, exit ticket, and 3 differentiated extensions (foundational, on-level, enrichment).",
        "vars": {
          "topic": "Fractions Unit OR World History Ch 4"
        },
        "simSteps": [
          "Reads unit notes in Drive",
          "Structures 50-min pacing",
          "Creates 3 differentiated tiers"
        ],
        "simOutput": "Lesson Plan Ready:\n• 50-min paced agenda + exit ticket\n• 3 differentiation tiers included"
      },
      {
        "id": "ed-man-parent",
        "mode": "manual",
        "title": "Empathetic Parent-Teacher Progress Email",
        "timeSaved": "12 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Drafts a constructive, encouraging parent update highlighting strengths first, one growth area, and home support tips.",
        "template": "Check my recent @Gmail threads with the family of {student} (if any) and draft a warm, supportive progress email highlighting {strength}, addressing {growth_area}, and suggesting 2 practical ways to support at home.",
        "vars": {
          "student": "Alex M.",
          "strength": "strong class participation",
          "growth_area": "turning in weekly reading logs on time"
        },
        "simSteps": [
          "Checks prior family emails",
          "Balances praise & next step",
          "Drafts supportive parent note"
        ],
        "simOutput": "Parent Email Ready:\n• Strengths-first encouraging tone\n• 2 concrete home support ideas"
      },
      {
        "id": "ed-man-quiz",
        "mode": "manual",
        "title": "Generate Study Guide & Quiz from Handout",
        "timeSaved": "20 min",
        "apps": [
          "drive"
        ],
        "summary": "Turns any reading packet or slide deck in Drive into a student study guide plus an answer-keyed quiz.",
        "template": "Read the handout or slides in @Google Drive matching {handout}. Create: (1) a 1-page student study guide with key vocabulary, and (2) an 8-question mixed quiz (5 multiple-choice, 3 short-answer) with a separate answer key.",
        "vars": {
          "handout": "Ecosystems Slides"
        },
        "simSteps": [
          "Reads handout/slides in Drive",
          "Extracts key terms & concepts",
          "Builds quiz + answer key"
        ],
        "simOutput": "Study Pack Ready:\n• 1-page vocab & concept guide\n• 8-question quiz + full answer key"
      }
    ],
    "pt": [
      {
        "id": "ed-auto-weekly",
        "mode": "auto",
        "trigger": "Semanal · Dom 18h30",
        "autoKind": "Ação Agendada",
        "title": "Planejamento Semanal de Aulas e Agenda",
        "timeSaved": "25 min/sem",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Reúne as aulas dos próximos 7 dias, vincula planos no Drive e resume recados de famílias e coordenação.",
        "template": "Todo domingo às 18h30, liste aulas, reuniões e prazos dos próximos 7 dias no @Google Calendar, vincule planos de aula ou slides no @Google Drive sobre {keyword} e resuma e-mails dos últimos 7 dias no @Gmail.",
        "vars": {
          "keyword": "aula OR responsável OR coordenação"
        },
        "simSteps": [
          "Lê agenda dos próximos 7 dias",
          "Vincula planos no Drive",
          "Resume e-mails (7d)"
        ],
        "simOutput": "Preparo de Domingo:\n• 5 planos de aula vinculados\n• 2 dúvidas de responsáveis"
      },
      {
        "id": "ed-auto-grading",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h00",
        "autoKind": "Ação Agendada",
        "title": "Prazos de Correção e Entregas",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Acompanha pedidos de prorrogação, entregas e fechamento de notas nos próximos 7 dias.",
        "template": "Toda sexta-feira às 15h00, verifique no @Gmail dos últimos 7 dias pedidos de prazo ou {keyword}, compare com controles no @Google Drive e destaque prazos de notas no @Google Calendar para os próximos 7 dias.",
        "vars": {
          "keyword": "trabalho OR prorrogação OR notas"
        },
        "simSteps": [
          "Checa e-mails de alunos (7d)",
          "Confere planilhas no Drive",
          "Sinaliza prazos"
        ],
        "simOutput": "Radar de Correções:\n• 3 pedidos de extensão\n• Fechamento de notas em 8 dias"
      },
      {
        "id": "ed-auto-parents",
        "mode": "auto",
        "trigger": "Semanal · Qui 16h00",
        "autoKind": "Ação Agendada",
        "title": "E-mails de Pais e Alunos Sem Resposta",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Aponta mensagens sem resposta nos últimos 7 dias e sugere horários de atendimento.",
        "template": "Toda quinta-feira às 16h00, revise no @Gmail conversas dos últimos 7 dias sobre {keyword} sem resposta minha. Ordene por urgência e sugira 3 horários livres no @Google Calendar na próxima semana.",
        "vars": {
          "keyword": "pais OR aluno OR reunião"
        },
        "simSteps": [
          "Busca pendências (7d)",
          "Ordena urgência",
          "Sugere horários"
        ],
        "simOutput": "Retornos Pendentes:\n• 2 mensagens aguardando há 3+ dias\n• Horários livres sugeridos"
      },
      {
        "id": "ed-auto-admin",
        "mode": "auto",
        "trigger": "Dias úteis · 07h30",
        "autoKind": "Ação Agendada",
        "title": "Avisos Diários da Escola e Mudanças de Sala",
        "timeSaved": "10 min/dia",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Resume comunicados internos e alterações de horário recebidos nas últimas 24 horas.",
        "template": "Todo dia útil às 7h30, verifique no @Gmail das últimas 24 horas comunicados escolares sobre {keyword}. Resuma providências e sinalize datas a atualizar no @Google Calendar.",
        "vars": {
          "keyword": "comunicado OR mudança de sala OR equipe"
        },
        "simSteps": [
          "Varre avisos (24h)",
          "Extrai alterações",
          "Indica ajustes na Agenda"
        ],
        "simOutput": "Resumo Escolar:\n• Troca de sala na 4ª aula\n• Reunião sexta 10h"
      },
      {
        "id": "ed-auto-forms",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Passeios, Autorizações e Transporte",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Controla datas de saídas pedagógicas, autorizações e orçamentos nos próximos 30 dias.",
        "template": "A cada duas semanas na segunda-feira às 8h00, verifique eventos nos próximos 30 dias no @Google Calendar, orçamentos e autorizações no @Gmail sobre {keyword} e roteiros no @Google Drive.",
        "vars": {
          "keyword": "passeio OR autorização OR transporte"
        },
        "simSteps": [
          "Consulta próximos 30 dias",
          "Checa autorizações",
          "Vincula roteiro"
        ],
        "simOutput": "Saída Pedagógica:\n• Ônibus confirmado\n• Lembrete para 4 autorizações"
      },
      {
        "id": "ed-auto-pd",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Formação Continuada, Editais e Prazos",
        "timeSaved": "20 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Reúne cursos, editais e prazos acadêmicos com vencimento nos próximos 60 dias.",
        "template": "No dia 1º de cada mês às 8h30, verifique no @Gmail dos últimos 30 dias e controles no @Google Drive sobre {keyword}. Liste prazos nos próximos 60 dias para o @Google Calendar.",
        "vars": {
          "keyword": "capacitação OR edital OR certificação"
        },
        "simSteps": [
          "Varre avisos (30d)",
          "Confere controles",
          "Aponta prazos em 60d"
        ],
        "simOutput": "Formação e Editais:\n• 1 inscrição encerra em 34 dias"
      },
      {
        "id": "ed-auto-resources",
        "mode": "auto",
        "trigger": "Quinzenal · Qua 16h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo de Novos Materiais Didáticos",
        "timeSaved": "15 min/quinz",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Destaca apostilas, atividades e newsletters educacionais dos últimos 14 dias.",
        "template": "A cada duas semanas na quarta-feira às 16h00, reúna arquivos atualizados nos últimos 14 dias no @Google Drive e newsletters no @Gmail sobre {keyword}. Resuma os 5 recursos mais úteis.",
        "vars": {
          "keyword": "atividade OR apostila OR currículo"
        },
        "simSteps": [
          "Coleta materiais (14d)",
          "Resume newsletters",
          "Lista top 5"
        ],
        "simOutput": "Materiais Didáticos:\n• 3 PDFs e 2 ideias de atividade"
      },
      {
        "id": "ed-auto-meetings",
        "mode": "auto",
        "trigger": "Semanal · Ter 08h00",
        "autoKind": "Ação Agendada",
        "title": "Preparo de Reuniões de Área e Conselho",
        "timeSaved": "15 min/sem",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Junta pautas no Drive e e-mails recentes antes de reuniões dos próximos 7 dias.",
        "template": "Toda terça-feira às 8h00, confira reuniões nos próximos 7 dias no @Google Calendar, vincule pautas no @Google Drive sobre {keyword} e resuma e-mails relacionados do @Gmail dos últimos 14 dias.",
        "vars": {
          "keyword": "conselho OR departamento OR pauta"
        },
        "simSteps": [
          "Lista reuniões (7d)",
          "Vincula pautas",
          "Resume contexto (14d)"
        ],
        "simOutput": "Pautas Prontas:\n• 2 reuniões com documentos vinculados"
      },
      {
        "id": "ed-auto-supplies",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Prestação de Contas e Materiais de Sala",
        "timeSaved": "15 min/mês",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Agrupa recibos e pedidos de reembolso dos últimos 30 dias.",
        "template": "No dia 15 de cada mês às 9h00, verifique recibos e PDFs no @Gmail dos últimos 30 dias sobre {keyword} e compare com a planilha de controle no @Google Drive. Destaque comprovantes pendentes.",
        "vars": {
          "keyword": "recibo OR material escolar OR reembolso"
        },
        "simSteps": [
          "Varre recibos (30d)",
          "Compara planilha",
          "Sinaliza pendências"
        ],
        "simOutput": "Prestação de Contas:\n• 4 comprovantes conferidos\n• 1 PDF pendente"
      },
      {
        "id": "ed-auto-term",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Plano de Ensino",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "calendar",
          "gmail"
        ],
        "summary": "Avalia ritmo do conteúdo, provas e feedbacks dos últimos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 8h00, revise planos de ensino no @Google Drive, datas de provas no @Google Calendar e feedbacks recorrentes dos últimos 90 dias no @Gmail sobre {keyword}. Sugira 3 ajustes.",
        "vars": {
          "keyword": "plano de ensino OR prova OR trimestre"
        },
        "simSteps": [
          "Revisa plano e calendário",
          "Analisa temas (90d)",
          "Sugere ajustes"
        ],
        "simOutput": "Revisão Trimestral:\n• 2 unidades com margem extra de revisão"
      },
      {
        "id": "ed-man-trip",
        "mode": "manual",
        "title": "Organizador de Eventos e Visitas",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Conferir roteiro, autorizações e saída de um evento específico.",
        "template": "Puxe o roteiro de {keyword} no @Google Drive, pendências no @Gmail e saída no @Google Calendar.",
        "vars": {
          "keyword": "excursão escolar"
        },
        "simSteps": [
          "Checa roteiro, e-mails e horário"
        ],
        "simOutput": "Status resumido."
      },
      {
        "id": "ed-man-syllabus",
        "mode": "manual",
        "title": "Consulta Rápida de Ementa",
        "timeSaved": "10 min",
        "apps": [
          "drive"
        ],
        "summary": "Extraia pesos de notas e datas de uma ementa específica.",
        "template": "@Google Drive encontre {keyword} e resuma pesos, datas de prova e regras.",
        "vars": {
          "keyword": "ementa do semestre"
        },
        "simSteps": [
          "Lê ementa"
        ],
        "simOutput": "Tabela de avaliação extraída."
      },
      {
        "id": "ed-man-lesson",
        "mode": "manual",
        "title": "Plano de Aula Adaptado a partir de Materiais no Drive",
        "timeSaved": "25 min",
        "apps": [
          "drive"
        ],
        "summary": "Transforma anotações do Drive em um plano de aula de 50 minutos com atividades adaptadas por nível.",
        "template": "Abra minhas notas de unidade no @Google Drive sobre {topic}. Monte um plano de aula de 50 minutos com aquecimento, atividade principal, verificação final e 3 níveis de adaptação (reforço, regular e aprofundamento).",
        "vars": {
          "topic": "Frações OU História Cap. 4"
        },
        "simSteps": [
          "Lê plano base no Drive",
          "Distribui tempos da aula",
          "Cria 3 níveis de atividade"
        ],
        "simOutput": "Plano de Aula Pronto:\n• Roteiro de 50 min + atividade final\n• 3 trilhas de adaptação incluídas"
      },
      {
        "id": "ed-man-parent",
        "mode": "manual",
        "title": "E-mail Empático de Acompanhamento para Pais",
        "timeSaved": "12 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Redige comunicado construtivo destacando pontos fortes, um ponto de melhoria e dicas práticas para casa.",
        "template": "Verifique conversas anteriores no @Gmail com a família de {student} (se houver) e redija um e-mail acolhedor destacando {strength}, abordando {growth_area} e sugerindo 2 formas práticas de apoio em casa.",
        "vars": {
          "student": "Lucas M.",
          "strength": "ótima participação em sala",
          "growth_area": "entrega pontual das tarefas semanais"
        },
        "simSteps": [
          "Confere histórico com a família",
          "Equilibra elogio e orientação",
          "Redige comunicado empático"
        ],
        "simOutput": "Comunicado Pronto:\n• Tom acolhedor focado em parceria\n• 2 sugestões práticas para a família"
      },
      {
        "id": "ed-man-quiz",
        "mode": "manual",
        "title": "Criar Guia de Estudo e Questionário de Apostila",
        "timeSaved": "20 min",
        "apps": [
          "drive"
        ],
        "summary": "Transforma qualquer apostila ou apresentação do Drive em guia de revisão + prova com gabarito.",
        "template": "Leia a apostila ou slides no @Google Drive chamado {handout}. Crie: (1) um guia de revisão de 1 página com conceitos-chave e (2) um questionário de 8 questões (5 objetivas, 3 discursivas) com gabarito separado.",
        "vars": {
          "handout": "Slides Ecossistemas"
        },
        "simSteps": [
          "Lê apostila/slides no Drive",
          "Extrai conceitos principais",
          "Gera revisão + prova com gabarito"
        ],
        "simOutput": "Kit de Avaliação Pronto:\n• Guia de revisão de 1 página\n• 8 questões + gabarito completo"
      }
    ]
  },
  "operations": {
    "en": [
      {
        "id": "op-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Ops, Staffing & Vendor Briefing",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Highlights today's interviews and vendor calls, flags urgent escalations from the last 24 hours, and links SOPs.",
        "template": "Every weekday at 8:00 AM, review today's @Google Calendar schedule, scan @Gmail from the last 24 hours for urgent ops, HR, or {keyword} threads, and link matching policies or SOPs in @Google Drive.",
        "vars": {
          "keyword": "escalation OR onboarding OR vendor"
        },
        "simSteps": [
          "Checks today's schedule",
          "Scans 24h escalations",
          "Links Drive SOPs"
        ],
        "simOutput": "Morning Ops Brief:\n• 2 interviews & 1 vendor call today\n• 1 urgent onboarding request"
      },
      {
        "id": "op-auto-invoices",
        "mode": "auto",
        "trigger": "Weekly · Tue 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Vendor Invoice & Payment Due-Date Scan",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Extracts due dates, amounts, and PO numbers from vendor PDFs received in the past 7 days.",
        "template": "Every Tuesday at 9:00 AM, scan @Gmail messages and PDF invoices received in the past 7 days matching {keyword}. Extract vendor, amount, and due date, cross-check the tracker in @Google Drive, and prepare @Google Calendar reminders 3 days ahead.",
        "vars": {
          "keyword": "invoice OR purchase order OR payment due"
        },
        "simSteps": [
          "Scans 7d invoice PDFs",
          "Cross-checks Drive tracker",
          "Drafts 3-day payment alerts"
        ],
        "simOutput": "Invoice Scan:\n• 4 vendor invoices extracted\n• 1 payment due in 6 days"
      },
      {
        "id": "op-auto-renewals",
        "mode": "auto",
        "trigger": "Monthly · 1st 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "90-Day Software & Vendor Contract Renewal Watch",
        "timeSaved": "25 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Audits SaaS licenses, leases, and supplier contracts renewing or auto-renewing in the next 90 days.",
        "template": "On the 1st of every month at 8:30 AM, check contracts in @Google Drive and notices from the past 30 days in @Gmail for {keyword}. List opt-out and renewal dates within 90 days to schedule on @Google Calendar.",
        "vars": {
          "keyword": "renewal OR auto-renew OR contract"
        },
        "simSteps": [
          "Checks Drive contracts",
          "Reviews 30d notices",
          "Flags 90d opt-out windows"
        ],
        "simOutput": "Renewal Watch:\n• 2 SaaS tools auto-renew in 45 days\n• Office lease check scheduled"
      },
      {
        "id": "op-auto-onboarding",
        "mode": "auto",
        "trigger": "Weekly · Thu 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Next-Week New-Hire Onboarding Check",
        "timeSaved": "15 min/week",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Ensures equipment orders, IT tickets, and orientation invites are ready for new hires starting in the next 14 days.",
        "template": "Every Thursday at 10:00 AM, check @Google Calendar for new-hire start dates in the next 14 days, scan @Gmail from the past 7 days for onboarding/IT emails matching {keyword}, and link checklists in @Google Drive. Flag missing items.",
        "vars": {
          "keyword": "new hire OR onboarding OR laptop"
        },
        "simSteps": [
          "Finds start dates (14d)",
          "Checks IT/HR emails (7d)",
          "Flags missing checklist steps"
        ],
        "simOutput": "Onboarding Readiness:\n• 2 new hires starting Monday\n• 1 laptop shipment awaiting confirmation"
      },
      {
        "id": "op-auto-pto",
        "mode": "auto",
        "trigger": "Weekly · Wed 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "PTO, Sick Leave & Coverage Summary",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Consolidates time-off requests from the past 7 days against team coverage over the next 21 days.",
        "template": "Every Wednesday at 8:30 AM, scan @Gmail from the past 7 days for leave requests matching {keyword} and compare against @Google Calendar for the next 21 days. Highlight overlapping absences or coverage gaps.",
        "vars": {
          "keyword": "PTO OR vacation OR sick leave"
        },
        "simSteps": [
          "Reads 7d leave emails",
          "Maps 21d Calendar overlap",
          "Flags coverage gaps"
        ],
        "simOutput": "Team Coverage:\n• 2 PTO requests logged\n• Overlap noted next Friday"
      },
      {
        "id": "op-auto-hiring",
        "mode": "auto",
        "trigger": "Weekly · Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Hiring Pipeline & Pending Feedback Radar",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Flags candidates waiting for interview scheduling or interviewer feedback from the past 7 days.",
        "template": "Every Monday at 9:00 AM, check @Gmail from the past 7 days for candidate or hiring-manager threads matching {keyword}, pair with @Google Calendar interviews next week, and link scorecards in @Google Drive.",
        "vars": {
          "keyword": "candidate OR feedback OR interview"
        },
        "simSteps": [
          "Checks 7d hiring emails",
          "Matches next-week interviews",
          "Links Drive scorecards"
        ],
        "simOutput": "Hiring Radar:\n• 3 scorecards awaiting manager notes\n• 2 final interviews scheduled"
      },
      {
        "id": "op-auto-compliance",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "HR Policy, Safety & Compliance Audit",
        "timeSaved": "20 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Monitors mandatory training, policy acknowledgments, and regulatory notices due in the next 60 days.",
        "template": "On the 15th of every month at 9:00 AM, scan @Gmail from the past 30 days and compliance files in @Google Drive for {keyword}. List deadlines in the next 60 days and propose @Google Calendar reminders.",
        "vars": {
          "keyword": "compliance OR training OR handbook"
        },
        "simSteps": [
          "Audits 30d notices & Drive docs",
          "Extracts 60d deadlines",
          "Prepares reminders"
        ],
        "simOutput": "Compliance Check:\n• Annual safety training due in 38 days"
      },
      {
        "id": "op-auto-facilities",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Office Maintenance & Lease Notice Digest",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Tracks landlord notices, repair tickets, and service appointments over the past/next 14 days.",
        "template": "Every two weeks on Monday at 8:00 AM, review @Gmail from the past 14 days for building or maintenance notices matching {keyword}, check scheduled vendor visits on @Google Calendar, and link facility docs in @Google Drive.",
        "vars": {
          "keyword": "maintenance OR building OR landlord"
        },
        "simSteps": [
          "Scans 14d facility notices",
          "Checks scheduled vendor visits",
          "Links docs"
        ],
        "simOutput": "Facilities Brief:\n• Elevator inspection confirmed Wed\n• 1 repair ticket open"
      },
      {
        "id": "op-auto-expenses",
        "mode": "auto",
        "trigger": "Monthly · 25th 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Expense & Reimbursement Close Prep",
        "timeSaved": "25 min/month",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Gathers employee reimbursement requests, corporate card receipts, and missing docs from the past 30 days.",
        "template": "On the 25th of every month at 10:00 AM, scan @Gmail from the past 30 days for receipts or reimbursement emails matching {keyword} and compare against the expense tracker in @Google Drive. Flag missing receipts or approvals.",
        "vars": {
          "keyword": "expense OR reimbursement OR receipt"
        },
        "simSteps": [
          "Scans 30d expense emails",
          "Cross-checks Drive sheet",
          "Flags missing approvals"
        ],
        "simOutput": "Expense Close Prep:\n• 9 reimbursements logged\n• 2 missing PDF receipts flagged"
      },
      {
        "id": "op-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Headcount, Vendor & Ops Review",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Synthesizes vendor performance, hiring milestones, and operational risks across the past 90 days.",
        "template": "On the 1st Monday of each quarter at 9:00 AM, review ops trackers in @Google Drive, key vendor/HR threads from the past 90 days in @Gmail about {keyword}, and upcoming milestones on @Google Calendar. Outline top 3 ops priorities.",
        "vars": {
          "keyword": "headcount OR vendor review OR KPI"
        },
        "simSteps": [
          "Audits 90d ops docs",
          "Reviews vendor threads",
          "Sets top 3 priorities"
        ],
        "simOutput": "Quarterly Ops Review:\n• 3 vendor renegotiations queued\n• Q hiring milestones verified"
      },
      {
        "id": "op-man-vendor",
        "mode": "manual",
        "title": "Vendor Renewal & Invoice Check",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Compare one specific invoice or renewal email against its contract in Drive.",
        "template": "Search @Gmail for renewal emails about {keyword} and compare with the contract in @Google Drive.",
        "vars": {
          "keyword": "software vendor"
        },
        "simSteps": [
          "Matches invoice vs. contract"
        ],
        "simOutput": "Notice window & invoice rate verified."
      },
      {
        "id": "op-man-interview",
        "mode": "manual",
        "title": "Find Best Interview Slots from Email",
        "timeSaved": "15 min",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Read a candidate’s availability and rank the top 3 conflict-free windows.",
        "template": "Read availability for {keyword} in @Gmail and list 3 conflict-free slots from @Google Calendar.",
        "vars": {
          "keyword": "panel interview"
        },
        "simSteps": [
          "Checks conflicts on Calendar"
        ],
        "simOutput": "Top 3 slots ranked."
      },
      {
        "id": "op-man-sop",
        "mode": "manual",
        "title": "Turn Messy Email Instructions into a Clean SOP",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Extracts tribal knowledge from an email thread and formats it as a repeatable Standard Operating Procedure.",
        "template": "Find the @Gmail thread explaining {process} and check @Google Drive for any related checklist. Rewrite it into a clean SOP with: Purpose, Owner, Step-by-Step Instructions, Quality Checks, and Common Exceptions.",
        "vars": {
          "process": "vendor onboarding OR returns handling"
        },
        "simSteps": [
          "Extracts process steps from Gmail",
          "Checks existing Drive templates",
          "Formats standardized SOP"
        ],
        "simOutput": "SOP Draft Ready:\n• 7 numbered steps + QC checklist\n• Exception handling documented"
      },
      {
        "id": "op-man-incident",
        "mode": "manual",
        "title": "Operational Bottleneck & Escalation Digest",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Summarizes active supply, fulfillment, or support escalations into an executive triage table.",
        "template": "Scan @Gmail from the past 7 days for urgent threads matching {keyword} and link any related tracker in @Google Drive. Output a triage table sorted by impact with: Issue, Owner, Blocker, and Recommended Next Action.",
        "vars": {
          "keyword": "delay OR escalation OR out of stock"
        },
        "simSteps": [
          "Scans 7d escalation emails",
          "Cross-checks Drive trackers",
          "Outputs priority triage table"
        ],
        "simOutput": "Escalation Triage:\n• 4 active bottlenecks ranked by impact\n• Owners & next actions assigned"
      },
      {
        "id": "op-man-onboarding",
        "mode": "manual",
        "title": "New Hire First-Week Schedule & Checklist",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Builds a complete Week-1 onboarding plan using your HR handbook in Drive and open Calendar slots.",
        "template": "Reference our onboarding handbook in @Google Drive and check @Google Calendar next week for open intro slots. Build a Day-1 to Day-5 onboarding schedule for a new {role} plus a welcome email draft.",
        "vars": {
          "role": "Operations Coordinator"
        },
        "simSteps": [
          "Reads HR handbook in Drive",
          "Finds intro slots on Calendar",
          "Builds 5-day plan + welcome email"
        ],
        "simOutput": "New Hire Kit Ready:\n• 5-day structured schedule\n• Welcome email draft ready to send"
      }
    ],
    "pt": [
      {
        "id": "op-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 08h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo Diário de Operações, RH e Fornecedores",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Destaca entrevistas e fornecedores do dia, urgências das últimas 24 horas e SOPs no Drive.",
        "template": "Todo dia útil às 8h00, revise compromissos de hoje no @Google Calendar, verifique o @Gmail das últimas 24 horas buscando urgências de RH, operações ou {keyword} e vincule políticas ou SOPs no @Google Drive.",
        "vars": {
          "keyword": "urgente OR admissão OR fornecedor"
        },
        "simSteps": [
          "Consulta agenda do dia",
          "Varre urgências (24h)",
          "Vincula SOPs no Drive"
        ],
        "simOutput": "Resumo de Operações:\n• 2 entrevistas e 1 fornecedor hoje\n• 1 pendência de admissão"
      },
      {
        "id": "op-auto-invoices",
        "mode": "auto",
        "trigger": "Semanal · Ter 09h00",
        "autoKind": "Ação Agendada",
        "title": "Scanner de Faturas e Vencimentos de Fornecedores",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Extrai valores, notas fiscais e vencimentos de PDFs recebidos nos últimos 7 dias.",
        "template": "Toda terça-feira às 9h00, verifique e-mails e faturas PDF no @Gmail dos últimos 7 dias sobre {keyword}. Extraia fornecedor, valor e vencimento, confira a planilha no @Google Drive e prepare lembretes no @Google Calendar 3 dias antes.",
        "vars": {
          "keyword": "nota fiscal OR boleto OR vencimento"
        },
        "simSteps": [
          "Varre PDFs de faturas (7d)",
          "Cruza planilha no Drive",
          "Prepara alertas 3 dias antes"
        ],
        "simOutput": "Faturas:\n• 4 faturas mapeadas\n• 1 pagamento vence em 6 dias"
      },
      {
        "id": "op-auto-renewals",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Contratos e Assinaturas (90 dias)",
        "timeSaved": "25 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Audita softwares, locações e contratos com renovação automática nos próximos 90 dias.",
        "template": "No dia 1º de cada mês às 8h30, confira contratos no @Google Drive e avisos dos últimos 30 dias no @Gmail sobre {keyword}. Liste datas de renovação ou cancelamento nos próximos 90 dias para o @Google Calendar.",
        "vars": {
          "keyword": "renovação OR renovação automática OR contrato"
        },
        "simSteps": [
          "Checa contratos no Drive",
          "Revisa avisos (30d)",
          "Alerta prazos em 90 dias"
        ],
        "simOutput": "Renovações:\n• 2 ferramentas renovam em 45 dias"
      },
      {
        "id": "op-auto-onboarding",
        "mode": "auto",
        "trigger": "Semanal · Qui 10h00",
        "autoKind": "Ação Agendada",
        "title": "Checklist de Admissão e Onboarding",
        "timeSaved": "15 min/sem",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Confere equipamentos, acessos de TI e convites para novos colaboradores nos próximos 14 dias.",
        "template": "Toda quinta-feira às 10h00, confira datas de início nos próximos 14 dias no @Google Calendar, verifique e-mails de TI/RH dos últimos 7 dias no @Gmail sobre {keyword} e vincule checklists no @Google Drive.",
        "vars": {
          "keyword": "admissão OR onboarding OR equipamento"
        },
        "simSteps": [
          "Lista inícios (14d)",
          "Checa TI/RH (7d)",
          "Aponta pendências"
        ],
        "simOutput": "Onboarding:\n• 2 admissões na segunda\n• 1 notebook aguardando entrega"
      },
      {
        "id": "op-auto-pto",
        "mode": "auto",
        "trigger": "Semanal · Qua 08h30",
        "autoKind": "Ação Agendada",
        "title": "Controle de Férias, Afastamentos e Cobertura",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Cruza pedidos dos últimos 7 dias com a cobertura de equipe nos próximos 21 dias.",
        "template": "Toda quarta-feira às 8h30, verifique no @Gmail dos últimos 7 dias pedidos de ausência sobre {keyword} e compare com o @Google Calendar para os próximos 21 dias. Aponte sobreposições.",
        "vars": {
          "keyword": "férias OR folga OR atestado"
        },
        "simSteps": [
          "Lê pedidos (7d)",
          "Mapeia sobreposições (21d)",
          "Alerta lacunas"
        ],
        "simOutput": "Cobertura:\n• 2 pedidos registrados\n• Sobreposição na próxima sexta"
      },
      {
        "id": "op-auto-hiring",
        "mode": "auto",
        "trigger": "Semanal · Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Radar de Recrutamento e Feedbacks Pendentes",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Sinaliza candidatos aguardando retorno ou avaliação dos gestores nos últimos 7 dias.",
        "template": "Toda segunda-feira às 9h00, confira no @Gmail dos últimos 7 dias threads de candidatos ou gestores sobre {keyword}, cruze com entrevistas no @Google Calendar e vincule fichas no @Google Drive.",
        "vars": {
          "keyword": "candidato OR feedback OR entrevista"
        },
        "simSteps": [
          "Checa e-mails de vaga (7d)",
          "Cruza entrevistas",
          "Vincula fichas"
        ],
        "simOutput": "Recrutamento:\n• 3 avaliações pendentes\n• 2 entrevistas finais agendadas"
      },
      {
        "id": "op-auto-compliance",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Políticas, Treinamentos e Compliance",
        "timeSaved": "20 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Acompanha treinamentos obrigatórios e normas com vencimento nos próximos 60 dias.",
        "template": "No dia 15 de cada mês às 9h00, verifique no @Gmail dos últimos 30 dias e arquivos no @Google Drive sobre {keyword}. Liste prazos nos próximos 60 dias para o @Google Calendar.",
        "vars": {
          "keyword": "compliance OR treinamento OR política"
        },
        "simSteps": [
          "Audita avisos e docs",
          "Extrai prazos (60d)",
          "Prepara alertas"
        ],
        "simOutput": "Compliance:\n• Treinamento anual vence em 38 dias"
      },
      {
        "id": "op-auto-facilities",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Manutenção Predial e Avisos do Escritório",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Acompanha chamados, manutenções e comunicados do prédio nos últimos/próximos 14 dias.",
        "template": "A cada duas semanas na segunda-feira às 8h00, revise no @Gmail dos últimos 14 dias avisos prediais sobre {keyword}, confira visitas agendadas no @Google Calendar e vincule documentos no @Google Drive.",
        "vars": {
          "keyword": "manutenção OR prédio OR condomínio"
        },
        "simSteps": [
          "Varre avisos (14d)",
          "Checa visitas",
          "Vincula docs"
        ],
        "simOutput": "Facilities:\n• Vistoria confirmada quarta\n• 1 chamado em aberto"
      },
      {
        "id": "op-auto-expenses",
        "mode": "auto",
        "trigger": "Mensal · Dia 25 às 10h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Mensal de Reembolsos e Despesas",
        "timeSaved": "25 min/mês",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Consolida pedidos de reembolso e comprovantes recebidos nos últimos 30 dias.",
        "template": "No dia 25 de cada mês às 10h00, verifique recibos e pedidos de reembolso no @Gmail dos últimos 30 dias sobre {keyword} e compare com a planilha no @Google Drive. Destaque comprovantes faltantes.",
        "vars": {
          "keyword": "reembolso OR despesa OR comprovante"
        },
        "simSteps": [
          "Varre despesas (30d)",
          "Cruza planilha",
          "Sinaliza pendências"
        ],
        "simOutput": "Fechamento:\n• 9 reembolsos listados\n• 2 comprovantes faltando"
      },
      {
        "id": "op-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Custos, Vagas e Fornecedores",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Resume desempenho de fornecedores, metas de contratação e riscos dos últimos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 9h00, revise controles no @Google Drive, conversas com fornecedores/RH nos últimos 90 dias no @Gmail sobre {keyword} e marcos no @Google Calendar. Defina 3 prioridades.",
        "vars": {
          "keyword": "fornecedor OR headcount OR metas"
        },
        "simSteps": [
          "Audita 90 dias",
          "Revisa fornecedores",
          "Define 3 prioridades"
        ],
        "simOutput": "Revisão Trimestral:\n• 3 renegociações mapeadas\n• Metas de equipe conferidas"
      },
      {
        "id": "op-man-vendor",
        "mode": "manual",
        "title": "Conferência de Renovação e Fatura",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Compare uma fatura ou renovação específica com o contrato no Drive.",
        "template": "Busque no @Gmail avisos sobre {keyword} e compare com o contrato no @Google Drive.",
        "vars": {
          "keyword": "fornecedor de software"
        },
        "simSteps": [
          "Compara fatura vs. contrato"
        ],
        "simOutput": "Prazo e valor conferidos."
      },
      {
        "id": "op-man-interview",
        "mode": "manual",
        "title": "Encontrar Melhores Horários de Entrevista",
        "timeSaved": "15 min",
        "apps": [
          "calendar",
          "gmail"
        ],
        "summary": "Leia a disponibilidade de um candidato e liste 3 horários livres.",
        "template": "Leia a disponibilidade de {keyword} no @Gmail e liste 3 horários sem conflito no @Google Calendar.",
        "vars": {
          "keyword": "entrevista técnica"
        },
        "simSteps": [
          "Checa conflitos na Agenda"
        ],
        "simOutput": "3 horários sugeridos."
      },
      {
        "id": "op-man-sop",
        "mode": "manual",
        "title": "Transformar Instruções de E-mail em POP Padronizado",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Converte explicações soltas de e-mails em um Procedimento Operacional Padrão claro e replicável.",
        "template": "Encontre a conversa no @Gmail explicando {process} e verifique no @Google Drive algum checklist relacionado. Reescreva como um POP limpo com: Objetivo, Responsável, Passo a Passo, Conferências e Exceções.",
        "vars": {
          "process": "cadastro de fornecedor OU trocas e devoluções"
        },
        "simSteps": [
          "Extrai passos da conversa no Gmail",
          "Confere modelos no Drive",
          "Formata POP padronizado"
        ],
        "simOutput": "POP Pronto:\n• 7 passos numerados + checklist\n• Tratamento de exceções documentado"
      },
      {
        "id": "op-man-incident",
        "mode": "manual",
        "title": "Resumo de Gargalos e Escalonamentos Operacionais",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Consolida atrasos, faltas de estoque ou escalonamentos dos últimos 7 dias em uma tabela de triagem.",
        "template": "Analise o @Gmail dos últimos 7 dias buscando urgências com {keyword} e vincule planilhas relacionadas no @Google Drive. Gere uma tabela por impacto com: Problema, Responsável, Impedimento e Próxima Ação.",
        "vars": {
          "keyword": "atraso OR escalonamento OR ruptura"
        },
        "simSteps": [
          "Varre e-mails urgentes (7d)",
          "Cruza controles no Drive",
          "Gera tabela de triagem"
        ],
        "simOutput": "Triagem Operacional:\n• 4 gargalos ranqueados por impacto\n• Responsáveis e ações sugeridos"
      },
      {
        "id": "op-man-onboarding",
        "mode": "manual",
        "title": "Agenda e Checklist da 1ª Semana de Novo Colaborador",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Monta o roteiro da primeira semana usando seu manual de integração no Drive e horários livres na Agenda.",
        "template": "Consulte nosso manual de integração no @Google Drive e verifique no @Google Calendar horários livres na próxima semana. Crie um roteiro do Dia 1 ao Dia 5 para um novo {role} mais um rascunho de e-mail de boas-vindas.",
        "vars": {
          "role": "Analista de Operações"
        },
        "simSteps": [
          "Lê manual de RH no Drive",
          "Busca horários livres na Agenda",
          "Monta roteiro + boas-vindas"
        ],
        "simOutput": "Kit de Integração Pronto:\n• Roteiro completo de 5 dias\n• E-mail de boas-vindas redigido"
      }
    ]
  },
  "accounting": {
    "en": [
      {
        "id": "ac-auto-invoices",
        "mode": "auto",
        "trigger": "Daily · 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Invoices, Bills & Tax Notices Scan",
        "timeSaved": "20 min/day",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Scans the last 24 hours of emails and PDF attachments for invoices, receipts, and tax notices to prepare Calendar due-date reminders.",
        "template": "Every day at 8:00 AM, scan @Gmail messages and PDF attachments received in the last 24 hours for {keyword} (invoices, receipts, bank statements, tax notices). Extract issuer, amount, and due date, match with client trackers in @Google Drive, and prepare @Google Calendar reminders 3 days prior.",
        "vars": {
          "keyword": "invoice OR tax notice OR statement"
        },
        "simSteps": [
          "Scans 24h Gmail & PDFs",
          "Extracts amounts & due dates",
          "Drafts 3-day Calendar alerts"
        ],
        "simOutput": "Daily Accounting Scan:\n• 3 vendor invoices extracted\n• 1 tax notice due in 14 days"
      },
      {
        "id": "ac-auto-deadlines",
        "mode": "auto",
        "trigger": "Weekly · Mon 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Filing & Client Tax Deadline Digest",
        "timeSaved": "25 min/week",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Compiles statutory filing dates for the next 14 days alongside missing client document emails.",
        "template": "Every Monday at 7:30 AM, list all tax, payroll, and audit deadlines for the next 14 days on @Google Calendar, cross-check client status sheets in @Google Drive for {keyword}, and flag missing-document emails in @Gmail from the past 7 days.",
        "vars": {
          "keyword": "filing OR payroll OR audit"
        },
        "simSteps": [
          "Pulls 14d filing deadlines",
          "Checks Drive client trackers",
          "Flags missing client docs"
        ],
        "simOutput": "Weekly Filing Brief:\n• 4 filings due in next 14 days\n• 2 clients still missing bank PDFs"
      },
      {
        "id": "ac-auto-missing",
        "mode": "auto",
        "trigger": "Weekly · Thu 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Missing Client Receipts & Statements Chase List",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compares requested client documents against attachments received in the past 7 days so month-end close stays on track.",
        "template": "Every Thursday at 10:00 AM, check @Gmail from the past 7 days for client threads matching {keyword} and compare against monthly close checklists in @Google Drive. List clients with outstanding PDFs, receipts, or approvals.",
        "vars": {
          "keyword": "missing receipt OR bank statement OR close"
        },
        "simSteps": [
          "Checks 7d client threads",
          "Matches Drive close checklist",
          "Outputs chase list"
        ],
        "simOutput": "Missing Docs List:\n• 3 clients pending Q4 bank statements\n• Draft follow-up list ready"
      },
      {
        "id": "ac-auto-payroll",
        "mode": "auto",
        "trigger": "Biweekly · Tue 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Payroll Cutoff & Approval Check",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Checks timesheet submissions, bonus notes, and payroll approval dates ahead of the next payroll run.",
        "template": "Every two weeks on Tuesday at 8:30 AM, check @Google Calendar for upcoming payroll cutoffs in the next 7 days, scan @Gmail from the past 14 days for adjustment emails matching {keyword}, and link payroll sheets in @Google Drive.",
        "vars": {
          "keyword": "payroll OR timesheet OR bonus"
        },
        "simSteps": [
          "Checks next 7d payroll cutoff",
          "Reads 14d adjustment emails",
          "Links payroll sheets"
        ],
        "simOutput": "Payroll Prep:\n• Cutoff Friday 3:00 PM\n• 2 overtime adjustments noted"
      },
      {
        "id": "ac-auto-close",
        "mode": "auto",
        "trigger": "Monthly · 1st 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Month-End Close & Reconciliation Kickoff",
        "timeSaved": "30 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Gathers last month's statements, reconciliation trackers, and close-meeting milestones across your client roster.",
        "template": "On the 1st business day of each month at 8:30 AM, review active close trackers in @Google Drive, statement emails from the past 30 days in @Gmail for {keyword}, and close dates on @Google Calendar. Output a client-by-client readiness summary.",
        "vars": {
          "keyword": "reconciliation OR month-end OR trial balance"
        },
        "simSteps": [
          "Audits Drive close trackers",
          "Checks 30d statement emails",
          "Lists readiness by client"
        ],
        "simOutput": "Month-End Kickoff:\n• 8 clients ready for reconciliation\n• 2 pending final credit card PDFs"
      },
      {
        "id": "ac-auto-unanswered",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Client Tax & Advisory Threads",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags client questions from the past 7 days still waiting for a reply and pairs open call slots.",
        "template": "Every Friday at 3:30 PM, find @Gmail threads from the past 7 days matching {keyword} with no reply from me. Rank by filing urgency and suggest 3 free @Google Calendar slots next week.",
        "vars": {
          "keyword": "tax question OR invoice OR estimate"
        },
        "simSteps": [
          "Finds unanswered threads (7d)",
          "Ranks by urgency",
          "Pairs open Calendar slots"
        ],
        "simOutput": "Pending Client Replies:\n• 2 urgent tax questions\n• Open slots: Mon 10:00, Tue 14:00, Wed 11:00"
      },
      {
        "id": "ac-auto-reg",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Tax Authority & Regulatory Bulletin Digest",
        "timeSaved": "20 min/month",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Summarizes tax law circulars, IRS/Receita updates, and accounting newsletters from the past 30 days.",
        "template": "On the 15th of every month at 9:00 AM, scan @Gmail from the past 30 days for regulatory bulletins or {keyword} and compare against client-impact notes in @Google Drive. Summarize changes requiring client alerts.",
        "vars": {
          "keyword": "tax update OR circular OR regulation"
        },
        "simSteps": [
          "Reads 30d tax bulletins",
          "Cross-checks client notes",
          "Highlights action items"
        ],
        "simOutput": "Regulatory Digest:\n• 2 rate/rule notices summarized\n• 4 clients potentially impacted"
      },
      {
        "id": "ac-auto-renewals",
        "mode": "auto",
        "trigger": "Monthly · 25th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Client Engagement & Software Renewal Audit",
        "timeSaved": "20 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Tracks engagement letters, accounting SaaS renewals, and retainer expiries due within 60 days.",
        "template": "On the 25th of every month at 9:00 AM, review engagement agreements in @Google Drive and renewal emails from the past 30 days in @Gmail for {keyword}. List renewals due in the next 60 days for @Google Calendar.",
        "vars": {
          "keyword": "engagement letter OR retainer OR renewal"
        },
        "simSteps": [
          "Checks Drive agreements",
          "Reviews 30d renewal emails",
          "Flags 60d expirations"
        ],
        "simOutput": "Renewal Watch:\n• 3 client engagement letters renewing\n• Tax software renewal in 41 days"
      },
      {
        "id": "ac-auto-ar",
        "mode": "auto",
        "trigger": "Biweekly · Thu 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Overdue Retainers & Receivables Summary",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Cross-checks payment confirmations from the past 14 days against your billing tracker to spot overdue accounts.",
        "template": "Every two weeks on Thursday at 9:00 AM, compare payment confirmations in @Gmail from the past 14 days matching {keyword} against your receivables sheet in @Google Drive. List overdue invoices and days late.",
        "vars": {
          "keyword": "payment received OR overdue OR invoice"
        },
        "simSteps": [
          "Scans 14d payment emails",
          "Matches Drive AR sheet",
          "Flags overdue accounts"
        ],
        "simOutput": "Receivables Check:\n• 2 payments confirmed\n• 1 retainer 15 days overdue"
      },
      {
        "id": "ac-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Estimated Tax & Compliance Review",
        "timeSaved": "30 min/quarter",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Surfaces all quarterly tax deadlines, estimated-payment dates, and client prep status for the next 90 days.",
        "template": "On the 1st Monday of each quarter at 8:30 AM, review quarterly tax dates on @Google Calendar, client trackers in @Google Drive, and correspondence from the past 90 days in @Gmail about {keyword}. Output a 90-day compliance roadmap.",
        "vars": {
          "keyword": "quarterly tax OR estimated payment OR audit"
        },
        "simSteps": [
          "Checks 90d tax calendar",
          "Reviews Drive client status",
          "Builds compliance roadmap"
        ],
        "simOutput": "Quarterly Tax Roadmap:\n• 12 client filings mapped\n• Reminder drafts ready"
      },
      {
        "id": "ac-man-audit",
        "mode": "manual",
        "title": "Compare Statement vs. Contract",
        "timeSaved": "20 min",
        "apps": [
          "drive"
        ],
        "summary": "Cross-check fee schedules, retainer amounts, and renewal terms inside Drive PDFs.",
        "template": "@Google Drive find {keyword} and summarize payment terms, fees, and renewal dates.",
        "vars": {
          "keyword": "accounting retainer"
        },
        "simSteps": [
          "Reads PDF in Drive"
        ],
        "simOutput": "Payment schedule & terms summarized."
      },
      {
        "id": "ac-man-missing-docs",
        "mode": "manual",
        "title": "Draft Client Missing-Receipt Chase Email",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Checks what a client has already sent and drafts a polite itemized list of missing receipts or bank statements.",
        "template": "Check @Gmail and @Google Drive for documents received from {client} for {period}. Compare against standard monthly bookkeeping items (bank statements, credit card PDFs, payroll, major receipts) and draft a friendly email requesting only what is missing.",
        "vars": {
          "client": "Harbor Bistro",
          "period": "last month"
        },
        "simSteps": [
          "Audits received docs in Gmail & Drive",
          "Identifies missing statements",
          "Drafts polite client request"
        ],
        "simOutput": "Client Request Ready:\n• Confirms 4 docs already received\n• Lists 2 missing PDFs cleanly"
      },
      {
        "id": "ac-man-variance",
        "mode": "manual",
        "title": "Explain Monthly Budget vs. Actual Variances",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Reads a P&L or budget sheet in Drive and writes a crisp executive narrative explaining the biggest variances.",
        "template": "Review the financial sheet in @Google Drive matching {report_name} and check @Gmail for any context on unusual expenses. Write a 5-bullet executive commentary highlighting the top revenue and expense variances.",
        "vars": {
          "report_name": "Monthly P&L OR Budget vs Actual"
        },
        "simSteps": [
          "Reads P&L sheet in Drive",
          "Checks Gmail for expense context",
          "Writes 5-bullet variance brief"
        ],
        "simOutput": "Variance Commentary:\n• Top 3 expense drivers explained\n• Ready to paste into client report"
      },
      {
        "id": "ac-man-tax-prep",
        "mode": "manual",
        "title": "Client Tax-Season Document Readiness Check",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Audits a client folder in Drive and recent emails to build a quick tax-filing readiness checklist.",
        "template": "Inspect @Google Drive files and @Gmail threads for {client} related to {tax_year} tax prep. List received forms, flag potential missing schedules or deduction receipts, and summarize open questions.",
        "vars": {
          "client": "Summit Dental",
          "tax_year": "FY2026"
        },
        "simSteps": [
          "Audits client tax folder in Drive",
          "Checks recent Gmail attachments",
          "Flags missing tax forms"
        ],
        "simOutput": "Tax Readiness Check:\n• 8 forms verified in Drive\n• 2 missing schedules flagged"
      },
      {
        "id": "ac-man-close",
        "mode": "manual",
        "title": "Month-End Close Blocker Summary",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Pulls open reconciliation questions, unapproved bills, and close deadlines into one quick status brief.",
        "template": "Scan @Gmail from the past 7 days for open items matching {keyword}, check our close checklist in @Google Drive, and review @Google Calendar deadlines. Summarize what is blocking month-end close right now.",
        "vars": {
          "keyword": "reconcile OR uncategorized OR invoice approval"
        },
        "simSteps": [
          "Scans 7d close-related emails",
          "Checks close checklist in Drive",
          "Lists top blockers & due dates"
        ],
        "simOutput": "Close Status Brief:\n• 3 uncategorized items waiting\n• Close deadline in 2 business days"
      }
    ],
    "pt": [
      {
        "id": "ac-auto-invoices",
        "mode": "auto",
        "trigger": "Diário · 08h00",
        "autoKind": "Ação Agendada",
        "title": "Scanner Diário de Notas, Guias e Vencimentos",
        "timeSaved": "20 min/dia",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Analisa e-mails e PDFs das últimas 24 horas buscando notas fiscais, guias e boletos para preparar lembretes na Agenda.",
        "template": "Todos os dias às 8h00, verifique mensagens e anexos PDF no @Gmail das últimas 24 horas sobre {keyword} (notas fiscais, extratos, guias de imposto). Extraia emissor, valor e vencimento, confira controles no @Google Drive e prepare lembretes no @Google Calendar 3 dias antes.",
        "vars": {
          "keyword": "nota fiscal OR guia OR DARF OR extrato"
        },
        "simSteps": [
          "Varre Gmail e PDFs (24h)",
          "Extrai valores e vencimentos",
          "Prepara alertas 3 dias antes"
        ],
        "simOutput": "Varredura Contábil:\n• 3 notas fiscais extraídas\n• 1 guia com vencimento em 14 dias"
      },
      {
        "id": "ac-auto-deadlines",
        "mode": "auto",
        "trigger": "Semanal · Seg 07h30",
        "autoKind": "Ação Agendada",
        "title": "Agenda Semanal de Obrigações e Fisco",
        "timeSaved": "25 min/sem",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Consolida obrigações acessórias dos próximos 14 dias junto a documentos faltantes de clientes.",
        "template": "Toda segunda-feira às 7h30, liste prazos fiscais, folha e entregas dos próximos 14 dias no @Google Calendar, confira controles no @Google Drive sobre {keyword} e destaque e-mails de documentos pendentes no @Gmail dos últimos 7 dias.",
        "vars": {
          "keyword": "obrigação OR folha OR imposto"
        },
        "simSteps": [
          "Lista prazos (14d)",
          "Confere controles no Drive",
          "Aponta pendências de clientes"
        ],
        "simOutput": "Resumo Fiscal Semanal:\n• 4 obrigações nos próximos 14 dias\n• 2 clientes sem extrato PDF"
      },
      {
        "id": "ac-auto-missing",
        "mode": "auto",
        "trigger": "Semanal · Qui 10h00",
        "autoKind": "Ação Agendada",
        "title": "Lista de Cobrança de Documentos de Clientes",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compara documentos solicitados com os anexos recebidos nos últimos 7 dias para não atrasar o fechamento.",
        "template": "Toda quinta-feira às 10h00, confira no @Gmail dos últimos 7 dias conversas sobre {keyword} e compare com o checklist mensal no @Google Drive. Liste clientes ainda sem extratos, recibos ou confirmações.",
        "vars": {
          "keyword": "extrato pendente OR recibo OR fechamento"
        },
        "simSteps": [
          "Checa e-mails (7d)",
          "Cruza checklist no Drive",
          "Gera lista de cobrança"
        ],
        "simOutput": "Docs Pendentes:\n• 3 clientes sem extrato do mês\n• Lista de cobrança pronta"
      },
      {
        "id": "ac-auto-payroll",
        "mode": "auto",
        "trigger": "Quinzenal · Ter 08h30",
        "autoKind": "Ação Agendada",
        "title": "Fechamento de Folha e Aprovações",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Confere envios de ponto, adiantamentos e aprovações antes do fechamento da folha.",
        "template": "A cada duas semanas na terça-feira às 8h30, confira prazos de folha nos próximos 7 dias no @Google Calendar, verifique e-mails de ajustes dos últimos 14 dias no @Gmail sobre {keyword} e vincule planilhas no @Google Drive.",
        "vars": {
          "keyword": "folha OR ponto OR hora extra"
        },
        "simSteps": [
          "Checa corte da folha",
          "Lê ajustes (14d)",
          "Vincula planilhas"
        ],
        "simOutput": "Preparo da Folha:\n• Corte na sexta às 15h\n• 2 ajustes de horas extras"
      },
      {
        "id": "ac-auto-close",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 08h30",
        "autoKind": "Ação Agendada",
        "title": "Abertura de Fechamento Mensal",
        "timeSaved": "30 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reúne extratos do mês anterior, controles de conciliação e datas de entrega por cliente.",
        "template": "No 1º dia útil de cada mês às 8h30, revise controles de fechamento no @Google Drive, e-mails de extratos dos últimos 30 dias no @Gmail sobre {keyword} e datas no @Google Calendar. Liste o status por cliente.",
        "vars": {
          "keyword": "conciliação OR fechamento mensal OR balancete"
        },
        "simSteps": [
          "Audita controles no Drive",
          "Confere extratos (30d)",
          "Resume status por cliente"
        ],
        "simOutput": "Abertura Mensal:\n• 8 clientes prontos para conciliar\n• 2 aguardando faturas finais"
      },
      {
        "id": "ac-auto-unanswered",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h30",
        "autoKind": "Ação Agendada",
        "title": "Dúvidas Fiscais e Contábeis Sem Resposta",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Sinaliza perguntas de clientes dos últimos 7 dias aguardando resposta com horários livres.",
        "template": "Toda sexta-feira às 15h30, encontre threads no @Gmail dos últimos 7 dias sobre {keyword} sem resposta minha. Ordene por urgência fiscal e sugira 3 horários livres no @Google Calendar na próxima semana.",
        "vars": {
          "keyword": "dúvida fiscal OR guia OR imposto"
        },
        "simSteps": [
          "Busca pendências (7d)",
          "Ordena por urgência",
          "Sugere horários"
        ],
        "simOutput": "Retornos Pendentes:\n• 2 dúvidas fiscais urgentes\n• Horários livres sugeridos"
      },
      {
        "id": "ac-auto-reg",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Boletim Mensal de Alterações Tributárias",
        "timeSaved": "20 min/mês",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Resume normas da Receita, boletins tributários e circulares recebidos nos últimos 30 dias.",
        "template": "No dia 15 de cada mês às 9h00, verifique no @Gmail dos últimos 30 dias boletins ou {keyword} e compare com notas de clientes no @Google Drive. Resuma o que exige aviso aos clientes.",
        "vars": {
          "keyword": "Receita Federal OR tributário OR norma"
        },
        "simSteps": [
          "Lê boletins (30d)",
          "Cruza notas de clientes",
          "Destaca impactos"
        ],
        "simOutput": "Boletim Mensal:\n• 2 alterações relevantes resumidas\n• 4 clientes impactados"
      },
      {
        "id": "ac-auto-renewals",
        "mode": "auto",
        "trigger": "Mensal · Dia 25 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Renovação de Contratos e Softwares Contábeis",
        "timeSaved": "20 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Monitora contratos de honorários e sistemas contábeis vencendo nos próximos 60 dias.",
        "template": "No dia 25 de cada mês às 9h00, revise contratos no @Google Drive e avisos de renovação dos últimos 30 dias no @Gmail sobre {keyword}. Liste vencimentos nos próximos 60 dias para o @Google Calendar.",
        "vars": {
          "keyword": "honorários OR renovação OR contrato"
        },
        "simSteps": [
          "Checa contratos no Drive",
          "Revisa avisos (30d)",
          "Alerta prazos em 60d"
        ],
        "simOutput": "Renovações:\n• 3 contratos de honorários renovam\n• Sistema fiscal vence em 41 dias"
      },
      {
        "id": "ac-auto-ar",
        "mode": "auto",
        "trigger": "Quinzenal · Qui 09h00",
        "autoKind": "Ação Agendada",
        "title": "Controle Quinzenal de Honorários em Atraso",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Cruza comprovantes recebidos nos últimos 14 dias com a planilha de recebimentos.",
        "template": "A cada duas semanas na quinta-feira às 9h00, compare confirmações de pagamento no @Gmail dos últimos 14 dias sobre {keyword} com a planilha de cobrança no @Google Drive. Liste faturas em atraso.",
        "vars": {
          "keyword": "pagamento confirmado OR em atraso OR honorário"
        },
        "simSteps": [
          "Varre pagamentos (14d)",
          "Cruza planilha no Drive",
          "Aponta atrasos"
        ],
        "simOutput": "Recebíveis:\n• 2 pagamentos confirmados\n• 1 honorário atrasado 15 dias"
      },
      {
        "id": "ac-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral Fiscal e Compliance",
        "timeSaved": "30 min/trim",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Mapeia entregas trimestrais, apurações e pendências para os próximos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 8h30, revise datas fiscais no @Google Calendar, controles no @Google Drive e histórico de 90 dias no @Gmail sobre {keyword}. Monte um plano de 90 dias.",
        "vars": {
          "keyword": "trimestral OR apuração OR auditoria"
        },
        "simSteps": [
          "Revisa calendário de 90 dias",
          "Confere status no Drive",
          "Gera plano trimestral"
        ],
        "simOutput": "Plano Trimestral:\n• 12 entregas mapeadas\n• Lembretes preparados"
      },
      {
        "id": "ac-man-audit",
        "mode": "manual",
        "title": "Conferir Honorários e Contratos",
        "timeSaved": "20 min",
        "apps": [
          "drive"
        ],
        "summary": "Extraia valores, reajustes e prazos de renovação de contratos no Drive.",
        "template": "@Google Drive encontre {keyword} e resuma valores, vencimentos e regras de reajuste.",
        "vars": {
          "keyword": "contrato contábil"
        },
        "simSteps": [
          "Lê contrato no Drive"
        ],
        "simOutput": "Resumo financeiro extraído."
      },
      {
        "id": "ac-man-missing-docs",
        "mode": "manual",
        "title": "Cobrar Notas Fiscais e Comprovantes Faltantes",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Confere o que o cliente já enviou e redige uma lista educada apenas com os extratos e notas que faltam.",
        "template": "Verifique no @Gmail e no @Google Drive os documentos recebidos de {client} referentes a {period}. Compare com o pacote mensal padrão (extratos bancários, cartão, folha e notas) e redija um e-mail cordial pedindo apenas o que falta.",
        "vars": {
          "client": "Restaurante Porto",
          "period": "mês passado"
        },
        "simSteps": [
          "Confere arquivos já enviados",
          "Identifica documentos faltantes",
          "Redige cobrança cordial"
        ],
        "simOutput": "E-mail Pronto:\n• Confirma 4 documentos recebidos\n• Solicita apenas os 2 PDFs pendentes"
      },
      {
        "id": "ac-man-variance",
        "mode": "manual",
        "title": "Explicar Variações de Orçado vs. Realizado",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Lê o DRE ou planilha orçamentária no Drive e escreve um comentário executivo sobre os maiores desvios.",
        "template": "Analise a planilha financeira no @Google Drive chamada {report_name} e confira no @Gmail justificativas de despesas atípicas. Escreva um resumo executivo em 5 tópicos destacando as principais variações.",
        "vars": {
          "report_name": "DRE Mensal OU Orçado x Realizado"
        },
        "simSteps": [
          "Lê DRE/planilha no Drive",
          "Busca contexto no Gmail",
          "Redige análise em 5 tópicos"
        ],
        "simOutput": "Comentário Gerencial:\n• 3 maiores desvios explicados\n• Pronto para anexar ao relatório"
      },
      {
        "id": "ac-man-tax-prep",
        "mode": "manual",
        "title": "Conferência de Documentos para Declaração Fiscal",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Audita a pasta do cliente no Drive e e-mails recentes para gerar um checklist de prontidão fiscal.",
        "template": "Verifique arquivos no @Google Drive e e-mails no @Gmail de {client} para a declaração de {tax_year}. Liste comprovantes recebidos, informe o que pode estar faltando e resuma pendências.",
        "vars": {
          "client": "Clínica Aurora",
          "tax_year": "2026"
        },
        "simSteps": [
          "Audita pasta fiscal no Drive",
          "Confere anexos no Gmail",
          "Sinaliza pendências fiscais"
        ],
        "simOutput": "Checklist Fiscal:\n• 8 comprovantes conferidos\n• 2 informes pendentes destacados"
      },
      {
        "id": "ac-man-close",
        "mode": "manual",
        "title": "Resumo de Pendências do Fechamento Mensal",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Reúne dúvidas de conciliação, aprovações pendentes e prazos da Agenda em um único panorama.",
        "template": "Varra o @Gmail dos últimos 7 dias buscando pendências com {keyword}, confira o checklist de fechamento no @Google Drive e os prazos no @Google Calendar. Resuma o que está travando o fechamento.",
        "vars": {
          "keyword": "conciliação OR nota pendente OR aprovação"
        },
        "simSteps": [
          "Varre e-mails de fechamento (7d)",
          "Consulta checklist no Drive",
          "Lista travas e prazos"
        ],
        "simOutput": "Status do Fechamento:\n• 3 lançamentos aguardando retorno\n• Prazo final em 2 dias úteis"
      }
    ]
  },
  "architecture": {
    "en": [
      {
        "id": "ar-auto-site",
        "mode": "auto",
        "trigger": "Weekdays · 7:45 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Site Visits, RFIs & Contractor Brief",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Preps today's site visits with overnight contractor RFIs, approvals, and drawing revisions in Drive.",
        "template": "Every weekday at 7:45 AM, list today's site visits and client reviews on @Google Calendar, scan @Gmail from the last 24 hours for RFIs, change orders, or {keyword}, and link the latest drawing logs or specs in @Google Drive.",
        "vars": {
          "keyword": "RFI OR change order OR site visit"
        },
        "simSteps": [
          "Checks today's site visits",
          "Scans 24h RFIs & changes",
          "Links Drive spec logs"
        ],
        "simOutput": "Daily Project Brief:\n• 2 site visits today\n• 1 contractor RFI waiting response"
      },
      {
        "id": "ar-auto-permits",
        "mode": "auto",
        "trigger": "Weekly · Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Permit, Zoning & Inspection Deadlines Scan",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Scans municipal notices and PDFs from the past 7 days for inspection dates, comment letters, and resubmittal deadlines.",
        "template": "Every Monday at 8:00 AM, scan @Gmail messages and PDF attachments from the past 7 days matching {keyword}. Extract permit number, jurisdiction, and deadline, check project folders/trackers in @Google Drive, and draft @Google Calendar reminders 5 days prior.",
        "vars": {
          "keyword": "permit OR inspection OR zoning"
        },
        "simSteps": [
          "Scans 7d municipal notices",
          "Extracts permit deadlines",
          "Drafts 5-day Calendar alerts"
        ],
        "simOutput": "Permit Radar:\n• Framing inspection scheduled in 6 days\n• Resubmittal comments due in 12 days"
      },
      {
        "id": "ar-auto-submittals",
        "mode": "auto",
        "trigger": "Weekly · Thu 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Open Submittals & Client Approvals Tracker",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Tracks material samples, shop drawings, and client sign-offs awaiting approval over the past 14 days.",
        "template": "Every Thursday at 9:00 AM, check @Gmail from the past 14 days for threads matching {keyword} and compare against submittal trackers in @Google Drive. List items awaiting client or engineer sign-off and days elapsed.",
        "vars": {
          "keyword": "submittal OR shop drawing OR sample approval"
        },
        "simSteps": [
          "Scans 14d approval threads",
          "Matches Drive tracker",
          "Lists stalled sign-offs"
        ],
        "simOutput": "Open Submittals:\n• Millwork drawings waiting 8 days\n• Tile sample approved"
      },
      {
        "id": "ar-auto-vendors",
        "mode": "auto",
        "trigger": "Weekly · Wed 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quotes, Lead Times & Material Invoices",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Flags supplier lead-time changes and extracts payment dates from vendor quotes/invoices over the past 7 days.",
        "template": "Every Wednesday at 9:00 AM, review supplier emails and PDF quotes/invoices from the past 7 days in @Gmail matching {keyword}. Highlight lead-time shifts, cross-check budget docs in @Google Drive, and draft @Google Calendar due-date alerts.",
        "vars": {
          "keyword": "lead time OR supplier quote OR invoice"
        },
        "simSteps": [
          "Scans 7d supplier PDFs",
          "Flags lead-time delays",
          "Drafts payment alerts"
        ],
        "simOutput": "Procurement Check:\n• Custom windows lead time shifted +2 weeks\n• Lighting deposit due in 7 days"
      },
      {
        "id": "ar-auto-meetings",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Design Decisions & Minutes Digest",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Compiles design decisions, scope changes, and open client questions from the past 7 days into one summary.",
        "template": "Every Friday at 3:30 PM, summarize design decisions from @Gmail threads and updated meeting notes in @Google Drive over the past 7 days about {keyword}, noting upcoming client presentations on @Google Calendar.",
        "vars": {
          "keyword": "design decision OR scope change OR minutes"
        },
        "simSteps": [
          "Collects 7d decisions & notes",
          "Separates approved vs. open",
          "Links upcoming reviews"
        ],
        "simOutput": "Weekly Design Recap:\n• 4 finish choices locked\n• 1 budget trade-off awaiting client call"
      },
      {
        "id": "ar-auto-revisions",
        "mode": "auto",
        "trigger": "Biweekly · Tue 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Engineer & Consultant Threads",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags structural, MEP, or lighting consultant emails awaiting response with open coordination slots.",
        "template": "Every two weeks on Tuesday at 8:30 AM, find @Gmail threads from the past 14 days matching {keyword} with no reply from me. Suggest 3 open 30-minute @Google Calendar windows next week for coordination calls.",
        "vars": {
          "keyword": "structural OR MEP OR consultant"
        },
        "simSteps": [
          "Finds unanswered consultant threads",
          "Prioritizes critical path",
          "Suggests free slots"
        ],
        "simOutput": "Consultant Sync:\n• MEP clash note waiting 4 days\n• Coordination slots matched"
      },
      {
        "id": "ar-auto-billing",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Phase Billing & Retainer Prep",
        "timeSaved": "25 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Maps project milestones reached over the past 30 days to phase-based billing schedules.",
        "template": "On the 1st business day of each month at 9:00 AM, cross-check active fee schedules in @Google Drive, completed site/review meetings on @Google Calendar, and client sign-offs in @Gmail from the past 30 days about {keyword}. Summarize invoiceable milestones.",
        "vars": {
          "keyword": "milestone OR phase billing OR invoice"
        },
        "simSteps": [
          "Checks Drive fee schedules",
          "Matches 30d meetings & sign-offs",
          "Lists ready invoices"
        ],
        "simOutput": "Billing Prep:\n• 2 projects hit Schematic Design completion\n• Ready for monthly draw"
      },
      {
        "id": "ar-auto-insurance",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Studio Licenses, Insurance & Warranties Watch",
        "timeSaved": "15 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Tracks professional licenses, E&O insurance, and CAD/BIM renewals expiring in the next 90 days.",
        "template": "On the 15th of every month at 9:00 AM, scan @Google Drive compliance files and @Gmail notices from the past 30 days for {keyword}. Flag any expiration within 90 days for @Google Calendar.",
        "vars": {
          "keyword": "license OR insurance OR BIM renewal"
        },
        "simSteps": [
          "Audits compliance docs",
          "Scans 30d renewal notices",
          "Flags 90d expirations"
        ],
        "simOutput": "Studio Watch:\n• CAD subscription renews in 36 days\n• E&O policy review in 62 days"
      },
      {
        "id": "ar-auto-photos",
        "mode": "auto",
        "trigger": "Biweekly · Fri 2:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Punch List & Closeout Checklist Audit",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Reviews active construction punch lists and warranty emails from the past 14 days for near-complete projects.",
        "template": "Every two weeks on Friday at 2:00 PM, compare punch-list documents in @Google Drive with contractor completion emails from the past 14 days in @Gmail about {keyword}. Highlight remaining items before final handover.",
        "vars": {
          "keyword": "punch list OR handover OR completion"
        },
        "simSteps": [
          "Reviews punch-list docs",
          "Matches contractor updates",
          "Lists open closeout items"
        ],
        "simOutput": "Closeout Check:\n• 3 punch-list items cleared\n• 2 fixture adjustments pending"
      },
      {
        "id": "ar-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Project Pipeline & Fee Review",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews active proposals, project timelines, and capacity over the next 90 days.",
        "template": "On the 1st Monday of each quarter at 8:30 AM, review active project trackers and proposals in @Google Drive, prospect threads from the past 90 days in @Gmail about {keyword}, and major deadlines on @Google Calendar. Outline capacity and top risks.",
        "vars": {
          "keyword": "proposal OR project schedule OR capacity"
        },
        "simSteps": [
          "Reviews Drive trackers & proposals",
          "Checks 90d prospects",
          "Maps next-quarter capacity"
        ],
        "simOutput": "Quarterly Studio Review:\n• 3 active projects + 2 pending proposals\n• Capacity tight in Month 2"
      },
      {
        "id": "ar-man-brief",
        "mode": "manual",
        "title": "Client Design Review Prep",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Unify client revision emails with the latest design spec doc right before a review call.",
        "template": "@Google Calendar find my next review for {keyword}. Summarize client edits in @Gmail and pull scope notes from @Google Drive.",
        "vars": {
          "keyword": "villa remodel"
        },
        "simSteps": [
          "Pulls review invite, emails & spec doc"
        ],
        "simOutput": "Design review checklist ready."
      },
      {
        "id": "ar-man-rfi",
        "mode": "manual",
        "title": "Draft Clear RFI Response for Contractor",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Cross-checks a contractor's Request for Information against project specs in Drive and drafts a precise reply.",
        "template": "Find the contractor RFI email in @Gmail about {rfi_topic} and check our project spec or drawing notes in @Google Drive. Draft a clear, technical RFI response stating the exact specification, reference sheet placeholder, and whether any cost/schedule impact applies.",
        "vars": {
          "rfi_topic": "window mullion detail OR slab elevation"
        },
        "simSteps": [
          "Reads contractor RFI in Gmail",
          "Checks spec notes in Drive",
          "Drafts formal RFI response"
        ],
        "simOutput": "RFI Response Drafted:\n• Spec clarification + sheet reference\n• Cost/schedule impact noted clearly"
      },
      {
        "id": "ar-man-change-order",
        "mode": "manual",
        "title": "Summarize Scope Creep & Change-Order Impact",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compares recent client email requests against the signed scope doc in Drive to document extra services cleanly.",
        "template": "Compare recent client requests in @Gmail for {project} against our signed agreement in @Google Drive. List every request outside original scope and draft a polite Additional Services / Change Order summary email.",
        "vars": {
          "project": "Bayview Residence"
        },
        "simSteps": [
          "Compares emails vs. signed scope",
          "Lists out-of-scope requests",
          "Drafts polite change-order note"
        ],
        "simOutput": "Scope Audit Ready:\n• 3 out-of-scope additions identified\n• Client-friendly fee note drafted"
      },
      {
        "id": "ar-man-site-report",
        "mode": "manual",
        "title": "Turn Site Visit Notes into Client Field Report",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Converts raw site-walk notes in Drive into a polished field observation report with punch-list owners.",
        "template": "Read my site visit notes in @Google Drive for {project} and check the visit date on @Google Calendar. Format a clean Field Observation Report with: Progress Summary, Deficiencies/Punch List (with responsible trade), and Next Milestone.",
        "vars": {
          "project": "Oak St Renovation"
        },
        "simSteps": [
          "Reads raw site notes in Drive",
          "Confirms visit date on Calendar",
          "Formats polished field report"
        ],
        "simOutput": "Field Report Ready:\n• Progress summary + 5 punch items\n• Ready to email to owner & GC"
      },
      {
        "id": "ar-man-permit",
        "mode": "manual",
        "title": "Municipal Permit & Code Feedback Checklist",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Extracts city plan-check comments from emails or PDFs into an actionable revision checklist by discipline.",
        "template": "Find plan-check or permit review emails in @Gmail and review PDFs in @Google Drive for {project}. Organize every city comment into a revision checklist grouped by discipline (Architectural, Structural, MEP, Civil).",
        "vars": {
          "project": "Linden Mixed-Use Permit"
        },
        "simSteps": [
          "Extracts city plan-check comments",
          "Groups items by discipline",
          "Builds revision checklist"
        ],
        "simOutput": "Permit Revision List:\n• 11 comments grouped by discipline\n• Priority resubmittal items highlighted"
      }
    ],
    "pt": [
      {
        "id": "ar-auto-site",
        "mode": "auto",
        "trigger": "Dias úteis · 07h45",
        "autoKind": "Ação Agendada",
        "title": "Briefing Diário de Obra, RFIs e Revisões",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Prepara visitas de obra com dúvidas técnicas recebidas nas últimas 24 horas e memoriais no Drive.",
        "template": "Todo dia útil às 7h45, liste visitas de obra e reuniões de hoje no @Google Calendar, verifique o @Gmail das últimas 24 horas buscando dúvidas de obra, aditivos ou {keyword} e vincule memoriais ou plantas mais recentes no @Google Drive.",
        "vars": {
          "keyword": "obra OR aditivo OR visita técnica"
        },
        "simSteps": [
          "Lista visitas do dia",
          "Varre dúvidas (24h)",
          "Vincula memoriais no Drive"
        ],
        "simOutput": "Resumo de Obra:\n• 2 visitas hoje\n• 1 dúvida do empreiteiro pendente"
      },
      {
        "id": "ar-auto-permits",
        "mode": "auto",
        "trigger": "Semanal · Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Alvarás, Prefeitura e Vistorias",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Analisa notificações e PDFs dos últimos 7 dias em busca de prazos de vistoria e protocolo.",
        "template": "Toda segunda-feira às 8h00, verifique mensagens e PDFs no @Gmail dos últimos 7 dias sobre {keyword}. Extraia número do processo, órgão e prazo, cruze com pastas no @Google Drive e prepare alertas no @Google Calendar 5 dias antes.",
        "vars": {
          "keyword": "alvará OR prefeitura OR vistoria"
        },
        "simSteps": [
          "Varre avisos (7d)",
          "Extrai prazos de protocolo",
          "Prepara alertas 5 dias antes"
        ],
        "simOutput": "Monitor de Alvarás:\n• Vistoria agendada em 6 dias\n• Resposta de pendência em 12 dias"
      },
      {
        "id": "ar-auto-submittals",
        "mode": "auto",
        "trigger": "Semanal · Qui 09h00",
        "autoKind": "Ação Agendada",
        "title": "Aprovações de Materiais e Detalhamentos",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Acompanha amostras, marcenaria e aprovações pendentes nos últimos 14 dias.",
        "template": "Toda quinta-feira às 9h00, confira no @Gmail dos últimos 14 dias conversas sobre {keyword} e compare com controles no @Google Drive. Liste itens aguardando aprovação e há quantos dias.",
        "vars": {
          "keyword": "aprovação OR amostra OR marcenaria"
        },
        "simSteps": [
          "Varre aprovações (14d)",
          "Cruza controle no Drive",
          "Lista itens parados"
        ],
        "simOutput": "Aprovações Abertas:\n• Detalhamento de marcenaria parado há 8 dias"
      },
      {
        "id": "ar-auto-vendors",
        "mode": "auto",
        "trigger": "Semanal · Qua 09h00",
        "autoKind": "Ação Agendada",
        "title": "Prazos de Fornecedores, Cotações e Faturas",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Alerta mudanças de prazo de entrega e extrai vencimentos de cotações e faturas dos últimos 7 dias.",
        "template": "Toda quarta-feira às 9h00, revise e-mails e PDFs de fornecedores dos últimos 7 dias no @Gmail sobre {keyword}. Destaque atrasos de prazo, confira orçamento no @Google Drive e prepare lembretes no @Google Calendar.",
        "vars": {
          "keyword": "prazo de entrega OR orçamento OR fatura"
        },
        "simSteps": [
          "Varre PDFs (7d)",
          "Sinaliza atrasos",
          "Prepara alertas"
        ],
        "simOutput": "Suprimentos:\n• Esquadrias +2 semanas no prazo\n• Sinal de iluminação vence em 7 dias"
      },
      {
        "id": "ar-auto-meetings",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h30",
        "autoKind": "Ação Agendada",
        "title": "Resumo Semanal de Decisões de Projeto",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolida definições de clientes, escopo e atas dos últimos 7 dias.",
        "template": "Toda sexta-feira às 15h30, resuma decisões de projeto no @Gmail e atas atualizadas no @Google Drive nos últimos 7 dias sobre {keyword}, indicando próximas apresentações no @Google Calendar.",
        "vars": {
          "keyword": "definição OR escopo OR ata"
        },
        "simSteps": [
          "Coleta decisões (7d)",
          "Separa aprovado vs. aberto",
          "Vincula apresentações"
        ],
        "simOutput": "Resumo Semanal:\n• 4 acabamentos aprovados\n• 1 ajuste de orçamento em análise"
      },
      {
        "id": "ar-auto-revisions",
        "mode": "auto",
        "trigger": "Quinzenal · Ter 08h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Complementares Sem Resposta",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Sinaliza e-mails de estrutural, elétrica ou hidráulica aguardando retorno.",
        "template": "A cada duas semanas na terça-feira às 8h30, encontre threads no @Gmail dos últimos 14 dias sobre {keyword} sem resposta minha. Sugira 3 horários livres no @Google Calendar para alinhamento.",
        "vars": {
          "keyword": "estrutural OR elétrica OR hidráulica"
        },
        "simSteps": [
          "Busca pendências (14d)",
          "Prioriza caminho crítico",
          "Sugere horários"
        ],
        "simOutput": "Complementares:\n• Compatibilização pendente há 4 dias"
      },
      {
        "id": "ar-auto-billing",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Mensal de Medições e Etapas",
        "timeSaved": "25 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Relaciona etapas concluídas nos últimos 30 dias às parcelas previstas em contrato.",
        "template": "No 1º dia útil de cada mês às 9h00, cruze cronogramas financeiros no @Google Drive, reuniões no @Google Calendar e aprovações no @Gmail dos últimos 30 dias sobre {keyword}. Liste parcelas prontas para faturar.",
        "vars": {
          "keyword": "medição OR etapa OR faturamento"
        },
        "simSteps": [
          "Checa cronograma no Drive",
          "Cruza aprovações (30d)",
          "Lista medições"
        ],
        "simOutput": "Medições:\n• 2 projetos concluíram Estudo Preliminar"
      },
      {
        "id": "ar-auto-insurance",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Registros, Seguros e Softwares",
        "timeSaved": "15 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Monitora registros CAU, seguros e licenças CAD/BIM vencendo nos próximos 90 dias.",
        "template": "No dia 15 de cada mês às 9h00, confira arquivos no @Google Drive e avisos do @Gmail dos últimos 30 dias sobre {keyword}. Destaque vencimentos nos próximos 90 dias para o @Google Calendar.",
        "vars": {
          "keyword": "CAU OR seguro OR licença CAD"
        },
        "simSteps": [
          "Audita registros",
          "Revisa avisos (30d)",
          "Alerta 90 dias"
        ],
        "simOutput": "Escritório:\n• Licença CAD renova em 36 dias"
      },
      {
        "id": "ar-auto-photos",
        "mode": "auto",
        "trigger": "Quinzenal · Sex 14h00",
        "autoKind": "Ação Agendada",
        "title": "Checklist de Entrega e Pendências Finais",
        "timeSaved": "15 min/quinz",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compara listas de pendências de obra com retornos dos prestadores nos últimos 14 dias.",
        "template": "A cada duas semanas na sexta-feira às 14h00, compare checklists de entrega no @Google Drive com retornos de empreiteiros no @Gmail dos últimos 14 dias sobre {keyword}. Liste o que falta para entrega.",
        "vars": {
          "keyword": "checklist final OR entrega OR pendência"
        },
        "simSteps": [
          "Revisa checklist",
          "Cruza retornos (14d)",
          "Lista itens abertos"
        ],
        "simOutput": "Entrega:\n• 3 pendências resolvidas\n• 2 ajustes pendentes"
      },
      {
        "id": "ar-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Carteira e Capacidade",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Avalia propostas ativas, cronogramas e carga de trabalho dos próximos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 8h30, revise controles e propostas no @Google Drive, contatos dos últimos 90 dias no @Gmail sobre {keyword} e marcos no @Google Calendar. Mapeie capacidade.",
        "vars": {
          "keyword": "proposta OR cronograma OR capacidade"
        },
        "simSteps": [
          "Revisa carteira e propostas",
          "Analisa 90 dias",
          "Mapeia capacidade"
        ],
        "simOutput": "Revisão Trimestral:\n• 3 obras ativas + 2 propostas em análise"
      },
      {
        "id": "ar-man-brief",
        "mode": "manual",
        "title": "Preparação para Reunião de Projeto",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Reúna pedidos de revisão do cliente no Gmail e o memorial descritivo no Drive.",
        "template": "@Google Calendar encontre minha próxima reunião de {keyword}. Resuma revisões no @Gmail e o escopo no @Google Drive.",
        "vars": {
          "keyword": "reforma residencial"
        },
        "simSteps": [
          "Unifica convite, e-mails e memorial"
        ],
        "simOutput": "Checklist de revisão pronto."
      },
      {
        "id": "ar-man-rfi",
        "mode": "manual",
        "title": "Redigir Resposta Técnica de Dúvida de Obra (RFI)",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Cruza a dúvida da construtora no Gmail com o memorial descritivo no Drive e redige uma resposta precisa.",
        "template": "Encontre o e-mail da obra no @Gmail sobre {rfi_topic} e consulte o memorial ou pranchas no @Google Drive. Redija uma resposta técnica objetiva indicando a especificação correta, referência de prancha e eventual impacto de prazo/custo.",
        "vars": {
          "rfi_topic": "detalhe de esquadria OU cota de laje"
        },
        "simSteps": [
          "Lê dúvida da obra no Gmail",
          "Confere memorial no Drive",
          "Redige resposta técnica formal"
        ],
        "simOutput": "Resposta Técnica Pronta:\n• Especificação + referência de prancha\n• Impacto de prazo/custo esclarecido"
      },
      {
        "id": "ar-man-change-order",
        "mode": "manual",
        "title": "Consolidar Alterações de Escopo e Aditivos",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compara pedidos recentes do cliente no Gmail com a proposta assinada no Drive para formalizar extras.",
        "template": "Compare os pedidos recentes do cliente no @Gmail para {project} com nosso contrato no @Google Drive. Liste cada solicitação fora do escopo original e redija um e-mail cordial formalizando o aditivo.",
        "vars": {
          "project": "Residência Jardim Europa"
        },
        "simSteps": [
          "Compara e-mails com contrato",
          "Lista pedidos extras",
          "Redige proposta de aditivo"
        ],
        "simOutput": "Auditoria de Escopo:\n• 3 alterações fora do contrato\n• E-mail elegante de aditivo pronto"
      },
      {
        "id": "ar-man-site-report",
        "mode": "manual",
        "title": "Transformar Notas de Visita em Relatório de Obra",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Converte anotações brutas da visita técnica no Drive em um relatório de acompanhamento pronto para envio.",
        "template": "Leia minhas anotações de visita no @Google Drive para {project} e confirme a data no @Google Calendar. Formate um Relatório de Obra com: Avanço Físico, Pendências por Fornecedor e Próxima Etapa.",
        "vars": {
          "project": "Reforma Rua Oscar Freire"
        },
        "simSteps": [
          "Lê notas da visita no Drive",
          "Confere data na Agenda",
          "Formata relatório profissional"
        ],
        "simOutput": "Relatório de Obra Pronto:\n• Resumo do avanço + 5 pendências\n• Pronto para envio ao cliente e obra"
      },
      {
        "id": "ar-man-permit",
        "mode": "manual",
        "title": "Checklist de Exigências de Prefeitura e Aprovação",
        "timeSaved": "20 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Extrai comunique-se ou pareceres da prefeitura em um checklist de correções separado por disciplina.",
        "template": "Encontre e-mails de aprovação no @Gmail e pareceres no @Google Drive de {project}. Organize todas as exigências em um checklist separado por disciplina (Arquitetura, Estrutura, Instalações, Legalização).",
        "vars": {
          "project": "Aprovação Edifício Pinheiros"
        },
        "simSteps": [
          "Extrai exigências da prefeitura",
          "Agrupa por disciplina",
          "Monta checklist de revisão"
        ],
        "simOutput": "Checklist de Aprovação:\n• 11 exigências agrupadas\n• Itens críticos para protocolo destacados"
      }
    ]
  },
  "consulting": {
    "en": [
      {
        "id": "co-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 7:45 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Client Brief & Steering-Meeting Prep",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Prepares today's client calls with overnight stakeholder emails and active slide decks in Drive.",
        "template": "Every weekday at 7:45 AM, list today's client meetings on @Google Calendar, summarize emails from the last 24 hours in @Gmail matching {keyword}, and link the latest decks or working docs in @Google Drive.",
        "vars": {
          "keyword": "steering OR deliverable OR client"
        },
        "simSteps": [
          "Pulls today's client calls",
          "Summarizes 24h emails",
          "Links active decks"
        ],
        "simOutput": "Morning Client Brief:\n• 3 client sessions today\n• 2 stakeholder notes overnight"
      },
      {
        "id": "co-auto-status",
        "mode": "auto",
        "trigger": "Weekly · Thu 4:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Client Status Report Draft",
        "timeSaved": "30 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Compiles decisions, completed milestones, risks, and next week's sessions into a client-ready status update.",
        "template": "Every Thursday at 4:00 PM, review client emails from the past 7 days in @Gmail, updated docs in @Google Drive about {keyword}, and next week's meetings on @Google Calendar. Draft a concise status report with Progress, Risks, and Next Steps.",
        "vars": {
          "keyword": "status OR milestone OR engagement"
        },
        "simSteps": [
          "Aggregates 7d progress & emails",
          "Extracts risks",
          "Drafts status update"
        ],
        "simOutput": "Status Draft Ready:\n• 3 milestones delivered\n• 1 data-access risk flagged"
      },
      {
        "id": "co-auto-scope",
        "mode": "auto",
        "trigger": "Weekly · Tue 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Scope-Creep & Change-Request Radar",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compares new client asks from the past 7 days against the signed SOW in Drive to catch out-of-scope requests.",
        "template": "Every Tuesday at 9:00 AM, scan @Gmail from the past 7 days for new requests matching {keyword} and compare against active SOWs in @Google Drive. Flag any item that appears outside the agreed scope.",
        "vars": {
          "keyword": "additional request OR SOW OR scope"
        },
        "simSteps": [
          "Scans 7d client requests",
          "Cross-checks signed SOW",
          "Flags scope drift"
        ],
        "simOutput": "Scope Radar:\n• 1 extra workshop request flagged vs. SOW"
      },
      {
        "id": "co-auto-decisions",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Stakeholder & Approval Check",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Highlights client approvals or executive replies waiting 3+ days and suggests open check-in slots.",
        "template": "Every Friday at 3:00 PM, find @Gmail threads from the past 7 days matching {keyword} awaiting client sign-off or my reply. Pair urgent items with 3 free @Google Calendar windows next week.",
        "vars": {
          "keyword": "approval OR feedback OR decision"
        },
        "simSteps": [
          "Finds stalled threads (7d)",
          "Ranks by delivery impact",
          "Suggests call slots"
        ],
        "simOutput": "Pending Sign-Offs:\n• 2 deck approvals waiting 4+ days"
      },
      {
        "id": "co-auto-billing",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Time, Retainer & Expense Rollup",
        "timeSaved": "25 min/month",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reconstructs meetings, travel receipts, and deliverables from the past 30 days for clean client invoicing.",
        "template": "On the 1st business day of each month at 9:00 AM, review client meetings on @Google Calendar, travel/expense receipts in @Gmail from the past 30 days matching {keyword}, and billing trackers in @Google Drive. Summarize invoiceable items.",
        "vars": {
          "keyword": "expense OR receipt OR retainer"
        },
        "simSteps": [
          "Audits 30d meetings & receipts",
          "Matches Drive tracker",
          "Prepares invoice rollup"
        ],
        "simOutput": "Monthly Rollup:\n• 18 client sessions logged\n• 5 reimbursable receipts extracted"
      },
      {
        "id": "co-auto-data",
        "mode": "auto",
        "trigger": "Biweekly · Mon 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Client Data Request & Blocker Tracker",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Checks which requested spreadsheets, interviews, or datasets are still outstanding from the past 14 days.",
        "template": "Every two weeks on Monday at 8:30 AM, check @Gmail from the past 14 days and request logs in @Google Drive for {keyword}. List items still owed by the client with days overdue.",
        "vars": {
          "keyword": "data request OR dataset OR access"
        },
        "simSteps": [
          "Checks 14d data threads",
          "Matches request log",
          "Lists overdue items"
        ],
        "simOutput": "Data Blockers:\n• 2 CSV exports overdue by 5 days"
      },
      {
        "id": "co-auto-pipeline",
        "mode": "auto",
        "trigger": "Biweekly · Wed 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Proposal Follow-Up & Renewal Watch",
        "timeSaved": "20 min/biweekly",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Tracks open proposals quiet for 7+ days and retainers ending within the next 60 days.",
        "template": "Every two weeks on Wednesday at 9:00 AM, review active proposals in @Google Drive and threads from the past 14 days in @Gmail about {keyword}. Flag quiet proposals and upcoming renewal dates for @Google Calendar.",
        "vars": {
          "keyword": "proposal OR renewal OR SOW"
        },
        "simSteps": [
          "Checks Drive proposals",
          "Flags quiet threads",
          "Notes 60d renewals"
        ],
        "simOutput": "Pipeline Check:\n• 2 proposals quiet 9 days\n• 1 retainer renewing in 45 days"
      },
      {
        "id": "co-auto-research",
        "mode": "auto",
        "trigger": "Weekly · Mon 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Industry Briefing & Client Alert Digest",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Distills newsletters and market alerts from the past 7 days into talking points relevant to current clients.",
        "template": "Every Monday at 7:30 AM, summarize industry newsletters in @Gmail from the past 7 days about {keyword} alongside active client themes in @Google Drive. Extract 5 client-ready insights.",
        "vars": {
          "keyword": "market OR trend OR benchmark"
        },
        "simSteps": [
          "Scans 7d newsletters",
          "Matches active client focus",
          "Extracts 5 insights"
        ],
        "simOutput": "Monday Insights:\n• 5 market signals mapped to active accounts"
      },
      {
        "id": "co-auto-travel",
        "mode": "auto",
        "trigger": "Weekly · Sun 6:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Client Travel & On-Site Logistics",
        "timeSaved": "10 min/week",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Verifies flights, hotels, badges, and decks for client trips in the next 14 days.",
        "template": "Every Sunday at 6:00 PM, review on-site trips on @Google Calendar for the next 14 days, match confirmations in @Gmail for {keyword}, and verify final deck links in @Google Drive.",
        "vars": {
          "keyword": "flight OR hotel OR onsite"
        },
        "simSteps": [
          "Checks next 14d trips",
          "Matches bookings",
          "Links final decks"
        ],
        "simOutput": "On-Site Prep:\n• Flight & hotel confirmed\n• Final deck linked"
      },
      {
        "id": "co-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Account Health & Case-Study Review",
        "timeSaved": "30 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews completed engagements, client feedback, and renewal opportunities from the past 90 days.",
        "template": "On the 1st Monday of each quarter at 9:00 AM, review final decks in @Google Drive, client feedback in @Gmail from the past 90 days about {keyword}, and upcoming check-ins on @Google Calendar. Highlight wins and case-study candidates.",
        "vars": {
          "keyword": "feedback OR case study OR renewal"
        },
        "simSteps": [
          "Audits 90d delivery docs",
          "Extracts wins & feedback",
          "Lists expansion targets"
        ],
        "simOutput": "Quarterly Account Review:\n• 2 strong case-study candidates identified"
      },
      {
        "id": "cn-man-discovery",
        "mode": "manual",
        "title": "Synthesize Discovery Interviews into Insights",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Distills multiple stakeholder interview notes in Drive into themes, friction points, and quick-win recommendations.",
        "template": "Read the stakeholder interview notes in @Google Drive for {client_engagement}. Synthesize the top 5 recurring themes, 3 root-cause bottlenecks, supporting quotes, and 3 high-impact 30-day quick wins.",
        "vars": {
          "client_engagement": "Meridian Ops Discovery"
        },
        "simSteps": [
          "Reads interview notes in Drive",
          "Clusters recurring themes",
          "Outputs bottlenecks & quick wins"
        ],
        "simOutput": "Discovery Synthesis:\n• 5 themes · 3 root causes\n• 3 concrete 30-day quick wins"
      },
      {
        "id": "cn-man-exec-memo",
        "mode": "manual",
        "title": "Draft 1-Page Executive Steering Memo",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Creates a crisp McKinsey-style Pyramid Principle update memo for C-suite sponsors from recent workstream docs.",
        "template": "Review recent workstream updates in @Gmail and @Google Drive for {engagement}. Draft a 1-page executive steering memo using Pyramid Principle: Headline Recommendation, Progress vs. Plan (RAG status), Key Decisions Needed, and Next 2 Weeks.",
        "vars": {
          "engagement": "ERP Transformation"
        },
        "simSteps": [
          "Reviews workstream emails & docs",
          "Structures Pyramid Principle memo",
          "Highlights decisions needed"
        ],
        "simOutput": "Steering Memo Ready:\n• Executive headline + RAG status\n• 2 C-suite decisions framed clearly"
      },
      {
        "id": "cn-man-sow",
        "mode": "manual",
        "title": "Scope & Deliverables Check Against SOW",
        "timeSaved": "18 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Audits recent client email requests against your signed SOW in Drive to protect margins and flag Phase-2 upsells.",
        "template": "Compare recent @Gmail requests for {client} against our signed Statement of Work in @Google Drive. Flag any deliverables outside the SOW and suggest how to frame them as a Phase-2 extension.",
        "vars": {
          "client": "Vanguard Retail"
        },
        "simSteps": [
          "Reads signed SOW in Drive",
          "Checks recent client emails",
          "Flags out-of-scope & Phase-2 items"
        ],
        "simOutput": "SOW Alignment Check:\n• 2 out-of-scope requests flagged\n• Phase-2 upsell framing ready"
      },
      {
        "id": "cn-man-workshop",
        "mode": "manual",
        "title": "Prepare Client Workshop Agenda & Pre-Read",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Builds a timed facilitation agenda and crisp pre-read email based on the Calendar invite and Drive materials.",
        "template": "Check the upcoming @Google Calendar workshop for {workshop_name} and link background docs in @Google Drive. Create a timed facilitation agenda with discussion prompts plus a concise pre-read email for attendees.",
        "vars": {
          "workshop_name": "Q3 Strategy Offsite"
        },
        "simSteps": [
          "Checks workshop invite & attendees",
          "Links background Drive docs",
          "Builds timed agenda + pre-read"
        ],
        "simOutput": "Workshop Kit Ready:\n• Timed 2-hour facilitation plan\n• Crisp attendee pre-read email"
      },
      {
        "id": "cn-man-proposal",
        "mode": "manual",
        "title": "Pull Past Case Studies for New RFP Pitch",
        "timeSaved": "25 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Searches your Drive archive for relevant past engagements and drafts a tailored executive summary for a new RFP.",
        "template": "Search @Google Drive for past proposals and case studies relevant to {industry_problem}, and check @Gmail for any RFP details. Draft a tailored 1-page pitch executive summary referencing our 2 strongest relevant proof points.",
        "vars": {
          "industry_problem": "supply chain automation OR AI readiness"
        },
        "simSteps": [
          "Searches Drive archive for cases",
          "Checks RFP details in Gmail",
          "Drafts tailored pitch summary"
        ],
        "simOutput": "RFP Executive Summary:\n• 2 matching case studies woven in\n• Ready for deck or proposal doc"
      }
    ],
    "pt": [
      {
        "id": "co-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 07h45",
        "autoKind": "Ação Agendada",
        "title": "Briefing Diário de Clientes e Reuniões",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Prepara reuniões de hoje com e-mails das últimas 24 horas e apresentações ativas no Drive.",
        "template": "Todo dia útil às 7h45, liste reuniões de clientes de hoje no @Google Calendar, resuma e-mails das últimas 24 horas no @Gmail sobre {keyword} e vincule as últimas apresentações no @Google Drive.",
        "vars": {
          "keyword": "comitê OR entrega OR cliente"
        },
        "simSteps": [
          "Lista reuniões do dia",
          "Resume e-mails (24h)",
          "Vincula decks no Drive"
        ],
        "simOutput": "Briefing Diário:\n• 3 sessões hoje\n• 2 retornos importantes"
      },
      {
        "id": "co-auto-status",
        "mode": "auto",
        "trigger": "Semanal · Qui 16h00",
        "autoKind": "Ação Agendada",
        "title": "Rascunho de Report Semanal ao Cliente",
        "timeSaved": "30 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Reúne marcos, riscos, decisões e próximas sessões dos últimos 7 dias em um status pronto.",
        "template": "Toda quinta-feira às 16h00, revise e-mails dos últimos 7 dias no @Gmail, docs atualizados no @Google Drive sobre {keyword} e agenda dos próximos 7 dias no @Google Calendar. Estruture em: Avanços, Riscos e Próximos Passos.",
        "vars": {
          "keyword": "status OR marco OR projeto"
        },
        "simSteps": [
          "Consolida 7 dias",
          "Extrai riscos",
          "Gera report executivo"
        ],
        "simOutput": "Status Pronto:\n• 3 entregas concluídas\n• 1 risco de acesso a dados"
      },
      {
        "id": "co-auto-scope",
        "mode": "auto",
        "trigger": "Semanal · Ter 09h00",
        "autoKind": "Ação Agendada",
        "title": "Radar de Mudança de Escopo",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compara novos pedidos da semana com o escopo assinado no Drive para evitar trabalho fora do contrato.",
        "template": "Toda terça-feira às 9h00, verifique no @Gmail dos últimos 7 dias novos pedidos sobre {keyword} e compare com o contrato/proposta no @Google Drive. Destaque qualquer item fora do escopo.",
        "vars": {
          "keyword": "novo pedido OR escopo OR aditivo"
        },
        "simSteps": [
          "Varre pedidos (7d)",
          "Cruza contrato no Drive",
          "Sinaliza desvios"
        ],
        "simOutput": "Alerta de Escopo:\n• 1 workshop extra fora da proposta"
      },
      {
        "id": "co-auto-decisions",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h00",
        "autoKind": "Ação Agendada",
        "title": "Aprovações e Decisões Pendentes",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Aponta validações aguardando resposta há 3+ dias com horários livres na próxima semana.",
        "template": "Toda sexta-feira às 15h00, encontre threads no @Gmail dos últimos 7 dias sobre {keyword} aguardando aprovação ou resposta. Sugira 3 horários livres no @Google Calendar na próxima semana.",
        "vars": {
          "keyword": "aprovação OR validação OR decisão"
        },
        "simSteps": [
          "Busca pendências (7d)",
          "Prioriza impacto",
          "Sugere horários"
        ],
        "simOutput": "Pendências:\n• 2 apresentações aguardando aceite"
      },
      {
        "id": "co-auto-billing",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Mensal de Horas e Despesas",
        "timeSaved": "25 min/mês",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reconstitui reuniões e recibos de viagem dos últimos 30 dias para faturar sem esquecimentos.",
        "template": "No 1º dia útil de cada mês às 9h00, revise reuniões no @Google Calendar, comprovantes dos últimos 30 dias no @Gmail sobre {keyword} e planilhas no @Google Drive. Resuma itens faturáveis.",
        "vars": {
          "keyword": "despesa OR recibo OR faturamento"
        },
        "simSteps": [
          "Audita 30 dias",
          "Cruza planilha",
          "Resume itens"
        ],
        "simOutput": "Fechamento:\n• 18 reuniões registradas\n• 5 recibos reembolsáveis"
      },
      {
        "id": "co-auto-data",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 08h30",
        "autoKind": "Ação Agendada",
        "title": "Controle de Dados Pendentes do Cliente",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Verifica planilhas, acessos ou entrevistas ainda não enviadas nos últimos 14 dias.",
        "template": "A cada duas semanas na segunda-feira às 8h30, confira no @Gmail dos últimos 14 dias e controles no @Google Drive sobre {keyword}. Liste tudo que ainda depende do cliente.",
        "vars": {
          "keyword": "envio de dados OR planilha OR acesso"
        },
        "simSteps": [
          "Checa solicitações (14d)",
          "Compara controle",
          "Lista atrasos"
        ],
        "simOutput": "Bloqueios:\n• 2 bases atrasadas há 5 dias"
      },
      {
        "id": "co-auto-pipeline",
        "mode": "auto",
        "trigger": "Quinzenal · Qua 09h00",
        "autoKind": "Ação Agendada",
        "title": "Propostas em Aberto e Renovações",
        "timeSaved": "20 min/quinz",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Acompanha propostas paradas e contratos próximos do vencimento em 60 dias.",
        "template": "A cada duas semanas na quarta-feira às 9h00, revise propostas no @Google Drive e e-mails dos últimos 14 dias no @Gmail sobre {keyword}. Aponte propostas paradas e renovações para o @Google Calendar.",
        "vars": {
          "keyword": "proposta OR renovação OR contrato"
        },
        "simSteps": [
          "Checa propostas",
          "Sinaliza silêncio",
          "Alerta renovações"
        ],
        "simOutput": "Pipeline:\n• 2 propostas paradas há 9 dias"
      },
      {
        "id": "co-auto-research",
        "mode": "auto",
        "trigger": "Semanal · Seg 07h30",
        "autoKind": "Ação Agendada",
        "title": "Resumo de Mercado para Clientes",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Extrai insights de newsletters dos últimos 7 dias relevantes aos projetos ativos.",
        "template": "Toda segunda-feira às 7h30, resuma newsletters no @Gmail dos últimos 7 dias sobre {keyword} e conecte com temas dos clientes ativos no @Google Drive. Gere 5 insights.",
        "vars": {
          "keyword": "mercado OR tendência OR benchmark"
        },
        "simSteps": [
          "Varre newsletters (7d)",
          "Conecta a projetos",
          "Gera 5 insights"
        ],
        "simOutput": "Insights:\n• 5 sinais de mercado mapeados"
      },
      {
        "id": "co-auto-travel",
        "mode": "auto",
        "trigger": "Semanal · Dom 18h00",
        "autoKind": "Ação Agendada",
        "title": "Logística de Viagens e Visitas a Clientes",
        "timeSaved": "10 min/sem",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Confere voos, hotéis e apresentações finais para viagens nos próximos 14 dias.",
        "template": "Todo domingo às 18h00, confira viagens presenciais nos próximos 14 dias no @Google Calendar, reservas no @Gmail sobre {keyword} e decks finais no @Google Drive.",
        "vars": {
          "keyword": "voo OR hotel OR visita"
        },
        "simSteps": [
          "Checa 14 dias",
          "Cruza reservas",
          "Vincula decks"
        ],
        "simOutput": "Viagem:\n• Voo e hotel confirmados\n• Deck final pronto"
      },
      {
        "id": "co-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Contas e Cases",
        "timeSaved": "30 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Resume resultados entregues, feedbacks e oportunidades dos últimos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 9h00, revise entregas no @Google Drive, feedbacks dos últimos 90 dias no @Gmail sobre {keyword} e agenda no @Google Calendar. Destaque candidatos a case.",
        "vars": {
          "keyword": "feedback OR case OR expansão"
        },
        "simSteps": [
          "Audita 90 dias",
          "Extrai resultados",
          "Identifica expansões"
        ],
        "simOutput": "Revisão Trimestral:\n• 2 bons cases identificados"
      },
      {
        "id": "cn-man-discovery",
        "mode": "manual",
        "title": "Sintetizar Entrevistas de Diagnóstico em Insights",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Consolida entrevistas com stakeholders no Drive em temas recorrentes, gargalos e vitórias rápidas de 30 dias.",
        "template": "Leia as notas de entrevistas no @Google Drive do projeto {client_engagement}. Sintetize os 5 temas mais recorrentes, 3 gargalos raiz, falas de apoio e 3 vitórias rápidas de alto impacto para 30 dias.",
        "vars": {
          "client_engagement": "Diagnóstico Operacional Meridiano"
        },
        "simSteps": [
          "Lê notas de entrevistas no Drive",
          "Agrupa padrões recorrentes",
          "Propõe 3 vitórias rápidas"
        ],
        "simOutput": "Síntese de Diagnóstico:\n• 5 temas · 3 causas raiz\n• 3 ações rápidas de 30 dias"
      },
      {
        "id": "cn-man-exec-memo",
        "mode": "manual",
        "title": "Redigir Memorando Executivo de 1 Página",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Cria um memorando executivo no Princípio da Pirâmide para comitês de direção a partir de docs e e-mails.",
        "template": "Revise atualizações recentes no @Gmail e @Google Drive de {engagement}. Redija um memorando executivo de 1 página com: Recomendação Principal, Status vs. Plano (Farol), Decisões Necessárias e Próximas 2 Semanas.",
        "vars": {
          "engagement": "Transformação ERP"
        },
        "simSteps": [
          "Revê atualizações das frentes",
          "Estrutura Princípio da Pirâmide",
          "Destaca decisões executivas"
        ],
        "simOutput": "Memorando Pronto:\n• Recomendação + farol de status\n• 2 decisões de diretoria estruturadas"
      },
      {
        "id": "cn-man-sow",
        "mode": "manual",
        "title": "Conferir Entregáveis vs. Escopo Contratado (SOW)",
        "timeSaved": "18 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Compara demandas recentes do cliente no Gmail com a proposta/SOW no Drive para proteger margem e propor Fase 2.",
        "template": "Compare pedidos recentes no @Gmail de {client} com o escopo contratado no @Google Drive. Sinalize qualquer demanda fora do escopo e sugira como posicioná-la como Fase 2.",
        "vars": {
          "client": "Varejo Vanguarda"
        },
        "simSteps": [
          "Lê escopo assinado no Drive",
          "Analisa pedidos no Gmail",
          "Sinaliza extras e oportunidade Fase 2"
        ],
        "simOutput": "Checagem de Escopo:\n• 2 demandas fora do SOW identificadas\n• Argumento de Fase 2 estruturado"
      },
      {
        "id": "cn-man-workshop",
        "mode": "manual",
        "title": "Preparar Pauta e Leitura Prévia de Workshop",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Monta uma agenda cronometrada de facilitação e e-mail de leitura prévia usando Agenda e Drive.",
        "template": "Verifique o evento no @Google Calendar de {workshop_name} e vincule materiais de apoio no @Google Drive. Crie uma pauta cronometrada com perguntas-guia mais um e-mail objetivo de leitura prévia.",
        "vars": {
          "workshop_name": "Workshop Estratégico Q3"
        },
        "simSteps": [
          "Confere convite e participantes",
          "Vincula materiais do Drive",
          "Gera pauta + e-mail prévio"
        ],
        "simOutput": "Kit de Workshop Pronto:\n• Roteiro cronometrado de 2 horas\n• E-mail de preparação pronto"
      },
      {
        "id": "cn-man-proposal",
        "mode": "manual",
        "title": "Reunir Cases Anteriores para Nova Proposta (RFP)",
        "timeSaved": "25 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Busca projetos anteriores relevantes no Drive e redige um sumário executivo sob medida para nova proposta.",
        "template": "Pesquise no @Google Drive propostas e cases passados ligados a {industry_problem}, e confira detalhes da RFP no @Gmail. Redija um sumário executivo de 1 página destacando nossos 2 melhores cases.",
        "vars": {
          "industry_problem": "automação com IA OU eficiência operacional"
        },
        "simSteps": [
          "Busca cases aderentes no Drive",
          "Lê requisitos da RFP no Gmail",
          "Redige sumário executivo"
        ],
        "simOutput": "Sumário de Proposta Pronto:\n• 2 cases relevantes integrados\n• Pronto para apresentação comercial"
      }
    ]
  },
  "freelance": {
    "en": [
      {
        "id": "fr-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Client Work, Deadlines & Inbox Focus",
        "timeSaved": "15 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Pairs today's project deadlines with client emails from the last 24 hours and active working docs.",
        "template": "Every weekday at 8:00 AM, review today's @Google Calendar schedule, scan @Gmail from the last 24 hours for client feedback or {keyword}, and link active project docs in @Google Drive. Output Top 3 Tasks for Today.",
        "vars": {
          "keyword": "client OR deadline OR revision"
        },
        "simSteps": [
          "Reads today's Calendar",
          "Scans 24h client emails",
          "Links active Drive docs"
        ],
        "simOutput": "Daily Focus:\n• 2 delivery milestones today\n• 1 revision email flagged"
      },
      {
        "id": "fr-auto-invoices",
        "mode": "auto",
        "trigger": "Weekly · Fri 3:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Invoice, Receipt & Payment Due-Date Scanner",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Scans the past 7 days of client remittances, software bills, and PDF invoices to flag due dates.",
        "template": "Every Friday at 3:00 PM, scan @Gmail messages and PDF attachments from the past 7 days matching {keyword}. Extract client/vendor, amount, and due date, cross-check your income sheet in @Google Drive, and prepare @Google Calendar reminders.",
        "vars": {
          "keyword": "invoice OR payment OR receipt"
        },
        "simSteps": [
          "Scans 7d invoice PDFs",
          "Updates summary vs. Drive sheet",
          "Drafts Calendar alerts"
        ],
        "simOutput": "Cash-Flow Scan:\n• 2 payments received\n• 1 software bill due in 6 days"
      },
      {
        "id": "fr-auto-overdue",
        "mode": "auto",
        "trigger": "Biweekly · Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Overdue Invoices & Follow-Up List",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Cross-checks unpaid invoices in Drive against payment emails from the past 14 days.",
        "template": "Every two weeks on Monday at 9:00 AM, compare unpaid invoices listed in @Google Drive against payment notices in @Gmail from the past 14 days matching {keyword}. Draft polite follow-up bullets for overdue items.",
        "vars": {
          "keyword": "paid OR remittance OR invoice"
        },
        "simSteps": [
          "Checks Drive invoice log",
          "Matches 14d payment emails",
          "Lists overdue reminders"
        ],
        "simOutput": "Overdue Watch:\n• 1 invoice 10 days past due\n• Polite reminder drafted"
      },
      {
        "id": "fr-auto-leads",
        "mode": "auto",
        "trigger": "Weekly · Tue 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Unanswered Inquiries & Discovery Calls",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Flags new project inquiries from the past 7 days needing a reply and pairs open call slots.",
        "template": "Every Tuesday at 9:00 AM, find unanswered inquiries in @Gmail from the past 7 days matching {keyword}. Rank by fit and suggest 3 open 30-minute @Google Calendar slots this week.",
        "vars": {
          "keyword": "new project OR quote OR availability"
        },
        "simSteps": [
          "Finds new leads (7d)",
          "Ranks fit",
          "Suggests call slots"
        ],
        "simOutput": "Warm Inquiries:\n• 2 project requests awaiting reply"
      },
      {
        "id": "fr-auto-scope",
        "mode": "auto",
        "trigger": "Weekly · Thu 10:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Scope-Check & Revision Limit Tracker",
        "timeSaved": "15 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compares revision requests from the past 7 days against the agreed quote/contract in Drive.",
        "template": "Every Thursday at 10:00 AM, scan @Gmail from the past 7 days for revision requests matching {keyword} and check the agreed deliverables in @Google Drive. Flag anything beyond the included rounds.",
        "vars": {
          "keyword": "revision OR extra change OR feedback"
        },
        "simSteps": [
          "Checks 7d revision threads",
          "Compares against quote",
          "Flags extra scope"
        ],
        "simOutput": "Scope Check:\n• Project A is on final included round"
      },
      {
        "id": "fr-auto-proposals",
        "mode": "auto",
        "trigger": "Biweekly · Wed 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Open Quotes & Quiet Proposals Radar",
        "timeSaved": "15 min/biweekly",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Tracks sent proposals from the past 14 days that haven't received a yes/no.",
        "template": "Every two weeks on Wednesday at 9:00 AM, review sent quotes in @Google Drive and proposal threads in @Gmail from the past 14 days matching {keyword}. Flag quiet proposals worth a quick nudge.",
        "vars": {
          "keyword": "quote OR proposal OR estimate"
        },
        "simSteps": [
          "Reviews 14d quotes",
          "Finds unanswered proposals",
          "Suggests nudge note"
        ],
        "simOutput": "Quotes Pending:\n• 2 estimates quiet 8+ days"
      },
      {
        "id": "fr-auto-renewals",
        "mode": "auto",
        "trigger": "Monthly · 1st 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Tools, Domains & SaaS Renewal Check",
        "timeSaved": "15 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Audits freelance subscriptions, hosting, and domain renewals due in the next 60 days.",
        "template": "On the 1st of every month at 9:00 AM, scan @Gmail receipts from the past 30 days and expense logs in @Google Drive for {keyword}. List renewals due in the next 60 days for @Google Calendar.",
        "vars": {
          "keyword": "domain OR hosting OR subscription"
        },
        "simSteps": [
          "Scans 30d tool receipts",
          "Checks Drive expense log",
          "Flags 60d renewals"
        ],
        "simOutput": "Tool Renewals:\n• Domain renews in 24 days\n• Design suite billed monthly"
      },
      {
        "id": "fr-auto-tax",
        "mode": "auto",
        "trigger": "Monthly · 15th 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Tax Set-Aside & Deductible Receipts",
        "timeSaved": "20 min/month",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Collects business receipts and gross income emails from the past 30 days to make tax season painless.",
        "template": "On the 15th of every month at 9:00 AM, gather paid client invoices and deductible expense receipts from @Gmail in the past 30 days matching {keyword}. Summarize totals against your tracker in @Google Drive and note upcoming tax dates on @Google Calendar.",
        "vars": {
          "keyword": "receipt OR deductible OR tax"
        },
        "simSteps": [
          "Aggregates 30d income & receipts",
          "Matches Drive tracker",
          "Flags tax due dates"
        ],
        "simOutput": "Tax Prep:\n• 6 deductible receipts summarized\n• Next estimated tax date noted"
      },
      {
        "id": "fr-auto-weekwrap",
        "mode": "auto",
        "trigger": "Weekly · Fri 4:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Time, Wins & Next-Week Plan",
        "timeSaved": "15 min/week",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Summarizes shipped work, open feedback, and client commitments for next week.",
        "template": "Every Friday at 4:30 PM, review completed meetings on @Google Calendar, sent deliverables in @Gmail, and modified files in @Google Drive from the past 7 days matching {keyword}. List wins and top 5 tasks for Monday.",
        "vars": {
          "keyword": "delivery OR project OR draft"
        },
        "simSteps": [
          "Reviews 7d activity",
          "Summarizes wins",
          "Builds Monday top 5"
        ],
        "simOutput": "Week Wrap:\n• 2 deliverables sent\n• Next week mapped"
      },
      {
        "id": "fr-auto-quarterly",
        "mode": "auto",
        "trigger": "Quarterly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Quarterly Client Health & Rate Review",
        "timeSaved": "25 min/quarter",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews best/worst clients, recurring revenue, and contract renewals over the past 90 days.",
        "template": "On the 1st Monday of each quarter at 9:00 AM, review client agreements in @Google Drive, project threads from the past 90 days in @Gmail about {keyword}, and schedule load on @Google Calendar. Highlight renewal and rate-update opportunities.",
        "vars": {
          "keyword": "retainer OR contract OR renewal"
        },
        "simSteps": [
          "Audits 90d contracts & load",
          "Identifies top clients",
          "Flags rate updates"
        ],
        "simOutput": "Quarterly Solo Review:\n• 2 retainers ready for rate review"
      },
      {
        "id": "fr-man-quote",
        "mode": "manual",
        "title": "Past Project Scope Lookup",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Quickly recall what you quoted and delivered on a similar past project.",
        "template": "@Google Drive find past proposals about {keyword} and compare pricing notes with @Gmail threads.",
        "vars": {
          "keyword": "website project"
        },
        "simSteps": [
          "Matches Drive proposal & Gmail thread"
        ],
        "simOutput": "Past pricing & scope summarized."
      },
      {
        "id": "fr-man-invoice-nudge",
        "mode": "manual",
        "title": "Polite Overdue Invoice Follow-Up Email",
        "timeSaved": "10 min",
        "apps": [
          "gmail"
        ],
        "summary": "Locates an unpaid invoice thread and drafts a firm, friendly payment reminder that preserves the client relationship.",
        "template": "Find the invoice email I sent in @Gmail to {client} matching {invoice_ref}. Draft a polite, professional follow-up reminder noting the invoice number, amount, original due date, and asking when payment is scheduled.",
        "vars": {
          "client": "Client Name",
          "invoice_ref": "Invoice #"
        },
        "simSteps": [
          "Finds sent invoice in Gmail",
          "Extracts invoice # & due date",
          "Drafts polite payment nudge"
        ],
        "simOutput": "Payment Reminder Ready:\n• Friendly, firm 4-line follow-up\n• Exact invoice details included"
      },
      {
        "id": "fr-man-scope-boundary",
        "mode": "manual",
        "title": "Diplomatic Out-of-Scope Request Reply",
        "timeSaved": "12 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Says \"yes, and here is the add-on quote\" smoothly when a client asks for extra revisions or deliverables.",
        "template": "Check my signed proposal in @Google Drive and recent @Gmail request from {client}. Draft a warm, collaborative reply confirming we can handle the extra request, noting it sits outside the current package, and offering a clear add-on option.",
        "vars": {
          "client": "Studio North"
        },
        "simSteps": [
          "Checks agreed scope in Drive",
          "Reviews client ask in Gmail",
          "Drafts warm add-on reply"
        ],
        "simOutput": "Boundary Reply Ready:\n• Positive, collaborative tone\n• Clear add-on quote option framed"
      },
      {
        "id": "fr-man-kickoff",
        "mode": "manual",
        "title": "Client Kickoff Brief & Asset Request Email",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Welcomes a new client with kickoff times from your Calendar and a crisp checklist of assets needed to start.",
        "template": "Check @Google Calendar for 3 open kickoff slots next week and review my onboarding checklist in @Google Drive. Draft a polished welcome email for {client} confirming project start, listing needed assets, and offering those 3 call times.",
        "vars": {
          "client": "New Client"
        },
        "simSteps": [
          "Finds 3 kickoff slots on Calendar",
          "Pulls asset checklist from Drive",
          "Drafts polished welcome email"
        ],
        "simOutput": "Kickoff Email Ready:\n• Asset checklist clearly itemized\n• 3 kickoff slots ready to pick"
      },
      {
        "id": "fr-man-testimonial",
        "mode": "manual",
        "title": "Draft Testimonial & Case-Study Request",
        "timeSaved": "10 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Uses your completed project deliverables to ask a happy client for a short, high-converting testimonial.",
        "template": "Review my recent @Gmail wrap-up thread and final deliverable notes in @Google Drive for {client}. Draft a brief, low-friction email thanking them and asking for a 2-sentence testimonial with 3 easy prompt questions.",
        "vars": {
          "client": "Bloom Brand"
        },
        "simSteps": [
          "Reviews project outcomes",
          "Drafts low-friction ask",
          "Includes 3 quick prompt questions"
        ],
        "simOutput": "Testimonial Ask Ready:\n• Warm wrap-up thank-you\n• 3 easy questions for fast reply"
      }
    ],
    "pt": [
      {
        "id": "fr-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 08h00",
        "autoKind": "Ação Agendada",
        "title": "Foco Diário de Projetos, Prazos e E-mails",
        "timeSaved": "15 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Reúne entregas de hoje, feedbacks das últimas 24 horas e arquivos ativos no Drive.",
        "template": "Todo dia útil às 8h00, revise compromissos de hoje no @Google Calendar, verifique o @Gmail das últimas 24 horas sobre {keyword} e vincule arquivos ativos no @Google Drive. Defina as 3 prioridades do dia.",
        "vars": {
          "keyword": "cliente OR prazo OR revisão"
        },
        "simSteps": [
          "Consulta agenda de hoje",
          "Varre feedbacks (24h)",
          "Vincula arquivos ativos"
        ],
        "simOutput": "Foco do Dia:\n• 2 entregas previstas hoje\n• 1 pedido de revisão"
      },
      {
        "id": "fr-auto-invoices",
        "mode": "auto",
        "trigger": "Semanal · Sex 15h00",
        "autoKind": "Ação Agendada",
        "title": "Scanner de Faturas, Recibos e Vencimentos",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Verifica comprovantes, cobranças e PDFs dos últimos 7 dias para controlar vencimentos.",
        "template": "Toda sexta-feira às 15h00, analise e-mails e PDFs no @Gmail dos últimos 7 dias sobre {keyword}. Extraia cliente/fornecedor, valor e vencimento, confira sua planilha no @Google Drive e prepare lembretes no @Google Calendar.",
        "vars": {
          "keyword": "fatura OR pagamento OR recibo"
        },
        "simSteps": [
          "Varre PDFs (7d)",
          "Cruza planilha financeira",
          "Prepara alertas"
        ],
        "simOutput": "Fluxo de Caixa:\n• 2 pagamentos recebidos\n• 1 assinatura vence em 6 dias"
      },
      {
        "id": "fr-auto-overdue",
        "mode": "auto",
        "trigger": "Quinzenal · Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Cobrança de Faturas em Aberto",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compara faturas pendentes no Drive com comprovantes recebidos nos últimos 14 dias.",
        "template": "A cada duas semanas na segunda-feira às 9h00, compare faturas em aberto no @Google Drive com pagamentos no @Gmail dos últimos 14 dias sobre {keyword}. Sugira mensagens educadas de cobrança.",
        "vars": {
          "keyword": "pago OR comprovante OR nota"
        },
        "simSteps": [
          "Checa controle no Drive",
          "Cruza pagamentos (14d)",
          "Sugere lembretes"
        ],
        "simOutput": "Em Aberto:\n• 1 nota vencida há 10 dias"
      },
      {
        "id": "fr-auto-leads",
        "mode": "auto",
        "trigger": "Semanal · Ter 09h00",
        "autoKind": "Ação Agendada",
        "title": "Novos Orçamentos e Pedidos Sem Resposta",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "calendar"
        ],
        "summary": "Destaca novos contatos dos últimos 7 dias aguardando resposta com horários livres.",
        "template": "Toda terça-feira às 9h00, encontre pedidos sem resposta no @Gmail dos últimos 7 dias sobre {keyword}. Priorize e sugira 3 horários livres no @Google Calendar nesta semana.",
        "vars": {
          "keyword": "novo projeto OR orçamento OR disponibilidade"
        },
        "simSteps": [
          "Busca contatos (7d)",
          "Prioriza",
          "Sugere horários"
        ],
        "simOutput": "Novos Pedidos:\n• 2 orçamentos aguardando retorno"
      },
      {
        "id": "fr-auto-scope",
        "mode": "auto",
        "trigger": "Semanal · Qui 10h00",
        "autoKind": "Ação Agendada",
        "title": "Controle de Revisões e Escopo Extra",
        "timeSaved": "15 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compara pedidos de ajuste da semana com o orçamento combinado no Drive.",
        "template": "Toda quinta-feira às 10h00, verifique no @Gmail dos últimos 7 dias pedidos de alteração sobre {keyword} e compare com os entregáveis no @Google Drive. Destaque pedidos fora do limite.",
        "vars": {
          "keyword": "revisão OR alteração OR ajuste"
        },
        "simSteps": [
          "Checa pedidos (7d)",
          "Compara com proposta",
          "Aponta extras"
        ],
        "simOutput": "Escopo:\n• Projeto A na última rodada inclusa"
      },
      {
        "id": "fr-auto-proposals",
        "mode": "auto",
        "trigger": "Quinzenal · Qua 09h00",
        "autoKind": "Ação Agendada",
        "title": "Radar de Orçamentos Enviados",
        "timeSaved": "15 min/quinz",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Acompanha propostas enviadas nos últimos 14 dias ainda sem confirmação.",
        "template": "A cada duas semanas na quarta-feira às 9h00, revise orçamentos no @Google Drive e threads no @Gmail dos últimos 14 dias sobre {keyword}. Liste propostas sem resposta.",
        "vars": {
          "keyword": "orçamento OR proposta OR estimativa"
        },
        "simSteps": [
          "Revisa propostas (14d)",
          "Lista silêncios",
          "Sugere acompanhamento"
        ],
        "simOutput": "Orçamentos:\n• 2 propostas paradas há 8+ dias"
      },
      {
        "id": "fr-auto-renewals",
        "mode": "auto",
        "trigger": "Mensal · Dia 1 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Monitor de Domínios, Hospedagem e Ferramentas",
        "timeSaved": "15 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Acompanha assinaturas, domínios e licenças vencendo nos próximos 60 dias.",
        "template": "No dia 1º de cada mês às 9h00, verifique recibos no @Gmail dos últimos 30 dias e controle no @Google Drive sobre {keyword}. Liste renovações nos próximos 60 dias para o @Google Calendar.",
        "vars": {
          "keyword": "domínio OR hospedagem OR assinatura"
        },
        "simSteps": [
          "Varre recibos (30d)",
          "Confere planilha",
          "Alerta renovações"
        ],
        "simOutput": "Renovações:\n• Domínio renova em 24 dias"
      },
      {
        "id": "fr-auto-tax",
        "mode": "auto",
        "trigger": "Mensal · Dia 15 às 09h00",
        "autoKind": "Ação Agendada",
        "title": "Preparo Mensal de Impostos e Comprovantes",
        "timeSaved": "20 min/mês",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Agrupa notas emitidas e despesas dedutíveis dos últimos 30 dias.",
        "template": "No dia 15 de cada mês às 9h00, reúna notas emitidas e recibos de despesas no @Gmail dos últimos 30 dias sobre {keyword}. Compare com o controle no @Google Drive e lembre prazos de imposto no @Google Calendar.",
        "vars": {
          "keyword": "DAS OR recibo OR imposto"
        },
        "simSteps": [
          "Agrupa receitas e despesas",
          "Cruza planilha",
          "Lembra vencimentos"
        ],
        "simOutput": "Impostos:\n• 6 comprovantes resumidos\n• Próximo vencimento anotado"
      },
      {
        "id": "fr-auto-weekwrap",
        "mode": "auto",
        "trigger": "Semanal · Sex 16h30",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Semanal e Planejamento",
        "timeSaved": "15 min/sem",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Resume entregas concluídas, retornos pendentes e prioridades da próxima semana.",
        "template": "Toda sexta-feira às 16h30, revise reuniões no @Google Calendar, entregas enviadas no @Gmail e arquivos modificados no @Google Drive nos últimos 7 dias sobre {keyword}. Liste conquistas e top 5 da próxima segunda.",
        "vars": {
          "keyword": "entrega OR projeto OR arquivo"
        },
        "simSteps": [
          "Revisa 7 dias",
          "Resume entregas",
          "Planeja segunda"
        ],
        "simOutput": "Fechamento:\n• 2 entregas enviadas\n• Próxima semana organizada"
      },
      {
        "id": "fr-auto-quarterly",
        "mode": "auto",
        "trigger": "Trimestral · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Trimestral de Clientes e Reajuste",
        "timeSaved": "25 min/trim",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Avalia contratos, carga de trabalho e oportunidades de reajuste nos últimos 90 dias.",
        "template": "Na 1ª segunda-feira de cada trimestre às 9h00, revise contratos no @Google Drive, projetos dos últimos 90 dias no @Gmail sobre {keyword} e agenda no @Google Calendar. Aponte oportunidades de reajuste.",
        "vars": {
          "keyword": "contrato OR renovação OR reajuste"
        },
        "simSteps": [
          "Audita 90 dias",
          "Analisa carteira",
          "Sugere reajustes"
        ],
        "simOutput": "Revisão Trimestral:\n• 2 contratos prontos para reajuste"
      },
      {
        "id": "fr-man-quote",
        "mode": "manual",
        "title": "Consultar Orçamentos Anteriores",
        "timeSaved": "15 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Lembre rapidamente quanto cobrou e entregou em um projeto parecido.",
        "template": "@Google Drive encontre propostas antigas sobre {keyword} e compare com e-mails no @Gmail.",
        "vars": {
          "keyword": "projeto site"
        },
        "simSteps": [
          "Cruza Drive e Gmail"
        ],
        "simOutput": "Histórico de preço e escopo resumido."
      },
      {
        "id": "fr-man-invoice-nudge",
        "mode": "manual",
        "title": "Cobrança Educada de Fatura em Atraso",
        "timeSaved": "10 min",
        "apps": [
          "gmail"
        ],
        "summary": "Localiza a fatura enviada no Gmail e redige um lembrete firme e gentil preservando o bom relacionamento.",
        "template": "Encontre no @Gmail o e-mail de cobrança enviado para {client} contendo {invoice_ref}. Redija um lembrete educado e profissional informando número da nota, valor, vencimento e perguntando a previsão de pagamento.",
        "vars": {
          "client": "Nome do Cliente",
          "invoice_ref": "Fatura OU Nota Fiscal"
        },
        "simSteps": [
          "Localiza cobrança no Gmail",
          "Extrai valor e vencimento",
          "Redige lembrete cordial"
        ],
        "simOutput": "Lembrete Pronto:\n• Texto gentil e direto em 4 linhas\n• Dados exatos da fatura incluídos"
      },
      {
        "id": "fr-man-scope-boundary",
        "mode": "manual",
        "title": "Resposta Diplomática para Pedido Fora do Escopo",
        "timeSaved": "12 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Responde \"sim, e aqui está o orçamento adicional\" com elegância quando o cliente pede extras.",
        "template": "Consulte minha proposta aprovada no @Google Drive e o pedido recente no @Gmail de {client}. Redija uma resposta colaborativa confirmando que podemos atender o extra, explicando que está fora do pacote atual e oferecendo uma opção de aditivo.",
        "vars": {
          "client": "Estúdio Norte"
        },
        "simSteps": [
          "Confere escopo aprovado no Drive",
          "Lê solicitação no Gmail",
          "Redige resposta com orçamento extra"
        ],
        "simOutput": "Resposta Pronta:\n• Tom positivo e profissional\n• Opção de aditivo apresentada sem atrito"
      },
      {
        "id": "fr-man-kickoff",
        "mode": "manual",
        "title": "E-mail de Kickoff e Solicitação de Materiais",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Dá as boas-vindas ao novo cliente com horários livres da Agenda e checklist dos materiais para começar.",
        "template": "Verifique no @Google Calendar 3 horários livres para kickoff na próxima semana e consulte meu checklist no @Google Drive. Redija um e-mail de boas-vindas para {client} listando os materiais necessários e sugerindo os 3 horários.",
        "vars": {
          "client": "Novo Cliente"
        },
        "simSteps": [
          "Busca 3 horários na Agenda",
          "Consulta checklist no Drive",
          "Redige e-mail de boas-vindas"
        ],
        "simOutput": "E-mail de Kickoff Pronto:\n• Checklist de materiais organizado\n• 3 opções de horário prontas"
      },
      {
        "id": "fr-man-testimonial",
        "mode": "manual",
        "title": "Solicitar Depoimento e Estudo de Caso",
        "timeSaved": "10 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Usa os resultados da entrega concluída para pedir um depoimento curto e fácil de responder.",
        "template": "Revise o encerramento recente no @Gmail e os entregáveis no @Google Drive de {client}. Redija um e-mail curto de agradecimento pedindo um depoimento de 2 frases com 3 perguntas simples para facilitar a resposta.",
        "vars": {
          "client": "Marca Florir"
        },
        "simSteps": [
          "Revê resultados entregues",
          "Redige pedido sem fricção",
          "Inclui 3 perguntas rápidas"
        ],
        "simOutput": "Pedido de Depoimento Pronto:\n• Agradecimento genuíno\n• 3 perguntas fáceis para resposta rápida"
      }
    ]
  },
  "growers": {
    "en": [
      {
        "id": "gr-auto-morning",
        "mode": "auto",
        "trigger": "Weekdays · 5:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Dawn Farm Office, Dispatch & Crew Briefing",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Before heading into the paddock, pulls today's harvest/dispatch slots, flags urgent buyer or freight emails from the last 24h, and links matching block plans in Drive.",
        "template": "Every weekday at 5:30 AM, review today's @Google Calendar for harvest windows, contractor arrivals, and packhouse dispatch slots, scan @Gmail from the last 24 hours for urgent buyer, freight, or {keyword} messages, and link matching block plans in @Google Drive. Group into Priority Paddock Actions, Dispatches Today, and Urgent Replies.",
        "vars": {
          "keyword": "dispatch OR harvest OR agronomist OR freight"
        },
        "simSteps": [
          "Checks today's harvest & dispatch Calendar slots",
          "Scans last 24h Gmail for buyer & freight updates",
          "Links matching block plans from Drive"
        ],
        "simOutput": "Dawn Farm Briefing:\n• 06:30 AM: Block 4 picking crew arrival (block plan linked)\n• 11:00 AM: Cold-freight pickup confirmed (12 pallets)\n• Urgent email: Market agent requested +2 pallets Grade 1"
      },
      {
        "id": "gr-auto-orders",
        "mode": "auto",
        "trigger": "Daily · 6:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Buyer, Packhouse & Market Agent Orders Digest",
        "timeSaved": "25 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolidates incoming buyer orders, grade specifications, pallet counts, and wholesale market price sheets against Drive harvest availability and dispatch cutoffs.",
        "template": "Every day at 6:30 AM, scan @Gmail from the last 24 hours for purchase orders, packhouse allocations, or {keyword} from buyers and market agents. Extract buyer, variety, grade, tray/pallet quantity, and dispatch cutoff, cross-check against my harvest availability sheet in @Google Drive, and flag today's dispatch deadlines on @Google Calendar.",
        "vars": {
          "keyword": "purchase order OR pallet OR market price OR packhouse"
        },
        "simSteps": [
          "Extracts buyer orders & pallet counts from Gmail",
          "Compares against Drive harvest availability",
          "Flags dispatch cutoffs on Calendar"
        ],
        "simOutput": "Daily Orders Digest:\n• Wholesale Agent A: 8 pallets Class 1 (cutoff 2:00 PM)\n• Retail Buyer B: 4 pallets pre-pack (confirmed)\n• Availability gap: 1 pallet short on Variety X"
      },
      {
        "id": "gr-auto-agronomy",
        "mode": "auto",
        "trigger": "Daily · 6:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Agronomy Recommendations & PHI/REI Lockout Tracker",
        "timeSaved": "20 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Extracts agronomist scout notes, chemical spray recommendations, and lab results from Gmail, cross-checks spray logs in Drive, and drafts Calendar reminders for PHI/REI lockouts.",
        "template": "Every day at 6:00 PM, scan @Gmail for agronomist scout reports, soil/leaf lab results, or {keyword}. List recommended products, target blocks, rates, and Pre-Harvest Interval (PHI) / Re-Entry Interval (REI) windows, cross-check my spray diary in @Google Drive, and draft @Google Calendar reminders for each block's safe harvest date.",
        "vars": {
          "keyword": "agronomy OR spray rec OR PHI OR withholding period"
        },
        "simSteps": [
          "Scans Gmail for agronomist recommendations",
          "Extracts product, block & PHI/REI windows",
          "Drafts safe-harvest Calendar reminders"
        ],
        "simOutput": "Agronomy & PHI Tracker:\n• Block 3: Fungicide rec logged (7-day PHI → safe to pick Thu)\n• Block 7: Leaf tissue report received (low Boron flagged)"
      },
      {
        "id": "gr-auto-att-invoices",
        "mode": "auto",
        "trigger": "Daily · 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Input Supplier, Chemical & Cold-Freight Invoice Scanner",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Scans recent emails and PDF attachments for fertilizer, chemical, seed, fuel, packaging, and freight invoices, then prepares payment due-date reminders on Calendar.",
        "template": "Every day at 7:30 AM, scan @Gmail messages and PDF attachments from the last 24 hours for supplier invoices, statements, or {keyword}. Extract supplier, input category (chemical, fertilizer, packaging, freight), amount, and due date, compare against my season budget in @Google Drive, and prepare @Google Calendar reminders 3 days before each due date.",
        "vars": {
          "keyword": "invoice OR statement OR fertilizer OR freight OR chemical"
        },
        "simSteps": [
          "Scans last 24h Gmail + PDF attachments",
          "Categorizes chemical, packaging & freight bills",
          "Drafts Calendar due-date reminders"
        ],
        "simOutput": "Farm Invoices Found:\n• Ag-Chem Supplier: $4,820 due in 14 days\n• Cold Freight Co: $1,340 due in 7 days\n• Packaging Cartons: $2,150 due in 10 days"
      },
      {
        "id": "gr-auto-compliance",
        "mode": "auto",
        "trigger": "Weekly · Fri 2:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Freshcare / GlobalG.A.P. Audit Readiness Check",
        "timeSaved": "30 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Checks residue tests, water tests, calibration certificates, and biosecurity notices in Gmail against compliance folders in Drive and flags upcoming audit deadlines.",
        "template": "Every Friday at 2:00 PM, review @Gmail from the past 7 days for food-safety, residue/MRL tests, water testing, biosecurity alerts, or {keyword}. Cross-check against my compliance folder in @Google Drive, flag any missing evidence or expiring certificates, and verify upcoming audit dates on @Google Calendar.",
        "vars": {
          "keyword": "Freshcare OR GlobalGAP OR MRL OR water test OR biosecurity"
        },
        "simSteps": [
          "Audits 7 days of compliance & lab emails",
          "Cross-checks Drive certification folders",
          "Flags missing evidence & renewal dates"
        ],
        "simOutput": "Compliance Audit Check:\n• Water test certificate received & matched\n• Missing: Sprayer calibration log for Boom #2\n• Freshcare annual audit in 26 days (Calendar synced)"
      },
      {
        "id": "gr-auto-labour",
        "mode": "auto",
        "trigger": "Weekly · Thu 4:00 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Harvest Crew, Contractor & Roster Sync",
        "timeSaved": "25 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Consolidates labour-hire confirmations, supervisor headcounts, and contractor availability against next week's harvest blocks on Calendar.",
        "template": "Every Thursday at 4:00 PM, scan @Gmail from the past 7 days for crew rosters, labour-hire confirmations, inductions, or {keyword}. Cross-check against next week's harvest blocks in @Google Calendar and crew sheets in @Google Drive, then list confirmed headcount per block and any staffing gaps.",
        "vars": {
          "keyword": "crew OR labour hire OR contractor OR roster OR picking"
        },
        "simSteps": [
          "Reviews labour-hire & contractor emails",
          "Matches headcount to next week's harvest Calendar",
          "Flags open crew gaps & inductions"
        ],
        "simOutput": "Next Week Crew Sync:\n• Mon–Wed Block 2: 14/14 pickers confirmed\n• Thu–Fri Packhouse: 2 packers still unconfirmed\n• 3 new workers pending safety induction"
      },
      {
        "id": "gr-auto-market",
        "mode": "auto",
        "trigger": "Weekly · Mon 7:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly Market Returns & Grower Settlement Review",
        "timeSaved": "25 min/week",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Summarizes wholesale agent sales reports, settlement statements, and quality downgrade notices from the past 7 days against target pricing in Drive.",
        "template": "Every Monday at 7:00 AM, scan @Gmail from the past 7 days for grower settlement statements, agent sales summaries, or {keyword}. Summarize average return per tray/bin/tonne by buyer, highlight any quality rejections or freight deductions, and compare against target margins in @Google Drive.",
        "vars": {
          "keyword": "settlement OR sales report OR market return OR downgrade"
        },
        "simSteps": [
          "Parses 7 days of agent settlement emails",
          "Calculates average returns & flags deductions",
          "Compares against Drive target margins"
        ],
        "simOutput": "Weekly Market Returns:\n• Sydney Market: $28.50/tray avg (+6% vs target)\n• Brisbane Market: $24.20/tray (1 load bruised — review pack line)\n• Total settlements reconciled: 3 agents"
      },
      {
        "id": "gr-auto-maintenance",
        "mode": "auto",
        "trigger": "Weekly · Wed 6:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Machinery, Irrigation & Cold-Room Maintenance Radar",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Tracks parts backorders, mechanic quotes, pump/irrigation service notes, and cold-room temperature alerts across Gmail, Calendar, and Drive.",
        "template": "Every Wednesday at 6:30 AM, review @Gmail from the past 7 days for equipment parts orders, mechanic quotes, irrigation pump alerts, or {keyword}. Cross-check service logs in @Google Drive and list overdue maintenance or scheduled technician visits on @Google Calendar.",
        "vars": {
          "keyword": "tractor OR irrigation OR cold room OR calibration OR parts"
        },
        "simSteps": [
          "Scans Gmail for parts & mechanic updates",
          "Cross-checks Drive equipment service logs",
          "Syncs technician visits with Calendar"
        ],
        "simOutput": "Equipment & Infra Radar:\n• Tractor #2 500h service booked Fri 8:00 AM\n• Drip-line solenoid valve on backorder (ETA Tue)\n• Cold-room #1 compressor inspection due next week"
      },
      {
        "id": "gr-auto-seasonal",
        "mode": "auto",
        "trigger": "Monthly · 1st Mon 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Input Cost, Yield & Season Milestone Review",
        "timeSaved": "35 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Reviews 30 days of supplier price changes, freight costs, buyer feedback, and seasonal milestones to protect farm margins.",
        "template": "On the 1st Monday of each month at 8:00 AM, review the past 30 days of input quotes, freight invoices, and buyer feedback in @Gmail matching {keyword}, compare against season tracking sheets in @Google Drive, and list key upcoming planting, spray, or harvest milestones on @Google Calendar.",
        "vars": {
          "keyword": "fertilizer OR freight OR yield OR forecast OR contract"
        },
        "simSteps": [
          "Audits 30 days of input & freight trends",
          "Compares against Drive season sheets",
          "Maps next month's Calendar milestones"
        ],
        "simOutput": "Monthly Farm Review:\n• Fertilizer quotes up 8% MoM — lock Q2 volume early\n• Block 5 tracking +11% above yield forecast\n• 3 seasonal milestones queued on Calendar"
      },
      {
        "id": "gr-man-audit-pack",
        "mode": "manual",
        "title": "Instant Block Traceability & Spray Audit Pack",
        "timeSaved": "45 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Pulls every spray recommendation, chemical batch/SDS email, and block log for a specific block so you can respond to Freshcare, GlobalG.A.P., or buyer audits in minutes.",
        "template": "Search @Google Drive and @Gmail for all spray logs, agronomy recommendations, chemical batch numbers, SDS sheets, and withholding-period (PHI) notes related to {block} over the past {window}. Organize chronologically into an audit-ready traceability checklist and flag any missing fields.",
        "vars": {
          "block": "Block 4",
          "window": "90 days"
        },
        "simSteps": [
          "Pulls block spray logs from Drive",
          "Matches agronomy & SDS emails in Gmail",
          "Assembles chronological audit checklist"
        ],
        "simOutput": "Block 4 Traceability Pack:\n• 6 applications matched with product, rate & applicator\n• All PHI windows cleared before harvest\n• 1 missing batch number flagged for quick fix"
      },
      {
        "id": "gr-man-quote-compare",
        "mode": "manual",
        "title": "Compare Fertilizer, Chemical & Packaging Quotes",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Finds all recent supplier quotes in Gmail and historical price sheets in Drive for any farm input and outputs a clean side-by-side comparison.",
        "template": "Search @Gmail for recent supplier quotes and @Google Drive for last season's pricing on {input_item}. Build a side-by-side comparison table showing supplier, unit price, minimum order, freight cost, delivery lead time, and % change vs last season.",
        "vars": {
          "input_item": "NPK fertilizer OR 10kg produce cartons"
        },
        "simSteps": [
          "Finds recent supplier quotes in Gmail",
          "Compares against last season Drive prices",
          "Generates side-by-side decision table"
        ],
        "simOutput": "Input Quote Comparison:\n• Supplier A: $1,120/t + free delivery (3 days)\n• Supplier B: $1,085/t + $65/t freight (7 days)\n• Best landed value: Supplier A (-3.1% vs last season)"
      },
      {
        "id": "gr-man-buyer-update",
        "mode": "manual",
        "title": "Draft Weekly Crop Availability & Harvest Forecast",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "calendar",
          "gmail"
        ],
        "summary": "Combines Drive harvest notes, Calendar picking windows, and recent buyer threads to draft a crisp weekly availability update for agents and buyers.",
        "template": "Review my latest harvest forecast notes in @Google Drive, upcoming picking/dispatch dates on @Google Calendar, and last week's buyer emails in @Gmail. Draft a clear, professional weekly crop availability email for {buyer_group} covering expected volumes, sizing/quality, and order cutoff times.",
        "vars": {
          "buyer_group": "wholesale market agents"
        },
        "simSteps": [
          "Reads Drive harvest forecast & sizing notes",
          "Checks Calendar picking & dispatch dates",
          "Drafts ready-to-send buyer update email"
        ],
        "simOutput": "Draft Ready for Wholesale Agents:\n• Estimated volume: 42 pallets Class 1, 10 pallets Class 2\n• Peak quality & sizing highlighted\n• Order cutoff: Thu 3:00 PM for Fri cold-freight"
      },
      {
        "id": "gr-man-weather-plan",
        "mode": "manual",
        "title": "Spray & Harvest Window Contingency Brief",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Cross-checks scheduled field sprays, pre-harvest intervals (PHI), and crew shifts when weather forces a reschedule.",
        "template": "Review my upcoming field schedule on @Google Calendar, spray/PHI logs in @Google Drive, and recent agronomist emails in @Gmail for {block}. Draft a 48-hour contingency plan showing which blocks to harvest first and which sprays must shift to stay PHI-compliant.",
        "vars": {
          "block": "North Orchard OR Berry Blocks"
        },
        "simSteps": [
          "Checks Calendar field schedule",
          "Verifies PHI logs in Drive",
          "Drafts 48h weather contingency"
        ],
        "simOutput": "Weather Contingency Ready:\n• Harvest-first priority blocks listed\n• PHI-safe spray reschedule noted"
      },
      {
        "id": "gr-man-equipment",
        "mode": "manual",
        "title": "Machinery Parts & Maintenance History Lookup",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Instantly pulls past service invoices, part numbers, and dealer contacts for any tractor, pump, or sprayer.",
        "template": "Search @Gmail and @Google Drive for invoices, service logs, and parts orders related to {machine}. Summarize last service date, recurring repairs, exact part numbers, and dealer contact info.",
        "vars": {
          "machine": "John Deere sprayer OR irrigation pump"
        },
        "simSteps": [
          "Searches parts invoices in Gmail",
          "Checks maintenance logs in Drive",
          "Compiles part #s & dealer info"
        ],
        "simOutput": "Equipment History Found:\n• Last serviced 4 months ago\n• Exact filter/seal part #s & dealer listed"
      }
    ],
    "pt": [
      {
        "id": "gr-auto-morning",
        "mode": "auto",
        "trigger": "Dias úteis · 05h30",
        "autoKind": "Ação Agendada",
        "title": "Briefing Matinal da Fazenda, Colheita e Expedição",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "gmail",
          "drive"
        ],
        "summary": "Antes de ir para o campo, reúne janelas de colheita e expedição do dia, destaca e-mails urgentes de compradores ou frete e vincula planos de talhão no Drive.",
        "template": "Todos os dias úteis às 5h30, revise o @Google Calendar de hoje para janelas de colheita, chegada de prestadores e expedição, verifique o @Gmail das últimas 24 horas para mensagens urgentes de compradores, frete ou {keyword} e vincule planos de talhão no @Google Drive. Separe em Prioridades de Campo, Expedições de Hoje e Respostas Urgentes.",
        "vars": {
          "keyword": "expedição OR colheita OR agrônomo OR frete"
        },
        "simSteps": [
          "Checa janelas de colheita e expedição na Agenda",
          "Lê últimas 24h do Gmail de compradores e frete",
          "Vincula planos de talhão no Drive"
        ],
        "simOutput": "Briefing da Fazenda:\n• 06h30: Chegada da equipe no Talhão 4 (plano vinculado)\n• 11h00: Coleta de carga refrigerada confirmada (12 paletes)\n• E-mail urgente: Comprador pediu +2 paletes Padrão Extra"
      },
      {
        "id": "gr-auto-orders",
        "mode": "auto",
        "trigger": "Diário · 06h30",
        "autoKind": "Ação Agendada",
        "title": "Resumo Diário de Pedidos, Packing House e Cotações",
        "timeSaved": "25 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolida pedidos de compradores, especificações de classificação, volumes e tabelas de preço do mercado contra a disponibilidade de colheita no Drive.",
        "template": "Todos os dias às 6h30, analise o @Gmail das últimas 24 horas em busca de pedidos de compra, alocações de packing house ou {keyword}. Extraia comprador, variedade, classificação, caixas/paletes e horário de corte, cruze com a planilha de disponibilidade no @Google Drive e sinalize os prazos no @Google Calendar.",
        "vars": {
          "keyword": "pedido OR palete OR cotação OR CEASA OR packing"
        },
        "simSteps": [
          "Extrai pedidos e volumes do Gmail",
          "Cruza com disponibilidade de colheita no Drive",
          "Sinaliza horários de corte na Agenda"
        ],
        "simOutput": "Resumo de Pedidos:\n• Atacadista A: 8 paletes Classe 1 (corte 14h00)\n• Rede Varejo B: 4 paletes embalados (confirmado)\n• Atenção: falta 1 palete da Variedade X"
      },
      {
        "id": "gr-auto-agronomy",
        "mode": "auto",
        "trigger": "Diário · 18h00",
        "autoKind": "Ação Agendada",
        "title": "Receituário Agronômico e Controle de Carência (PHI/REI)",
        "timeSaved": "20 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Extrai laudos agronômicos, recomendações de pulverização e análises de solo/folha no Gmail, cruza com o caderno de campo no Drive e calcula datas seguras de colheita.",
        "template": "Todos os dias às 18h00, verifique o @Gmail em busca de relatórios do agrônomo, análises de solo/folha ou {keyword}. Liste produtos recomendados, talhões, doses e períodos de carência (PHI) e reentrada (REI), cruze com o caderno de campo no @Google Drive e sugira lembretes no @Google Calendar para a data segura de colheita de cada talhão.",
        "vars": {
          "keyword": "agrônomo OR pulverização OR carência OR receituário"
        },
        "simSteps": [
          "Lê recomendações agronômicas no Gmail",
          "Extrai talhão, produto e período de carência",
          "Sugere datas seguras de colheita na Agenda"
        ],
        "simOutput": "Controle Agronômico:\n• Talhão 3: Fungicida registrado (7 dias carência → colheita qui)\n• Talhão 7: Análise foliar recebida (Boro baixo sinalizado)"
      },
      {
        "id": "gr-auto-att-invoices",
        "mode": "auto",
        "trigger": "Diário · 07h30",
        "autoKind": "Ação Agendada",
        "title": "Leitor de Notas Fiscais de Insumos, Defensivos e Frete",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Varre e-mails e anexos PDF de notas de adubos, defensivos, sementes, embalagens e frete refrigerado, preparando lembretes de vencimento na Agenda.",
        "template": "Todos os dias às 7h30, verifique mensagens e anexos PDF no @Gmail das últimas 24 horas contendo notas fiscais, boletos ou {keyword}. Extraia fornecedor, categoria (defensivo, fertilizante, embalagem, frete), valor e vencimento, compare com o orçamento da safra no @Google Drive e prepare lembretes no @Google Calendar 3 dias antes de cada vencimento.",
        "vars": {
          "keyword": "nota fiscal OR boleto OR fertilizante OR frete OR defensivo"
        },
        "simSteps": [
          "Varre últimas 24h de Gmail e anexos PDF",
          "Classifica custos de insumos, embalagem e frete",
          "Prepara lembretes de vencimento na Agenda"
        ],
        "simOutput": "Notas e Boletos Encontrados:\n• Revenda Insumos: R$ 18.400 vence em 14 dias\n• Transportadora Fria: R$ 4.950 vence em 7 dias\n• Caixas/Embalagens: R$ 7.200 vence em 10 dias"
      },
      {
        "id": "gr-auto-compliance",
        "mode": "auto",
        "trigger": "Semanal · Sex 14h00",
        "autoKind": "Ação Agendada",
        "title": "Checklist Semanal de Auditoria (GlobalG.A.P. / Rastreabilidade)",
        "timeSaved": "30 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Confere laudos de resíduos, análises de água, calibrações e avisos sanitários no Gmail contra as pastas de certificação no Drive e prazos na Agenda.",
        "template": "Toda sexta-feira às 14h00, revise o @Gmail dos últimos 7 dias para laudos de resíduos (LMR), análise de água, alertas fitossanitários ou {keyword}. Cruze com minha pasta de certificações no @Google Drive, aponte evidências faltantes ou certificados perto do vencimento e verifique datas de auditoria no @Google Calendar.",
        "vars": {
          "keyword": "GlobalGAP OR rastreabilidade OR análise de água OR LMR OR auditoria"
        },
        "simSteps": [
          "Audita 7 dias de laudos e certificações",
          "Cruza com pastas de compliance no Drive",
          "Sinaliza pendências e renovações"
        ],
        "simOutput": "Prontidão de Auditoria:\n• Laudo de água recebido e conferido\n• Pendente: Registro de calibração do pulverizador #2\n• Auditoria anual em 26 dias (Agenda sincronizada)"
      },
      {
        "id": "gr-auto-labour",
        "mode": "auto",
        "trigger": "Semanal · Qui 16h00",
        "autoKind": "Ação Agendada",
        "title": "Sincronização Semanal de Equipe de Colheita e Terceirizados",
        "timeSaved": "25 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Consolida confirmações de turmas de colheita, encarregados e prestadores de serviço contra o cronograma de talhões da próxima semana.",
        "template": "Toda quinta-feira às 16h00, analise o @Gmail dos últimos 7 dias sobre escalas de equipe, empreiteiros, integrações de segurança ou {keyword}. Cruze com os talhões de colheita da próxima semana no @Google Calendar e planilhas de equipe no @Google Drive, listando efetivo confirmado e lacunas em aberto.",
        "vars": {
          "keyword": "equipe OR colheita OR empreiteiro OR escala OR safra"
        },
        "simSteps": [
          "Revisa e-mails de encarregados e terceirizados",
          "Cruza efetivo com a Agenda da próxima semana",
          "Aponta lacunas de equipe e integrações"
        ],
        "simOutput": "Escala da Próxima Semana:\n• Seg–Qua Talhão 2: 14/14 colhedores confirmados\n• Qui–Sex Packing: 2 vagas ainda sem confirmação\n• 3 novos colaboradores pendentes de integração"
      },
      {
        "id": "gr-auto-market",
        "mode": "auto",
        "trigger": "Semanal · Seg 07h00",
        "autoKind": "Ação Agendada",
        "title": "Fechamento Semanal de Preços, Vendas e Acertos",
        "timeSaved": "25 min/sem",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Resume relatórios de venda, romaneios, acertos de compradores e avisos de descarte dos últimos 7 dias comparando com a margem alvo no Drive.",
        "template": "Toda segunda-feira às 7h00, analise o @Gmail dos últimos 7 dias em busca de acertos financeiros, relatórios de venda de intermediários ou {keyword}. Resuma o preço médio líquido por caixa/tonelada por comprador, destaque devoluções ou descontos de frete e compare com as metas no @Google Drive.",
        "vars": {
          "keyword": "acerto OR romaneio OR relatório de venda OR descarte"
        },
        "simSteps": [
          "Lê 7 dias de romaneios e acertos no Gmail",
          "Calcula preço líquido e destaca descontos",
          "Compara com metas de margem no Drive"
        ],
        "simOutput": "Fechamento de Mercado:\n• Comprador SP: R$ 82,00/cx média (+6% vs meta)\n• Comprador Sul: R$ 71,50/cx (1 carga com avaria)\n• 3 acertos semanais conciliados"
      },
      {
        "id": "gr-auto-maintenance",
        "mode": "auto",
        "trigger": "Semanal · Qua 06h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Manutenção de Máquinas, Irrigação e Câmara Fria",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Acompanha pedidos de peças, orçamentos de oficina, alertas de bombas de irrigação e revisões de câmara fria entre Gmail, Agenda e Drive.",
        "template": "Toda quarta-feira às 6h30, revise o @Gmail dos últimos 7 dias para pedidos de peças, orçamentos mecânicos, alertas de irrigação ou {keyword}. Cruze com o histórico de manutenção no @Google Drive e liste revisões atrasadas ou visitas técnicas agendadas no @Google Calendar.",
        "vars": {
          "keyword": "trator OR irrigação OR câmara fria OR peças OR calibração"
        },
        "simSteps": [
          "Varre Gmail por peças e orçamentos mecânicos",
          "Cruza com histórico de máquinas no Drive",
          "Sincroniza visitas técnicas na Agenda"
        ],
        "simOutput": "Radar de Manutenção:\n• Trator #2 revisão 500h agendada Sex 08h00\n• Válvula solenoide de gotejo em pedido (chega Ter)\n• Inspeção do compressor da Câmara Fria #1 na próxima semana"
      },
      {
        "id": "gr-auto-seasonal",
        "mode": "auto",
        "trigger": "Mensal · 1ª Seg 08h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Mensal de Custos de Insumos, Produtividade e Safra",
        "timeSaved": "35 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Analisa 30 dias de variações de preço de insumos, frete, retorno de compradores e marcos da safra para proteger a rentabilidade.",
        "template": "Na 1ª segunda-feira de cada mês às 8h00, revise os últimos 30 dias de cotações de insumos, notas de frete e retorno de clientes no @Gmail sobre {keyword}, compare com planilhas da safra no @Google Drive e liste os próximos marcos de plantio, manejo ou colheita no @Google Calendar.",
        "vars": {
          "keyword": "fertilizante OR frete OR produtividade OR previsão OR contrato"
        },
        "simSteps": [
          "Audita 30 dias de variação de insumos e frete",
          "Compara com planilhas de safra no Drive",
          "Mapeia marcos do próximo mês na Agenda"
        ],
        "simOutput": "Revisão Mensal da Safra:\n• Adubo subiu 8% no mês — avaliar compra antecipada\n• Talhão 5 operando +11% acima da estimativa\n• 3 marcos de manejo agendados no Calendar"
      },
      {
        "id": "gr-man-audit-pack",
        "mode": "manual",
        "title": "Dossiê Instantâneo de Rastreabilidade e Aplicações por Talhão",
        "timeSaved": "45 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Reúne todas as recomendações agronômicas, lotes de defensivos, FISPQ e registros de aplicação de um talhão para responder auditorias em minutos.",
        "template": "Pesquise no @Google Drive e no @Gmail todos os registros de pulverização, receituários agronômicos, números de lote, FISPQ e períodos de carência referentes ao {block} nos últimos {window}. Organize em ordem cronológica como checklist pronto para auditoria e sinalize campos faltantes.",
        "vars": {
          "block": "Talhão 4",
          "window": "90 dias"
        },
        "simSteps": [
          "Busca registros de aplicação do talhão no Drive",
          "Cruza receituários e lotes no Gmail",
          "Monta checklist cronológico para auditoria"
        ],
        "simOutput": "Dossiê Talhão 4:\n• 6 aplicações conciliadas com produto, dose e aplicador\n• Todas as carências respeitadas antes da colheita\n• 1 número de lote pendente sinalizado"
      },
      {
        "id": "gr-man-quote-compare",
        "mode": "manual",
        "title": "Comparar Cotações de Fertilizantes, Defensivos e Embalagens",
        "timeSaved": "25 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Encontra todas as cotações recentes no Gmail e preços históricos no Drive para qualquer insumo agrícola e gera uma tabela comparativa.",
        "template": "Pesquise no @Gmail cotações recentes de fornecedores e no @Google Drive os preços da safra anterior para {input_item}. Monte uma tabela comparativa com fornecedor, preço unitário, pedido mínimo, frete, prazo de entrega e variação % em relação à última safra.",
        "vars": {
          "input_item": "adubo NPK OR caixas de papelão 10kg"
        },
        "simSteps": [
          "Localiza cotações recentes no Gmail",
          "Compara com preços da safra anterior no Drive",
          "Monta tabela comparativa de custo total"
        ],
        "simOutput": "Comparativo de Insumos:\n• Fornecedor A: R$ 3.420/t + frete grátis (3 dias)\n• Fornecedor B: R$ 3.310/t + R$ 190/t frete (7 dias)\n• Melhor custo posto fazenda: Fornecedor A (-3,1%)"
      },
      {
        "id": "gr-man-buyer-update",
        "mode": "manual",
        "title": "Redigir Boletim Semanal de Disponibilidade e Colheita",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "calendar",
          "gmail"
        ],
        "summary": "Combina previsões de colheita no Drive, datas na Agenda e e-mails anteriores para redigir um boletim semanal claro para compradores e atacadistas.",
        "template": "Revise minhas notas mais recentes de previsão de colheita no @Google Drive, as datas de colheita e expedição no @Google Calendar e os e-mails da última semana no @Gmail. Redija um e-mail objetivo de disponibilidade semanal para {buyer_group} informando volumes estimados, calibre/qualidade e horário de corte de pedidos.",
        "vars": {
          "buyer_group": "compradores e atacadistas"
        },
        "simSteps": [
          "Lê previsão de colheita e calibre no Drive",
          "Confere datas de expedição na Agenda",
          "Redige boletim pronto para envio"
        ],
        "simOutput": "Rascunho Pronto para Compradores:\n• Volume previsto: 42 paletes Classe 1, 10 paletes Classe 2\n• Destaque para calibre e padrão de qualidade\n• Corte de pedidos: Qui 15h00 para embarque Sex"
      },
      {
        "id": "gr-man-weather-plan",
        "mode": "manual",
        "title": "Plano de Contingência para Janela Climática",
        "timeSaved": "20 min",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Cruza agenda de pulverização, carência (PHI) no Drive e e-mails do agrônomo quando a chuva exige replanejamento.",
        "template": "Revise a agenda de campo no @Google Calendar, registros de aplicação/carência no @Google Drive e e-mails do agrônomo no @Gmail para {block}. Monte um plano de 48h indicando quais talhões colher antes e quais aplicações reagendar respeitando a carência.",
        "vars": {
          "block": "Talhão Norte OU Pomar Principal"
        },
        "simSteps": [
          "Confere agenda de campo",
          "Verifica carência (PHI) no Drive",
          "Gera plano de contingência 48h"
        ],
        "simOutput": "Plano Climático Pronto:\n• Ordem de colheita priorizada\n• Pulverizações remarcadas com segurança"
      },
      {
        "id": "gr-man-equipment",
        "mode": "manual",
        "title": "Consulta de Peças e Histórico de Manutenção",
        "timeSaved": "15 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Localiza notas de revisão, códigos de peças e contatos de revenda de qualquer trator, bomba ou pulverizador.",
        "template": "Pesquise no @Gmail e no @Google Drive notas fiscais, ordens de serviço e pedidos de peças ligados a {machine}. Resuma a última revisão, falhas recorrentes, códigos das peças e contato do fornecedor.",
        "vars": {
          "machine": "pulverizador OU bomba de irrigação"
        },
        "simSteps": [
          "Busca notas de peças no Gmail",
          "Lê histórico no Drive",
          "Consolida códigos e contato"
        ],
        "simOutput": "Histórico do Equipamento:\n• Última revisão há 4 meses\n• Códigos exatos de filtros e contato"
      }
    ]
  },
  "indoorgrowers": {
    "en": [
      {
        "id": "ig-auto-climate",
        "mode": "auto",
        "trigger": "Daily · 6:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Morning Climate, VPD & Overnight Alarm Briefing",
        "timeSaved": "20 min/day",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Reviews overnight controller/sensor alarm emails (temp, RH, VPD drift, CO₂, HVAC), links today's room tasks on Calendar, and checks target setpoints in Drive.",
        "template": "Every day at 6:00 AM, scan @Gmail from the last 12 hours for environmental controller alerts, VPD/humidity spikes, CO₂ warnings, or {keyword}. Compare flagged zones against my room setpoint sheet in @Google Drive and align urgent checks with today's grow-room schedule on @Google Calendar.",
        "vars": {
          "keyword": "alarm OR VPD OR humidity OR CO2 OR HVAC"
        },
        "simSteps": [
          "Scans overnight controller alarm emails",
          "Checks target VPD/RH setpoints in Drive",
          "Aligns room checks with today's Calendar"
        ],
        "simOutput": "Morning Climate Briefing:\n• Bay 2: Overnight RH peaked at 84% (VPD 0.35 kPa — inspect dehumidifier)\n• Propagation Room: Temp stable at 23.5°C\n• 09:00 AM HVAC filter check on Calendar"
      },
      {
        "id": "ig-auto-fertigation",
        "mode": "auto",
        "trigger": "Daily · 7:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Fertigation, EC/pH & Nutrient Tank Check",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Flags dosing-system alerts, water-lab/RO filter notices, and nutrient restock emails against EC/pH recipe targets in Drive and calibration dates on Calendar.",
        "template": "Every day at 7:00 AM, scan @Gmail from the last 24 hours for fertigation doser alerts, water-analysis labs, RO filter updates, or {keyword}. Cross-check against my EC/pH nutrient recipe sheet in @Google Drive and flag tank refills or probe calibrations due on @Google Calendar.",
        "vars": {
          "keyword": "EC OR pH OR fertigation OR nutrient OR RO filter"
        },
        "simSteps": [
          "Scans Gmail for dosing & water-lab alerts",
          "Cross-checks EC/pH targets in Drive",
          "Flags probe calibrations & tank refills"
        ],
        "simOutput": "Fertigation & Water Check:\n• Tank B pH drifted +0.4 overnight — check acid injector\n• RO permeate conductivity lab passed\n• pH probe 2-point calibration due tomorrow"
      },
      {
        "id": "ig-auto-seeding",
        "mode": "auto",
        "trigger": "Weekdays · 6:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Daily Seeding, Germination & Tray-Turn Schedule",
        "timeSaved": "20 min/day",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Syncs today's sowing, blackout/germination chamber moves, transplanting, and harvest-to-replant tray turns with crop-cycle sheets in Drive and seed/substrate deliveries in Gmail.",
        "template": "Every weekday at 6:30 AM, review today's @Google Calendar for seeding runs, germination-chamber transfers, transplanting, and harvest turns, link the matching crop-cycle sheet in @Google Drive, and check @Gmail for any seed, plug, or {keyword} delivery updates.",
        "vars": {
          "keyword": "seed OR substrate OR coco coir OR rockwool OR trays"
        },
        "simSteps": [
          "Checks today's seeding & chamber-move Calendar",
          "Links active crop-cycle sheets from Drive",
          "Flags incoming seed & substrate shipments"
        ],
        "simOutput": "Daily Crop-Turn Schedule:\n• 07:30 AM: Sow 60 trays Basil & Arugula (Rack 3)\n• 10:00 AM: Move Batch #42 from germination to LED Tier 2\n• Coco-coir pallet delivery confirmed for 1:30 PM"
      },
      {
        "id": "ig-auto-orders",
        "mode": "auto",
        "trigger": "Daily · 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Chef, Grocer & Standing-Order Fulfillment Digest",
        "timeSaved": "25 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolidates daily restaurant, specialty grocer, and distributor order adjustments against living-tray/harvest inventory in Drive and cold-van delivery routes on Calendar.",
        "template": "Every day at 8:00 AM, scan @Gmail from the last 24 hours for standing-order changes, chef requests, or {keyword}. Extract customer, variety, pack format (living trays, clamshells, punnets), and delivery window, cross-check harvest inventory in @Google Drive, and align with today's cold-van runs on @Google Calendar.",
        "vars": {
          "keyword": "standing order OR microgreens OR clamshell OR delivery OR chef"
        },
        "simSteps": [
          "Extracts chef & grocer order updates from Gmail",
          "Compares against Drive harvest inventory",
          "Syncs cutoffs with Calendar van routes"
        ],
        "simOutput": "Daily Fulfillment Digest:\n• Bistro Luna: +6 trays pea shoots added for tomorrow AM\n• Organic Grocer Co: 120 clamshells butter lettuce confirmed\n• Cold-van Route 1 departure: 11:30 AM"
      },
      {
        "id": "ig-auto-ipm",
        "mode": "auto",
        "trigger": "Weekly · Tue 8:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Weekly IPM Scouting & Biocontrol Release Tracker",
        "timeSaved": "25 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Tracks beneficial-insect (biocontrol) shipping confirmations and pest scouting notes (thrips, aphids, fungus gnats, Botrytis) against room IPM logs in Drive and release dates on Calendar.",
        "template": "Every Tuesday at 8:00 AM, scan @Gmail from the past 7 days for beneficial-insect deliveries, biocontrol supplier advisories, or {keyword}. Cross-check room scouting logs in @Google Drive and verify scheduled biocontrol releases and sticky-trap counts on @Google Calendar.",
        "vars": {
          "keyword": "biocontrol OR predatory mites OR thrips OR fungus gnats OR IPM"
        },
        "simSteps": [
          "Tracks biocontrol shipments & advisories in Gmail",
          "Cross-checks room IPM scouting sheets in Drive",
          "Syncs release & trap-count dates on Calendar"
        ],
        "simOutput": "Weekly IPM & Biocontrol:\n• Amblyseius cucumeris sachets arriving Wed 9:00 AM\n• Zone 4 sticky traps: slight fungus gnat uptick flagged\n• Friday sticky-trap count scheduled on Calendar"
      },
      {
        "id": "ig-auto-att-utilities",
        "mode": "auto",
        "trigger": "Daily · 8:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Energy Tariff, CO₂ & Consumables Invoice Scanner",
        "timeSaved": "15 min/day",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Scans emails and PDF attachments for high-draw electricity bills (LED/HVAC), CO₂ refills, substrate, clamshell packaging, and nutrient salt invoices, drafting due-date reminders.",
        "template": "Every day at 8:30 AM, scan @Gmail messages and PDF attachments from the last 24 hours for electricity bills, CO₂ cylinder refills, packaging, or {keyword}. Extract vendor, category (energy, CO₂, substrate, nutrients, packaging), amount, and due date, compare against my facility budget in @Google Drive, and draft @Google Calendar payment reminders.",
        "vars": {
          "keyword": "electricity OR tariff OR CO2 cylinder OR clamshells OR nutrients"
        },
        "simSteps": [
          "Scans last 24h Gmail + PDF attachments",
          "Categorizes power, CO₂ & consumables bills",
          "Prepares Calendar payment reminders"
        ],
        "simOutput": "Facility Invoices Found:\n• Commercial Power Bill: $3,480 due in 12 days (+7% peak draw)\n• Gas Supplier (CO₂ Refill): $420 due in 14 days\n• Recyclable Clamshells: $1,190 due in 9 days"
      },
      {
        "id": "ig-auto-haccp",
        "mode": "auto",
        "trigger": "Weekly · Fri 1:30 PM",
        "autoKind": "Scheduled Action",
        "title": "Weekly HACCP, Recirculated Water & Sanitation Audit",
        "timeSaved": "30 min/week",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Checks water microbiology lab reports, UV/ozone sterilizer alerts, and food-safety notices against HACCP/Freshcare sanitation logs in Drive and upcoming audit dates.",
        "template": "Every Friday at 1:30 PM, review @Gmail from the past 7 days for water microbiology results, UV/ozone sanitation alerts, or {keyword}. Cross-check against my HACCP and tray-washing logs in @Google Drive, flag missing sanitation sign-offs, and confirm audit dates on @Google Calendar.",
        "vars": {
          "keyword": "HACCP OR E. coli OR water lab OR UV sterilizer OR sanitation"
        },
        "simSteps": [
          "Reviews 7 days of water-lab & sanitation emails",
          "Cross-checks Drive HACCP & wash-line logs",
          "Flags missing sign-offs & audit deadlines"
        ],
        "simOutput": "HACCP & Sanitation Check:\n• Recirculation loop micro-test: Clear (zero pathogens)\n• Missing: Tray-washer sanitizer log for Wed shift\n• Quarterly Freshcare/HACCP review in 19 days"
      },
      {
        "id": "ig-auto-calibration",
        "mode": "auto",
        "trigger": "Weekly · Wed 7:30 AM",
        "autoKind": "Scheduled Action",
        "title": "Sensor Calibration, Dosatron & HVAC Maintenance Radar",
        "timeSaved": "20 min/week",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Tracks pH/EC probe calibration schedules, hygrometer salt tests, LED driver replacements, and chiller/dehumidifier service visits across Gmail, Calendar, and Drive.",
        "template": "Every Wednesday at 7:30 AM, scan @Gmail from the past 7 days for sensor calibration reminders, LED driver warranties, HVAC/chiller quotes, or {keyword}. Cross-check equipment logs in @Google Drive and list upcoming technician visits or overdue calibrations on @Google Calendar.",
        "vars": {
          "keyword": "calibration OR Dosatron OR chiller OR dehumidifier OR LED driver"
        },
        "simSteps": [
          "Scans Gmail for sensor & HVAC service emails",
          "Cross-checks Drive facility maintenance logs",
          "Syncs calibration & tech visits on Calendar"
        ],
        "simOutput": "Facility Maintenance Radar:\n• Dosatron #2 seal kit due for replacement\n• Bay 1 hygrometer calibration check scheduled Fri\n• Chiller technician confirmed Tue 10:00 AM"
      },
      {
        "id": "ig-auto-yield-energy",
        "mode": "auto",
        "trigger": "Monthly · 1st Mon 9:00 AM",
        "autoKind": "Scheduled Action",
        "title": "Monthly Yield-per-m² & Energy Cost (kWh/kg) Review",
        "timeSaved": "35 min/month",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Compares 30 days of electricity bills, seed/substrate spend, and customer shelf-life feedback against yield-per-rack/m² logs in Drive to optimize unit economics.",
        "template": "On the 1st Monday of each month at 9:00 AM, review the past 30 days of electricity statements, consumables invoices, and buyer quality feedback in @Gmail matching {keyword}, compare against yield-per-m² logs in @Google Drive, and flag kWh/kg trends and next month's crop-plan milestones on @Google Calendar.",
        "vars": {
          "keyword": "electricity OR yield OR shelf life OR kWh OR substrate"
        },
        "simSteps": [
          "Reviews 30 days of power & consumables costs",
          "Cross-checks yield-per-m² logs in Drive",
          "Highlights kWh/kg & crop-plan milestones"
        ],
        "simOutput": "Monthly CEA Unit Economics:\n• Off-peak LED shift cut energy cost per kg by 11%\n• Genovese Basil yield up +8% on Rack 2\n• Next month: Trial 2 new butterhead cultivars (Calendar set)"
      },
      {
        "id": "ig-man-batch-trace",
        "mode": "manual",
        "title": "Instant Lot Traceability & Water/Sanitation Audit Pack",
        "timeSaved": "40 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Pulls seed-lot certificates, media supplier docs, water-lab emails, and room harvest logs for any lot code to answer HACCP or retail buyer audits in minutes.",
        "template": "Search @Google Drive and @Gmail for all seed-lot certificates, substrate supplier records, recirculated water test results, and harvest/pack logs tied to {batch_id}. Organize chronologically into an audit-ready CEA traceability pack and flag any missing records.",
        "vars": {
          "batch_id": "Batch #2026-042"
        },
        "simSteps": [
          "Pulls seed-lot & substrate certs from Drive",
          "Matches water-lab & supplier emails in Gmail",
          "Builds chronological HACCP traceability pack"
        ],
        "simOutput": "Traceability Pack (Batch #2026-042):\n• Seed lot COA & coir supplier batch matched\n• Water micro-test & pack-room temp logs complete\n• Ready for 24h buyer/auditor export"
      },
      {
        "id": "ig-man-recipe-audit",
        "mode": "manual",
        "title": "Compare Crop Recipe, VPD & EC/pH Performance Notes",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Searches Drive grow logs and Gmail team/consultant threads for a specific cultivar to identify which VPD, DLI, and EC/pH settings delivered top yield and shelf life.",
        "template": "Search @Google Drive grow logs and @Gmail team or consultant notes for {crop_variety}. Summarize which temperature, VPD, DLI (lighting photoperiod), and EC/pH settings produced the highest yield per tray, lowest tip-burn/mildew, and longest customer shelf life.",
        "vars": {
          "crop_variety": "Genovese Basil OR Butterhead Lettuce"
        },
        "simSteps": [
          "Scans Drive grow-room recipe logs",
          "Extracts cultivar notes from Gmail threads",
          "Ranks best-performing VPD/EC/DLI settings"
        ],
        "simOutput": "Cultivar Recipe Summary:\n• Optimal VPD: 0.9–1.1 kPa (zero tip-burn)\n• Target EC 1.6 / pH 5.8 gave +12% fresh weight\n• Recommended DLI: 14 mol/m²/day"
      },
      {
        "id": "ig-man-standing-orders",
        "mode": "manual",
        "title": "Draft Weekly Fresh Harvest & Standing-Order Update",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "calendar",
          "gmail"
        ],
        "summary": "Combines room harvest projections in Drive, delivery routes on Calendar, and recent chef/grocer emails to draft a crisp weekly cut-to-order availability email.",
        "template": "Review my room harvest projections in @Google Drive, cold-van delivery routes on @Google Calendar, and last week's buyer emails in @Gmail. Draft a concise, high-end weekly availability email for {customer_segment} covering living-tray/cut varieties, new trial crops, and order cutoff times.",
        "vars": {
          "customer_segment": "local chefs and specialty grocers"
        },
        "simSteps": [
          "Reads room harvest projections from Drive",
          "Checks delivery route windows on Calendar",
          "Drafts polished customer availability email"
        ],
        "simOutput": "Draft Ready for Chefs & Grocers:\n• Harvested to order: Micro-coriander, Red-vein sorrel, Living basil\n• Limited trial: Wasabi mustard greens (15 trays)\n• Order cutoff: Tue & Thu 2:00 PM for next-morning chilled delivery"
      },
      {
        "id": "ig-man-ipm-triage",
        "mode": "manual",
        "title": "IPM Scouting Log & Bio-Control Action Brief",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Reviews sticky-card scouting logs and supplier emails to build an immediate beneficial-insect & sanitation action list.",
        "template": "Review my recent IPM scouting logs in @Google Drive and bio-control supplier emails in @Gmail for {room}. Summarize pest pressure trends, flagged zones, and draft a targeted beneficial-release and sanitation checklist.",
        "vars": {
          "room": "Veg Room 2 OR Propagation Rack"
        },
        "simSteps": [
          "Reads IPM scouting logs in Drive",
          "Checks bio-control emails",
          "Builds targeted IPM action list"
        ],
        "simOutput": "IPM Action Brief:\n• Pressure trend summarized by zone\n• Beneficial release & sanitation steps ready"
      },
      {
        "id": "ig-man-energy-audit",
        "mode": "manual",
        "title": "HVAC, Lighting & Utility Spike Investigation",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Compares utility bills in Gmail against dehumidifier/LED runtime logs in Drive to pinpoint kWh spikes.",
        "template": "Find recent electricity or water bills in @Gmail and compare with room climate/lighting logs in @Google Drive for {period}. Highlight unusual kWh spikes, off-peak shifting opportunities, and HVAC maintenance checks.",
        "vars": {
          "period": "last 60 days"
        },
        "simSteps": [
          "Finds utility bills in Gmail",
          "Cross-checks climate logs in Drive",
          "Flags kWh spikes & savings"
        ],
        "simOutput": "Utility Audit Ready:\n• Peak-tariff spike identified in Flower Room B\n• 2 photoperiod/dehu tuning ideas listed"
      }
    ],
    "pt": [
      {
        "id": "ig-auto-climate",
        "mode": "auto",
        "trigger": "Diário · 06h00",
        "autoKind": "Ação Agendada",
        "title": "Briefing Matinal de Clima, VPD e Alarmes Noturnos",
        "timeSaved": "20 min/dia",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Revisa e-mails de alarmes de controladores/sensores da madrugada (temperatura, umidade, VPD, CO₂, climatização), cruza setpoints no Drive e agenda checagens.",
        "template": "Todos os dias às 6h00, analise o @Gmail das últimas 12 horas em busca de alertas de controladores ambientais, picos de VPD/umidade, avisos de CO₂ ou {keyword}. Compare as salas sinalizadas com minha tabela de setpoints no @Google Drive e alinhe verificações urgentes na agenda de hoje no @Google Calendar.",
        "vars": {
          "keyword": "alarme OR VPD OR umidade OR CO2 OR climatização"
        },
        "simSteps": [
          "Lê alertas noturnos de controladores no Gmail",
          "Confere setpoints de VPD/UR no Drive",
          "Alinha checagens com a Agenda do dia"
        ],
        "simOutput": "Briefing Climático:\n• Sala 2: UR atingiu 84% na madrugada (VPD 0,35 kPa — checar desumidificador)\n• Berçário: Temperatura estável em 23,5°C\n• 09h00: Troca de filtro HVAC na Agenda"
      },
      {
        "id": "ig-auto-fertigation",
        "mode": "auto",
        "trigger": "Diário · 07h00",
        "autoKind": "Ação Agendada",
        "title": "Checagem Diária de Fertirrigação, EC/pH e Reservatórios",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Monitora alertas de dosadoras, laudos de água/osmose reversa e reposição de nutrientes contra receitas de EC/pH no Drive e calibrações na Agenda.",
        "template": "Todos os dias às 7h00, verifique o @Gmail das últimas 24 horas para alertas de dosadoras de fertirrigação, laudos de água, filtros de osmose reversa ou {keyword}. Cruze com minha receita de EC/pH no @Google Drive e sinalize reposições de tanque ou calibrações de sonda no @Google Calendar.",
        "vars": {
          "keyword": "EC OR pH OR fertirrigação OR nutrientes OR osmose"
        },
        "simSteps": [
          "Varre Gmail por alertas de dosagem e água",
          "Cruza metas de EC/pH no Drive",
          "Sinaliza calibrações de sonda e reposições"
        ],
        "simOutput": "Checagem de Fertirrigação:\n• Tanque B: pH subiu +0,4 à noite — revisar injetor de ácido\n• Laudo da osmose reversa aprovado\n• Calibração de 2 pontos da sonda de pH amanhã"
      },
      {
        "id": "ig-auto-seeding",
        "mode": "auto",
        "trigger": "Dias úteis · 06h30",
        "autoKind": "Ação Agendada",
        "title": "Cronograma Diário de Semeadura, Germinação e Giro de Bandejas",
        "timeSaved": "20 min/dia",
        "apps": [
          "calendar",
          "drive",
          "gmail"
        ],
        "summary": "Sincroniza semeaduras, saídas da câmara de germinação, transplantes e giro de bandejas na Agenda com planilhas de ciclo no Drive e entregas de sementes/substrato no Gmail.",
        "template": "Todos os dias úteis às 6h30, revise o @Google Calendar de hoje para semeaduras, transferências da câmara de germinação, transplantes e giros de colheita, vincule a planilha de ciclos no @Google Drive e verifique no @Gmail entregas de sementes, mudas ou {keyword}.",
        "vars": {
          "keyword": "semente OR substrato OR fibra de coco OR lã de rocha OR bandejas"
        },
        "simSteps": [
          "Confere agenda de semeadura e germinação",
          "Vincula planilhas de ciclo ativo no Drive",
          "Verifica entregas de sementes e substrato"
        ],
        "simOutput": "Giro Diário de Produção:\n• 07h30: Semear 60 bandejas de Manjericão e Rúcula (Rack 3)\n• 10h00: Mover Lote #42 da germinação para LED Nível 2\n• Entrega de fibra de coco confirmada para 13h30"
      },
      {
        "id": "ig-auto-orders",
        "mode": "auto",
        "trigger": "Diário · 08h00",
        "autoKind": "Ação Agendada",
        "title": "Resumo de Pedidos Recorrentes de Chefs, Empórios e Varejo",
        "timeSaved": "25 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Consolida pedidos recorrentes e ajustes de restaurantes, empórios e distribuidores contra o estoque vivo no Drive e rotas refrigeradas na Agenda.",
        "template": "Todos os dias às 8h00, analise o @Gmail das últimas 24 horas para pedidos recorrentes, ajustes de chefs ou {keyword}. Extraia cliente, variedade, formato (bandeja viva, embalagem PET, maço) e janela de entrega, cruze com o estoque de colheita no @Google Drive e alinhe com as rotas refrigeradas no @Google Calendar.",
        "vars": {
          "keyword": "pedido recorrente OR microverdes OR embalagem OR entrega OR chef"
        },
        "simSteps": [
          "Extrai pedidos de chefs e empórios no Gmail",
          "Cruza com estoque de colheita no Drive",
          "Sincroniza cortes com rotas na Agenda"
        ],
        "simOutput": "Pedidos do Dia:\n• Bistrô Luna: +6 bandejas de broto de ervilha para amanhã cedo\n• Empório Orgânico: 120 embalagens de alface confirmadas\n• Saída da van refrigerada Rota 1: 11h30"
      },
      {
        "id": "ig-auto-ipm",
        "mode": "auto",
        "trigger": "Semanal · Ter 08h00",
        "autoKind": "Ação Agendada",
        "title": "Monitoramento Semanal de MIP e Liberação de Controle Biológico",
        "timeSaved": "25 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Acompanha entregas de inimigos naturais (biocontrole) e relatos de monitoramento (tripes, pulgões, fungus gnats, Botrytis) contra registros no Drive e agenda de liberações.",
        "template": "Toda terça-feira às 8h00, verifique o @Gmail dos últimos 7 dias para entregas de controle biológico, orientações técnicas ou {keyword}. Cruze com os registros de monitoramento por sala no @Google Drive e confirme datas de liberação e contagem de armadilhas adesivas no @Google Calendar.",
        "vars": {
          "keyword": "controle biológico OR ácaro predador OR tripes OR fungus gnats OR MIP"
        },
        "simSteps": [
          "Acompanha envios de controle biológico no Gmail",
          "Cruza planilhas de monitoramento MIP no Drive",
          "Sincroniza liberações e armadilhas na Agenda"
        ],
        "simOutput": "MIP e Controle Biológico:\n• Sachês de ácaros predadores chegam Qua 09h00\n• Zona 4: leve aumento de fungus gnats nas armadilhas\n• Contagem semanal de armadilhas agendada para Sex"
      },
      {
        "id": "ig-auto-att-utilities",
        "mode": "auto",
        "trigger": "Diário · 08h30",
        "autoKind": "Ação Agendada",
        "title": "Leitor de Contas de Energia (LED/HVAC), CO₂ e Insumos",
        "timeSaved": "15 min/dia",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Varre e-mails e anexos PDF de faturas de energia elétrica, recargas de CO₂, substratos, embalagens e sais nutrientes, preparando lembretes de vencimento na Agenda.",
        "template": "Todos os dias às 8h30, verifique mensagens e anexos PDF no @Gmail das últimas 24 horas contendo faturas de energia, recargas de CO₂, embalagens ou {keyword}. Extraia fornecedor, categoria (energia, CO₂, substrato, nutrientes, embalagem), valor e vencimento, compare com o orçamento no @Google Drive e prepare lembretes no @Google Calendar.",
        "vars": {
          "keyword": "energia elétrica OR tarifa OR cilindro CO2 OR embalagem OR sais nutrientes"
        },
        "simSteps": [
          "Varre últimas 24h de Gmail e anexos PDF",
          "Classifica custos de energia, CO₂ e insumos",
          "Prepara lembretes de pagamento na Agenda"
        ],
        "simOutput": "Contas da Operação:\n• Fatura Energia Comercial: R$ 11.800 vence em 12 dias (+7% ponta)\n• Fornecedor de Gás (CO₂): R$ 1.450 vence em 14 dias\n• Embalagens Recicláveis: R$ 3.900 vence em 9 dias"
      },
      {
        "id": "ig-auto-haccp",
        "mode": "auto",
        "trigger": "Semanal · Sex 13h30",
        "autoKind": "Ação Agendada",
        "title": "Auditoria Semanal de APPCC, Água Recirculada e Higienização",
        "timeSaved": "30 min/sem",
        "apps": [
          "gmail",
          "drive",
          "calendar"
        ],
        "summary": "Confere laudos microbiológicos de água, alertas de UV/ozônio e avisos sanitários contra registros de higienização de bandejas no Drive e prazos na Agenda.",
        "template": "Toda sexta-feira às 13h30, revise o @Gmail dos últimos 7 dias para laudos microbiológicos de água, alertas de esterilização UV/ozônio ou {keyword}. Cruze com os registros de APPCC e lavagem de bandejas no @Google Drive, sinalize assinaturas faltantes e confirme datas de auditoria no @Google Calendar.",
        "vars": {
          "keyword": "APPCC OR HACCP OR análise microbiológica OR UV OR higienização"
        },
        "simSteps": [
          "Revisa 7 dias de laudos de água e higienização",
          "Cruza logs de APPCC e lavagem no Drive",
          "Aponta pendências e prazos de auditoria"
        ],
        "simOutput": "Auditoria APPCC e Água:\n• Laudo da água recirculada: Aprovado (zero patógenos)\n• Pendente: Registro de sanitizante da lavadora de Qua\n• Revisão trimestral APPCC em 19 dias"
      },
      {
        "id": "ig-auto-calibration",
        "mode": "auto",
        "trigger": "Semanal · Qua 07h30",
        "autoKind": "Ação Agendada",
        "title": "Radar de Calibração de Sensores, Dosadoras e Climatização",
        "timeSaved": "20 min/sem",
        "apps": [
          "gmail",
          "calendar",
          "drive"
        ],
        "summary": "Acompanha calibrações de sondas de pH/EC, testes de higrômetro, garantias de drivers LED e manutenção de chillers/desumidificadores entre Gmail, Agenda e Drive.",
        "template": "Toda quarta-feira às 7h30, analise o @Gmail dos últimos 7 dias para lembretes de calibração de sensores, garantias de drivers LED, orçamentos de chiller/HVAC ou {keyword}. Cruze com o log de equipamentos no @Google Drive e liste visitas técnicas ou calibrações atrasadas no @Google Calendar.",
        "vars": {
          "keyword": "calibração OR dosadora OR chiller OR desumidificador OR driver LED"
        },
        "simSteps": [
          "Varre Gmail por serviços de sensores e HVAC",
          "Cruza histórico de manutenção no Drive",
          "Sincroniza calibrações e visitas na Agenda"
        ],
        "simOutput": "Radar de Equipamentos:\n• Kit de vedação da Dosadora #2 pronto para troca\n• Calibração do higrômetro da Sala 1 agendada Sex\n• Técnico de chiller confirmado Ter 10h00"
      },
      {
        "id": "ig-auto-yield-energy",
        "mode": "auto",
        "trigger": "Mensal · 1ª Seg 09h00",
        "autoKind": "Ação Agendada",
        "title": "Revisão Mensal de Produtividade por m² e Custo Energético (kWh/kg)",
        "timeSaved": "35 min/mês",
        "apps": [
          "drive",
          "gmail",
          "calendar"
        ],
        "summary": "Compara 30 dias de faturas de energia, consumo de sementes/substrato e feedback de validade com registros de produtividade por m² no Drive.",
        "template": "Na 1ª segunda-feira de cada mês às 9h00, revise os últimos 30 dias de contas de energia, notas de insumos e feedback de qualidade no @Gmail sobre {keyword}, compare com planilhas de rendimento por m² no @Google Drive e destaque a tendência de kWh/kg e marcos do próximo mês no @Google Calendar.",
        "vars": {
          "keyword": "energia OR produtividade OR validade OR kWh OR substrato"
        },
        "simSteps": [
          "Revisa 30 dias de custos de energia e insumos",
          "Cruza produtividade por m² no Drive",
          "Mapeia tendência de kWh/kg e novos ciclos"
        ],
        "simOutput": "Economia Unitária Indoor:\n• Migrar LED para fora de ponta reduziu energia/kg em 11%\n• Rendimento de Manjericão +8% no Rack 2\n• Próximo mês: Teste de 2 novas cultivares (Agenda atualizada)"
      },
      {
        "id": "ig-man-batch-trace",
        "mode": "manual",
        "title": "Dossiê Instantâneo de Rastreabilidade por Lote e Água",
        "timeSaved": "40 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Reúne certificados de lote de semente, registros de substrato, laudos de água recirculada e logs de colheita de um lote para responder auditorias em minutos.",
        "template": "Pesquise no @Google Drive e no @Gmail todos os certificados de lote de sementes, documentos de fornecedores de substrato, laudos de água recirculada e registros de colheita/embalagem ligados ao {batch_id}. Organize cronologicamente em um dossiê pronto para auditoria APPCC e sinalize lacunas.",
        "vars": {
          "batch_id": "Lote #2026-042"
        },
        "simSteps": [
          "Busca certificados de semente e substrato no Drive",
          "Cruza laudos de água e fornecedores no Gmail",
          "Monta dossiê cronológico APPCC"
        ],
        "simOutput": "Dossiê de Rastreabilidade (Lote #2026-042):\n• Certificado da semente e lote do substrato conciliados\n• Laudo microbiológico de água e sala de embalagem completos\n• Pronto para envio ao auditor/varejo"
      },
      {
        "id": "ig-man-recipe-audit",
        "mode": "manual",
        "title": "Comparar Receitas de Cultivo, VPD e Desempenho de EC/pH",
        "timeSaved": "30 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Pesquisa logs de cultivo no Drive e anotações técnicas no Gmail para uma cultivar e identifica quais ajustes de VPD, fotoperíodo (DLI) e EC/pH deram maior rendimento.",
        "template": "Pesquise nos logs de cultivo do @Google Drive e nas trocas técnicas no @Gmail tudo sobre {crop_variety}. Resuma quais combinações de temperatura, VPD, DLI (luz) e EC/pH geraram maior peso fresco por bandeja, menor incidência de queima de borda e maior vida de prateleira.",
        "vars": {
          "crop_variety": "Manjericão Genovês OR Alface Lisa"
        },
        "simSteps": [
          "Analisa logs de receita de sala no Drive",
          "Extrai notas técnicas da cultivar no Gmail",
          "Ranqueia melhores parâmetros de VPD/EC/DLI"
        ],
        "simOutput": "Resumo de Receita da Cultivar:\n• VPD ideal: 0,9–1,1 kPa (zero queima de borda)\n• EC 1,6 / pH 5,8 gerou +12% de peso fresco\n• DLI recomendado: 14 mol/m²/dia"
      },
      {
        "id": "ig-man-standing-orders",
        "mode": "manual",
        "title": "Redigir Boletim Semanal de Colheita Fresca e Pedidos Recorrentes",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "calendar",
          "gmail"
        ],
        "summary": "Combina projeções de colheita por sala no Drive, rotas refrigeradas na Agenda e e-mails de clientes para redigir um boletim semanal sob demanda.",
        "template": "Revise minhas projeções de colheita por sala no @Google Drive, as rotas refrigeradas no @Google Calendar e os e-mails da última semana no @Gmail. Redija um boletim semanal elegante e objetivo para {customer_segment} destacando variedades vivas/colhidas sob demanda, lotes teste e horários de corte.",
        "vars": {
          "customer_segment": "chefs de cozinha e empórios locais"
        },
        "simSteps": [
          "Lê projeção de colheita por sala no Drive",
          "Confere janelas de entrega na Agenda",
          "Redige e-mail pronto para envio"
        ],
        "simOutput": "Rascunho Pronto para Chefs e Empórios:\n• Colhido sob demanda: Micro-coentro, Azedinha, Manjericão vivo\n• Lote teste limitado: Mostarda Wasabi (15 bandejas)\n• Corte de pedidos: Ter e Qui 14h00 para entrega refrigerada"
      },
      {
        "id": "ig-man-ipm-triage",
        "mode": "manual",
        "title": "Resumo de Monitoramento MIP e Controle Biológico",
        "timeSaved": "20 min",
        "apps": [
          "drive",
          "gmail"
        ],
        "summary": "Analisa planilhas de armadilhas adesivas e e-mails de fornecedores para gerar um plano rápido de controle biológico.",
        "template": "Revise meus registros de monitoramento MIP no @Google Drive e e-mails de controle biológico no @Gmail para {room}. Resuma a tendência de pragas por zona e monte um checklist imediato de liberação de benéficos e higienização.",
        "vars": {
          "room": "Sala Vegetativa 2 OU Berçário"
        },
        "simSteps": [
          "Lê planilhas de MIP no Drive",
          "Confere e-mails de benéficos",
          "Gera plano de ação imediata"
        ],
        "simOutput": "Plano MIP Pronto:\n• Pressão de pragas mapeada por rack\n• Checklist de benéficos e sanitização"
      },
      {
        "id": "ig-man-energy-audit",
        "mode": "manual",
        "title": "Análise de Picos de Energia, HVAC e Iluminação",
        "timeSaved": "18 min",
        "apps": [
          "gmail",
          "drive"
        ],
        "summary": "Cruza faturas de energia no Gmail com logs de climatização e LEDs no Drive para identificar desperdícios.",
        "template": "Encontre faturas recentes de energia/água no @Gmail e compare com logs de clima e iluminação no @Google Drive referentes a {period}. Aponte picos atípicos de kWh, oportunidades de horário fora de ponta e checagens de HVAC.",
        "vars": {
          "period": "últimos 60 dias"
        },
        "simSteps": [
          "Busca faturas no Gmail",
          "Cruza logs de salas no Drive",
          "Sinaliza picos e economia"
        ],
        "simOutput": "Auditoria Energética:\n• Pico fora da curva detectado na Sala B\n• 2 ajustes de fotoperíodo/desumidificador"
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PROFESSIONS, WORKFLOW_LIBRARY };
}
