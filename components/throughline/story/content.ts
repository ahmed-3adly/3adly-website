export const FACTS = [
  { term: "Role", detail: "The only designer. I worked directly with the founder, the product manager and the developers." },
  { term: "Time", detail: "Almost 1 year and 2 months, in phases, from start to launch" },
  { term: "Scope", detail: "150+ screens, an admin panel and a design system" },
  { term: "Status", detail: "The original is live with pilot customers. This is a concept version with a new name, brand and sample data, because the client’s product is private." },
];

export const FEATURES = [
  { menu: "Dashboard", items: ["Map of every source", "Reconciliation status", "Ledger overview", "Source health", "Questions to the AI agent"] },
  { menu: "Accounts", items: ["Parent and sub accounts", "Starting balance", "Debit and credit", "Manual transactions", "Built by the AI agent"] },
  { menu: "Ledger", items: ["Transactions", "Debit and credit entries", "Raw data", "Transaction log", "Filters and export"] },
  { menu: "Data sources", items: ["Bank accounts, many", "Payment providers", "ERP, ledger, database", "File upload and mapping", "API keys"] },
  { menu: "Reconciliation", items: ["Any two sources", "One to one, one to many", "Partial and exceptions", "AI matching and limits", "Run audit"] },
  { menu: "Organization", items: ["Users and roles", "Company profile", "Login and security", "Audit log"] },
];

export const DEBATES = [
  {
    topic: "Transaction tables",
    theirs: "The product manager wanted every field in the table.",
    mine: "With real data that meant scrolling sideways to read one row. I defended the UX rule: people must compare rows without losing their place.",
    result: "In this concept no table scrolls sideways. Key data shows what people compare. All data puts the other fields under them, and one click opens the full record.",
  },
  {
    topic: "The dashboard",
    theirs: "The founder wanted all the numbers on one page.",
    mine: "I started with fewer cards and more space.",
    result: "The founder was right. Finance users scan one page every morning, so I made it dense and gave every card the same structure.",
  },
];

export const CHANGES = [
  { change: "Sample data became real client data", effect: "First I designed on sample data I could control. Then we ran demos with real clients, bank accounts and transactions. Data mapping and the changes below came from there." },
  { change: "Clients use several banks and providers", effect: "A reconciliation became a named pair: any Source A against any Source B, each with its own schedule and rules." },
  { change: "One deposit can hold many payments", effect: "Matching grew from one to one into one to many, then partial matches." },
  { change: "Clients connect in different ways", effect: "Bank connections, file uploads and API keys share one list and one status." },
  { change: "Finance users read files in their own order", effect: "I restructured the file setup several times: core fields, supporting fields, status values, review." },
  { change: "Developers moved from Material UI to shadcn/ui", effect: "They rebuilt the components on my type and colour rules, so the design system stayed." },
];

export const LESSONS = [
  { title: "Design with real data sooner", text: "My first tables looked clean because I chose what was in them. A real bank export in the first phase would have shown the problem early." },
  { title: "Meet the users earlier", text: "Most feedback reached me through the product manager. Two direct talks with finance users would have saved several rounds." },
  { title: "One screen, many states", text: "I drew matching as separate screens. Here it is one screen that handles every case." },
];
