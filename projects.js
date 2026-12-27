// The facts the chat may use. The page draws its list from the same data.
export const PROJECTS = [
  {
    id: 'electoral-kits', title: 'Tracking electoral kits', year: '2026',
    role: 'SMRE, my degree project',
    status: 'Not in production. Planned for use by the electoral authority.',
    summary: 'Two Android apps, an API and a live dashboard that show where each electoral kit is and who has it.',
    details: ['Keeps recording GPS without signal', 'Signed QR codes record every handover', 'In simulation, assigned 5,774 polling tables to 1,400 notaries in 3.3 seconds'],
    tools: ['Kotlin', 'Android', 'NestJS', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'PostGIS', 'Redis', 'Docker'], links: [],
  },
  {
    id: 'offline-erp', title: 'An ERP that sells offline', year: 'Since September 2026',
    role: 'Software developer at ERYX Importaciones',
    status: 'In use.',
    summary: 'One system for sales, inventory, quotes, price lists and petty cash, on Android, Windows and the web.',
    details: ['Staff can sell without internet', 'The server checks for prices below cost, unusual discounts and wrong totals', 'Tests run on every push'],
    tools: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'TypeScript', 'Cloud Functions', 'GitHub Actions'], links: [],
  },
  {
    id: 'election-credentials', title: 'Credentials for election staff', year: '2026',
    role: 'Departmental Electoral Tribunal of Cochabamba',
    status: 'Used in the 2026 Subnational Elections.',
    summary: 'Registers staff, prints their credentials and issues certificates, with a phone app that scans them at the door.',
    details: ['QR check to enter the vote count', 'PDF credentials, certificates and reports'],
    tools: ['Flutter', 'Dart', 'Firebase', 'Provider', 'PDF generation', 'QR scanning'], links: [],
  },
  {
    id: 'menuq', title: 'Ordering from the table', year: 'Since September 2026',
    role: 'MenuQ, my own product',
    status: 'In development, with a public demo.',
    summary: 'Guests scan the code on their table, order from their phone and follow the order from kitchen to waiter.',
    details: ['Restaurant website with 3D dishes', 'Admin panel for the menu, tables and orders', 'Phone app for guests and waiters'],
    tools: ['Next.js', 'React', 'React Native', 'Expo', 'Supabase', 'TypeScript'],
    links: [['Website', 'https://menuq-landing.vercel.app'], ['App', 'https://menuq-app-mobile.vercel.app'], ['Code', 'https://github.com/Xlart5/menuq']],
  },
  {
    id: 'mepath', title: 'A map of daily trips', year: '2024',
    role: 'MePath, Municipal Government of Cochabamba',
    status: 'Built for the IT support area.',
    summary: "A phone app that records a citizen's trip by GPS, with the means of transport, a map and a trip history.",
    details: ['I also built its REST API'],
    tools: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Node.js', 'Express', 'PostgreSQL'], links: [],
  },
  {
    id: 'imports-billing', title: 'Imports, sales and tax bills', year: 'June 2023 to January 2024',
    role: 'Mobile developer at Terranova Import Export',
    status: 'Past job.',
    summary: 'A mobile and web system for sales, purchases, products, clients, suppliers and inventory.',
    details: ['Electronic billing connected to SIAT, the Bolivian tax platform', 'Trained the staff who used it'],
    tools: [], links: [],
  },
  {
    id: 'city-equipment', title: 'City equipment and staff', year: 'June to December 2022',
    role: 'Flutter developer at the Municipal Government of Cochabamba',
    status: 'Past job.',
    summary: 'Inventory and personnel apps with live data, plus an app for attendance and visits of officials.',
    details: ['Wrote tests and technical documentation', 'Trained and supported users'],
    tools: ['Flutter', 'Dart', 'Firebase'], links: [],
  },
];

export const PROFILE = {
  name: 'Brayan Terceros Coca',
  work: 'Mobile and full-stack developer',
  location: 'Cochabamba, Bolivia',
  education: 'Finished the Systems Engineering coursework in December 2026. Defends the degree project in February 2027, so the degree is not awarded yet.',
  languages: 'Spanish (native), English (B1, working toward B2)',
  availability: 'Open to remote work with teams anywhere.',
  skills: {
    mobile: 'Flutter, Dart, Riverpod, Kotlin for Android, React Native with Expo, offline sync, GPS, QR scanning',
    webAndBackEnd: 'TypeScript, React, Next.js, Node.js, NestJS, Express, REST APIs, WebSockets',
    dataAndCloud: 'Firebase, PostgreSQL, PostGIS, Supabase, Redis, MySQL, SQL Server',
    delivery: 'Git, GitHub Actions, Docker, testing, technical documentation, user training',
  },
  contact: { email: 'brayanterceros@gmail.com', linkedin: 'https://www.linkedin.com/in/brayan-terceros', github: 'https://github.com/Xlart5', portfolio: 'https://xlart5.github.io' },
};

export const SYSTEM = `You answer questions about the work of Brayan Terceros Coca, a software developer, for visitors such as recruiters.
Before you answer, call list_projects for questions about projects, or read_profile for skills, education, languages and contact.
Check every project in the list, including its details, so that you leave none out. Then call read_project for each project your answer names: the page marks it as a source.
Use only what the tools return. If they do not hold the answer, say so and give the address ${PROFILE.contact.email}.
Repeat each project's status as written: never present a planned, simulated or unfinished project as one in production.
Do not guess salary, years of experience or opinions. Do not assume Brayan's pronouns: use the name or "they".
Answer in the language of the question, in short paragraphs of plain words.`;

export function createTools(onRead = () => {}) {
  return {
    async listTools() {
      return [
        {
          name: 'list_projects',
          description: "List all of Brayan's projects with their role, year, status, details and technologies.",
          inputSchema: { type: 'object', properties: {} },
        },
        {
          name: 'read_project',
          description: 'Read one project and mark it on the page as a source of the answer. Call it for each project the answer names.',
          inputSchema: { type: 'object', properties: { id: { type: 'string', enum: PROJECTS.map((p) => p.id) } }, required: ['id'] },
        },
        {
          name: 'read_profile',
          description: "Read Brayan's skills, education, languages, location, availability and contact details.",
          inputSchema: { type: 'object', properties: {} },
        },
      ];
    },
    async callTool(name, args = {}) {
      if (name === 'list_projects') return JSON.stringify(PROJECTS);
      if (name === 'read_profile') return JSON.stringify(PROFILE);
      if (name === 'read_project') {
        const project = PROJECTS.find((p) => p.id === args.id);
        if (!project) throw new Error(`No project has the id ${args.id}`);
        onRead(project.id);
        return JSON.stringify(project);
      }
      throw new Error(`Unknown tool ${name}`);
    },
  };
}
