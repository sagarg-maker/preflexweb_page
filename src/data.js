// All copy below is drawn from preflexsol.com and its blog.
export const SALES_EMAIL = "sales@preflexsol.com";
export const PHONE_1 = "+91-8049787917";
export const PHONE_2 = "+91-9741004028";
export const ADDRESS = "26/27, 1st Main Rd, Old Manjunatha Layout, Ramamurthy Nagar, Bengaluru, Karnataka 560016";
export const BLOG_URL = "https://preflexsol.com/blog/";

export const CHIPS = [
  { t: "Atlassian Solutions Partner", c: "atlassian", x: "6%", y: "24%", d: 0 },
  { t: "GitLab Select Partner", c: "secure", x: "76%", y: "20%", d: 1.2 },
  { t: "JetBrains Premium Partner", c: "release", x: "4%", y: "60%", d: 2.1 },
  { t: "India's Largest ClickUp Partner", c: "plan", x: "76%", y: "44%", d: 0.6 },
  { t: "Authorized Tenable Reseller", c: "build", x: "79%", y: "66%", d: 1.7 },
];

export const PARTNERS = [
  ["Atlassian", "atlassian"], ["ClickUp", "plan"], ["Tenable", "build"], ["GitLab", "secure"], ["SonarSource", "code"],
  ["PortSwigger", "operate"], ["JetBrains", "release"], ["ShareGate", "build"], ["Freshworks", "secure"], ["Planview", "code"], ["Azul", "plan"], ["Miro", "operate"],
];

export const STATS = [
  { n: 2014, s: "", l: "Established in Bengaluru", c: "plan", static: true },
  { n: 10, s: "+", l: "Years of expertise", c: "code" },
  { n: 150, s: "+", l: "Years of combined technology experience", c: "release" },
  { n: 500, s: "+", l: "Clients across India and beyond", c: "operate" },
];

export const APPROACH = [
  { n: "01", c: "plan", t: "Integrate", d: "Integrate cutting-edge technologies and methodologies from DevOps, security, project management and ITSM to create a transformative IT ecosystem." },
  { n: "02", c: "release", t: "Leverage", d: "Leverage agile methodologies and DevOps practices to accelerate software delivery, enhance collaboration and improve customer satisfaction." },
  { n: "03", c: "build", t: "Drive", d: "Drive continuous improvement through data-driven insights, proactive risk management and optimized IT operations." },
];

