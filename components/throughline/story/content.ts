export const FACTS = [
  { term: "Role", detail: "The only designer. I worked directly with the founder, the product manager and the developers." },
  { term: "Time", detail: "Almost 1 year and 2 months, in phases, from start to launch" },
  { term: "Scope", detail: "150+ screens, an admin panel and a design system" },
  { term: "Status", detail: "The original is live with pilot customers. This is a concept version with a new name, brand and sample data, because the client’s product is private." },
];

export const FEATURES = [
  { menu: "Dashboard", items: ["Map of every source", "Reconciliation status", "Ledger overview", "Source health"] },
  { menu: "Accounts", items: ["Parent and sub accounts", "Starting balance", "Debit and credit", "Manual transactions"] },
  { menu: "Ledger", items: ["Transactions", "Debit and credit entries", "Raw data", "Transaction log", "Filters and export"] },
  { menu: "Data sources", items: ["Bank accounts, many", "Payment providers", "ERP, ledger, database", "File upload and mapping", "API keys"] },
  { menu: "Reconciliation", items: ["Any two sources", "One to one, one to many", "Partial and exceptions", "Rules and confidence", "Run audit"] },
  { menu: "Organization", items: ["Users and roles", "Company profile", "Login and security", "Audit log"] },
];

export const DEBATES = [
  {
    topic: "Transaction tables",
    theirs: "The product manager wanted every field in the table.",
    mine: "I argued for only the important data, because people compare rows and lose their place in a wide table.",
    result: "The table keeps the fields people compare. Everything else opens beside the row.",
  },
  {
    topic: "The dashboard",
    theirs: "The founder wanted all the numbers on one page.",
    mine: "I started with fewer cards and more space.",
    result: "The founder was right. Finance users scan one page every morning, so I made it dense and gave every card the same structure.",
  },
];

export const CHANGES = [
  { change: "Clients use several banks and providers", effect: "A reconciliation became a named pair: any Source A against any Source B, each with its own schedule and rules." },
  { change: "One deposit can hold many payments", effect: "Matching grew from one to one into one to many, then partial matches." },
  { change: "Clients connect in different ways", effect: "Bank connections, file uploads and API keys share one list and one status." },
  { change: "Finance users read files in their own order", effect: "I restructured the file setup several times: core fields, supporting fields, status values, review." },
  { change: "Developers moved from Material UI to shadcn/ui", effect: "They rebuilt the components on my type and colour rules, so the design system stayed." },
];

export const LESSONS = [
  { title: "Prototype the argument", text: "We discussed table density for too long. A switch like the one on this page would have settled it on day one." },
  { title: "Meet the users earlier", text: "Most feedback reached me through the product manager. Two direct talks with finance users would have saved several rounds." },
  { title: "One screen, many states", text: "I drew matching as separate screens. Here it is one screen that handles every case." },
];
