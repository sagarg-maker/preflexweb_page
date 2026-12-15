# Preflex Solutions website: VS Code setup

This is the editable, standalone React source for the Preflex website v3. All copy comes from preflexsol.com: mega-menu navigation, certified products and services for every partner (Atlassian, ClickUp, Tenable, GitLab, SonarSource, PortSwigger, JetBrains, ShareGate, Freshworks, Planview and 40+ others), stack builder, Solutions Hub, Why Preflex, Our Story, industries, case studies, blog posts, FAQs and contact. It does not need ClickUp, a server API, or an API key. Case studies and blog cards link to the live Preflex blog.

## 1. Install the one prerequisite

Install a supported **Node.js LTS version, 22 or newer**, from <https://nodejs.org/>. It includes npm. Close and reopen VS Code after installation so the terminal picks up Node. In **Terminal > New Terminal**, check:

```sh
node -v
npm -v
```

If Windows PowerShell blocks `npm.ps1`, choose **Command Prompt** in the VS Code terminal dropdown, then rerun the same commands. No need to change your security policy.

## 2. Open the project folder

Extract the ZIP. In VS Code choose **File > Open Folder** and select `preflex-website`, the folder that contains `package.json` and `index.html`. Don't open just the ZIP or the `src` folder. All the code and the image files are already in their correct locations. If you're recreating the folder manually, copy each file from the ZIP to the same relative path shown below. Keep filenames and capitalization unchanged.

## 3. Run it locally

In the VS Code terminal, run:

```sh
npm install
npm run dev
```

`npm install` downloads the dependencies and creates `package-lock.json`. Keep that lockfile with your project. Open **http://127.0.0.1:5173** in a current Chrome, Edge, Firefox, or Safari. Leave the terminal running while you edit. Save your changes; the page can reload automatically. Stop the local server with `Ctrl+C`. Next session, just run `npm run dev` again. If the port is taken, stop the other server or use the URL the terminal prints.

## 4. Know what goes where

```text
preflex-website/
├── index.html                Browser title, SEO description, font links and React mount
├── package.json              npm commands and dependency versions
├── .gitignore                Excludes generated directories from Git
├── LICENSE-tailwind.txt      License for the generated CSS utilities
├── README.md                 This guide
├── scripts/
│   └── site.mjs              Development server, production build and local preview
└── src/
    ├── main.jsx              Mounts React and imports all three stylesheets
    ├── App.jsx               Page sections, animations and CTAs
    ├── Nav.jsx               Top navigation, dropdown mega menus and mobile menu
    ├── ui.jsx                Shared helpers: colors, buttons, headings, scroll reveal
    ├── StackLoop.jsx         Interactive DevSecOps loop, quote summary and email link
    ├── data.js               All website copy: partners, products, services, story, cases, posts, FAQ, contact
    ├── theme.css             Palette, typography and animation keyframes
    ├── utilities.css         Precompiled layout utilities from the v2 design
    ├── site.css              Editable visual rules: gradients, glass, hover and layout
    └── assets/
        ├── L1.webp           Preflex logo
        ├── hero.webp         Animated hero background artwork
        ├── cover-ai.webp     AI article cover
        ├── cover-clickup.webp ClickUp article cover
        ├── cover-migration.webp Migration cover
        └── cover-security.webp Security cover
```

You'll also see `node_modules/` after installing, `.dev/` while developing, and `dist/` after building. Don't edit those directories. Edit the source files above.

| What to change | Where to edit |
|---|---|
| Headline, hero copy, section order, CTA labels | `src/App.jsx`: look for `Hero`, `Catalog`, `Insights`, and `export default function App` |
| Dropdown menu items and labels | `src/Nav.jsx`: `MENUS`, `COMPANY`, `RESOURCES` |
| Any partner's products, apps or services (Atlassian, JetBrains, etc.) | `src/data.js`: find the partner in `VENDORS` and edit its `groups` (products) or `services` |
| Sales email, phone numbers, address | `src/data.js`: the constants at the top |
| Stack stages, suggested products and starting points | `src/data.js`: `STAGES` and `STARTS`; layout and email logic are in `src/StackLoop.jsx` |
| Blog posts and case studies | `src/data.js`: `POSTS` and `CASES` (each has a `url`) |
| Company story, mission, vision, industries | `src/data.js`: `STORY`, `MISSION`, `VISION`, `INDUSTRIES` |
| Main colors, accent colors, font stack, animation timing | `src/theme.css` |
| Gradients, glass, hover effects and new CSS classes | `src/site.css`. Add a class here and use its name in JSX. New Tailwind utility names won't automatically compile, since `utilities.css` is supplied precompiled. |
| Logo or hero artwork | Replace the corresponding WebP in `src/assets/`, or update its import in `src/App.jsx`. |

For your first edit, open `src/data.js`, find the `jetbrains` entry in `VENDORS`, add or change an app name in `groups`, save, and check Products → JetBrains. Once that works, try changing a headline in `src/App.jsx`.

## 5. Verify it before hosting

- Open each dropdown (Company, Products, Services, Solutions Hub, Resources) and click a few items. Products and Services should jump to the catalog with the right partner selected.
- In **Build your stack**, select a stage, choose **Migrating**, and open the quote email. Confirm it contains the selected stages, tools and services. It opens an email draft; it does not send a message or store a lead.
- Switch service tabs, change Solutions filters, open an FAQ and try the two published article links.
- In browser DevTools, test at ~390 px and on a real phone. Verify the mobile menu and that important controls are usable by touch and keyboard.
- Confirm current offerings, partner designations, licensing eligibility, phone numbers and delivery timelines with the Preflex team. Review the prototype copy before using it as a public promise.
- This is a static front end. The call/consultation links that use email do not reserve time; switch to your real booking link if you want that behavior. A CRM, form backend, analytics, and a blog CMS are not included. Preserve or redirect old URLs such as your current blog and solutions pages when replacing the live site.

## 6. Build for hosting

```sh
npm run build
npm run preview
```

Preview normally opens at **http://127.0.0.1:4173**. After checking it, publish the **contents of `dist/`** as your static site. The host needs `index.html`, `site.css`, and `site.js` together, not the `src/` directory or `node_modules/`. Test on a staging address first. Rebuild after any source edit. The imagery ships with the site; the two Google Fonts load from Google when available and fall back to system fonts otherwise.

## If something doesn't work

- **`node` or `npm` not recognized:** install Node.js, then restart VS Code.
- **`package.json` not found:** reopen the `preflex-website` folder in VS Code and start a new terminal.
- **`npm install` fails:** check internet access and your company npm registry/proxy settings; see the first error in the terminal. Don't delete the project's source code.
- **Blank page:** use the local URL printed by `npm run dev`, not the source `index.html` opened directly. That source file points at bundled JavaScript/CSS produced by the build.
- **The quote button does nothing:** configure an email handler or use the sales email in the footer. If no stages are selected, the quote link is intentionally inactive.