// ---------- Products & services, per certified partner ----------
export const VENDORS = [
  {
    id: "atlassian", name: "Atlassian", c: "atlassian", badge: "Atlassian Solutions Partner",
    pitch: "As one of Atlassian's top partners in India, we provide expertly tailored enhancement and deployment services, aligning the Atlassian suite with each team's specific needs.",
    groups: [
      { t: "The Teamverse", d: "Your entire Atlassian ecosystem in one powerful pack.", apps: ["Jira", "Confluence", "Loom", "Rovo"] },
      { t: "Innovation Stack", d: "Ship better software, faster. Everything you need in one tool.", apps: ["Bitbucket", "Compass", "Rovo"] },
      { t: "Atlassian Strategy Collection", d: "Where strategy meets certainty.", apps: ["Focus", "Align", "Talent", "Rovo"] },
      { t: "ITSM Suite", d: "High-velocity service. One unified collection.", apps: ["Jira Service Management", "Rovo"] },
      { t: "Rovo AI", d: "Get built-in Rovo-charged tools set up under our experts.", apps: ["Rovo Search", "Rovo Chat", "Rovo Agents"] },
      { t: "Atlassian Cloud Migration", d: "The best of Atlassian Cloud Migration Services, with zero business disruption.", apps: ["Server → Cloud", "Data Center → Cloud"] },
    ],
    services: [
      ["End-to-end licensing", "Cloud and Data Center licences, renewals and upgrades through an Atlassian Solutions Partner."],
      ["Implementation & enhancement", "Jira projects, boards, workflows and Change Request structures configured for every department."],
      ["Cloud migration", "Server to Cloud migrations with full data integrity, like Eldorado's 200+ user move."],
      ["Jira health checks", "Storage, performance and security reviews, including our 25-point diagnostic."],
      ["Jira Service Management", "Centralized ticketing, SLAs, escalations and ITSM workflows."],
      ["AI & integrations", "Jira + Confluence + Microsoft 365 Copilot unified search, Rovo and REST API automation."],
    ],
  },
  {
    id: "clickup", name: "ClickUp", c: "plan", badge: "India's Largest Certified ClickUp Partner",
    pitch: "Preflex sets up, customizes and scales ClickUp for businesses worldwide, so you actually use what you pay for.",
    groups: [
      { t: "Work management", d: "Manage any workflow, any way your team thinks.", apps: ["Spaces, Folders & Lists", "Dependencies", "Custom statuses", "15+ views"] },
      { t: "Views", d: "List, Board, Gantt, Timeline, Calendar and more.", apps: ["List", "Board", "Gantt", "Timeline", "Calendar"] },
      { t: "ClickUp AI", d: "AI agents for triage, reporting and scheduling.", apps: ["ClickUp Brain", "Super Agents", "AI credits planning"] },
      { t: "Enterprise", d: "Enterprise licensing with security and admin controls.", apps: ["Enterprise plan", "SSO", "Indian invoicing"] },
    ],
    services: [
      ["Tailored demos", "A demo built around your actual workflows, team structure and pain points."],
      ["Workspace setup", "Spaces, Folders, Lists, Custom Fields, Permissions and Views configured for you."],
      ["Licensing & procurement", "Plan selection, pricing, Indian invoicing and renewals handled."],
      ["Integrations", "Connect ClickUp to CRMs, repos, communication tools and business apps."],
      ["Customization & automation", "Custom workflows, automated approvals, dashboards and role-based views."],
      ["Super Agent setup", "AI agents for triage, reporting and scheduling, plus Brain configuration."],
      ["Migration", "From Jira, Asana, Monday or spreadsheets, with zero data loss."],
      ["Training & onboarding", "Role-specific training for admins, managers and teams."],
    ],
  },
  {
    id: "tenable", name: "Tenable", c: "build", badge: "Authorized Tenable Reseller",
    pitch: "The full Tenable portfolio, Nessus, Tenable Vulnerability Management, Tenable One and Security Center, delivered to enterprises across BFSI, IT/ITES, manufacturing, healthcare and government.",
    groups: [
      { t: "Tenable Nessus", d: "The world's most widely deployed vulnerability assessment solution.", apps: ["79,000+ CVEs", "PCI-DSS, HIPAA, CIS policies", "Agent & agentless scanning"] },
      { t: "Tenable Vulnerability Management", d: "Risk-based, cloud-delivered, with Predictive Prioritization.", apps: ["VPR scoring", "Live asset inventory", "ServiceNow, Jira, Splunk"] },
      { t: "Tenable One", d: "Unified exposure management in a single risk-based view.", apps: ["VM", "CNAPP", "ASM", "Identity Exposure", "Attack Path Analysis"] },
      { t: "Tenable Security Center", d: "On-premises sovereignty for regulated industries.", apps: ["Air-gapped deployments", "RBI, SEBI, ISO 27001 reports"] },
      { t: "Tenable AI", d: "Discover, monitor and manage AI-related risk.", apps: ["AI Exposure", "AI Aware", "Hexa AI"] },
    ],
    services: [
      ["Deployment & implementation", "Sizing, architecture and rollout: on-prem, cloud, hybrid and air-gapped."],
      ["Scan policy & VPR tuning", "Custom scan templates, credentialed scans and compliance audits."],
      ["Integration & automation", "ServiceNow, Jira, Splunk, Sentinel, CrowdStrike, AD and CMDBs."],
      ["Managed vulnerability management", "24x7 operations, scan health and false-positive triage."],
      ["Compliance & executive reporting", "Board-ready Cyber Exposure Score and audit packs."],
      ["Training & enablement", "Hands-on enablement for SOC, IT ops and AppSec teams."],
      ["Renewals & licence optimization", "Right-sized licences, multi-year renewals and true-ups."],
      ["VAPT & red-team assist", "Targeted assessments mapped to MITRE ATT&CK and OWASP Top 10."],
    ],
  },
  {
    id: "gitlab", name: "GitLab", c: "secure", badge: "GitLab Select Partner",
    pitch: "Comprehensive end-to-end implementation support for GitLab across your DevSecOps platform, from idea to production.",
    groups: [
      { t: "Development", d: "Powerful CI/CD that improves cycle time and speeds up time to market.", apps: ["CI/CD pipelines", "Built-in registry", "Kubernetes integration", "Review Apps", "Code review"] },
      { t: "Security", d: "Security is built in, not bolted on.", apps: ["DAST", "Fuzz testing", "Container scanning", "API screening", "Policy management"] },
      { t: "Operations", d: "Scale enterprise workloads with near-zero downtime.", apps: ["Unified metrics", "Multi-cloud & legacy", "Issue boards"] },
      { t: "GitLab Duo Agent Platform", d: "AI that manages your entire SDLC, not just autocomplete.", apps: ["Issue-to-MR automation", "AI Catalog", "MCP connections"] },
    ],
    services: [
      ["End-to-end implementation", "Setup and rollout across development, security and operations."],
      ["CI/CD & automation", "Pipelines that automate testing, building and deploying your applications."],
      ["Security & compliance", "Automated vulnerability scans, approval rules and separation of duties."],
      ["Custom AI agents", "Agents that know your frameworks and compliance rules, with governed AI spend."],
      ["Training", "Teach teams to orchestrate agents and run GitLab confidently."],
    ],
  },
  {
    id: "sonarsource", name: "SonarSource", c: "code", badge: "Authorized service provider",
    pitch: "Licensed software, expert support and tailored customization for SonarSource's code quality and security analysis tools.",
    groups: [
      { t: "SonarLint", d: "Clean Code from the start, in your IDE.", apps: ["Find", "Fix", "Learn"] },
      { t: "SonarQube", d: "Self-hosted Clean Code for teams and enterprise.", apps: ["30+ languages", "Quality Gate", "5,000+ rules", "Docker & Kubernetes"] },
      { t: "SonarCloud", d: "Clean Code in your cloud workflow.", apps: ["Automatic analysis", "GitHub", "GitLab", "Bitbucket", "Azure DevOps"] },
    ],
    services: [
      ["Licensed software", "SonarLint, SonarQube and SonarCloud licensing through an authorized provider."],
      ["Seamless integration", "Wire analysis into GitHub, GitLab, Azure, Bitbucket and Jenkins."],
      ["Expert support", "Optimal performance for your development projects."],
      ["Tailored customization", "Quality gates and shared configurations that match your standards."],
    ],
  },
  {
    id: "portswigger", name: "PortSwigger", c: "operate", badge: "Largest licensed PortSwigger provider in India",
    pitch: "Cutting-edge web application security, powered by Burp Suite technology trusted at over 17,000 organizations worldwide.",
    groups: [
      { t: "Burp Suite DAST", d: "Automated, enterprise-grade dynamic vulnerability scanning across your web portfolio.", apps: ["Automated DAST", "Scalable assessments"] },
      { t: "Burp Suite Professional", d: "Your complete command center for exhaustive web penetration testing.", apps: ["Burp Scanner", "Manual toolkit"] },
    ],
    services: [
      ["Licensing", "Unrivaled access to PortSwigger's industry-leading tools."],
      ["Certified security architects", "Experienced professionals protecting your web applications."],
      ["Security that fits", "Solutions molded to your business, industry standards and compliance mandates."],
      ["Continuous monitoring", "Proactive threat intelligence and always-on security updates."],
    ],
  },
  {
    id: "jetbrains", name: "JetBrains", c: "release", badge: "JetBrains Premium Partner in India",
    pitch: "The first and largest certified JetBrains partner in India, providing software sales, services and training across the full JetBrains catalogue.",
    groups: [
      { t: ".NET & Visual Studio", d: "The all-in-one .NET and game development toolkit.", apps: ["ReSharper", "ReSharper C++", "dotUltimate", "Rider", "dotTrace", "dotMemory", "dotCover"] },
      { t: "Java IDE", d: "Making Java development an enjoyable experience.", apps: ["IntelliJ IDEA Ultimate"] },
      { t: "IDEs", d: "Intelligent IDEs for every language your team writes.", apps: ["PhpStorm", "WebStorm", "PyCharm", "PyCharm Edu", "RubyMine", "DataGrip", "CLion"] },
      { t: "Team tools", d: "CI, project tracking and language workbenches for teams.", apps: ["TeamCity", "YouTrack", "Hub", "MPS"] },
      { t: "JetBrains AI", d: "AI that understands your project, right inside the IDE.", apps: ["AI Assistant", "Junie", "JetBrains Air"] },
      { t: "Data & licensing", d: "Collaborative data science and flexible subscriptions.", apps: ["Datalore", "All Products Pack", "Toolbox subscription"] },
    ],
    services: [
      ["Product licensing", "Seamless access to IntelliJ IDEA, PyCharm, PhpStorm and every JetBrains tool."],
      ["Training & support", "Best practices, tips and advanced features to boost productivity."],
      ["Customized solutions", "JetBrains setups tailored to each development team's needs."],
      ["Consulting & integration", "Setup, configuration and integration into your environment."],
      ["YouTrack roadmaps", "Strategic roadmaps aligning YouTrack to your business objectives."],
    ],
  },
  {
    id: "sharegate", name: "ShareGate", c: "build", badge: "ShareGate partner",
    pitch: "Seamless SharePoint and Office 365 management and migration, with expert services around ShareGate.",
    groups: [
      { t: "Migration", d: "Smooth migrations from on-premises to SharePoint Online and Office 365, with no data loss.", apps: ["SharePoint Online", "Office 365"] },
      { t: "Security & compliance", d: "Robust encryption and compliance with industry standards.", apps: ["Encryption", "Compliance"] },
      { t: "Management", d: "Drag-and-drop simplicity for complex tasks.", apps: ["Governance", "Daily operations"] },
    ],
    services: [
      ["Certified professionals", "Extensive SharePoint and Office 365 migration experience."],
      ["Tailored services", "ShareGate solutions configured to your organization."],
      ["Comprehensive support", "From assessment and planning to post-migration, with 24/7 support."],
      ["Training & continuous improvement", "Team enablement plus ongoing optimization of your environment."],
    ],
  },
  {
    id: "freshworks", name: "Freshworks", c: "secure", badge: "Freshworks partner",
    pitch: "A comprehensive suite of services to help you harness the full potential of Freshworks tools.",
    groups: [{ t: "Freshworks suite", d: "Service and support tools for modern IT and customer teams.", apps: ["Freshservice", "Freshdesk"] }],
    services: [
      ["Implementation", "Freshworks tools configured to your service processes."],
      ["Integration", "Connect Freshworks with your existing business systems."],
      ["Training & support", "Help your teams get the full value from day one."],
    ],
  },
  {
    id: "planview", name: "Planview", c: "code", badge: "Planview partner",
    pitch: "A tailored selection of Planview products, ensuring a perfect fit for your project and portfolio management needs.",
    groups: [{ t: "Portfolio management", d: "A cornerstone of project and portfolio management.", apps: ["Planview Enterprise One", "Planview PPM Pro"] }],
    services: [
      ["Product selection", "The right Planview product for your project management needs."],
      ["Expert guidance", "From initial consultation to implementation and ongoing support."],
      ["Customized integrations", "Align your Planview environment with your business goals."],
      ["Training programs", "Educational resources so teams maximize Planview."],
    ],
  },
  {
    id: "other", name: "Other Products", c: "plan", badge: "40+ more partners",
    pitch: "Beyond our core platforms, Preflex licenses and supports a wide portfolio of developer, testing, security, design and productivity tools.",
    groups: [
      { t: "Developer tools", d: "Libraries, IDE add-ons and Java acceleration.", apps: ["Azul", "JRebel", "Whole Tomato", "Beyond Compare", "Altova", "NCover", "Iron Software", "Aspose", "Syncfusion", "Infragistics", "GoJS", "FusionCharts", "Appeon"] },
      { t: "Testing", d: "Test management and cloud testing.", apps: ["TestRail", "BrowserStack", "TestMu AI"] },
      { t: "Security", d: "Scanning, exposure and network compliance.", apps: ["Acunetix", "Shodan", "Titania Nipper", "Ivanti", "Synopsys", "Xygeni"] },
      { t: "Design & collaboration", d: "Prototyping, whiteboarding and remote work.", apps: ["Miro", "Sketch", "Axure", "Balsamiq", "TeamViewer", "Vyond", "iSpring"] },
      { t: "Documents & data", d: "PDF, XML and database management.", apps: ["Foxit", "PDF-XChange", "Oxygen XML", "Idera"] },
      { t: "Enterprise & industry", d: "Agile at scale, compliance and infrastructure.", apps: ["Digital.ai", "Blanco", "Docker", "SpaceGass", "Sidra Solutions"] },
    ],
    services: [
      ["Licensing", "Genuine licences and renewals across our full partner portfolio."],
      ["Product recommendations & ROI", "Clear value propositions and ROI calculations before you buy."],
      ["Integration & customization", "Seamless tool integration and customization support."],
      ["Post-sales support", "Collaboration, post-sales support and continuous improvement."],
    ],
  },
];

// ---------- Interactive stack builder ----------
export const STAGES = [
  { id: "plan", label: "Plan", at: 0.64, tools: ["Jira", "Confluence", "ClickUp", "YouTrack", "Planview", "Miro"] },
  { id: "code", label: "Code", at: 0.75, tools: ["Bitbucket", "GitLab", "IntelliJ IDEA", "PyCharm", "Rider"] },
  { id: "build", label: "Build & Test", at: 0.86, tools: ["TeamCity", "GitLab CI", "SonarQube", "TestRail"] },
  { id: "secure", label: "Secure", at: 0.14, tools: ["Burp Suite", "Tenable Nessus", "Acunetix", "SonarLint"] },
  { id: "release", label: "Release", at: 0.25, tools: ["Docker", "Kubernetes via GitLab"] },
  { id: "operate", label: "Operate", at: 0.36, tools: ["Jira Service Management", "Freshservice", "ShareGate", "Compass"] },
];
export const STARTS = [
  { id: "new", label: "New rollout", services: ["Licensing & procurement", "Implementation & configuration", "Training & onboarding"] },
  { id: "migrate", label: "Migrating", services: ["Licensing & procurement", "Migration with zero data loss", "Post-migration support"] },
  { id: "scale", label: "Scaling up", services: ["Renewals & licence optimization", "Health checks & tuning", "Ongoing support"] },
];

// ---------- Solutions Hub ----------
export const SOLUTIONS = [
  { name: "Project & Portfolio Management", stage: "Plan", c: "plan", icon: "kanban", text: "AI-driven analytics, predictive modeling and automation tools enhance decision-making, identify risks and optimize project outcomes.", tools: ["Jira", "ClickUp", "Planview", "YouTrack"] },
  { name: "Collaboration", stage: "Plan", c: "plan", icon: "users", text: "The shift to cloud-native development practices and tools enabled more flexible and scalable collaboration.", tools: ["Confluence", "Loom", "Miro", "ShareGate"] },
  { name: "Developers Corner", stage: "Build", c: "code", icon: "code", text: "Innovative DevOps solutions, built on our expertise and strategic partnerships, that drive business success.", tools: ["JetBrains IDEs", "GitLab", "Azul"] },
  { name: "Version Control", stage: "Build", c: "code", icon: "branch", text: "Seamless integration with cloud services, enhanced security and scalability for DevOps workflows.", tools: ["GitLab", "Bitbucket"] },
  { name: "CI/CD & Release Management", stage: "Build", c: "build", icon: "rocket", text: "Cloud-native CI/CD with enhanced support for AWS, Azure and Google Cloud.", tools: ["TeamCity", "GitLab CI", "Docker"] },
  { name: "Test Lifecycle Management", stage: "Build", c: "build", icon: "flask", text: "AI and machine learning enabling intelligent test case generation, predictive analytics and anomaly detection.", tools: ["TestRail", "BrowserStack", "TestMu AI"] },
  { name: "Application Security & Vulnerability Management", stage: "Secure", c: "secure", icon: "shield", text: "Advanced security tools that safeguard businesses and keep operations seamless.", tools: ["Burp Suite", "Tenable", "SonarQube", "Acunetix"] },
  { name: "Endpoint & Patch Management", stage: "Secure", c: "secure", icon: "lock", text: "Aligned to Zero Trust: continuous verification and least-privilege access.", tools: ["Ivanti", "Tenable"] },
  { name: "IT Service Management", stage: "Operate", c: "operate", icon: "headset", text: "Modern ITSM that plays a pivotal role in today's businesses.", tools: ["Jira Service Management", "Freshservice"] },
  { name: "Application Management", stage: "Operate", c: "operate", icon: "gauge", text: "AI-driven automation for predictive maintenance, intelligent scaling and automatic remediation.", tools: ["Compass", "TeamViewer"] },
];

// ---------- Why Preflex ----------
export const THREE_PS = [
  { n: "P1", c: "plan", t: "Problem Analysis", d: "Gap analysis, risk assessments and technology stack evaluation, working with your teams to find root causes, propose tailored solutions and keep improving." },
  { n: "P2", c: "release", t: "Price Precision", d: "Budget-friendly tools that deliver high value at a competitive price. Automation across our DevOps and security portfolio lowers operational costs." },
  { n: "P3", c: "operate", t: "Product Recommendations & ROI", d: "Performance guarantees, ROI calculations and clear value propositions that show the financial and operational benefit of the right solution." },
];
export const APPROACH_POINTS = [
  "Tailored product selection, emphasizing advanced security features",
  "Training sessions on DevSecOps best practices",
  "Seamless tool integration and comprehensive customization support",
  "Collaboration facilitation, post-sales support and continuous improvement",
  "Early detection and automated scans that reduce breach risk",
  "Faster workflows and CI/CD pipelines that ship software securely",
  "Threat modeling and secure coding practices that mitigate risk",
  "Automated compliance checks that aid regulatory adherence",
];

// ---------- Company ----------
export const STORY = [
  { y: "2014", c: "plan", t: "The Beginning", d: "Strategic partnerships established with industry leaders like JetBrains and Altova." },
  { y: "2016", c: "code", t: "Expanding Our Horizons", d: "Marked as a trusted industry leader by partnering with PortSwigger in cybersecurity." },
  { y: "2023", c: "build", t: "Reaching New Heights", d: "Joined forces with ClickUp, GitLab, Freshworks and SonarSource to redefine enterprise efficiency." },
  { y: "2024", c: "atlassian", t: "Scaling New Heights", d: "Officially joined the Atlassian Solutions Partner network with end-to-end licensing, implementation and migration." },
  { y: "2025", c: "secure", t: "The Year of Synergy", d: "Added ShareGate to move and Tenable to protect, becoming a national multi-pillar technology partner." },
  { y: "2026", c: "release", t: "12 Years of Mastery", d: "Massive team expansion and new specialist partners like Xygeni: the one-stop shop for DevSecOps." },
];
export const MISSION = "Constantly provide high-quality software services and solutions to customers, exceeding their expectations during delivery, and maintaining excellence in DevOps and security driven work processes.";
export const VISION = "Empower businesses of all sizes to achieve operational excellence, agility and security through our solutions, integrating cutting-edge software solutions and services.";
export const INDUSTRIES = [
  ["IT & Software", "plan"], ["Healthcare", "build"], ["FMCG", "operate"], ["Aviation", "code"], ["Global System Integrators", "release"],
  ["Banking & Financial Institutions", "atlassian"], ["Digital Tech Companies", "secure"], ["E-commerce", "plan"], ["Aerospace", "code"],
];

// ---------- Case studies & insights ----------
export const CASES = [
  { metric: "40%", unit: "investment saved", c: "plan", product: "ClickUp", industry: "Cloud services", t: "Jira to ClickUp migration for a leading cloud services company", d: "Flexible SDLC workflows, real-time collaboration and end-to-end visibility, without paying for extra plugins.", url: "https://preflexsol.com/blog/productivity-project-management/" },
  { metric: "200+", unit: "users migrated", c: "atlassian", product: "Atlassian Cloud", industry: "IT services", t: "Eldorado moves from Jira Server to Atlassian Cloud", d: "Zero business disruption, full data integrity and a cloud-ready platform delivered on time.", url: "https://www.preflexsol.com/blueprints-of-successful-cloud-atlassian-migrations" },
  { metric: "1", unit: "source of truth", c: "code", product: "Jira", industry: "IT company", t: "Migrating an IT company from ClickUp to Jira", d: "Granular permissions, audit-ready workflows and standardized processes for a maturing business.", url: "https://preflexsol.com/blog/how-we-helped-an-it-company-migrate-from-clickup-to-jira/" },
  { metric: "ITSM", unit: "from email chaos", c: "operate", product: "Jira Service Management", industry: "Fast-growing organization", t: "Turning IT support struggles into seamless service", d: "Incidents, requests and changes moved off emails and spreadsheets into one structured platform.", url: "https://preflexsol.com/blog/how-we-turned-it-struggles-into-seamless-solutions-with-jira/" },
  { metric: "ML", unit: "secure collaboration", c: "release", product: "JetBrains Datalore", industry: "FinTech", t: "A FinTech secures data science collaboration", d: "Datalore replaced VPNs and expiring credentials with secure, shared notebooks for the ML team.", url: "https://preflexsol.com/blog/development-collaboration/" },
  { metric: "AppSec", unit: "breach risk reduced", c: "secure", product: "Burp Suite Professional", industry: "Cybersecurity", t: "Defending against data breaches with Burp Suite", d: "Advanced web application security testing for a firm handling vast amounts of sensitive client data.", url: "https://preflexsol.com/blog/defending-against-data-breaches-with-burp-suites-advanced-capabilities/" },
];

export const POSTS = [
  { title: "How Preflex Solved a Financial Services Firm's Jira Chaos", cat: "Atlassian", c: "atlassian", img: "migration", date: "3 Nov 2026", excerpt: "From Excel spreadsheets to a structured, standardized Agile setup in Jira, with leadership visibility across every department.", url: "https://preflexsol.com/blog/how-preflex-solved-a-financial-services-firms-jira-chaos-technical-implementation-deep-dive/" },
  { title: "Preflex Solutions Is at Bengaluru Tech Summit 2026", cat: "Events", c: "release", img: "hero", date: "11 Nov 2026", excerpt: "Booth H2A133: what we showed, including JetBrains Air for agentic software development.", url: "https://preflexsol.com/blog/preflex-solutions-is-at-bengaluru-tech-summit-2026-heres-why-you-should-visit/" },
  { title: "Jira Health Check for a High-Volume JSM Environment", cat: "Atlassian", c: "atlassian", img: "migration", date: "19 May 2026", excerpt: "A BFSI client's storage cut from 390 GB to 5 GB within one week, with faster issues and search.", url: "https://preflexsol.com/blog/jira-health-check-services-for-a-high-volume-jsm-environment-for-our-bfsi-client/" },
  { title: "AI Doesn't Just Code Anymore. It Works.", cat: "AI", c: "plan", img: "ai", date: "15 Apr 2026", excerpt: "The GitLab Duo Agent Platform moves teams from autocomplete to agentic workflows across the SDLC.", url: "https://preflexsol.com/blog/ai-doesnt-just-code-anymore-it-works/" },
  { title: "50 Days of ClickUp 4.0! Transforming Our Client Experience", cat: "ClickUp", c: "release", img: "clickup", date: "11 Feb 2026", excerpt: "How ClickUp 4.0 helped us pitch more confidently, win clients and deliver best practices.", url: "https://preflexsol.com/blog/50-days-of-clickup-4-0-transforming-our-clientexperience/" },
  { title: "How to Centralize Manual Call Handling with JSM", cat: "Atlassian", c: "atlassian", img: "security", date: "17 Dec 2025", excerpt: "Turning phone-based support into tracked tickets with TATs, escalations and a single source of truth.", url: "https://preflexsol.com/blog/how-to-centralize-manual-call-handling-with-jira-service-managementjsm/" },
];

export const FAQS = [
  { q: "What is the JetBrains licensing model?", a: "JetBrains uses subscription licensing, with monthly and yearly subscriptions for one or more products. An All Products option covers every desktop IDE, utility and extension, and subscriptions include a perpetual fallback licence. Team tools like TeamCity, YouTrack and Hub follow their own licensing." },
  { q: "Can't I just set up ClickUp myself?", a: "You can. Most teams end up with a disorganized workspace nobody adopts. Professional setup means hitting the ground running." },
  { q: "What if we already have ClickUp but it's underutilized?", a: "That's most of our clients. We audit, restructure and train your team on what they're missing." },
  { q: "Does Preflex offer Tenable Nessus implementation in India?", a: "Yes. We provide setup, configuration, policy creation, compliance monitoring, scan optimization, user training and ongoing support." },
  { q: "How much does Tenable Nessus cost in India?", a: "It depends on the Tenable solution, licensing model, number of assets and deployment needs. Contact us for customized pricing and licensing guidance." },
  { q: "Do you support Enterprise and AI add-ons?", a: "Yes. Enterprise licensing, SSO, Brain AI, Super Agents and AI credits planning." },
  { q: "Do you work with international clients?", a: "Absolutely. India, the Middle East, Southeast Asia, Europe and North America, with timezone-aligned delivery." },
];
