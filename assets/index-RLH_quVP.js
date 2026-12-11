import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";import{A as n,D as r,E as i,M as a,N as o,O as s,S as c,T as l,_ as u,a as d,b as f,c as p,d as m,f as h,g,h as _,i as v,j as y,k as b,l as x,m as S,n as C,o as w,p as T,r as E,s as D,t as ee,u as O,v as k,w as te,x as A,y as j}from"./vendor-CbdUow1C.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ne=e(a(),1),M=e(o(),1),N=te();function re(){let[e,t]=(0,M.useState)(()=>localStorage.getItem(`theme`)===`dark`);return(0,M.useEffect)(()=>{let e=localStorage.getItem(`theme`),t=window.matchMedia(`(prefers-color-scheme: dark)`).matches,n=e?e===`dark`:t;document.documentElement.classList.toggle(`dark`,n)},[]),(0,N.jsx)(`button`,{type:`button`,onClick:()=>{let n=!e;t(n),document.documentElement.classList.toggle(`dark`,n),localStorage.setItem(`theme`,n?`dark`:`light`)},"aria-label":e?`Switch to light mode`:`Switch to dark mode`,title:e?`Switch to light mode`:`Switch to dark mode`,className:`flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary shadow-sm transition-all duration-300 hover:scale-105 hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background`,children:e?(0,N.jsxs)(`svg`,{className:`h-6 w-6`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,N.jsx)(`path`,{d:`M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z`,fill:`currentColor`}),(0,N.jsx)(`circle`,{cx:`17.5`,cy:`5.5`,r:`1`,fill:`currentColor`,opacity:`.45`}),(0,N.jsx)(`circle`,{cx:`20`,cy:`9`,r:`.7`,fill:`currentColor`,opacity:`.45`})]}):(0,N.jsxs)(`svg`,{className:`h-6 w-6`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,N.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42`,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.8`})]})})}function P(){let[e,t]=(0,M.useState)(!1),[r,a]=(0,M.useState)(`home`),[o,s]=(0,M.useState)(!1),c=b(),l=n();(0,M.useEffect)(()=>{let e=()=>{if(s(window.scrollY>20),c.pathname!==`/`)return;let e=[`home`,`about`,`skills`,`github`,`projects`,`contact`],t=window.scrollY+140;for(let n of e){let e=document.getElementById(n);e&&e.offsetTop<=t&&e.offsetTop+e.offsetHeight>t&&a(n)}};return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[c.pathname]),(0,M.useEffect)(()=>{if(c.pathname===`/`&&c.hash){let e=c.hash.replace(`#`,``),t=document.getElementById(e);t&&setTimeout(()=>{t.scrollIntoView({behavior:`smooth`})},120)}},[c]);let u=e=>{if(t(!1),e===`home`)a(`home`),c.pathname===`/`?window.scrollTo({top:0,behavior:`smooth`}):l(`/`);else if(c.pathname===`/`){let t=document.getElementById(e);t&&(t.scrollIntoView({behavior:`smooth`}),a(e))}else l(`/#${e}`)},d=()=>{window.dispatchEvent(new KeyboardEvent(`keydown`,{key:`k`,ctrlKey:!0,bubbles:!0}))},f=[`home`,`about`,`skills`,`projects`,`contact`];return(0,N.jsxs)(`header`,{className:`fixed top-2 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none`,children:[(0,N.jsxs)(`nav`,{className:`pointer-events-auto w-full max-w-5xl rounded-2xl sm:rounded-full border transition-all duration-300 px-3.5 py-2 sm:px-6 sm:py-3 flex items-center justify-between shadow-md ${o?`border-primary/20 bg-background/85 shadow-primary/5 backdrop-blur-xl`:`border-slate-200/60 dark:border-white/10 bg-background/70 backdrop-blur-md`}`,children:[(0,N.jsxs)(i,{to:`/`,onClick:()=>{window.scrollTo({top:0,behavior:`smooth`}),a(`home`)},className:`group flex items-center gap-2 cursor-pointer text-base sm:text-lg font-bold tracking-tight shrink-0`,children:[(0,N.jsxs)(`span`,{className:`relative flex h-2 w-2`,children:[(0,N.jsx)(`span`,{className:`animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75`}),(0,N.jsx)(`span`,{className:`relative inline-flex rounded-full h-2 w-2 bg-emerald-500`})]}),(0,N.jsx)(`span`,{className:`bg-gradient-to-r from-primary via-blue-600 to-secondary bg-clip-text text-transparent`,children:`Rohit Bhardwaj`})]}),(0,N.jsxs)(`div`,{className:`hidden lg:flex items-center gap-1.5 rounded-full bg-slate-100/70 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 p-1 backdrop-blur-sm`,children:[f.map(e=>{let t=c.pathname===`/`&&r===e;return(0,N.jsx)(`button`,{type:`button`,onClick:()=>u(e),className:`relative px-4 py-1.5 text-sm font-medium capitalize rounded-full transition-all duration-200 ${t?`bg-primary text-white shadow-sm shadow-primary/40`:`text-text/75 hover:text-text hover:bg-black/5 dark:hover:bg-white/10`}`,children:e},e)}),(0,N.jsx)(i,{to:`/blog`,onClick:()=>t(!1),className:`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${c.pathname.startsWith(`/blog`)?`bg-primary text-white shadow-sm shadow-primary/40`:`text-text/75 hover:text-text hover:bg-black/5 dark:hover:bg-white/10`}`,children:`Blog`})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-2 shrink-0`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:d,className:`flex items-center gap-1.5 rounded-full border border-slate-200/70 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 px-2.5 py-1 text-xs text-text/70 hover:border-primary/40 hover:text-primary transition`,title:`Search or jump to (Ctrl+K)`,children:[(0,N.jsxs)(`svg`,{className:`h-3.5 w-3.5 shrink-0`,fill:`none`,stroke:`currentColor`,viewBox:`0 0 24 24`,children:[(0,N.jsx)(`circle`,{cx:`11`,cy:`11`,r:`8`,strokeWidth:`2`}),(0,N.jsx)(`path`,{d:`M21 21l-4.35-4.35`,strokeWidth:`2`,strokeLinecap:`round`})]}),(0,N.jsx)(`span`,{className:`font-mono text-[10px] hidden sm:inline-block`,children:`Ctrl K`})]}),(0,N.jsx)(`div`,{className:`p-0.5 rounded-full border border-slate-200/60 dark:border-white/10 bg-slate-100/50 dark:bg-white/5 scale-90 sm:scale-100`,children:(0,N.jsx)(re,{})}),(0,N.jsx)(`button`,{type:`button`,"aria-label":e?`Close menu`:`Open menu`,className:`lg:hidden rounded-full p-1.5 text-text/80 hover:text-primary hover:bg-primary/10 border border-slate-200/50 dark:border-white/10 transition-colors`,onClick:()=>t(!e),children:(0,N.jsx)(`svg`,{className:`h-5 w-5`,fill:`none`,stroke:`currentColor`,viewBox:`0 0 24 24`,children:(0,N.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:2,d:e?`M6 18L18 6M6 6l12 12`:`M4 6h16M4 12h16M4 18h16`})})})]})]}),e&&(0,N.jsx)(`div`,{className:`pointer-events-auto fixed inset-x-3 top-16 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-background/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden`,children:(0,N.jsxs)(`ul`,{className:`flex flex-col space-y-1.5`,children:[f.map(e=>(0,N.jsx)(`li`,{children:(0,N.jsx)(`button`,{type:`button`,onClick:()=>u(e),className:`w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium capitalize transition-all ${c.pathname===`/`&&r===e?`bg-primary text-white shadow-sm`:`text-text/80 hover:bg-primary/10`}`,children:e})},e)),(0,N.jsx)(`li`,{children:(0,N.jsx)(i,{to:`/blog`,onClick:()=>t(!1),className:`block w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium transition-all ${c.pathname.startsWith(`/blog`)?`bg-primary text-white shadow-sm`:`text-text/80 hover:bg-primary/10`}`,children:`Blog`})})]})})]})}var F=`/rohit-bhardwaj-portfolio/assets/hero-CLDdwZDr.png`,I={badge:`Hello, I am`,firstName:`Rohit`,lastName:`Bhardwaj`,roles:[`Frontend Developer`,`QA Automation Engineer`,`SDET Enthusiast`,`Test Architect`],description:`I build responsive, high-performance web applications with React, TypeScript, and TailwindCSS, backed by resilient Playwright & Selenium end-to-end testing architectures.`,primaryCta:{text:`View my work`,link:`#projects`},resume:{text:`Download resume`,fileName:`Rohit Kumar - Resume.pdf`,link:`/rohit-bhardwaj-portfolio/Rohit%20Kumar%20-%20Resume.pdf`},socialLinks:[{label:`GitHub`,url:`https://github.com/rkb-sdet`},{label:`LinkedIn`,url:`https://www.linkedin.com/in/rkb-sdet/`}],avatar:`/rohit-bhardwaj-portfolio/rohit-bhardwaj.jpg`,status:`Available for roles & projects`},L={badge:`Behind the work`,title:`About me`,summary:`Automation Test Engineer with 6+ years of hands-on experience building reliable test frameworks, improving product quality, and accelerating delivery across e-commerce and enterprise applications.`,cards:[{index:`01`,title:`Education & Technical Base`,icon:`🎓`,accentColor:`primary`,items:[{tag:`Dr. APJ Abdul Kalam Technical University, Lucknow`,heading:`Master of Computer Applications (MCA)`,text:`Graduated with a strong foundation in software development, algorithms, and database management, equipping me with the skills to design and implement robust applications.`},{tag:`Chattarpati Shahu Ji Maharaj University, Kanpur`,heading:`Bachelor of Computer Applications (BCA)`,text:`Completed undergraduate studies with a focus on programming, data structures, and software engineering principles, laying the groundwork for a career in technology and quality assurance.`}]},{index:`02`,title:`Professional Focus`,icon:`💼`,accentColor:`secondary`,items:[{tag:`Global Logic Pvt. Ltd. (Feb 2021 - Oct 2025)`,heading:`QA Engineer`,text:`Designing and maintaining scalable automation frameworks with Selenium Java, Playwright TypeScript, POM, and hybrid testing strategies to improve release confidence and reduce regressions.`},{tag:`Tata Consultancy Services (TCS) (Oct 2025 - Present)`,heading:`Automation Test Engineer`,text:`Driving functional, regression, and cross-environment validation across web applications while integrating tests with Playwright with TypeScript, Azure DevOps, Docker, and defect lifecycle processes in Agile teams.`}]}]},R={badge:`Capabilities & Toolkit`,title:`Tech Stack & Skills`,description:`A comprehensive snapshot of technologies, automation frameworks, and developer tools I work with daily.`,categories:[{category:`Frontend Engineering`,description:`Building accessible, high-performance UI systems and modern web applications.`,skills:[{name:`React`,level:`Advanced`,icon:`⚛️`},{name:`TypeScript`,level:`Advanced`,icon:`📘`},{name:`Tailwind CSS`,level:`Advanced`,icon:`🎨`},{name:`Zustand`,level:`Advanced`,icon:`🐻`},{name:`HTML5 / Semantic UI`,level:`Advanced`,icon:`🌐`},{name:`CSS3 / Responsive Design`,level:`Advanced`,icon:`📐`}]},{category:`QA & Automation`,description:`End-to-end test automation, API validation, and quality engineering pipelines.`,skills:[{name:`Playwright`,level:`Advanced`,icon:`🎭`},{name:`Selenium WebDriver`,level:`Proficient`,icon:`⚡`},{name:`Cypress`,level:`Proficient`,icon:`🌲`},{name:`Jest / Vitest`,level:`Proficient`,icon:`🧪`},{name:`Core Java OOPs`,level:`Advanced`,icon:`☕`},{name:`POM Frameworks`,level:`Advanced`,icon:`🏗️`}]},{category:`Manual QA & Database`,description:`Test planning, defect tracking, exploratory QA, and relational database validation.`,skills:[{name:`Manual Testing & RTM`,level:`Advanced`,icon:`📋`},{name:`SQL / Queries`,level:`Advanced`,icon:`🗄️`},{name:`Supabase / PostgreSQL`,level:`Proficient`,icon:`⚡`},{name:`Jira / Bug Lifecycle`,level:`Advanced`,icon:`🐞`},{name:`TestRail`,level:`Proficient`,icon:`📑`},{name:`ETL / Data Integrity`,level:`Proficient`,icon:`📊`}]},{category:`Backend & Dev Tools`,description:`API development, testing workflows, source control, and CI/CD integration.`,skills:[{name:`REST APIs`,level:`Advanced`,icon:`🔌`},{name:`Postman / Newman`,level:`Advanced`,icon:`🚀`},{name:`Git & GitHub`,level:`Advanced`,icon:`🐙`},{name:`Node.js`,level:`Proficient`,icon:`🟢`},{name:`GitHub Actions / CI`,level:`Proficient`,icon:`⚙️`},{name:`Vite`,level:`Advanced`,icon:`⚡`}]}]},z=[{slug:`ovenglow-playwright-automation`,featured:!0,number:`01`,title:`OvenGlow Bakery — E2E Playwright Automation Suite`,category:`Automation Testing`,summary:`Enterprise-grade End-to-End test automation framework built in TypeScript and Playwright for the OvenGlow Bakery platform, achieving 100% pass rate across 25+ test suites with GitHub Actions CI/CD integration.`,description:`Comprehensive SDET automation architecture featuring Page Object Model (POM), custom dependency injection fixtures, network failure simulation via route interception, PostgreSQL RLS security verification, and automated HTML reporting pipelines.`,technologies:[`TypeScript`,`Playwright`,`Page Object Model`,`GitHub Actions`,`Allure / HTML Reports`,`PostgreSQL RLS`],image:`https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet/ovenglow-playwright-automation`,liveUrl:`https://github.com/rkb-sdet/ovenglow-playwright-automation`,features:[`100% pass rate across 25+ comprehensive E2E test scenarios covering catalog, cart math, and express checkout`,`Modular Page Object Model (POM) architecture with custom isolation fixtures to eliminate test flakiness`,`Network resilience and chaos engineering simulations (500 Internal Server Error interception via page.route)`,`Strict PostgreSQL Row Level Security (RLS) data validation and kitchen staff operations workflow testing`,`Automated CI/CD quality gates via GitHub Actions with parallel test execution and HTML report artifacts`],challenge:`Eliminating test flakiness caused by asynchronous DOM updates, real-time Supabase state changes, and validating complex network failure and security boundaries without disrupting live environments.`,solution:`Engineered web-first assertions, smart auto-waiting locators, custom dependency injection fixtures, and controlled route mocking to ensure lightning-fast and deterministic execution.`},{slug:`ovenglow-artisan-bakery`,featured:!0,number:`02`,title:`OvenGlow — 24x7 Artisan Patisserie & Kitchen Dispatch`,category:`Full Stack`,summary:`A full-stack, enterprise-grade midnight bakery e-commerce platform with real-time WebSocket order tracking, Supabase Auth, and an authenticated staff kitchen dispatch console.`,description:`Engineered with React 18, TypeScript, TailwindCSS, and Zustand, backed by a Supabase PostgreSQL database with Row Level Security (RLS). Features instant 30-min express checkout, live delivery status simulations, dynamic search/filter, and a real-time staff operations dashboard.`,technologies:[`React`,`TypeScript`,`Tailwind CSS`,`Zustand`,`Supabase`,`PostgreSQL`,`Row Level Security`,`WebSockets`,`Vercel`],image:`https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet/ovenglow-bakery`,liveUrl:`https://ovenglow-bakery.vercel.app`,features:[`Dynamic catalog with client-side instant search, category filtering & eggless toggles`,`Express checkout with address capture and live Supabase PostgreSQL insertion`,`Interactive 4-stage delivery tracker modal with animated real-time progress`,`Protected Kitchen Staff Console with Supabase Auth session & status dispatch transitions`,`Real-time WebSocket subscriptions auto-reflecting new orders without manual reload`],challenge:`Enforcing strict database security preventing anonymous public users from viewing or manipulating order records, while simultaneously allowing unauthenticated checkouts and granting instant live updates to kitchen staff.`,solution:`Architected PostgreSQL Row Level Security (RLS) granting anonymous clients INSERT-only privileges and restricting SELECT/UPDATE operations to authenticated staff sessions, paired with Supabase Realtime replication channels for instant WebSocket sync.`},{slug:`classic-developer-portfolio`,featured:!1,number:`03`,title:`Classic Developer Portfolio`,category:`Frontend`,summary:`Original personal portfolio website showcasing early projects, core technical skills, and professional journey.`,description:`A clean, responsive static developer portfolio hosted on GitHub Pages, featuring structured project showcases, contact links, and core capability highlights.`,technologies:[`HTML5`,`CSS3`,`JavaScript`,`GitHub Pages`],image:`https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet/rkb-sdet`,liveUrl:`https://rkb-sdet.github.io/rkb-sdet/`,features:[`Responsive layout optimized for various screen sizes and viewports`,`Clean section-based architecture for professional background and technical skills`,`Direct deployment integration via GitHub Pages`],challenge:`Structuring a clean and lightweight personal landing page from scratch without heavy UI frameworks.`,solution:`Utilized semantic HTML structures paired with modular CSS styling and lightweight JavaScript for smooth section transitions.`},{slug:`playwright-e2e-automation-framework`,featured:!0,number:`04`,title:`Playwright E2E Automation Framework`,category:`Automation Testing`,summary:`Enterprise Page Object Model (POM) automation suite built with Playwright and TypeScript with cross-browser matrix execution and CI reporting.`,description:`Comprehensive automated testing architecture covering end-to-end user journeys, session storage manipulation, parallel worker runs, and visual traces.`,technologies:[`Playwright`,`TypeScript`,`GitHub Actions`,`Allure Reporting`],image:`https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet/Playwright_TypeScript`,liveUrl:`https://github.com/rkb-sdet/Playwright_TypeScript`,features:[`Page Object Model (POM) architectural design`,`Multi-browser parallel runs across Chromium, Firefox, WebKit`,`Automatic video recording and trace capture on failure`,`CI/CD workflow automation via GitHub Actions`],challenge:`Flaky test failures caused by dynamic DOM hydration and variable backend response times.`,solution:`Implemented strict web-first assertions, smart auto-waiting locators, and custom isolation fixtures.`},{slug:`selenium-csharp-automation`,featured:!0,number:`05`,title:`Selenium C# Test Automation Suite`,category:`Automation Testing`,summary:`Robust automated functional verification pipeline developed in C# with Selenium WebDriver and NUnit test harness.`,description:`Complete test suite exercising web application workflows, parameterized testing, explicit wait architectures, and data-driven fixtures.`,technologies:[`C#`,`.NET`,`Selenium WebDriver`,`NUnit`],image:`https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet/Selenium_CSharp`,liveUrl:`https://github.com/rkb-sdet/Selenium_CSharp`,features:[`Fluent explicit wait strategies to eliminate sleep statements`,`Data-driven testing via external parameters`,`Reusable component-level driver utilities`,`HTML execution reports with pass/fail metrics`],challenge:`Handling dynamic AJAX elements and asynchronous DOM repaints consistently across test executions.`,solution:`Abstracted standard driver operations into a helper layer utilizing WebDriverWait with custom ExpectedConditions.`},{slug:`ecommerce-qa-test-strategy`,featured:!0,number:`06`,title:`E-Commerce Test Strategy & Bug Lifecycle`,category:`Manual Testing`,summary:`End-to-end manual QA documentation including test scenarios, boundary value analysis, equivalence partitioning, and Jira bug tracking.`,description:`Structured QA methodology covering complete shopping, discount engine, cart persistence, and checkout edge cases with full requirement traceability.`,technologies:[`Jira`,`TestRail`,`Postman`,`Defect Management`],image:`https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet`,liveUrl:`https://github.com/rkb-sdet`,features:[`Requirements Traceability Matrix (RTM) bridging specs to tests`,`Severity vs Priority classified defect reports in Jira`,`Cross-browser and mobile responsive test verification`,`Session-based exploratory testing log sheets`],challenge:`Ensuring comprehensive coverage of multi-condition promotional vouchers and edge cases in checkout flows.`,solution:`Designed Decision Table Testing and Boundary Value Analysis matrices targeting maximum coverage with minimal redundancy.`},{slug:`sql-data-integrity-suite`,featured:!1,number:`07`,title:`SQL Data Integrity & ETL Validation`,category:`SQL & Database`,summary:`Complex SQL verification queries, schema constraint validation, and transaction ACID compliance checks for relational databases.`,description:`Database testing repository covering complex joins, subqueries, grouping aggregations, and data validation routines between application and database tiers.`,technologies:[`PostgreSQL`,`MySQL`,`DBeaver`,`SQL`],image:`https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=85`,githubUrl:`https://github.com/rkb-sdet`,liveUrl:`https://github.com/rkb-sdet`,features:[`Referential integrity and foreign key constraint validations`,`Automated record reconciliation between staging and prod schemas`,`Optimized indexing and execution plan performance checks`,`Data migration parity scripts`],challenge:`Validating high-volume database transactions without degrading table lock performance during test execution.`,solution:`Authored non-blocking read queries with isolation levels tailored to staging verification environments.`}],ie={badge:`Credentials`,title:`Certifications`,description:`A few milestones that reflect my ongoing investment in the craft.`,items:[{title:`Responsive Web Design`,issuer:`freeCodeCamp`,year:`2026`,href:`https://www.freecodecamp.org/certification/rohit-bhardwaj/responsive-web-design`},{title:`JavaScript Algorithms and Data Structures`,issuer:`freeCodeCamp`,year:`2026`,href:`https://www.freecodecamp.org/certification/rohit-bhardwaj/javascript-algorithms-and-data-structures-v8`}]},B={badge:`Let's Connect`,title:`Get in Touch`,description:`Have a project in mind, an SDET / Frontend opportunity, or just want to discuss quality architecture? Feel free to reach out.`,accessKey:`504e3029-17ec-41da-966f-e4984f7ce413`,socialLinks:[{label:`GitHub`,url:`https://github.com/rkb-sdet`},{label:`LinkedIn`,url:`https://www.linkedin.com/in/rkb-sdet/`},{label:`Email`,url:`rohitkrbhardwaj09@gmail.com`}]},ae={badge:`Open Source & Code`,title:`GitHub Activity & Projects`,description:`Live snapshot of my open-source repositories, test frameworks, and code contributions directly from GitHub.`,username:`rkb-sdet`};function V(){let{badge:e,firstName:t,lastName:n,roles:r,description:i,primaryCta:a,resume:o,socialLinks:s,avatar:c,status:l}=I,[u,d]=(0,M.useState)(0),[f,p]=(0,M.useState)(``);(0,M.useEffect)(()=>{let e=0,t=!1,n,i=()=>{let a=r[u],o=t?a.slice(0,e-1):a.slice(0,e+1);p(o),e+=t?-1:1,!t&&e>a.length?(t=!0,n=window.setTimeout(i,1400)):t&&e===0?(t=!1,d(e=>(e+1)%r.length),n=window.setTimeout(i,350)):n=window.setTimeout(i,t?55:90)};return n=window.setTimeout(i,250),()=>window.clearTimeout(n)},[u,r]);let m=(e,t)=>{e.preventDefault();let n=t.replace(`#`,``),r=document.getElementById(n);r&&r.scrollIntoView({behavior:`smooth`})};return(0,N.jsxs)(`section`,{id:`home`,className:`relative flex min-h-screen items-center overflow-hidden bg-transparent px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:py-28 text-text`,children:[(0,N.jsx)(`div`,{className:`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.12),transparent_32%),radial-gradient(circle_at_85%_75%,rgba(147,51,234,0.1),transparent_28%)]`}),(0,N.jsxs)(`div`,{className:`relative mx-auto grid w-full max-w-6xl items-center gap-10 xl:grid-cols-[1.1fr_0.9fr] xl:gap-16`,children:[(0,N.jsxs)(`div`,{className:`order-last mx-auto max-w-2xl text-center xl:order-first xl:mx-0 xl:text-left`,children:[(0,N.jsxs)(`p`,{className:`mb-5 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-accent`,children:[(0,N.jsx)(`span`,{className:`h-px w-10 bg-accent`}),e]}),(0,N.jsxs)(`h1`,{className:`text-5xl font-black leading-[1.05] tracking-tight text-primary sm:text-7xl`,children:[t,(0,N.jsx)(`span`,{className:`block text-secondary`,children:n})]}),(0,N.jsxs)(`p`,{className:`mt-6 min-h-[2.25rem] text-2xl font-semibold text-text sm:min-h-[2.75rem] sm:text-3xl`,"aria-live":`polite`,"aria-label":`Role: ${r[u]}`,children:[(0,N.jsx)(`span`,{children:f}),(0,N.jsx)(`span`,{className:`ml-1 inline-block h-7 w-0.5 animate-pulse bg-accent align-middle sm:h-8`,"aria-hidden":`true`})]}),(0,N.jsx)(`p`,{className:`mt-5 max-w-xl text-lg leading-8 text-text/70`,children:i}),(0,N.jsxs)(`div`,{className:`mx-auto mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:gap-4 xl:mx-0`,children:[(0,N.jsxs)(`a`,{href:a.link,onClick:e=>m(e,a.link),className:`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white shadow-lg shadow-primary/20 transition duration-200 hover:-translate-y-1 hover:bg-secondary`,children:[a.text,(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),(0,N.jsxs)(`a`,{href:o.link,download:o.fileName,className:`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-primary/30 px-5 py-3 font-semibold text-primary transition duration-200 hover:-translate-y-1 hover:bg-primary/10`,children:[o.text,(0,N.jsx)(`svg`,{className:`h-4 w-4`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:(0,N.jsx)(`path`,{d:`M12 3v12m0 0 4-4m-4 4-4-4M5 21h14`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`})})]})]}),(0,N.jsxs)(`div`,{className:`mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-text/60 xl:justify-start`,children:[(0,N.jsx)(`span`,{children:`Find me online`}),s.map(e=>(0,N.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`text-primary transition hover:text-secondary`,children:e.label},e.label))]})]}),(0,N.jsxs)(`div`,{className:`order-first relative mx-auto w-full max-w-sm sm:max-w-md xl:order-last`,children:[(0,N.jsx)(`div`,{className:`absolute -inset-4 sm:-inset-5 rounded-[2.2rem] border border-primary/15 bg-primary/5 rotate-6 blur-[1px]`}),(0,N.jsx)(`div`,{className:`absolute -inset-4 sm:-inset-5 rounded-[2.2rem] border border-secondary/15 bg-secondary/5 -rotate-6 blur-[1px]`}),(0,N.jsx)(`div`,{className:`relative overflow-hidden rounded-[2rem] border border-slate-200/60 dark:border-white/10 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-md`,children:(0,N.jsxs)(`div`,{className:`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-slate-800`,children:[(0,N.jsx)(`img`,{src:c,alt:`${t} ${n}`,className:`h-full w-full object-cover object-[center_32%]`}),(0,N.jsx)(`div`,{className:`absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent`}),(0,N.jsx)(`img`,{src:F,alt:``,className:`pointer-events-none absolute -bottom-8 -right-10 w-48 opacity-25`})]})}),(0,N.jsxs)(`div`,{className:`relative mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-background/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm backdrop-blur-md`,children:[(0,N.jsx)(`span`,{className:`h-2 w-2 animate-pulse rounded-full bg-emerald-500`}),l]})]})]})]})}function H(){let{badge:e,title:t,summary:n,cards:r}=L;return(0,N.jsx)(`section`,{id:`about`,className:`scroll-mt-20 min-h-screen bg-transparent px-6 py-24 text-text`,children:(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsxs)(`div`,{className:`mb-14 max-w-2xl`,children:[(0,N.jsx)(`p`,{className:`mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:e}),(0,N.jsx)(`h2`,{className:`text-4xl font-bold tracking-tight text-primary sm:text-5xl`,children:t}),(0,N.jsx)(`p`,{className:`mt-5 text-lg leading-8 text-text/75`,children:n})]}),(0,N.jsx)(`div`,{className:`grid gap-10 lg:grid-cols-2`,children:r.map(e=>(0,N.jsxs)(`div`,{className:`rounded-2xl border p-6 shadow-sm backdrop-blur-sm sm:p-8 ${e.accentColor===`primary`?`border-primary/15 bg-primary/5`:`border-secondary/15 bg-secondary/5`}`,children:[(0,N.jsxs)(`div`,{className:`mb-8 flex items-center gap-4`,children:[(0,N.jsx)(`span`,{className:`flex h-12 w-12 items-center justify-center rounded-full text-xl text-white shadow-sm ${e.accentColor===`primary`?`bg-primary`:`bg-secondary`}`,children:e.icon}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`p`,{className:`text-sm font-semibold uppercase tracking-[0.18em] text-accent`,children:e.index}),(0,N.jsx)(`h3`,{className:`text-2xl font-bold text-secondary`,children:e.title})]})]}),(0,N.jsx)(`div`,{className:`space-y-8 border-l-2 pl-6 ${e.accentColor===`primary`?`border-primary/25`:`border-secondary/25`}`,children:e.items.map(t=>(0,N.jsxs)(`div`,{className:`relative`,children:[(0,N.jsx)(`span`,{className:`absolute -left-[1.95rem] top-1 h-3 w-3 rounded-full ring-4 ring-background ${e.accentColor===`primary`?`bg-primary`:`bg-secondary`}`}),(0,N.jsx)(`p`,{className:`text-sm font-medium text-accent`,children:t.tag}),(0,N.jsx)(`h4`,{className:`mt-1 text-xl font-semibold text-text`,children:t.heading}),(0,N.jsx)(`p`,{className:`mt-2 leading-7 text-text/70`,children:t.text})]},t.heading))})]},e.index))})]})})}function U({project:e,onClose:t}){return(0,M.useEffect)(()=>{let n=e=>{e.key===`Escape`&&t()};return e&&(document.body.style.overflow=`hidden`,window.addEventListener(`keydown`,n)),()=>{document.body.style.overflow=`unset`,window.removeEventListener(`keydown`,n)}},[e,t]),e?(0,N.jsxs)(`div`,{className:`fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 overflow-y-auto`,children:[(0,N.jsx)(`div`,{onClick:t,className:`fixed inset-0 bg-black/65 backdrop-blur-md transition-opacity`}),(0,N.jsxs)(`div`,{className:`relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200/70 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200 my-auto`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:t,className:`absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 text-text/70 transition-all hover:scale-110 hover:text-text`,"aria-label":`Close modal`,children:`✕`}),(0,N.jsxs)(`div`,{className:`max-h-[85vh] overflow-y-auto p-6 sm:p-8`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,N.jsx)(`span`,{className:`rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary border border-primary/20`,children:e.category}),(0,N.jsxs)(`span`,{className:`text-xs text-text/50 font-mono`,children:[`#`,e.number]})]}),(0,N.jsx)(`h2`,{className:`mt-3 text-2xl sm:text-3xl font-black tracking-tight text-text`,children:e.title}),(0,N.jsx)(`p`,{className:`mt-3 text-sm sm:text-base leading-relaxed text-text/80`,children:e.description}),(0,N.jsx)(`div`,{className:`mt-6 overflow-hidden rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100 dark:bg-white/5`,children:(0,N.jsx)(`img`,{src:e.image,alt:e.title,className:`w-full aspect-video object-cover transition-transform duration-500 hover:scale-105`})}),(0,N.jsxs)(`div`,{className:`mt-6 grid gap-4 sm:grid-cols-2`,children:[(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] p-4`,children:[(0,N.jsx)(`h4`,{className:`text-xs font-bold uppercase tracking-wider text-accent`,children:`The Challenge`}),(0,N.jsx)(`p`,{className:`mt-2 text-xs sm:text-sm text-text/70 leading-relaxed`,children:e.challenge})]}),(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] p-4`,children:[(0,N.jsx)(`h4`,{className:`text-xs font-bold uppercase tracking-wider text-emerald-500`,children:`The Approach & Solution`}),(0,N.jsx)(`p`,{className:`mt-2 text-xs sm:text-sm text-text/70 leading-relaxed`,children:e.solution})]})]}),(0,N.jsx)(`div`,{className:`mt-6 flex flex-wrap gap-2`,children:e.technologies.map(e=>(0,N.jsx)(`span`,{className:`rounded-lg border border-slate-200/70 dark:border-white/10 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-text/80`,children:e},e))}),(0,N.jsxs)(`div`,{className:`mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/50 dark:border-white/10 pt-5`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,N.jsxs)(`a`,{href:e.liveUrl,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-secondary shadow-md shadow-primary/20`,children:[(0,N.jsx)(`span`,{children:`Live Demo`}),(0,N.jsx)(`span`,{children:`↗`})]}),(0,N.jsxs)(`a`,{href:e.githubUrl,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 px-4 py-2 text-xs sm:text-sm font-semibold text-text hover:border-primary/40 hover:text-primary transition`,children:[(0,N.jsx)(`span`,{children:`View Source`}),(0,N.jsx)(`span`,{children:`↗`})]})]}),(0,N.jsx)(i,{to:`/projects/${e.slug}`,onClick:t,className:`text-xs sm:text-sm font-semibold text-primary hover:underline`,children:`Full Case Study Page →`})]})]})]})]}):null}var W=[`All`,`Frontend`,`Automation Testing`,`Manual Testing`,`SQL & Database`];function oe({featuredOnly:e=!1}){let[t,n]=(0,M.useState)(null),[r,a]=(0,M.useState)(`All`),o=(e?z.filter(e=>e.featured):z).filter(e=>r===`All`||e.category===r);return(0,N.jsxs)(`section`,{id:`projects`,className:`scroll-mt-20 bg-transparent px-6 py-24 text-text relative`,children:[(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsxs)(`div`,{className:`mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end`,children:[(0,N.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,N.jsx)(`p`,{className:`mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:`Featured Work`}),(0,N.jsx)(`h2`,{className:`text-4xl font-bold tracking-tight text-primary sm:text-5xl`,children:`Selected Projects`}),(0,N.jsx)(`p`,{className:`mt-4 text-lg leading-8 text-text/75`,children:`Production-ready applications and technical concepts built with clean design and modular code.`})]}),e&&(0,N.jsxs)(i,{to:`/projects`,className:`inline-flex items-center gap-2 font-semibold text-primary transition hover:text-secondary`,children:[`Explore all projects`,(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]}),(0,N.jsx)(`div`,{className:`mb-10 flex flex-wrap items-center gap-2 overflow-x-auto pb-2`,children:W.map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(e),className:`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${r===e?`bg-primary text-white shadow-md shadow-primary/30`:`border border-slate-200/60 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 text-text/70 hover:border-primary/40 hover:text-text`}`,children:e},e))}),(0,N.jsx)(`div`,{className:`grid gap-8 lg:grid-cols-3`,children:o.map(e=>(0,N.jsxs)(`article`,{className:`group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`relative aspect-[16/10] overflow-hidden bg-slate-800`,children:[(0,N.jsx)(`img`,{src:e.image,alt:e.title,className:`h-full w-full object-cover transition duration-500 group-hover:scale-105`}),(0,N.jsx)(`div`,{className:`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent`}),(0,N.jsx)(`span`,{className:`absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md`,children:e.category}),(0,N.jsx)(`div`,{className:`absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100`,children:(0,N.jsx)(`button`,{type:`button`,onClick:()=>n(e),className:`rounded-full bg-white/90 dark:bg-slate-950/90 px-4 py-2 text-xs font-bold text-text shadow-lg hover:scale-105 hover:bg-white transition`,children:`Quick Preview 👁`})})]}),(0,N.jsxs)(`div`,{className:`p-6 sm:p-7`,children:[(0,N.jsx)(`div`,{className:`flex items-center justify-between text-xs font-bold text-accent`,children:(0,N.jsx)(`span`,{children:e.number})}),(0,N.jsx)(`h3`,{className:`mt-2 text-xl font-bold text-text transition group-hover:text-primary`,children:(0,N.jsx)(i,{to:`/projects/${e.slug}`,children:e.title})}),(0,N.jsx)(`p`,{className:`mt-3 text-sm leading-relaxed text-text/70 line-clamp-3`,children:e.summary}),(0,N.jsx)(`div`,{className:`mt-4 flex flex-wrap gap-1.5`,children:e.technologies.map(e=>(0,N.jsx)(`span`,{className:`rounded-md border border-slate-200/60 dark:border-white/10 bg-slate-100/50 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-text/70`,children:e},e))})]})]}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between border-t border-slate-200/40 dark:border-white/10 px-6 py-4 sm:px-7`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>n(e),className:`text-xs font-semibold text-primary transition hover:text-secondary`,children:`Quick View`}),(0,N.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,N.jsx)(i,{to:`/projects/${e.slug}`,className:`text-xs text-text/60 transition hover:text-text`,children:`Details →`}),(0,N.jsx)(`a`,{href:e.githubUrl,target:`_blank`,rel:`noreferrer`,className:`text-xs text-text/60 transition hover:text-text`,children:`GitHub ↗`}),(0,N.jsx)(`a`,{href:e.liveUrl,target:`_blank`,rel:`noreferrer`,className:`text-xs text-text/60 transition hover:text-text`,children:`Live ↗`})]})]})]},e.slug))})]}),(0,N.jsx)(U,{project:t,onClose:()=>n(null)})]})}function se({isOpen:e,type:t=`success`,title:n,message:r,onClose:i}){if((0,M.useEffect)(()=>{if(!e)return;let t=setTimeout(()=>{i()},4e3);return()=>clearTimeout(t)},[e,i]),!e)return null;let a=t===`success`;return(0,N.jsxs)(`div`,{className:`fixed bottom-5 right-5 z-[150] flex w-full max-w-sm items-start gap-3 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5 fade-in duration-300`,children:[(0,N.jsx)(`div`,{className:`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${a?`bg-emerald-500/10 text-emerald-500 border border-emerald-500/20`:`bg-rose-500/10 text-rose-500 border border-rose-500/20`}`,children:a?(0,N.jsx)(`svg`,{className:`h-5 w-5`,fill:`none`,stroke:`currentColor`,viewBox:`0 0 24 24`,strokeWidth:`2.5`,children:(0,N.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M5 13l4 4L19 7`})}):(0,N.jsx)(`svg`,{className:`h-5 w-5`,fill:`none`,stroke:`currentColor`,viewBox:`0 0 24 24`,strokeWidth:`2.5`,children:(0,N.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M6 18L18 6M6 6l12 12`})})}),(0,N.jsxs)(`div`,{className:`flex-1 pt-0.5`,children:[(0,N.jsx)(`h4`,{className:`text-sm font-bold text-text`,children:n}),(0,N.jsx)(`p`,{className:`mt-0.5 text-xs text-text/75 leading-relaxed`,children:r})]}),(0,N.jsx)(`button`,{type:`button`,onClick:i,className:`rounded-lg p-1 text-text/40 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-text transition`,"aria-label":`Dismiss notification`,children:(0,N.jsx)(`svg`,{className:`h-4 w-4`,fill:`none`,stroke:`currentColor`,viewBox:`0 0 24 24`,strokeWidth:`2`,children:(0,N.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M6 18L18 6M6 6l12 12`})})})]})}function ce(){let{badge:e,title:t,description:n,accessKey:r,socialLinks:i}=B,[a,o]=(0,M.useState)(!1),[s,c]=(0,M.useState)({isOpen:!1,type:`success`,title:``,message:``});return(0,N.jsxs)(`section`,{id:`contact`,className:`scroll-mt-20 px-6 py-24 text-text relative`,children:[(0,N.jsxs)(`div`,{className:`mx-auto max-w-5xl`,children:[(0,N.jsxs)(`div`,{className:`mb-14 text-center`,children:[(0,N.jsx)(`p`,{className:`mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:e}),(0,N.jsx)(`h2`,{className:`text-4xl font-bold tracking-tight text-primary sm:text-5xl`,children:t}),(0,N.jsx)(`p`,{className:`mx-auto mt-4 max-w-xl text-lg text-text/75`,children:n})]}),(0,N.jsxs)(`div`,{className:`grid gap-10 md:grid-cols-5`,children:[(0,N.jsxs)(`div`,{className:`md:col-span-2 rounded-3xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] p-7 backdrop-blur-md flex flex-col justify-between`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h3`,{className:`text-xl font-bold text-text`,children:`Direct Inquiries`}),(0,N.jsx)(`p`,{className:`mt-2 text-xs sm:text-sm text-text/70 leading-relaxed`,children:`Feel free to connect directly via social profiles or drop an email.`}),(0,N.jsx)(`div`,{className:`mt-6 flex flex-col gap-3`,children:i.map(e=>(0,N.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`flex items-center justify-between rounded-xl border border-slate-200/60 dark:border-white/10 bg-white/60 dark:bg-slate-900/40 px-4 py-3 text-xs font-semibold text-text transition hover:border-primary/50 hover:text-primary`,children:[(0,N.jsx)(`span`,{children:e.label}),(0,N.jsx)(`span`,{children:`↗`})]},e.label))})]}),(0,N.jsx)(`div`,{className:`mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs text-emerald-600 dark:text-emerald-400`,children:`● Active & receptive to new opportunities.`})]}),(0,N.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),o(!0);let t=e.currentTarget,n=new FormData(t);n.append(`access_key`,r);try{let e=await(await fetch(`https://api.web3forms.com/submit`,{method:`POST`,body:n})).json();if(e.success)t.reset(),c({isOpen:!0,type:`success`,title:`Message Sent Successfully! 🚀`,message:`Thank you for reaching out. I'll get back to you shortly.`});else throw Error(e.message||`Failed to send message.`)}catch{c({isOpen:!0,type:`error`,title:`Submission Error`,message:`Something went wrong while sending your message. Please try again.`})}finally{o(!1)}},className:`md:col-span-3 rounded-3xl border border-slate-200/60 dark:border-white/10 bg-white/60 dark:bg-slate-900/40 p-7 shadow-xl backdrop-blur-md flex flex-col gap-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-bold uppercase tracking-wider text-text/70 mb-1`,children:`Your Name`}),(0,N.jsx)(`input`,{type:`text`,name:`name`,required:!0,placeholder:`Rohit Bhardwaj`,className:`w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm text-text placeholder-text/30 focus:border-primary focus:outline-none`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-bold uppercase tracking-wider text-text/70 mb-1`,children:`Email Address`}),(0,N.jsx)(`input`,{type:`email`,name:`email`,required:!0,placeholder:`rohit@example.com`,className:`w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm text-text placeholder-text/30 focus:border-primary focus:outline-none`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-bold uppercase tracking-wider text-text/70 mb-1`,children:`Message`}),(0,N.jsx)(`textarea`,{name:`message`,required:!0,rows:4,placeholder:`Tell me about your project, team, or opportunity...`,className:`w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-2.5 text-sm text-text placeholder-text/30 focus:border-primary focus:outline-none`})]}),(0,N.jsx)(`button`,{type:`submit`,disabled:a,className:`mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-secondary disabled:opacity-50 shadow-md shadow-primary/20`,children:a?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`span`,{className:`h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent`}),(0,N.jsx)(`span`,{children:`Sending Message...`})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`span`,{children:`Send Message`}),(0,N.jsx)(`span`,{children:`→`})]})})]})]})]}),(0,N.jsx)(se,{isOpen:s.isOpen,type:s.type,title:s.title,message:s.message,onClose:()=>c(e=>({...e,isOpen:!1}))})]})}function le(){let{badge:e,title:t,description:n,items:r}=ie;return(0,N.jsx)(`section`,{id:`certifications`,className:`scroll-mt-20 bg-transparent px-6 py-24 text-text`,children:(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsxs)(`div`,{className:`mb-12 max-w-2xl`,children:[(0,N.jsx)(`p`,{className:`mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:e}),(0,N.jsx)(`h2`,{className:`text-4xl font-bold tracking-tight text-primary sm:text-5xl`,children:t}),(0,N.jsx)(`p`,{className:`mt-4 text-lg leading-8 text-text/75`,children:n})]}),(0,N.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:r.map(e=>(0,N.jsxs)(`article`,{className:`flex flex-col justify-between gap-8 rounded-2xl border border-primary/15 bg-primary/5 p-6 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:p-8`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`mb-6 flex items-start justify-between gap-4`,children:[(0,N.jsx)(`span`,{className:`flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl text-white shadow-sm`,children:`✓`}),(0,N.jsx)(`span`,{className:`rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-accent`,children:e.year})]}),(0,N.jsx)(`h3`,{className:`text-2xl font-bold text-secondary`,children:e.title}),(0,N.jsxs)(`p`,{className:`mt-2 text-text/70`,children:[`Issued by `,e.issuer]})]}),(0,N.jsxs)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-2 font-semibold text-primary transition hover:text-secondary`,children:[`Verify certificate`,(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]},e.title))})]})})}var ue=`---
title: Core Java OOPs in Practice
slug: core-java-oops
category: Core Java
technology: Core Java
tags:
  - Core Java
  - OOPs
  - Java
  - Design Principles
date: 2026-08-18
summary: The object-oriented ideas that make Java code easier to extend and test.
readingTime: 6 min read
featured: true
---

# Core Java OOPs in Practice

Object-oriented programming becomes useful when it helps a codebase express real responsibilities clearly.

## Encapsulation

Encapsulation keeps data and the rules that protect it together. A class should expose a small public API and keep implementation details private.

## Inheritance and composition

Inheritance can model a genuine “is a” relationship, but composition is often easier to change. Prefer small collaborators when behavior may vary independently.

## Polymorphism

Polymorphism lets callers depend on an interface while implementations evolve behind it. This is especially helpful when writing test doubles or swapping integrations.

\`\`\`java
interface Reporter {
  void report(String message);
}
\`\`\`

Good design is less about using every OOP feature and more about making change predictable.
`,de=`---
title: Cypress API Testing Workflow
slug: cypress-api-testing
category: API Testing
technology: Cypress
tags:
  - Cypress
  - API Testing
  - JavaScript
  - Quality Engineering
date: 2026-08-29
summary: Validate API contracts and user-facing flows with a focused Cypress workflow.
readingTime: 5 min read
featured: false
---

# Cypress API Testing Workflow

API tests provide fast feedback about contracts before a full browser journey is executed.

## Assert the contract

Check status codes, response shape, important headers, and business rules. Assertions should describe behavior rather than implementation details.

## Combine API and UI setup

Use API requests to create predictable test data, then verify the result through the interface. This keeps UI tests shorter and more focused.

\`\`\`js
cy.request("POST", "/api/users", user).its("status").should("eq", 201);
\`\`\`

## Keep test data isolated

Generate unique data for each test or clean up explicitly. Isolated data makes failures reproducible and parallel runs safer.
`,fe=`---
title: Playwright Introduction & TypeScript Guide
slug: playwright-introduction-typescript-guide
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 1
tags:
  - Playwright
  - Automation Testing
  - End-to-End Testing
  - TypeScript
  - JavaScript
date: 2026-10-01
summary: Comprehensive guide covering Playwright basics, core architecture features, tools, and a comparison between JavaScript and TypeScript.
readingTime: 7 min read
featured: true
---

# Introduction to Playwright

Playwright is an open-source automation tool developed by Microsoft (released in 2020). It is primarily used for browser automation and end-to-end (E2E) testing, while also supporting API testing with a dedicated API. It is built on Node.js, which is a JavaScript runtime that executes outside the browser.

## Key Features

* **Cross-Browser Support:** Works seamlessly with Chromium (Chrome, Edge), Firefox, and WebKit (Safari).
* **Cross-Platform:** Runs smoothly across Windows, macOS, and Linux.
* **Multi-Language Support:** Write test suites in JavaScript, TypeScript, Java, Python, or C#.
* **Mobile Web Testing:** Supports emulated mobile web testing for Chrome on Android and Safari on iOS.
* **API Testing:** Built-in capabilities for testing backend APIs directly.
* **Auto-Waiting:** Automatically waits for elements to be ready and actionable before interacting with them.
* **Handles Complex Elements:** Works exceptionally well with Shadow DOM elements, which are traditionally challenging for other tools.
* **Parallel Execution:** Runs tests simultaneously across multiple workers and browsers to maximize speed.
* **Built-in Reporting:** Supports native HTML, JSON, and JUnit reports, alongside third-party integrations like Allure.

## Essential Playwright Tools

* **Inspector:** Debug tests interactively by viewing locators and click points.
* **Code Generation (Codegen):** Records user actions on the browser and generates test scripts automatically.
* **Tracing (Trace Viewer):** Captures full trace files including screenshots, step logs, and videos for deep debugging.

---

# JavaScript vs. TypeScript

## JavaScript (Dynamically Typed)
* Features no strict type checking.
* Variables are dynamic and can change types during runtime.
* Example:
\`\`\`javascript
let age = 30; // Number
let name = "John"; // String
age = "thirty"; // No error (changes type to string)
\`\`\`

## TypeScript (Statically Typed)
* A superset of JavaScript that introduces static typing.
* Variables must strictly match their declared type throughout execution.
* Example:
\`\`\`typescript
let age: number = 30; // Must stay a number
let name: string = "John";
age = "thirty"; // ERROR (Type 'string' is not assignable to 'number')
\`\`\`

## Why Use TypeScript?
* ECMAScript (ES) serves as the standard specification for JavaScript.
* TypeScript adds advanced type features while compiling down to standard, executable JavaScript.
* Helps developers catch errors early during development rather than at runtime.`,pe=`---
title: "Arrays and Tuples in TypeScript"
slug: playwright-typescript-arrays-tuples
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 11
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn how to declare, access, iterate, and process arrays in TypeScript, along with tuples for fixed-length heterogeneous data.
readingTime: 10 min read
featured: false
---

# Arrays and Tuples in TypeScript

---

## 1. TypeScript Arrays
An **array** in TypeScript is a special type of variable that can store multiple values.  
Values can be of the same type or a combination of different types.

---

### Declaring an Array
Arrays can be declared in two main ways:

1. **Array Literal Syntax (\`[]\`)**
\`\`\`typescript
let names: string[] = []; // empty string array
names[0] = "john";
names[1] = "smith";
names[2] = "peter";
names[3] = "scott";

// Alternative initialization
let names2: string[] = ["john", "smith", "peter", "scott"];
\`\`\`

2. **Generic Array Syntax (\`Array<Type>\`)**
\`\`\`typescript
let empNames: Array<string> = ["john", "smith", "peter", "scott"];
let empIds: Array<number> = [101, 102, 103, 104];
let data: Array<string | number> = ["john", "smith", 101, 102]; // union type
let data2: Array<any> = [1, "john", true, null]; // allows multiple types
\`\`\`

---

### Accessing Array Elements
- Indexing starts from \`0\`.  
- Access elements using \`arr[index]\`.

**Example:**
\`\`\`typescript
console.log(names);    // ['john', 'smith', 'peter', 'scott']
console.log(names[1]); // smith
console.log(names[4]); // undefined (index out of bounds)
\`\`\`

---

### Iterating Over an Array
There are multiple ways to loop through an array:

**Using \`for\` loop:**
\`\`\`typescript
for (let i = 0; i < empNames.length; i++) {
  console.log(empNames[i]);
}
\`\`\`

**Using \`for...in\` loop (indexes):**
\`\`\`typescript
for (let i in empIds) {
  console.log(empIds[i]); // 'i' represents index
}
\`\`\`

**Using \`for...of\` loop (values):**
\`\`\`typescript
for (let element of data) {
  console.log(element); // 'element' represents actual values
}
\`\`\`

---

### Passing an Array to a Function
Arrays can be passed to functions for processing.

**Example: Searching for an Element**
\`\`\`typescript
function search(ele: number, arr: number[]): boolean {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === ele) {
      return true; // found
    }
  }
  return false; // not found
}

let arr: number[] = [10, 20, 30, 40, 50];
console.log(search(20, arr));  // true
console.log(search(100, arr)); // false
\`\`\`

---

### Function Returning an Array
A function can take an array as input and return a modified array.

**Example: Capitalizing Words**
\`\`\`typescript
function capitalizeWords(arr: string[]): string[] {
  let result: string[] = [];
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[i].toUpperCase();
  }
  return result;
}

let words: string[] = ["hello", "world", "typescript"];
console.log(capitalizeWords(words)); // ["HELLO", "WORLD", "TYPESCRIPT"]
\`\`\`

---

### Key Takeaways
✔ Arrays store multiple values.  
✔ Two ways to declare arrays: \`[]\` and \`Array<Type>\`.  
✔ Indexing starts at 0.  
✔ Arrays can be accessed, modified, and iterated using loops.  
✔ Arrays can be passed to functions and returned from functions.  

---

## 2. Tuples in TypeScript
A **tuple** is a fixed-length array where each element has a specific type.  
Useful for storing multiple fields of different data types together.

**Example:**
\`\`\`typescript
let person: [string, number] = ["Alice", 25];
console.log(person[0]); // Alice
console.log(person[1]); // 25
\`\`\`

---

## Key Takeaways
✔ Tuples → fixed length, heterogeneous types.  
✔ Arrays → variable length, homogeneous or union types.  
✔ Use tuples when you need structured data with known positions.  

`,me=`---
title: "Array Methods in TypeScript"
slug: playwright-typescript-array-methods
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 12
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn basic and advanced array methods in TypeScript including push, pop, shift, unshift, concat, slice, splice, indexOf, includes, toString, forEach, map, filter, reduce, some, and every.
readingTime: 12 min read
featured: false
---

# Array Methods in TypeScript

Arrays in TypeScript come with powerful built-in methods to manipulate, transform, and query data.  
They can be grouped into **basic methods** and **advanced methods**.

---

## 1. Basic Array Methods

### \`push()\`
Adds one or more elements to the end of an array.
\`\`\`typescript
let numbers = [1, 2, 3];
numbers.push(4, 5);
console.log(numbers); // [1, 2, 3, 4, 5]
\`\`\`

---

### \`pop()\`
Removes the last element and returns it.
\`\`\`typescript
let fruits = ['apple', 'banana', 'mango'];
let lastFruit = fruits.pop();
console.log(fruits);     // ['apple', 'banana']
console.log(lastFruit);  // 'mango'
\`\`\`

---

### \`shift()\`
Removes the first element and returns it.
\`\`\`typescript
let numbers = [1, 2, 3];
let first = numbers.shift();
console.log(numbers); // [2, 3]
console.log(first);   // 1
\`\`\`

---

### \`unshift()\`
Adds elements to the beginning of an array.
\`\`\`typescript
let fruits = ['banana', 'orange'];
fruits.unshift('apple');
console.log(fruits); // ['apple', 'banana', 'orange']
\`\`\`

---

### \`concat()\`
Combines arrays and returns a new one.
\`\`\`typescript
let a = [1, 2];
let b = [3, 4];
let result = a.concat(b);
console.log(result); // [1, 2, 3, 4]
\`\`\`

---

### \`slice()\`
Extracts a section of an array (non-destructive).
\`\`\`typescript
let fruits = ['kiwi', 'apple', 'banana', 'mango'];
let selected = fruits.slice(1, 3);
console.log(selected); // ['apple', 'banana']
\`\`\`

---

### \`splice()\`
Adds or removes elements at any position.
\`\`\`typescript
let fruits = ['apple', 'banana', 'cherry'];
fruits.splice(1, 1); // remove
console.log(fruits); // ['apple', 'cherry']

fruits.splice(1, 0, 'orange'); // add
console.log(fruits); // ['apple', 'orange', 'cherry']
\`\`\`

---

### \`indexOf()\`
Finds the index of the first occurrence.
\`\`\`typescript
let fruits = ['apple', 'banana', 'cherry'];
console.log(fruits.indexOf('banana')); // 1
console.log(fruits.indexOf('grape'));  // -1
\`\`\`

---

### \`includes()\`
Checks if an array contains a value.
\`\`\`typescript
let fruits = ['apple', 'banana'];
console.log(fruits.includes('banana')); // true
console.log(fruits.includes('grape'));  // false
\`\`\`

---

### \`toString()\`
Converts array to a comma-separated string.
\`\`\`typescript
let numbers = [1, 2, 3];
console.log(numbers.toString()); // '1,2,3'
\`\`\`

---

## 2. Advanced Array Methods

| Method     | Definition | Syntax | Return Type |
|------------|------------|--------|-------------|
| **forEach()** | Executes a function once for each element. | \`array.forEach(fn)\` | void |
| **map()**     | Creates a new array with transformed elements. | \`array.map(fn)\` | Array<T> |
| **filter()**  | Creates a new array with elements passing a test. | \`array.filter(fn)\` | Array<T> |
| **reduce()**  | Reduces array to a single value. | \`array.reduce(fn, initialValue)\` | Any |
| **some()**    | Returns true if at least one element passes. | \`array.some(fn)\` | boolean |
| **every()**   | Returns true if all elements pass. | \`array.every(fn)\` | boolean |

---

### \`forEach()\`
Used for iteration (no return).
\`\`\`typescript
let fruits = ['apple', 'banana'];
fruits.forEach((fruit, i) => {
  console.log(\`\${i + 1}. \${fruit}\`);
});
// 1. apple
// 2. banana
\`\`\`

---

### \`map()\`
Transforms data and returns a new array.
\`\`\`typescript
let nums = [1, 2, 3];
let squares = nums.map(n => n * n);
console.log(squares); // [1, 4, 9]
\`\`\`

---

### \`filter()\`
Keeps elements that pass a condition.
\`\`\`typescript
let nums = [1, 2, 3, 4];
let evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]
\`\`\`

---

### \`reduce()\`
Accumulates values into one result.
\`\`\`typescript
let nums = [1, 2, 3];
let total = nums.reduce((sum, n) => sum + n, 0);
console.log(total); // 6
\`\`\`

---

### \`some()\`
Checks if any element passes.
\`\`\`typescript
let nums = [1, 2, 3];
let hasNegative = nums.some(n => n < 0);
console.log(hasNegative); // false
\`\`\`

---

### \`every()\`
Checks if all elements pass.
\`\`\`typescript
let nums = [2, 4, 6];
let allEven = nums.every(n => n % 2 === 0);
console.log(allEven); // true
\`\`\`

---

## Key Takeaways
✔ **Basic methods** → push, pop, shift, unshift, concat, slice, splice, indexOf, includes, toString.  
✔ **Advanced methods** → forEach, map, filter, reduce, some, every.  
✔ \`forEach()\` → side effects only.  
✔ \`map()\` → transforms data.  
✔ \`filter()\` → selects subsets.  
✔ \`reduce()\` → accumulates values.  
✔ \`some()\` → checks if any match.  
✔ \`every()\` → checks if all match.  

`,G=`---
title: "TypeScript - Comments"
slug: playwright-typescript-comments
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 5
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn single-line, block, nested, disabled-code, and JSDoc comments in TypeScript with practical examples and best practices.
readingTime: 5 min read
featured: false
---

## Comments in TypeScript

Comments are notes inside your code that **do not affect execution**. They help you (and others) understand what the code is doing.

---

### Single-line Comment
- Shortcut:  
  - Windows/Linux → \`Ctrl + /\`  
  - Mac → \`Cmd + /\`

\`\`\`typescript
// This is a single-line comment
let age = 25; // declaring a variable with age
console.log(age); // printing the value of age
\`\`\`

👉 Use single-line comments for **quick explanations** or **inline notes**.

---

### Multi-line (Block) Comment
- Shortcut:  
  - Windows/Linux → \`Shift + Alt + A\`  
  - Mac → \`Shift + Option + A\`

\`\`\`typescript
/*
This is a multi-line comment
It can span multiple lines
Useful for explaining bigger logic or disabling code temporarily
*/
function greet(name: string) {
  /*
    Step 1: Take input parameter
    Step 2: Return greeting message
  */
  return \`Hello, \${name}!\`;
}
console.log(greet("Manju"));
\`\`\`

👉 Use block comments for **detailed explanations** or **documentation-style notes**.

---

### Nested Comments (Not Allowed)
TypeScript does **not** support nested block comments:
\`\`\`typescript
/*
  Outer comment
  /* Inner comment */ // ❌ Error
*/
\`\`\`

---

### Using Comments to Disable Code
Sometimes developers comment out code to test or debug:
\`\`\`typescript
// console.log("This line is disabled temporarily");
console.log("Only this line runs");
\`\`\`

---

### Documentation Comments (JSDoc Style)
TypeScript supports **JSDoc comments** for better documentation and IDE hints:
\`\`\`typescript
/**
 * Adds two numbers together
 * @param a - first number
 * @param b - second number
 * @returns sum of a and b
 */
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(5, 10)); // Output: 15
\`\`\`

👉 JSDoc comments are powerful because editors like VS Code show **tooltips** and **type hints** based on them.

---

### Best Practices for Comments
✔ Keep comments **short and meaningful**.  
✔ Use comments to explain **why**, not just **what**.  
✔ Avoid over-commenting obvious code.  
✔ Use JSDoc for functions, classes, and complex logic.  

---

`,he=`---
title: "TypeScript - Conditional Statement"
slug: playwright-typescript-conditionals
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 8
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn if, if-else, nested if-else, and switch-case statements in TypeScript with syntax, examples, and lab assignments.
readingTime: 9 min read
featured: false
---

# Conditional Statements in TypeScript

Conditional statements in TypeScript help in **decision-making** based on conditions.  
They allow code execution to vary depending on whether conditions are true or false.

---

## 1. \`if\` Statement
Executes a block of code only if the condition is true.

**Syntax:**
\`\`\`typescript
if (condition) {
  // Code to execute if condition is true
}
\`\`\`

**Example:**
\`\`\`typescript
let age: number = 18;
if (age >= 18) {
  console.log("You are eligible to vote.");
}
\`\`\`

---

## 2. \`if-else\` Statement
Executes one block if the condition is true, another if false.

**Syntax:**
\`\`\`typescript
if (condition) {
  // Code if condition is true
} else {
  // Code if condition is false
}
\`\`\`

**Example:**
\`\`\`typescript
let num: number = 10;
if (num % 2 === 0) {
  console.log("Even number");
} else {
  console.log("Odd number");
}
\`\`\`

---

## 3. Nested \`if-else\` (if-else if)
Used when multiple conditions need to be checked sequentially.  
The first true condition executes, others are skipped.

**Syntax:**
\`\`\`typescript
if (condition1) {
  // Code for condition1
} else if (condition2) {
  // Code for condition2
} else if (condition3) {
  // Code for condition3
} else {
  // Code if none are true
}
\`\`\`

**Example:**
\`\`\`typescript
let marks: number = 85;
if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 75) {
  console.log("Grade: B");
} else if (marks >= 50) {
  console.log("Grade: C");
} else {
  console.log("Fail");
}
\`\`\`

---

## 4. \`switch-case\` Statement
Tests a variable against multiple values.  
- \`case\` → block executes if matched.  
- \`break\` → stops execution after a match.  
- \`default\` → runs if no match is found.

**Syntax:**
\`\`\`typescript
switch (expression) {
  case value1:
    // Code for case value1
    break;
  case value2:
    // Code for case value2
    break;
  default:
    // Code if no case matches
}
\`\`\`

**Example:**
\`\`\`typescript
let day: number = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  default:
    console.log("Invalid day");
}
\`\`\`

---

## Key Takeaways
- **if** → Executes code if condition is true.  
- **if-else** → Executes one block for true, another for false.  
- **if-else-if** → Checks multiple conditions sequentially.  
- **switch-case** → Efficient for comparing a value against multiple cases.  

---

## Lab Assignments

### If Condition
- Check if a character is uppercase.  
- Check if a number is a multiple of 10.  

### If-Else Condition
- Check if a person is a teenager (age between 13 and 19).  
- Compare two numbers and print the larger one.  
- Check if a number is positive, negative, or zero.  
- Check if a person is eligible for a senior citizen discount (age >= 60).  

### Nested If-Else
- Check if a number is positive and even.  
- Check if a character is an uppercase vowel.  
- Find the largest of three numbers.  
- Check if a number is a multiple of both 5 and 10.  
- Check if a character is a vowel or consonant.  
- Check if a number is divisible by both 2 and 3.  

### Switch Case
- Print the corresponding month name for a given month number.  
- Perform basic arithmetic operations based on user input.  
- Print the season based on the month number.  

`,ge=`---
title: "TypeScript - Data Types"
slug: playwright-typescript-datatypes
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 6
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn TypeScript data types, type annotations, type inference, type safety, and differences from JavaScript with practical examples.
readingTime: 8 min read
featured: false
---

# Data Types in TypeScript

---

## 1. Dynamically vs Statically Typed Languages

### JavaScript → Dynamically Typed
- Variable types are checked at **runtime**.  
- You can change the type of a variable later.  

\`\`\`javascript
let age = 25;   // number
age = "twenty-five"; // string (no error in JS)
console.log(age); // "twenty-five"
\`\`\`

⚠ JavaScript allows type changes dynamically, which can cause bugs.

---

### TypeScript → Statically Typed
- Variable types are checked at **compile time**.  
- You cannot change the type once declared.  

\`\`\`typescript
let data: number = 10; // data is a number
data = "ten"; // ❌ Error: Type 'string' is not assignable to type 'number'
\`\`\`

✔ TypeScript catches errors before the code runs.

---

## 2. Type Safety in TypeScript

### JavaScript → Not Type-Safe
\`\`\`javascript
const result = "5" + 3; 
console.log(result); // "53" (string concatenation, not 8)
\`\`\`

---

### TypeScript → Type-Safe
\`\`\`typescript
const result: number = "5" + 3; 
// ❌ Error: Type 'string' is not assignable to type 'number'
\`\`\`

✔ TypeScript prevents operations between incompatible types.

---

### Key Takeaways
- **Dynamic Typing (JS):** Types flexible, checked at runtime.  
- **Static Typing (TS):** Types fixed, checked at compile time.  
- **Type Safety (TS):** Prevents wrong type operations, reducing bugs.  

---

## 3. TypeScript Types, Annotations & Inference

### TypeScript Types
Built-in or custom categories for variables.
\`\`\`typescript
let isDone: boolean = true;
let score: number = 100;
\`\`\`

---

### Type Annotations
Explicitly tell TypeScript the type using \`: type\`.
\`\`\`typescript
let name: string = "Alice";
let age: number = 30;
\`\`\`

---

### Type Inference
TypeScript automatically infers types if not annotated.
\`\`\`typescript
let message = "Hello"; // inferred as string
let count = 42;        // inferred as number

// message = 123; ❌ Error (must stay string)
\`\`\`

---

### Key Difference
- **Annotation:** You define the type.  
- **Inference:** TypeScript figures it out automatically.  

---

## 4. Primitive Types (Built-in)

1. **Number** → integers & decimals (\`42\`, \`3.14\`)  
2. **String** → text data (\`'Hello'\`, \`"Hello"\`, \`\` \`Hello \${name}\` \`\`)  
3. **Boolean** → \`true\` or \`false\`  
4. **Null** → intentional empty value (\`let x = null\`)  
5. **Undefined** → declared but not assigned (\`let y;\`)  
6. **Any** → disables type checking (⚠ avoid unless necessary)  
7. **Union Type** → multiple types (\`let id: string | number = "123";\`)  
8. **Void** → functions that don’t return anything  

---

## 5. Non-Primitive Types (Objects & Custom)

- **Array**  
- **Tuple**  
- **Class**  
- **Functions**  
- **Interface**  

---

## Key Takeaways
✔ Primitive types → basic, single values.  
✔ Non-primitive types → complex, structured data.  
✔ Avoid \`any\` → use proper types for safety.  
✔ Union types (\`|\`) → flexibility for multiple possible types.  

`,K=`---
title: "Functions and Advanced Functions in TypeScript"
slug: playwright-typescript-functions-advanced
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 10
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn named, anonymous, arrow functions, callback functions, and function overloading in TypeScript with syntax, examples, and best practices.
readingTime: 12 min read
featured: false
---

# Functions in TypeScript

Functions are reusable blocks of code that perform a specific task.  
TypeScript supports different styles of functions: **Named Functions**, **Anonymous Functions**, **Arrow Functions**, **Callback Functions**, and **Function Overloading**.

---

## 1. Named Functions
A named function has a specific name and can be reused multiple times.

**Syntax:**
\`\`\`typescript
function functionName(parameters): returnType {
  // function body
}
\`\`\`

**Example:**
\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(5, 10)); // Output: 15
\`\`\`

---

## 2. Anonymous Functions
An anonymous function does not have a name. It is usually assigned to a variable.

**Syntax:**
\`\`\`typescript
let variableName = function(parameters): returnType {
  // function body
};
\`\`\`

**Example:**
\`\`\`typescript
let multiply = function(x: number, y: number): number {
  return x * y;
};
console.log(multiply(4, 5)); // Output: 20
\`\`\`

---

## 3. Arrow Functions (Lambda Functions)
Arrow functions provide a shorter syntax for writing functions.

**Syntax:**
\`\`\`typescript
let functionName = (parameters): returnType => expression;
\`\`\`

**Example:**
\`\`\`typescript
let square = (num: number): number => num * num;
console.log(square(6)); // Output: 36
\`\`\`

**Multi-line Example:**
\`\`\`typescript
let greet = (name: string): string => {
  return \`Hello, \${name}!\`;
};
console.log(greet("Pavan")); // Output: Hello, Pavan!
\`\`\`

---

## 4. Callback Functions
A callback function is passed as an argument to another function and executed later.

**Why Use Callbacks?**
- Useful when a function should run only after another finishes.  
- Common in asynchronous operations (API calls, events, file handling).

**Example:**
\`\`\`typescript
function greet(name: string, callback: (message: string) => void) {
  console.log(name);
  callback("Hello");
}

function showMessage(message: string) {
  console.log(message);
}

greet("Pavan", showMessage);
// Output:
// Pavan
// Hello
\`\`\`

---

## 5. Function Overloading
Function overloading allows multiple versions of a function with the same name but different parameters or return types.

**Rules:**
- Define overload signatures.  
- Provide one implementation function.  
- Implementation must handle all overload cases.

---

### Example 1: Different Parameter Types
\`\`\`typescript
function display(value: number): string;
function display(value: string): string;
function display(value: boolean): string;

function display(value: number | string | boolean): string {
  return \`Value is: \${value}\`;
}

console.log(display(100));    // Value is: 100
console.log(display("Hello")); // Value is: Hello
console.log(display(true));    // Value is: true
\`\`\`

---

### Example 2: Different Number of Parameters
\`\`\`typescript
function add(a: number, b: number): number;
function add(a: number, b: number, c: number): number;

function add(a: number, b: number, c?: number): number {
  return c !== undefined ? a + b + c : a + b;
}

console.log(add(2, 3));    // 5
console.log(add(2, 3, 4)); // 9
\`\`\`

---

### Example 3: Different Return Types
\`\`\`typescript
function processInput(input: string): string;
function processInput(input: number): number;

function processInput(input: string | number): string | number {
  return typeof input === "string" ? input.toUpperCase() : input * 2;
}

console.log(processInput("hello")); // HELLO
console.log(processInput(10));      // 20
\`\`\`

---

## Incorrect Overloading Examples
❌ No implementation function.  
❌ Wrong return type in implementation.  
❌ Identical parameter types but different return types.  
❌ Incompatible parameter types.  
❌ Conflicting optional parameters.

---

## Summary Table

| Type                | Syntax Example                                | Key Features                          |
|---------------------|-----------------------------------------------|---------------------------------------|
| Named Function      | \`function sum(a, b) { return a + b; }\`        | Has a name, reusable, traditional     |
| Anonymous Function  | \`let multiply = function(x, y) { return x*y; }\`| No name, stored in a variable         |
| Arrow Function      | \`let square = (x) => x * x;\`                  | Shorter syntax, uses \`=>\`             |
| Callback Function   | \`greet("Pavan", showMessage);\`                | Executes later, useful in async ops   |
| Function Overloading| Multiple signatures with one implementation   | Flexible, handles different inputs    |

---

## Key Takeaways
✔ Named functions → Best for reusable logic.  
✔ Anonymous functions → Useful for quick one-time use.  
✔ Arrow functions → Short, modern syntax, great for callbacks.  
✔ Callback functions → Essential for async programming.  
✔ Function overloading → Powerful for handling multiple input types.  

`,_e=`---
title: "TypeScript - Introduction"
slug: playwright-typescript-introduction
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 3
tags:
   - Playwright
   - TypeScript
   - JavaScript
   - Automation Testing
date: 2026-10-02
summary: A beginner-friendly guide to TypeScript setup, compilation, TSX execution, and writing your first TypeScript program for Playwright automation.
readingTime: 8 min read
featured: false
---

---

# Getting Started with TypeScript

## 1. Introduction to TypeScript

### What is TypeScript?
- TypeScript is a **superset of JavaScript** — it means everything in JavaScript works in TypeScript, plus extra features.
- It **compiles (converts)** into plain JavaScript, so it runs anywhere JavaScript does (browsers, Node.js, etc.).
- TypeScript files use the extension **\`.ts\`** instead of \`.js\`.

---

## 2. How TypeScript Works
1. You write code in **TypeScript** (\`.ts\` files).
2. The **TypeScript compiler (\`tsc\`)** converts it into JavaScript (\`.js\` files).
3. The JavaScript code runs in browsers, Node.js, or any JavaScript environment.

Think of it like this:
- **TypeScript = Teacher** (helps you avoid mistakes).
- **JavaScript = Student** (executes the final work).

---

## 3. TypeScript vs JavaScript
- ✅ All JavaScript code is valid TypeScript.
- TypeScript adds **optional features** like:
  - **Types** (string, number, boolean, etc.)
  - **Interfaces**
  - **Classes**
- These features make coding **safer, cleaner, and easier to manage**.

---

## 4. Why Use TypeScript?
- **Catch mistakes early** (before running the code).
- **Manage large projects** with better structure.
- **Works with existing JavaScript** — you don’t need to throw away old code.

---

## 5. Setting Up TypeScript

### Tools You Need
- **Node.js** → Runs the TypeScript compiler.
- **TypeScript Compiler (\`tsc\`)** → Converts \`.ts\` files to \`.js\`.
- **VS Code** → Recommended editor for TypeScript.
- **TSX** → Lets you run \`.ts\` files directly without compiling.

---

### Step 1: Install Node.js
1. Visit the [Node.js download page](https://nodejs.org).
2. Download and install the latest version (18+ recommended).
3. Verify installation:
   \`\`\`bash
   node -v
   \`\`\`
   Example output: \`v22.12.0\`

---

### Step 2: Install TypeScript Compiler
1. Open terminal/command prompt.
2. Run:
   \`\`\`bash
   npm install -g typescript
   \`\`\`
3. Verify installation:
   \`\`\`bash
   tsc -v
   \`\`\`
   Example output: \`Version 5.8.2\`

**Windows Fix (if \`tsc\` not recognized):**
- Add this path to your system environment variables:
  \`\`\`
  C:\\Users\\<your-username>\\AppData\\Roaming\\npm
  \`\`\`

---

### Step 3: Install TSX (Optional but Recommended)
Run:
\`\`\`bash
npm install -g tsx
\`\`\`
This allows you to run \`.ts\` files directly:
\`\`\`bash
tsx app.ts
\`\`\`

---

### Step 4: Install VS Code
1. Download VS Code from [code.visualstudio.com](https://code.visualstudio.com).
2. Install it for your OS (Windows/Mac/Linux).
3. Open VS Code — you’re ready to code!

---

## 6. Quick Summary
- **Node.js** → Runs TypeScript.
- **TypeScript Compiler (\`tsc\`)** → Converts \`.ts\` → \`.js\`.
- **VS Code** → Best editor for TypeScript.
- **TSX** → Run TypeScript directly.

---

## 7. First TypeScript Program

### Steps
1. **Create a Project Folder**
   - Example: \`TSDemo\`

2. **Open the Folder in VS Code**
   - File → Open Folder → Select \`TSDemo\`

3. **Create a TypeScript File**
   - Name: \`app.ts\`
   - Add code:
     \`\`\`typescript
     console.log("Welcome to TypeScript!");
     \`\`\`

4. **Open Terminal in VS Code**
   - Shortcut: \`Ctrl + ~\`

5. **Compile TypeScript to JavaScript**
   \`\`\`bash
   tsc app.ts
   \`\`\`
   - Generates \`app.js\`

6. **Run the JavaScript File**
   \`\`\`bash
   node app.js
   \`\`\`
   Output:
   \`\`\`
   Welcome to TypeScript!
   \`\`\`

---

### Run TypeScript Without Compiling
If you installed **TSX**, simply run:
\`\`\`bash
tsx app.ts
\`\`\`

---

## 8. Common Error & Fix

**Error:** Execution Policies issue while running \`tsc\`.

**Solution:**
Run this command in PowerShell:
\`\`\`powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
\`\`\`

---

`,ve=`---
title: "TypeScript - Looping Statements"
slug: playwright-typescript-loops
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 9
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn while, do-while, for loops, break, continue, and their differences in TypeScript with syntax, examples, and lab assignments.
readingTime: 10 min read
featured: false
---

# Looping Statements in TypeScript

Looping statements in TypeScript allow executing a block of code multiple times based on a condition.

---

## 1. \`while\` Loop
Executes a block of code **as long as the condition is true**.

**Syntax:**
\`\`\`typescript
while (condition) {
  // Code to execute
}
\`\`\`

**Example:**
\`\`\`typescript
let i: number = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
\`\`\`

**Output:**
\`\`\`
1
2
3
4
5
\`\`\`

---

## 2. \`do-while\` Loop
Executes the code **at least once** before checking the condition.

**Syntax:**
\`\`\`typescript
do {
  // Code to execute
} while (condition);
\`\`\`

**Example:**
\`\`\`typescript
let j: number = 1;
do {
  console.log(j);
  j++;
} while (j <= 5);
\`\`\`

**Output:**
\`\`\`
1
2
3
4
5
\`\`\`

---

## 3. \`for\` Loop
Best when the number of iterations is known.

**Syntax:**
\`\`\`typescript
for (initialization; condition; increment/decrement) {
  // Code to execute
}
\`\`\`

**Example:**
\`\`\`typescript
for (let k: number = 1; k <= 5; k++) {
  console.log(k);
}
\`\`\`

**Output:**
\`\`\`
1
2
3
4
5
\`\`\`

---

## 4. \`break\` Statement
Stops the loop immediately when a condition is met.

**Example:**
\`\`\`typescript
for (let n: number = 1; n <= 10; n++) {
  if (n === 5) {
    break; // exits loop when n is 5
  }
  console.log(n);
}
\`\`\`

**Output:**
\`\`\`
1
2
3
4
\`\`\`

---

## 5. \`continue\` Statement
Skips the current iteration and moves to the next one.

**Example:**
\`\`\`typescript
for (let m: number = 1; m <= 5; m++) {
  if (m === 3) {
    continue; // skips when m is 3
  }
  console.log(m);
}
\`\`\`

**Output:**
\`\`\`
1
2
4
5
\`\`\`

---

## 6. Comparison: \`while\` vs \`do-while\`

| Feature             | while Loop                  | do-while Loop              |
|---------------------|-----------------------------|----------------------------|
| Condition Check     | Before execution            | After first execution      |
| Execution Guarantee | May not run if false        | Runs at least once         |

**Example:**
\`\`\`typescript
let x: number = 5;

while (x < 5) {
  console.log("Inside while loop"); // Won't run
}

do {
  console.log("Inside do-while loop"); // Runs once
} while (x < 5);
\`\`\`

**Output:**
\`\`\`
Inside do-while loop
\`\`\`

---

## Key Takeaways
- ✅ Use \`while\` → when condition must be checked before execution.  
- ✅ Use \`do-while\` → when loop should run at least once.  
- ✅ Use \`for\` → when number of iterations is known.  
- ✅ Use \`break\` → to stop a loop early.  
- ✅ Use \`continue\` → to skip an iteration.  

---

## Lab Assignments

### While Loop
- Calculate sum of first 10 natural numbers.  
- Calculate factorial of a given number.  
- Reverse a given number.  
- Check if a number is prime.  
- Find the largest digit in a number.  
- Check if a number is a palindrome.  

### Do-While Loop
- Print numbers from 1 to 10.  
- Perform arithmetic operations until user chooses to exit.  

### For Loop
- Print multiples of 5 from 5 to 50.  
- Print prime numbers between 1 and 50.  
- Print sum of even numbers between 1 and 20.  
- Print sum of odd numbers between 1 and 20.  
- Print table of 7.  
- Print numbers divisible by 3 and 5 from 1 to 100.  
- Count digits in a number.  
- Find sum of digits in a number.  
- Print multiples of 7 between 1 and 100.  
- Calculate sum of all even numbers from 1 to N.  

### Continue
- Print odd numbers from 1 to 20 (skip even).  
- Print numbers from 1 to 30, skip multiples of 5.  

### Break
- Find and print the first even number between 1 and 10.  
- Print numbers from 1 to 30, stop when greater than 15.  
`,ye=`---
title: "Objects in TypeScript"
slug: playwright-typescript-objects
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 14
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn how to create and use objects in TypeScript with properties, methods, different approaches, and a summary comparison table.
readingTime: 10 min read
featured: false
---

# Objects in TypeScript

---

## 1. What is an Object?
An **object** is a collection of key-value pairs.  
It contains:
- **Properties (variables)** → e.g., \`name\`, \`age\`, \`salary\`  
- **Methods (functions)** → e.g., \`getDetails()\`, \`setDetails()\`  

Objects represent real-world entities like **Employee**, **Student**, **Product**, etc.

**Example: Employee**
\`\`\`typescript
let employee = {
  name: "John",
  salary: 50000,
  job: "Engineer",
  getDetails: function () {
    return \`\${this.name} is a \${this.job} earning \${this.salary}\`;
  }
};

console.log(employee.getDetails()); // John is a Engineer earning 50000
\`\`\`

**Accessing Properties:**
- Dot notation → \`employee.name\`  
- Bracket notation → \`employee["name"]\`  

**Modifying Properties:**
\`\`\`typescript
employee.job = "Manager";
\`\`\`

---

## 2. Different Ways to Create Objects in TypeScript

1. **Using object type (JS/TS)**  
2. **Inline type object (TS)**  
3. **Using type aliases (TS)**  
4. **Using classes (JS/TS)**  

---

### Approach 1: Using Object Type
Basic way without strict typing.
\`\`\`typescript
let employee: object = {
  name: "John",
  age: 30,
  job: "Engineer"
};
\`\`\`
⚠ Limitation: Cannot access properties directly unless using \`any\` or defining structure.

---

### Approach 2: Inline Type Object
Define structure while creating the object.
\`\`\`typescript
let student: {
  name: string;
  age: number;
  grade: string;
  getSummary: () => string;
} = {
  name: "Scott",
  age: 15,
  grade: "A",
  getSummary: function () {
    return \`\${this.name} is \${this.age} years old and scored grade \${this.grade}\`;
  }
};
\`\`\`
⚠ Limitation: Need to repeat type structure for each object.

---

### Approach 3: Using Type Aliases
Reusable type definitions.
\`\`\`typescript
type Product = {
  name: string;
  price: number;
  getInfo: () => string;
};

let book1: Product = {
  name: "TS Handbook",
  price: 500,
  getInfo: function () {
    return \`\${this.name} costs \${this.price}\`;
  }
};

let book2: Product = {
  name: "JS Guide",
  price: 300,
  getInfo: function () {
    return \`\${this.name} costs \${this.price}\`;
  }
};
\`\`\`

**Intersection Types:**
\`\`\`typescript
type Personal = { name: string; age: number };
type Contact = { email: string; phone: string };

type Candidate = Personal & Contact & {
  getContactInfo: () => string;
};
\`\`\`

---

### Approach 4: Using Classes
Blueprint for creating multiple objects with same structure and behavior.
\`\`\`typescript
class Person {
  constructor(public ssn: string, public firstName: string, public lastName: string) {}

  getFullName(): string {
    return \`\${this.firstName} \${this.lastName}\`;
  }

  getDetails(): string {
    return \`SSN: \${this.ssn}, Name: \${this.getFullName()}\`;
  }
}

let person1 = new Person("123", "John", "Doe");
console.log(person1.getDetails()); // SSN: 123, Name: John Doe
\`\`\`

---

## Summary Table

| Approach       | TypeScript Support | Reusability | Recommended For            |
|----------------|--------------------|-------------|----------------------------|
| Object Type    | Basic              | ❌          | Small, quick objects       |
| Inline Type    | Strong             | ❌          | One-time objects           |
| Type Aliases   | Strong             | ✅          | Reusable object types      |
| Classes        | Strongest          | ✅✅        | Object-oriented designs    |

---

## Key Takeaways
✔ Objects store properties and methods.  
✔ Multiple ways to create objects: object type, inline type, type aliases, classes.  
✔ Use **type aliases** for reusable definitions.  
✔ Use **classes** for object-oriented design and scalability.  

`,be=`---
title: "TypeScript - Operators"
slug: playwright-typescript-operators
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 7
tags:
  - Playwright
  - TypeScript
  - JavaScript
  - Automation Testing
date: 2026-10-02
summary: Learn arithmetic, assignment, increment/decrement, comparison, logical, and ternary operators in TypeScript with examples.
readingTime: 7 min read
featured: false
---

# Operators in TypeScript

Operators are symbols used to perform operations on values and variables.  
TypeScript supports all JavaScript operators with type safety.

---

## 1. Arithmetic Operators
Perform basic mathematical operations.

- \`+\` (Addition): \`10 + 5 = 15\`  
- \`-\` (Subtraction): \`10 - 5 = 5\`  
- \`*\` (Multiplication): \`10 * 5 = 50\`  
- \`/\` (Division): \`10 / 5 = 2\`  
- \`%\` (Modulus): \`10 % 3 = 1\`  
- \`**\` (Exponentiation): \`2 ** 3 = 8\`  

**Example:**
\`\`\`typescript
let a = 10, b = 5;
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2
console.log(a % 3); // 1
console.log(2 ** 3); // 8
\`\`\`

---

## 2. Assignment Operators
Used to assign values to variables.

- \`+=\` → \`x += 5\` (same as \`x = x + 5\`)  
- \`-=\` → \`x -= 5\`  
- \`*=\` → \`x *= 5\`  
- \`/=\` → \`x /= 5\`  
- \`%=\` → \`x %= 5\`  

**Example:**
\`\`\`typescript
let x = 10;
x += 5; // 15
x -= 3; // 12
x *= 2; // 24
x /= 4; // 6
x %= 5; // 1
console.log(x);
\`\`\`

---

## 3. Increment & Decrement Operators
Increase or decrease a value by 1.

- \`++\` (Increment)  
  - \`x++\` → Post-increment (use value, then increase)  
  - \`++x\` → Pre-increment (increase, then use value)  
- \`--\` (Decrement)  
  - \`y--\` → Post-decrement  
  - \`--y\` → Pre-decrement  

**Example:**
\`\`\`typescript
let num = 5;
console.log(num++); // 5 (then becomes 6)
console.log(++num); // 7
console.log(num--); // 7 (then becomes 6)
console.log(--num); // 5
\`\`\`

---

## 4. Relational / Comparison Operators
Compare values and return \`true\` or \`false\`.

- \`<\` → \`10 < 20\` → true  
- \`>\` → \`10 > 20\` → false  
- \`<=\` → \`10 <= 10\` → true  
- \`>=\` → \`20 >= 15\` → true  
- \`==\` → Equality check (only value) → \`10 == "10"\` → true  
- \`!=\` → Not equal → \`10 != 20\` → true  
- \`===\` → Strict equality (value + type) → \`10 === "10"\` → false  
- \`!==\` → Strict inequality → \`10 !== "10"\` → true  

**Example:**
\`\`\`typescript
console.log(10 < 20);   // true
console.log(10 > 20);   // false
console.log(10 == "10"); // true (value only)
console.log(10 === "10"); // false (type mismatch)
\`\`\`

---

## 5. Logical Operators
Combine multiple conditions.

- \`&&\` (AND) → true if both conditions are true  
- \`||\` (OR) → true if at least one condition is true  
- \`!\` (NOT) → reverses the condition  

**Example:**
\`\`\`typescript
let x = 12, y = 4;
console.log(x > 5 && x < 15); // true
console.log(x > 10 || y < 5); // true
console.log(!(x > 5));        // false
\`\`\`

---

## 6. Ternary Operator (Conditional Operator)
Shortcut for \`if-else\`.

**Syntax:**
\`\`\`typescript
condition ? value_if_true : value_if_false;
\`\`\`

**Example:**
\`\`\`typescript
let age = 18;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result); // "Adult"
\`\`\`

---

## Key Takeaways
✔ Arithmetic → Basic math operations.  
✔ Assignment → Update variable values easily.  
✔ Increment/Decrement → Handy for loops.  
✔ Comparison → Check values and types.  
✔ Logical → Combine conditions.  
✔ Ternary → Short and clean conditional checks.  

`,xe='---\ntitle: "Strings in TypeScript"\nslug: playwright-typescript-strings\ncategory: Automation Testing\ntechnology: Playwright\nseries: Playwright Fundamentals\nseriesOrder: 13\ntags:\n  - Playwright\n  - TypeScript\n  - JavaScript\n  - Automation Testing\ndate: 2026-10-02\nsummary: Learn how to declare strings, use template literals, and apply common string methods in TypeScript with examples.\nreadingTime: 8 min read\nfeatured: false\n---\n\n# Strings in TypeScript\n\nA **string** in TypeScript is a sequence of characters used to represent text.  \nStrings can be declared using:\n\n1. Single quotes `\'like this\'`  \n2. Double quotes `"like this"`  \n3. Backticks `` `like this` `` → useful for template literals.\n\n```typescript\nlet str1: string = \'Single quote\';\nlet str2: string = "Double quote";\nlet str3: string = `Backtick`;\n```\n\n---\n\n## Why Use Backticks?\nBackticks allow **template literals**, which support string interpolation using `${}`.\n\n```typescript\nlet num: number = 10;\nconsole.log(`Number is: ${num}`); // Correct way\n```\n\n❌ `\'Number is: ${num}\'` or `"Number is: ${num}"` will not interpolate properly.\n\n---\n\n## Common String Methods\n```typescript\nlet greeting: string = "Hello, TypeScript!";\n```\n\n1. **`.length`** → Get number of characters  \n```typescript\nconsole.log(greeting.length); // 18\n```\n\n2. **`.toUpperCase()` / `.toLowerCase()`** → Change case  \n```typescript\nconsole.log(greeting.toUpperCase()); // HELLO, TYPESCRIPT!\nconsole.log(greeting.toLowerCase()); // hello, typescript!\n```\n\n3. **`.charAt(index)` / `.indexOf(substring)`** → Get character or find substring  \n```typescript\nconsole.log(greeting.charAt(4));      // o\nconsole.log(greeting.indexOf("Type")); // 7\n```\n\n4. **`.substring(start, end)`** → Extract part of string  \n```typescript\nconsole.log(greeting.substring(7, 11)); // Type\n```\n\n5. **`.includes(substring)`** → Check if substring exists  \n```typescript\nconsole.log(greeting.includes("Script")); // true\n```\n\n6. **`.startsWith()` / `.endsWith()`** → Check start or end  \n```typescript\nconsole.log(greeting.startsWith("Hello")); // true\nconsole.log(greeting.endsWith("!"));       // true\n```\n\n7. **`.replace(old, new)`** → Replace part of string  \n```typescript\nconsole.log(greeting.replace("TypeScript", "World")); // Hello, World!\n```\n\n8. **`.split(delimiter)`** → Split into array  \n```typescript\nconsole.log(greeting.split(" ")); // [\'Hello,\', \'TypeScript!\']\n```\n\n9. **`.trim()` / `.trimStart()` / `.trimEnd()`** → Remove spaces  \n```typescript\nlet spaced = "   Hello World!   ";\nconsole.log(spaced.trim());      // "Hello World!"\nconsole.log(spaced.trimStart()); // "Hello World!   "\nconsole.log(spaced.trimEnd());   // "   Hello World!"\n```\n\n---\n\n## String Immutability\nStrings are **immutable** → once created, they cannot be changed.  \nMethods return new strings instead of modifying the original.\n\n```typescript\nlet original = "Hello";\nlet modified = original.concat(", World!");\nconsole.log(original); // "Hello"\nconsole.log(modified); // "Hello, World!"\n```\n\n---\n\n## Multi-line Strings\nBackticks allow strings to span multiple lines.\n\n```typescript\nlet multiLine = `Line one\nLine two\nLine three`;\nconsole.log(multiLine);\n```\n\n**Output:**\n```\nLine one\nLine two\nLine three\n```\n\n---\n\n## Key Takeaways\n✔ Strings can be declared with single quotes, double quotes, or backticks.  \n✔ Backticks (template literals) allow interpolation and multi-line strings.  \n✔ Common methods include `length`, `toUpperCase`, `substring`, `replace`, `split`, and `trim`.  \n✔ Strings are immutable → methods return new strings.  \n\n',Se=`---
title: "TypeScript - Variables"
slug: playwright-typescript-variables
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 4
tags:
   - Playwright
   - TypeScript
   - JavaScript
   - Automation Testing
date: 2026-10-01
summary: A beginner-friendly guide to TypeScript setup, compilation, TSX execution, and writing your first TypeScript program for Playwright automation.
readingTime: 10 min read
featured: false
---

---
# TypeScript Variables

A **variable** is a container that holds data.  
In TypeScript (and JavaScript), variables can be declared using **\`var\`**, **\`let\`**, or **\`const\`**.  
Each keyword behaves differently in terms of **scope, value assignment, redeclaration, reassignment, and hoisting**.

---

## Scope

### \`var\` → Function Scope
- Accessible anywhere inside the function.
- Not limited to blocks (\`if\`, \`for\`, etc.), which can cause unexpected behavior.

**Example:**
\`\`\`typescript
function exampleVar() {
  if (true) {
    var message = "Hello, World!";
  }
  console.log(message); // Works! (function-scoped)
}
exampleVar(); // Output: "Hello, World!"
\`\`\`

### \`let\` & \`const\` → Block Scope
- Accessible only inside the block \`{}\` where declared.
- Safer and more predictable than \`var\`.

**Example:**
\`\`\`typescript
function exampleLetConst() {
  if (true) {
    let message = "Hello, let!";
    const greeting = "Hello, const!";
  }
  // console.log(message);   // Error: Not accessible outside block
  // console.log(greeting);  // Error: Not accessible outside block
}
exampleLetConst();
\`\`\`

---

## Value Assignment at Declaration

- \`var\` and \`let\` → Value assignment is **optional**.  
- \`const\` → Value assignment is **mandatory**.

**Example:**
\`\`\`typescript
var b;
console.log(b); // Output: undefined

let d;
console.log(d); // Output: undefined

// const f; // Error: Missing initializer in \`const\` declaration
const g = 60; // Works because value is assigned at declaration
\`\`\`

---

## Redeclaration

| Keyword | Allows Redeclaration? |
|---------|------------------------|
| var     | ✅ Yes                 |
| let     | ❌ No                  |
| const   | ❌ No                  |

**Examples:**
\`\`\`typescript
var city = "New York";
var city = "Los Angeles"; // Allowed (but risky!)

let country = "USA";
// let country = "Canada"; // Error

const planet = "Earth";
// const planet = "Mars"; // Error
\`\`\`

---

## Reassignment

| Keyword | Allows Reassignment? |
|---------|-----------------------|
| var     | ✅ Yes                |
| let     | ✅ Yes                |
| const   | ❌ No                 |

**Examples:**
\`\`\`typescript
var age = 25;
age = 30; // Allowed

let score = 50;
score = 60; // Allowed

const pi = 3.14;
// pi = 3.14159; // Error (Cannot change a constant)
\`\`\`

---

## Hoisting (Access Before Declaration)

- \`var\`: Hoisted but initialized as \`undefined\`.
- \`let\` & \`const\`: Hoisted but **not initialized** (cannot be used before declaration).

**Example:**
\`\`\`typescript
console.log(a); // undefined (var is hoisted)
var a = 10;

console.log(b); // Error (Cannot access before initialization)
let b = 20;

console.log(c); // Error (Cannot access before initialization)
const c = 30;
\`\`\`

---

## Summary Table

| Feature                  | var            | let             | const           |
|---------------------------|----------------|-----------------|-----------------|
| Scope                    | Function       | Block           | Block           |
| Value Assignment          | Optional       | Optional        | Mandatory       |
| Redeclare                 | ✅ Allowed     | ❌ Not Allowed  | ❌ Not Allowed  |
| Reassign                  | ✅ Allowed     | ✅ Allowed      | ❌ Not Allowed  |
| Hoisting                  | ✅ undefined   | ❌ Not init     | ❌ Not init     |
| Best Use                  | ❌ Avoid       | ✅ Changing     | ✅ Constants    |

---

## Best Practices
✔ Avoid \`var\` → Can cause unexpected bugs.  
✔ Use \`let\` → When variable values need to change.  
✔ Use \`const\` → For values that should never change.  

---
`,Ce=`---
title: "Playwright Series 2: Environment Setup"
slug: playwright-environment-setup
category: Automation Testing
technology: Playwright
series: Playwright Fundamentals
seriesOrder: 2
tags:
  - Playwright
  - Environment Setup
  - TypeScript
  - Node.js
  - VS Code
date: 2026-10-01
summary: Set up Node.js, TypeScript, TSX, and Visual Studio Code for the Playwright series.
readingTime: 5 min read
featured: false
---

# Playwright Series 2: Environment Setup

## Step 1: Install NodeJS

### Download link: https://nodejs.org/en/download/

![Node JS Download Page](/rohit-bhardwaj-portfolio/blog_related/playwright/1/NodeJsDownloadPage.png)

![Downloaded file](/rohit-bhardwaj-portfolio/blog_related/playwright/1/DownloadedFile.png)

![Welcome Page](/rohit-bhardwaj-portfolio/blog_related/playwright/1/WelcomeNodeJsPage.png)

![Agreement Page](/rohit-bhardwaj-portfolio/blog_related/playwright/1/NodeJsAgreementPage.png)

![Path Location](/rohit-bhardwaj-portfolio/blog_related/playwright/1/NodeJsDrivePath.png)

![Custom Setup](/rohit-bhardwaj-portfolio/blog_related/playwright/1/CustomSetup.png)

![Modules](/rohit-bhardwaj-portfolio/blog_related/playwright/1/Modules.png)

![In Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/InProgress.png)

![In Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/Finish.png)

### Set Environment Variable
![In Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/EnvVar.png)

### Check node and npm versions (npm comes along with node.js)
![In Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/Versions.png)


## Step 2: Install the TypeScript Compiler

To install the TypeScript compiler, you launch the Terminal on macOS or Linux and Command Prompt on Windows and type the following command:

> npm install -g typescript

Current version the current version of TS compiler

> tsc –v

![In Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/TSversion.png)


## Step 3: Install TSX (Run TypeScript Without Compiling)

![In Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/tsx.png)


## Step 4: Install VS Code

https://code.visualstudio.com/

![VS Code](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCode.png)

![VS Code](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup1.png)

![VS Code](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup2.png)

![VS Code](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup3.png)

![Next](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup4.png)

![Next](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup5.png)

![Progress](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup6.png)

![Finish](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup7.png)

![Done](/rohit-bhardwaj-portfolio/blog_related/playwright/1/VSCodeSetup8.png)

`,we=`---
title: React Basics
slug: react-basics
category: Frontend
technology: React
tags:
  - React
  - JavaScript
  - Components
date: 2026-08-01
summary: A practical introduction to components, props, and hooks.
readingTime: 4 min read
featured: true
---

# React Basics

React helps you build interfaces from small, reusable components. Each component owns a focused piece of UI and can receive data through props.

## Components and props

A component is a function that returns UI. Props let a parent pass information into a child without tightly coupling the two pieces.

## Hooks

Hooks such as \`useState\` and \`useEffect\` let function components manage state and synchronize with external systems. Keep each effect focused so the data flow remains easy to understand.

## A useful habit

Start with the smallest component that expresses one idea, then compose it into a larger page. This keeps React code easier to test, reuse, and maintain.
`,Te=`---
title: "Selenium Locators: A Practical Guide"
slug: selenium-locators
category: Automation Testing
technology: Selenium
tags:
  - Selenium
  - Java
  - Locators
  - WebDriver
date: 2026-08-22
summary: Choose stable Selenium locators and avoid brittle browser automation.
readingTime: 7 min read
featured: true
---

# Selenium Locators: A Practical Guide

A reliable locator is specific enough to identify the intended element and stable enough to survive normal UI changes.

## Start with user-facing identity

Prefer a unique \`id\`, accessible role, label, or dedicated test attribute when the application provides one. These choices communicate intent better than long CSS chains.

## CSS selectors and XPath

CSS selectors are concise for most relationships. XPath is useful when you need text relationships or a more expressive traversal, but keep it readable.

\`\`\`java
WebElement loginButton = driver.findElement(By.cssSelector("[data-testid='login']"));
loginButton.click();
\`\`\`

## Keep locators maintainable

Store locators near the page object that owns them, use meaningful names, and review them when the UI contract changes. Stable selectors reduce flaky tests and debugging time.
`,Ee=`---
title: TailwindCSS Tips
slug: tailwindcss-tips
category: Styling
technology: React
tags:
  - React
  - CSS
  - Responsive Design
date: 2026-08-05
summary: Simple habits for building consistent responsive interfaces with utility classes.
readingTime: 5 min read
featured: false
---

# TailwindCSS Tips

TailwindCSS makes styling fast by keeping small, composable decisions close to the markup. The best results come from using that speed with a clear visual system.

## Start with a small system

Define a few colors, spacing patterns, and type sizes before adding one-off utilities. A small system keeps different sections feeling like one product.

## Build mobile first

Write the base layout for the smallest viewport, then add \`sm:\`, \`md:\`, and \`lg:\` changes only when the design needs them. This prevents desktop assumptions from leaking into mobile.

## Use variants with intent

Hover and focus states should clarify interaction. Pair visible hover feedback with keyboard focus styles so every interactive element remains understandable.
`,De=t(((e,t)=>{function n(e){return e==null}t.exports.isNothing=n,t.exports.isObject=function(e){return typeof e==`object`&&!!e},t.exports.toArray=function(e){return Array.isArray(e)?e:n(e)?[]:[e]},t.exports.repeat=function(e,t){for(var n=``,r=0;r<t;r+=1)n+=e;return n},t.exports.isNegativeZero=function(e){return e===0&&1/e==-1/0},t.exports.extend=function(e,t){var n,r,i,a;if(t)for(a=Object.keys(t),n=0,r=a.length;n<r;n+=1)i=a[n],e[i]=t[i];return e}})),Oe=t(((e,t)=>{function n(e,t){Error.call(this),this.name=`YAMLException`,this.reason=e,this.mark=t,this.message=(this.reason||`(unknown reason)`)+(this.mark?` `+this.mark.toString():``),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=Error().stack||``}n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n.prototype.toString=function(e){var t=this.name+`: `;return t+=this.reason||`(unknown reason)`,!e&&this.mark&&(t+=` `+this.mark.toString()),t},t.exports=n})),ke=t(((e,t)=>{var n=De();function r(e,t,n,r,i){this.name=e,this.buffer=t,this.position=n,this.line=r,this.column=i}r.prototype.getSnippet=function(e,t){var r,i,a,o,s;if(!this.buffer)return null;for(e||=4,t||=75,r=``,i=this.position;i>0&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(i-1))===-1;)if(--i,this.position-i>t/2-1){r=` ... `,i+=5;break}for(a=``,o=this.position;o<this.buffer.length&&`\0\r
\u2028\u2029`.indexOf(this.buffer.charAt(o))===-1;)if(o+=1,o-this.position>t/2-1){a=` ... `,o-=5;break}return s=this.buffer.slice(i,o),n.repeat(` `,e)+r+s+a+`
`+n.repeat(` `,e+this.position-i+r.length)+`^`},r.prototype.toString=function(e){var t,n=``;return this.name&&(n+=`in "`+this.name+`" `),n+=`at line `+(this.line+1)+`, column `+(this.column+1),e||(t=this.getSnippet(),t&&(n+=`:
`+t)),n},t.exports=r})),q=t(((e,t)=>{var n=Oe(),r=[`kind`,`resolve`,`construct`,`instanceOf`,`predicate`,`represent`,`defaultStyle`,`styleAliases`],i=[`scalar`,`sequence`,`mapping`];function a(e){var t={};return e!==null&&Object.keys(e).forEach(function(n){e[n].forEach(function(e){t[String(e)]=n})}),t}t.exports=function(e,t){if(t||={},Object.keys(t).forEach(function(t){if(r.indexOf(t)===-1)throw new n(`Unknown option "`+t+`" is met in definition of "`+e+`" YAML type.`)}),this.tag=e,this.kind=t.kind||null,this.resolve=t.resolve||function(){return!0},this.construct=t.construct||function(e){return e},this.instanceOf=t.instanceOf||null,this.predicate=t.predicate||null,this.represent=t.represent||null,this.defaultStyle=t.defaultStyle||null,this.styleAliases=a(t.styleAliases||null),i.indexOf(this.kind)===-1)throw new n(`Unknown kind "`+this.kind+`" is specified for "`+e+`" YAML type.`)}})),Ae=t(((e,t)=>{var n=De(),r=Oe(),i=q();function a(e,t,n){var r=[];return e.include.forEach(function(e){n=a(e,t,n)}),e[t].forEach(function(e){n.forEach(function(t,n){t.tag===e.tag&&t.kind===e.kind&&r.push(n)}),n.push(e)}),n.filter(function(e,t){return r.indexOf(t)===-1})}function o(){var e={scalar:{},sequence:{},mapping:{},fallback:{}},t,n;function r(t){e[t.kind][t.tag]=e.fallback[t.tag]=t}for(t=0,n=arguments.length;t<n;t+=1)arguments[t].forEach(r);return e}function s(e){this.include=e.include||[],this.implicit=e.implicit||[],this.explicit=e.explicit||[],this.implicit.forEach(function(e){if(e.loadKind&&e.loadKind!==`scalar`)throw new r(`There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.`)}),this.compiledImplicit=a(this,`implicit`,[]),this.compiledExplicit=a(this,`explicit`,[]),this.compiledTypeMap=o(this.compiledImplicit,this.compiledExplicit)}s.DEFAULT=null,s.create=function(){var e,t;switch(arguments.length){case 1:e=s.DEFAULT,t=arguments[0];break;case 2:e=arguments[0],t=arguments[1];break;default:throw new r(`Wrong number of arguments for Schema.create function`)}if(e=n.toArray(e),t=n.toArray(t),!e.every(function(e){return e instanceof s}))throw new r(`Specified list of super schemas (or a single Schema object) contains a non-Schema object.`);if(!t.every(function(e){return e instanceof i}))throw new r(`Specified list of YAML types (or a single Type object) contains a non-Type object.`);return new s({include:e,explicit:t})},t.exports=s})),je=t(((e,t)=>{t.exports=new(q())(`tag:yaml.org,2002:str`,{kind:`scalar`,construct:function(e){return e===null?``:e}})})),Me=t(((e,t)=>{t.exports=new(q())(`tag:yaml.org,2002:seq`,{kind:`sequence`,construct:function(e){return e===null?[]:e}})})),Ne=t(((e,t)=>{t.exports=new(q())(`tag:yaml.org,2002:map`,{kind:`mapping`,construct:function(e){return e===null?{}:e}})})),Pe=t(((e,t)=>{t.exports=new(Ae())({explicit:[je(),Me(),Ne()]})})),Fe=t(((e,t)=>{var n=q();function r(e){if(e===null)return!0;var t=e.length;return t===1&&e===`~`||t===4&&(e===`null`||e===`Null`||e===`NULL`)}function i(){return null}function a(e){return e===null}t.exports=new n(`tag:yaml.org,2002:null`,{kind:`scalar`,resolve:r,construct:i,predicate:a,represent:{canonical:function(){return`~`},lowercase:function(){return`null`},uppercase:function(){return`NULL`},camelcase:function(){return`Null`}},defaultStyle:`lowercase`})})),Ie=t(((e,t)=>{var n=q();function r(e){if(e===null)return!1;var t=e.length;return t===4&&(e===`true`||e===`True`||e===`TRUE`)||t===5&&(e===`false`||e===`False`||e===`FALSE`)}function i(e){return e===`true`||e===`True`||e===`TRUE`}function a(e){return Object.prototype.toString.call(e)===`[object Boolean]`}t.exports=new n(`tag:yaml.org,2002:bool`,{kind:`scalar`,resolve:r,construct:i,predicate:a,represent:{lowercase:function(e){return e?`true`:`false`},uppercase:function(e){return e?`TRUE`:`FALSE`},camelcase:function(e){return e?`True`:`False`}},defaultStyle:`lowercase`})})),Le=t(((e,t)=>{var n=De(),r=q();function i(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function a(e){return 48<=e&&e<=55}function o(e){return 48<=e&&e<=57}function s(e){if(e===null)return!1;var t=e.length,n=0,r=!1,s;if(!t)return!1;if(s=e[n],(s===`-`||s===`+`)&&(s=e[++n]),s===`0`){if(n+1===t)return!0;if(s=e[++n],s===`b`){for(n++;n<t;n++)if(s=e[n],s!==`_`){if(s!==`0`&&s!==`1`)return!1;r=!0}return r&&s!==`_`}if(s===`x`){for(n++;n<t;n++)if(s=e[n],s!==`_`){if(!i(e.charCodeAt(n)))return!1;r=!0}return r&&s!==`_`}for(;n<t;n++)if(s=e[n],s!==`_`){if(!a(e.charCodeAt(n)))return!1;r=!0}return r&&s!==`_`}if(s===`_`)return!1;for(;n<t;n++)if(s=e[n],s!==`_`){if(s===`:`)break;if(!o(e.charCodeAt(n)))return!1;r=!0}return!r||s===`_`?!1:s!==`:`||/^(:[0-5]?[0-9])+$/.test(e.slice(n))}function c(e){var t=e,n=1,r,i,a=[];return t.indexOf(`_`)!==-1&&(t=t.replace(/_/g,``)),r=t[0],(r===`-`||r===`+`)&&(r===`-`&&(n=-1),t=t.slice(1),r=t[0]),t===`0`?0:r===`0`?t[1]===`b`?n*parseInt(t.slice(2),2):t[1]===`x`?n*parseInt(t,16):n*parseInt(t,8):t.indexOf(`:`)===-1?n*parseInt(t,10):(t.split(`:`).forEach(function(e){a.unshift(parseInt(e,10))}),t=0,i=1,a.forEach(function(e){t+=e*i,i*=60}),n*t)}function l(e){return Object.prototype.toString.call(e)===`[object Number]`&&e%1==0&&!n.isNegativeZero(e)}t.exports=new r(`tag:yaml.org,2002:int`,{kind:`scalar`,resolve:s,construct:c,predicate:l,represent:{binary:function(e){return e>=0?`0b`+e.toString(2):`-0b`+e.toString(2).slice(1)},octal:function(e){return e>=0?`0`+e.toString(8):`-0`+e.toString(8).slice(1)},decimal:function(e){return e.toString(10)},hexadecimal:function(e){return e>=0?`0x`+e.toString(16).toUpperCase():`-0x`+e.toString(16).toUpperCase().slice(1)}},defaultStyle:`decimal`,styleAliases:{binary:[2,`bin`],octal:[8,`oct`],decimal:[10,`dec`],hexadecimal:[16,`hex`]}})})),Re=t(((e,t)=>{var n=De(),r=q(),i=RegExp(`^(?:[-+]?(?:0|[1-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);function a(e){return!(e===null||!i.test(e)||e[e.length-1]===`_`)}function o(e){var t=e.replace(/_/g,``).toLowerCase(),n=t[0]===`-`?-1:1,r,i=[];return`+-`.indexOf(t[0])>=0&&(t=t.slice(1)),t===`.inf`?n===1?1/0:-1/0:t===`.nan`?NaN:t.indexOf(`:`)>=0?(t.split(`:`).forEach(function(e){i.unshift(parseFloat(e,10))}),t=0,r=1,i.forEach(function(e){t+=e*r,r*=60}),n*t):n*parseFloat(t,10)}var s=/^[-+]?[0-9]+e/;function c(e,t){var r;if(isNaN(e))switch(t){case`lowercase`:return`.nan`;case`uppercase`:return`.NAN`;case`camelcase`:return`.NaN`}else if(e===1/0)switch(t){case`lowercase`:return`.inf`;case`uppercase`:return`.INF`;case`camelcase`:return`.Inf`}else if(e===-1/0)switch(t){case`lowercase`:return`-.inf`;case`uppercase`:return`-.INF`;case`camelcase`:return`-.Inf`}else if(n.isNegativeZero(e))return`-0.0`;return r=e.toString(10),s.test(r)?r.replace(`e`,`.e`):r}function l(e){return Object.prototype.toString.call(e)===`[object Number]`&&(e%1!=0||n.isNegativeZero(e))}t.exports=new r(`tag:yaml.org,2002:float`,{kind:`scalar`,resolve:a,construct:o,predicate:l,represent:c,defaultStyle:`lowercase`})})),ze=t(((e,t)=>{t.exports=new(Ae())({include:[Pe()],implicit:[Fe(),Ie(),Le(),Re()]})})),Be=t(((e,t)=>{t.exports=new(Ae())({include:[ze()]})})),Ve=t(((e,t)=>{var n=q(),r=RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$`),i=RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$`);function a(e){return e===null?!1:r.exec(e)!==null||i.exec(e)!==null}function o(e){var t,n,a,o,s,c,l,u=0,d=null,f,p,m;if(t=r.exec(e),t===null&&(t=i.exec(e)),t===null)throw Error(`Date resolve error`);if(n=+t[1],a=t[2]-1,o=+t[3],!t[4])return new Date(Date.UTC(n,a,o));if(s=+t[4],c=+t[5],l=+t[6],t[7]){for(u=t[7].slice(0,3);u.length<3;)u+=`0`;u=+u}return t[9]&&(f=+t[10],p=+(t[11]||0),d=(f*60+p)*6e4,t[9]===`-`&&(d=-d)),m=new Date(Date.UTC(n,a,o,s,c,l,u)),d&&m.setTime(m.getTime()-d),m}function s(e){return e.toISOString()}t.exports=new n(`tag:yaml.org,2002:timestamp`,{kind:`scalar`,resolve:a,construct:o,instanceOf:Date,represent:s})})),He=t(((e,t)=>{var n=q();function r(e){return e===`<<`||e===null}t.exports=new n(`tag:yaml.org,2002:merge`,{kind:`scalar`,resolve:r})})),Ue=t(((e,t)=>{t.exports={}})),We=t(((e,t)=>{var n;try{n=Ue().Buffer}catch{}var r=q(),i=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function a(e){if(e===null)return!1;var t,n,r=0,a=e.length,o=i;for(n=0;n<a;n++)if(t=o.indexOf(e.charAt(n)),!(t>64)){if(t<0)return!1;r+=6}return r%8==0}function o(e){var t,r,a=e.replace(/[\r\n=]/g,``),o=a.length,s=i,c=0,l=[];for(t=0;t<o;t++)t%4==0&&t&&(l.push(c>>16&255),l.push(c>>8&255),l.push(c&255)),c=c<<6|s.indexOf(a.charAt(t));return r=o%4*6,r===0?(l.push(c>>16&255),l.push(c>>8&255),l.push(c&255)):r===18?(l.push(c>>10&255),l.push(c>>2&255)):r===12&&l.push(c>>4&255),n?n.from?n.from(l):new n(l):l}function s(e){var t=``,n=0,r,a,o=e.length,s=i;for(r=0;r<o;r++)r%3==0&&r&&(t+=s[n>>18&63],t+=s[n>>12&63],t+=s[n>>6&63],t+=s[n&63]),n=(n<<8)+e[r];return a=o%3,a===0?(t+=s[n>>18&63],t+=s[n>>12&63],t+=s[n>>6&63],t+=s[n&63]):a===2?(t+=s[n>>10&63],t+=s[n>>4&63],t+=s[n<<2&63],t+=s[64]):a===1&&(t+=s[n>>2&63],t+=s[n<<4&63],t+=s[64],t+=s[64]),t}function c(e){return n&&n.isBuffer(e)}t.exports=new r(`tag:yaml.org,2002:binary`,{kind:`scalar`,resolve:a,construct:o,predicate:c,represent:s})})),Ge=t(((e,t)=>{var n=q(),r=Object.prototype.hasOwnProperty,i=Object.prototype.toString;function a(e){if(e===null)return!0;var t={},n,a,o,s,c,l=e;for(n=0,a=l.length;n<a;n+=1){if(o=l[n],c=!1,i.call(o)!==`[object Object]`)return!1;for(s in o)if(r.call(o,s)){if(!c)c=!0;else return!1}if(!c||r.call(t,s))return!1;Object.defineProperty(t,s,{value:!0})}return!0}function o(e){return e===null?[]:e}t.exports=new n(`tag:yaml.org,2002:omap`,{kind:`sequence`,resolve:a,construct:o})})),Ke=t(((e,t)=>{var n=q(),r=Object.prototype.toString;function i(e){if(e===null)return!0;var t,n,i,a,o,s=e;for(o=Array(s.length),t=0,n=s.length;t<n;t+=1){if(i=s[t],r.call(i)!==`[object Object]`||(a=Object.keys(i),a.length!==1))return!1;o[t]=[a[0],i[a[0]]]}return!0}function a(e){if(e===null)return[];var t,n,r,i,a,o=e;for(a=Array(o.length),t=0,n=o.length;t<n;t+=1)r=o[t],i=Object.keys(r),a[t]=[i[0],r[i[0]]];return a}t.exports=new n(`tag:yaml.org,2002:pairs`,{kind:`sequence`,resolve:i,construct:a})})),qe=t(((e,t)=>{var n=q(),r=Object.prototype.hasOwnProperty;function i(e){if(e===null)return!0;var t,n=e;for(t in n)if(r.call(n,t)&&n[t]!==null)return!1;return!0}function a(e){return e===null?{}:e}t.exports=new n(`tag:yaml.org,2002:set`,{kind:`mapping`,resolve:i,construct:a})})),Je=t(((e,t)=>{t.exports=new(Ae())({include:[Be()],implicit:[Ve(),He()],explicit:[We(),Ge(),Ke(),qe()]})})),Ye=t(((e,t)=>{var n=q();function r(){return!0}function i(){}function a(){return``}function o(e){return e===void 0}t.exports=new n(`tag:yaml.org,2002:js/undefined`,{kind:`scalar`,resolve:r,construct:i,predicate:o,represent:a})})),Xe=t(((e,t)=>{var n=q();function r(e){if(e===null||e.length===0)return!1;var t=e,n=/\/([gim]*)$/.exec(e),r=``;return!(t[0]===`/`&&(n&&(r=n[1]),r.length>3||t[t.length-r.length-1]!==`/`))}function i(e){var t=e,n=/\/([gim]*)$/.exec(e),r=``;return t[0]===`/`&&(n&&(r=n[1]),t=t.slice(1,t.length-r.length-1)),new RegExp(t,r)}function a(e){var t=`/`+e.source+`/`;return e.global&&(t+=`g`),e.multiline&&(t+=`m`),e.ignoreCase&&(t+=`i`),t}function o(e){return Object.prototype.toString.call(e)===`[object RegExp]`}t.exports=new n(`tag:yaml.org,2002:js/regexp`,{kind:`scalar`,resolve:r,construct:i,predicate:o,represent:a})})),Ze=t(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&typeof t==`object`?t.exports=i():typeof r==`function`&&r.amd?r([],i):typeof e==`object`?e.esprima=i():n.esprima=i()})(n,function(){return(function(e){var t={};function n(r){if(t[r])return t[r].exports;var i=t[r]={exports:{},id:r,loaded:!1};return e[r].call(i.exports,i,i.exports,n),i.loaded=!0,i.exports}return n.m=e,n.c=t,n.p=``,n(0)})([function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(1),i=n(3),a=n(8),o=n(15);function s(e,t,n){var o=null,s=function(e,t){n&&n(e,t),o&&o.visit(e,t)},c=typeof n==`function`?s:null,l=!1;if(t){l=typeof t.comment==`boolean`&&t.comment;var u=typeof t.attachComment==`boolean`&&t.attachComment;(l||u)&&(o=new r.CommentHandler,o.attach=u,t.comment=!0,c=s)}var d=!1;t&&typeof t.sourceType==`string`&&(d=t.sourceType===`module`);var f=t&&typeof t.jsx==`boolean`&&t.jsx?new i.JSXParser(e,t,c):new a.Parser(e,t,c),p=d?f.parseModule():f.parseScript();return l&&o&&(p.comments=o.comments),f.config.tokens&&(p.tokens=f.tokens),f.config.tolerant&&(p.errors=f.errorHandler.errors),p}t.parse=s,t.parseModule=function(e,t,n){var r=t||{};return r.sourceType=`module`,s(e,r,n)},t.parseScript=function(e,t,n){var r=t||{};return r.sourceType=`script`,s(e,r,n)},t.tokenize=function(e,t,n){var r=new o.Tokenizer(e,t),i=[];try{for(;;){var a=r.getNextToken();if(!a)break;n&&(a=n(a)),i.push(a)}}catch(e){r.errorHandler.tolerate(e)}return r.errorHandler.tolerant&&(i.errors=r.errors()),i},t.Syntax=n(2).Syntax,t.version=`4.0.1`},function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(2);t.CommentHandler=function(){function e(){this.attach=!1,this.comments=[],this.stack=[],this.leading=[],this.trailing=[]}return e.prototype.insertInnerComments=function(e,t){if(e.type===r.Syntax.BlockStatement&&e.body.length===0){for(var n=[],i=this.leading.length-1;i>=0;--i){var a=this.leading[i];t.end.offset>=a.start&&(n.unshift(a.comment),this.leading.splice(i,1),this.trailing.splice(i,1))}n.length&&(e.innerComments=n)}},e.prototype.findTrailingComments=function(e){var t=[];if(this.trailing.length>0){for(var n=this.trailing.length-1;n>=0;--n){var r=this.trailing[n];r.start>=e.end.offset&&t.unshift(r.comment)}return this.trailing.length=0,t}var i=this.stack[this.stack.length-1];if(i&&i.node.trailingComments){var a=i.node.trailingComments[0];a&&a.range[0]>=e.end.offset&&(t=i.node.trailingComments,delete i.node.trailingComments)}return t},e.prototype.findLeadingComments=function(e){for(var t=[],n;this.stack.length>0;){var r=this.stack[this.stack.length-1];if(r&&r.start>=e.start.offset)n=r.node,this.stack.pop();else break}if(n){for(var i=(n.leadingComments?n.leadingComments.length:0)-1;i>=0;--i){var a=n.leadingComments[i];a.range[1]<=e.start.offset&&(t.unshift(a),n.leadingComments.splice(i,1))}return n.leadingComments&&n.leadingComments.length===0&&delete n.leadingComments,t}for(var i=this.leading.length-1;i>=0;--i){var r=this.leading[i];r.start<=e.start.offset&&(t.unshift(r.comment),this.leading.splice(i,1))}return t},e.prototype.visitNode=function(e,t){if(!(e.type===r.Syntax.Program&&e.body.length>0)){this.insertInnerComments(e,t);var n=this.findTrailingComments(t),i=this.findLeadingComments(t);i.length>0&&(e.leadingComments=i),n.length>0&&(e.trailingComments=n),this.stack.push({node:e,start:t.start.offset})}},e.prototype.visitComment=function(e,t){var n=e.type[0]===`L`?`Line`:`Block`,r={type:n,value:e.value};if(e.range&&(r.range=e.range),e.loc&&(r.loc=e.loc),this.comments.push(r),this.attach){var i={comment:{type:n,value:e.value,range:[t.start.offset,t.end.offset]},start:t.start.offset};e.loc&&(i.comment.loc=e.loc),e.type=n,this.leading.push(i),this.trailing.push(i)}},e.prototype.visit=function(e,t){e.type===`LineComment`||e.type===`BlockComment`?this.visitComment(e,t):this.attach&&this.visitNode(e,t)},e}()},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.Syntax={AssignmentExpression:`AssignmentExpression`,AssignmentPattern:`AssignmentPattern`,ArrayExpression:`ArrayExpression`,ArrayPattern:`ArrayPattern`,ArrowFunctionExpression:`ArrowFunctionExpression`,AwaitExpression:`AwaitExpression`,BlockStatement:`BlockStatement`,BinaryExpression:`BinaryExpression`,BreakStatement:`BreakStatement`,CallExpression:`CallExpression`,CatchClause:`CatchClause`,ClassBody:`ClassBody`,ClassDeclaration:`ClassDeclaration`,ClassExpression:`ClassExpression`,ConditionalExpression:`ConditionalExpression`,ContinueStatement:`ContinueStatement`,DoWhileStatement:`DoWhileStatement`,DebuggerStatement:`DebuggerStatement`,EmptyStatement:`EmptyStatement`,ExportAllDeclaration:`ExportAllDeclaration`,ExportDefaultDeclaration:`ExportDefaultDeclaration`,ExportNamedDeclaration:`ExportNamedDeclaration`,ExportSpecifier:`ExportSpecifier`,ExpressionStatement:`ExpressionStatement`,ForStatement:`ForStatement`,ForOfStatement:`ForOfStatement`,ForInStatement:`ForInStatement`,FunctionDeclaration:`FunctionDeclaration`,FunctionExpression:`FunctionExpression`,Identifier:`Identifier`,IfStatement:`IfStatement`,ImportDeclaration:`ImportDeclaration`,ImportDefaultSpecifier:`ImportDefaultSpecifier`,ImportNamespaceSpecifier:`ImportNamespaceSpecifier`,ImportSpecifier:`ImportSpecifier`,Literal:`Literal`,LabeledStatement:`LabeledStatement`,LogicalExpression:`LogicalExpression`,MemberExpression:`MemberExpression`,MetaProperty:`MetaProperty`,MethodDefinition:`MethodDefinition`,NewExpression:`NewExpression`,ObjectExpression:`ObjectExpression`,ObjectPattern:`ObjectPattern`,Program:`Program`,Property:`Property`,RestElement:`RestElement`,ReturnStatement:`ReturnStatement`,SequenceExpression:`SequenceExpression`,SpreadElement:`SpreadElement`,Super:`Super`,SwitchCase:`SwitchCase`,SwitchStatement:`SwitchStatement`,TaggedTemplateExpression:`TaggedTemplateExpression`,TemplateElement:`TemplateElement`,TemplateLiteral:`TemplateLiteral`,ThisExpression:`ThisExpression`,ThrowStatement:`ThrowStatement`,TryStatement:`TryStatement`,UnaryExpression:`UnaryExpression`,UpdateExpression:`UpdateExpression`,VariableDeclaration:`VariableDeclaration`,VariableDeclarator:`VariableDeclarator`,WhileStatement:`WhileStatement`,WithStatement:`WithStatement`,YieldExpression:`YieldExpression`}},function(e,t,n){var r=this&&this.__extends||(function(){var e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n])};return function(t,n){e(t,n);function r(){this.constructor=t}t.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}})();Object.defineProperty(t,"__esModule",{value:!0});var i=n(4),a=n(5),o=n(6),s=n(7),c=n(8),l=n(13),u=n(14);l.TokenName[100]=`JSXIdentifier`,l.TokenName[101]=`JSXText`;function d(e){var t;switch(e.type){case o.JSXSyntax.JSXIdentifier:t=e.name;break;case o.JSXSyntax.JSXNamespacedName:var n=e;t=d(n.namespace)+`:`+d(n.name);break;case o.JSXSyntax.JSXMemberExpression:var r=e;t=d(r.object)+`.`+d(r.property)}return t}t.JSXParser=function(e){r(t,e);function t(t,n,r){return e.call(this,t,n,r)||this}return t.prototype.parsePrimaryExpression=function(){return this.match(`<`)?this.parseJSXRoot():e.prototype.parsePrimaryExpression.call(this)},t.prototype.startJSX=function(){this.scanner.index=this.startMarker.index,this.scanner.lineNumber=this.startMarker.line,this.scanner.lineStart=this.startMarker.index-this.startMarker.column},t.prototype.finishJSX=function(){this.nextToken()},t.prototype.reenterJSX=function(){this.startJSX(),this.expectJSX(`}`),this.config.tokens&&this.tokens.pop()},t.prototype.createJSXNode=function(){return this.collectComments(),{index:this.scanner.index,line:this.scanner.lineNumber,column:this.scanner.index-this.scanner.lineStart}},t.prototype.createJSXChildNode=function(){return{index:this.scanner.index,line:this.scanner.lineNumber,column:this.scanner.index-this.scanner.lineStart}},t.prototype.scanXHTMLEntity=function(e){for(var t=`&`,n=!0,r=!1,a=!1,o=!1;!this.scanner.eof()&&n&&!r;){var s=this.scanner.source[this.scanner.index];if(s===e)break;if(r=s===`;`,t+=s,++this.scanner.index,!r)switch(t.length){case 2:a=s===`#`;break;case 3:a&&(o=s===`x`,n=o||i.Character.isDecimalDigit(s.charCodeAt(0)),a&&=!o);break;default:n&&=!(a&&!i.Character.isDecimalDigit(s.charCodeAt(0))),n&&=!(o&&!i.Character.isHexDigit(s.charCodeAt(0)))}}if(n&&r&&t.length>2){var c=t.substr(1,t.length-2);a&&c.length>1?t=String.fromCharCode(parseInt(c.substr(1),10)):o&&c.length>2?t=String.fromCharCode(parseInt(`0`+c.substr(1),16)):!a&&!o&&u.XHTMLEntities[c]&&(t=u.XHTMLEntities[c])}return t},t.prototype.lexJSX=function(){var e=this.scanner.source.charCodeAt(this.scanner.index);if(e===60||e===62||e===47||e===58||e===61||e===123||e===125){var t=this.scanner.source[this.scanner.index++];return{type:7,value:t,lineNumber:this.scanner.lineNumber,lineStart:this.scanner.lineStart,start:this.scanner.index-1,end:this.scanner.index}}if(e===34||e===39){for(var n=this.scanner.index,r=this.scanner.source[this.scanner.index++],a=``;!this.scanner.eof();){var o=this.scanner.source[this.scanner.index++];if(o===r)break;a+=o===`&`?this.scanXHTMLEntity(r):o}return{type:8,value:a,lineNumber:this.scanner.lineNumber,lineStart:this.scanner.lineStart,start:n,end:this.scanner.index}}if(e===46){var s=this.scanner.source.charCodeAt(this.scanner.index+1),c=this.scanner.source.charCodeAt(this.scanner.index+2),t=s===46&&c===46?`...`:`.`,n=this.scanner.index;return this.scanner.index+=t.length,{type:7,value:t,lineNumber:this.scanner.lineNumber,lineStart:this.scanner.lineStart,start:n,end:this.scanner.index}}if(e===96)return{type:10,value:``,lineNumber:this.scanner.lineNumber,lineStart:this.scanner.lineStart,start:this.scanner.index,end:this.scanner.index};if(i.Character.isIdentifierStart(e)&&e!==92){var n=this.scanner.index;for(++this.scanner.index;!this.scanner.eof();){var o=this.scanner.source.charCodeAt(this.scanner.index);if(i.Character.isIdentifierPart(o)&&o!==92)++this.scanner.index;else if(o===45)++this.scanner.index;else break}return{type:100,value:this.scanner.source.slice(n,this.scanner.index),lineNumber:this.scanner.lineNumber,lineStart:this.scanner.lineStart,start:n,end:this.scanner.index}}return this.scanner.lex()},t.prototype.nextJSXToken=function(){this.collectComments(),this.startMarker.index=this.scanner.index,this.startMarker.line=this.scanner.lineNumber,this.startMarker.column=this.scanner.index-this.scanner.lineStart;var e=this.lexJSX();return this.lastMarker.index=this.scanner.index,this.lastMarker.line=this.scanner.lineNumber,this.lastMarker.column=this.scanner.index-this.scanner.lineStart,this.config.tokens&&this.tokens.push(this.convertToken(e)),e},t.prototype.nextJSXText=function(){this.startMarker.index=this.scanner.index,this.startMarker.line=this.scanner.lineNumber,this.startMarker.column=this.scanner.index-this.scanner.lineStart;for(var e=this.scanner.index,t=``;!this.scanner.eof();){var n=this.scanner.source[this.scanner.index];if(n===`{`||n===`<`)break;++this.scanner.index,t+=n,i.Character.isLineTerminator(n.charCodeAt(0))&&(++this.scanner.lineNumber,n===`\r`&&this.scanner.source[this.scanner.index]===`
`&&++this.scanner.index,this.scanner.lineStart=this.scanner.index)}this.lastMarker.index=this.scanner.index,this.lastMarker.line=this.scanner.lineNumber,this.lastMarker.column=this.scanner.index-this.scanner.lineStart;var r={type:101,value:t,lineNumber:this.scanner.lineNumber,lineStart:this.scanner.lineStart,start:e,end:this.scanner.index};return t.length>0&&this.config.tokens&&this.tokens.push(this.convertToken(r)),r},t.prototype.peekJSXToken=function(){var e=this.scanner.saveState();this.scanner.scanComments();var t=this.lexJSX();return this.scanner.restoreState(e),t},t.prototype.expectJSX=function(e){var t=this.nextJSXToken();(t.type!==7||t.value!==e)&&this.throwUnexpectedToken(t)},t.prototype.matchJSX=function(e){var t=this.peekJSXToken();return t.type===7&&t.value===e},t.prototype.parseJSXIdentifier=function(){var e=this.createJSXNode(),t=this.nextJSXToken();return t.type!==100&&this.throwUnexpectedToken(t),this.finalize(e,new a.JSXIdentifier(t.value))},t.prototype.parseJSXElementName=function(){var e=this.createJSXNode(),t=this.parseJSXIdentifier();if(this.matchJSX(`:`)){var n=t;this.expectJSX(`:`);var r=this.parseJSXIdentifier();t=this.finalize(e,new a.JSXNamespacedName(n,r))}else if(this.matchJSX(`.`))for(;this.matchJSX(`.`);){var i=t;this.expectJSX(`.`);var o=this.parseJSXIdentifier();t=this.finalize(e,new a.JSXMemberExpression(i,o))}return t},t.prototype.parseJSXAttributeName=function(){var e=this.createJSXNode(),t,n=this.parseJSXIdentifier();if(this.matchJSX(`:`)){var r=n;this.expectJSX(`:`);var i=this.parseJSXIdentifier();t=this.finalize(e,new a.JSXNamespacedName(r,i))}else t=n;return t},t.prototype.parseJSXStringLiteralAttribute=function(){var e=this.createJSXNode(),t=this.nextJSXToken();t.type!==8&&this.throwUnexpectedToken(t);var n=this.getTokenRaw(t);return this.finalize(e,new s.Literal(t.value,n))},t.prototype.parseJSXExpressionAttribute=function(){var e=this.createJSXNode();this.expectJSX(`{`),this.finishJSX(),this.match(`}`)&&this.tolerateError(`JSX attributes must only be assigned a non-empty expression`);var t=this.parseAssignmentExpression();return this.reenterJSX(),this.finalize(e,new a.JSXExpressionContainer(t))},t.prototype.parseJSXAttributeValue=function(){return this.matchJSX(`{`)?this.parseJSXExpressionAttribute():this.matchJSX(`<`)?this.parseJSXElement():this.parseJSXStringLiteralAttribute()},t.prototype.parseJSXNameValueAttribute=function(){var e=this.createJSXNode(),t=this.parseJSXAttributeName(),n=null;return this.matchJSX(`=`)&&(this.expectJSX(`=`),n=this.parseJSXAttributeValue()),this.finalize(e,new a.JSXAttribute(t,n))},t.prototype.parseJSXSpreadAttribute=function(){var e=this.createJSXNode();this.expectJSX(`{`),this.expectJSX(`...`),this.finishJSX();var t=this.parseAssignmentExpression();return this.reenterJSX(),this.finalize(e,new a.JSXSpreadAttribute(t))},t.prototype.parseJSXAttributes=function(){for(var e=[];!this.matchJSX(`/`)&&!this.matchJSX(`>`);){var t=this.matchJSX(`{`)?this.parseJSXSpreadAttribute():this.parseJSXNameValueAttribute();e.push(t)}return e},t.prototype.parseJSXOpeningElement=function(){var e=this.createJSXNode();this.expectJSX(`<`);var t=this.parseJSXElementName(),n=this.parseJSXAttributes(),r=this.matchJSX(`/`);return r&&this.expectJSX(`/`),this.expectJSX(`>`),this.finalize(e,new a.JSXOpeningElement(t,r,n))},t.prototype.parseJSXBoundaryElement=function(){var e=this.createJSXNode();if(this.expectJSX(`<`),this.matchJSX(`/`)){this.expectJSX(`/`);var t=this.parseJSXElementName();return this.expectJSX(`>`),this.finalize(e,new a.JSXClosingElement(t))}var n=this.parseJSXElementName(),r=this.parseJSXAttributes(),i=this.matchJSX(`/`);return i&&this.expectJSX(`/`),this.expectJSX(`>`),this.finalize(e,new a.JSXOpeningElement(n,i,r))},t.prototype.parseJSXEmptyExpression=function(){var e=this.createJSXChildNode();return this.collectComments(),this.lastMarker.index=this.scanner.index,this.lastMarker.line=this.scanner.lineNumber,this.lastMarker.column=this.scanner.index-this.scanner.lineStart,this.finalize(e,new a.JSXEmptyExpression)},t.prototype.parseJSXExpressionContainer=function(){var e=this.createJSXNode();this.expectJSX(`{`);var t;return this.matchJSX(`}`)?(t=this.parseJSXEmptyExpression(),this.expectJSX(`}`)):(this.finishJSX(),t=this.parseAssignmentExpression(),this.reenterJSX()),this.finalize(e,new a.JSXExpressionContainer(t))},t.prototype.parseJSXChildren=function(){for(var e=[];!this.scanner.eof();){var t=this.createJSXChildNode(),n=this.nextJSXText();if(n.start<n.end){var r=this.getTokenRaw(n),i=this.finalize(t,new a.JSXText(n.value,r));e.push(i)}if(this.scanner.source[this.scanner.index]===`{`){var o=this.parseJSXExpressionContainer();e.push(o)}else break}return e},t.prototype.parseComplexJSXElement=function(e){for(var t=[];!this.scanner.eof();){e.children=e.children.concat(this.parseJSXChildren());var n=this.createJSXChildNode(),r=this.parseJSXBoundaryElement();if(r.type===o.JSXSyntax.JSXOpeningElement){var i=r;if(i.selfClosing){var s=this.finalize(n,new a.JSXElement(i,[],null));e.children.push(s)}else t.push(e),e={node:n,opening:i,closing:null,children:[]}}if(r.type===o.JSXSyntax.JSXClosingElement){e.closing=r;var c=d(e.opening.name);if(c!==d(e.closing.name)&&this.tolerateError(`Expected corresponding JSX closing tag for %0`,c),t.length>0){var s=this.finalize(e.node,new a.JSXElement(e.opening,e.children,e.closing));e=t[t.length-1],e.children.push(s),t.pop()}else break}}return e},t.prototype.parseJSXElement=function(){var e=this.createJSXNode(),t=this.parseJSXOpeningElement(),n=[],r=null;if(!t.selfClosing){var i=this.parseComplexJSXElement({node:e,opening:t,closing:r,children:n});n=i.children,r=i.closing}return this.finalize(e,new a.JSXElement(t,n,r))},t.prototype.parseJSXRoot=function(){this.config.tokens&&this.tokens.pop(),this.startJSX();var e=this.parseJSXElement();return this.finishJSX(),e},t.prototype.isStartOfExpression=function(){return e.prototype.isStartOfExpression.call(this)||this.match(`<`)},t}(c.Parser)},function(e,t){Object.defineProperty(t,"__esModule",{value:!0});var n={NonAsciiIdentifierStart:/[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDEC0-\uDEF8]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]/,NonAsciiIdentifierPart:/[\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u08A0-\u08B4\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D01-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1CD0-\u1CD2\u1CD4-\u1CF6\u1CF8\u1CF9\u1D00-\u1DF5\u1DFC-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C4\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF30-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDEC0-\uDEF8]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F]|\uD82C[\uDC00\uDC01]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/};t.Character={fromCodePoint:function(e){return e<65536?String.fromCharCode(e):String.fromCharCode(55296+(e-65536>>10))+String.fromCharCode(56320+(e-65536&1023))},isWhiteSpace:function(e){return e===32||e===9||e===11||e===12||e===160||e>=5760&&[5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279].indexOf(e)>=0},isLineTerminator:function(e){return e===10||e===13||e===8232||e===8233},isIdentifierStart:function(e){return e===36||e===95||e>=65&&e<=90||e>=97&&e<=122||e===92||e>=128&&n.NonAsciiIdentifierStart.test(t.Character.fromCodePoint(e))},isIdentifierPart:function(e){return e===36||e===95||e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===92||e>=128&&n.NonAsciiIdentifierPart.test(t.Character.fromCodePoint(e))},isDecimalDigit:function(e){return e>=48&&e<=57},isHexDigit:function(e){return e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102},isOctalDigit:function(e){return e>=48&&e<=55}}},function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(6);t.JSXClosingElement=function(){function e(e){this.type=r.JSXSyntax.JSXClosingElement,this.name=e}return e}(),t.JSXElement=function(){function e(e,t,n){this.type=r.JSXSyntax.JSXElement,this.openingElement=e,this.children=t,this.closingElement=n}return e}(),t.JSXEmptyExpression=function(){function e(){this.type=r.JSXSyntax.JSXEmptyExpression}return e}(),t.JSXExpressionContainer=function(){function e(e){this.type=r.JSXSyntax.JSXExpressionContainer,this.expression=e}return e}(),t.JSXIdentifier=function(){function e(e){this.type=r.JSXSyntax.JSXIdentifier,this.name=e}return e}(),t.JSXMemberExpression=function(){function e(e,t){this.type=r.JSXSyntax.JSXMemberExpression,this.object=e,this.property=t}return e}(),t.JSXAttribute=function(){function e(e,t){this.type=r.JSXSyntax.JSXAttribute,this.name=e,this.value=t}return e}(),t.JSXNamespacedName=function(){function e(e,t){this.type=r.JSXSyntax.JSXNamespacedName,this.namespace=e,this.name=t}return e}(),t.JSXOpeningElement=function(){function e(e,t,n){this.type=r.JSXSyntax.JSXOpeningElement,this.name=e,this.selfClosing=t,this.attributes=n}return e}(),t.JSXSpreadAttribute=function(){function e(e){this.type=r.JSXSyntax.JSXSpreadAttribute,this.argument=e}return e}(),t.JSXText=function(){function e(e,t){this.type=r.JSXSyntax.JSXText,this.value=e,this.raw=t}return e}()},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.JSXSyntax={JSXAttribute:`JSXAttribute`,JSXClosingElement:`JSXClosingElement`,JSXElement:`JSXElement`,JSXEmptyExpression:`JSXEmptyExpression`,JSXExpressionContainer:`JSXExpressionContainer`,JSXIdentifier:`JSXIdentifier`,JSXMemberExpression:`JSXMemberExpression`,JSXNamespacedName:`JSXNamespacedName`,JSXOpeningElement:`JSXOpeningElement`,JSXSpreadAttribute:`JSXSpreadAttribute`,JSXText:`JSXText`}},function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(2);t.ArrayExpression=function(){function e(e){this.type=r.Syntax.ArrayExpression,this.elements=e}return e}(),t.ArrayPattern=function(){function e(e){this.type=r.Syntax.ArrayPattern,this.elements=e}return e}(),t.ArrowFunctionExpression=function(){function e(e,t,n){this.type=r.Syntax.ArrowFunctionExpression,this.id=null,this.params=e,this.body=t,this.generator=!1,this.expression=n,this.async=!1}return e}(),t.AssignmentExpression=function(){function e(e,t,n){this.type=r.Syntax.AssignmentExpression,this.operator=e,this.left=t,this.right=n}return e}(),t.AssignmentPattern=function(){function e(e,t){this.type=r.Syntax.AssignmentPattern,this.left=e,this.right=t}return e}(),t.AsyncArrowFunctionExpression=function(){function e(e,t,n){this.type=r.Syntax.ArrowFunctionExpression,this.id=null,this.params=e,this.body=t,this.generator=!1,this.expression=n,this.async=!0}return e}(),t.AsyncFunctionDeclaration=function(){function e(e,t,n){this.type=r.Syntax.FunctionDeclaration,this.id=e,this.params=t,this.body=n,this.generator=!1,this.expression=!1,this.async=!0}return e}(),t.AsyncFunctionExpression=function(){function e(e,t,n){this.type=r.Syntax.FunctionExpression,this.id=e,this.params=t,this.body=n,this.generator=!1,this.expression=!1,this.async=!0}return e}(),t.AwaitExpression=function(){function e(e){this.type=r.Syntax.AwaitExpression,this.argument=e}return e}(),t.BinaryExpression=function(){function e(e,t,n){var i=e===`||`||e===`&&`;this.type=i?r.Syntax.LogicalExpression:r.Syntax.BinaryExpression,this.operator=e,this.left=t,this.right=n}return e}(),t.BlockStatement=function(){function e(e){this.type=r.Syntax.BlockStatement,this.body=e}return e}(),t.BreakStatement=function(){function e(e){this.type=r.Syntax.BreakStatement,this.label=e}return e}(),t.CallExpression=function(){function e(e,t){this.type=r.Syntax.CallExpression,this.callee=e,this.arguments=t}return e}(),t.CatchClause=function(){function e(e,t){this.type=r.Syntax.CatchClause,this.param=e,this.body=t}return e}(),t.ClassBody=function(){function e(e){this.type=r.Syntax.ClassBody,this.body=e}return e}(),t.ClassDeclaration=function(){function e(e,t,n){this.type=r.Syntax.ClassDeclaration,this.id=e,this.superClass=t,this.body=n}return e}(),t.ClassExpression=function(){function e(e,t,n){this.type=r.Syntax.ClassExpression,this.id=e,this.superClass=t,this.body=n}return e}(),t.ComputedMemberExpression=function(){function e(e,t){this.type=r.Syntax.MemberExpression,this.computed=!0,this.object=e,this.property=t}return e}(),t.ConditionalExpression=function(){function e(e,t,n){this.type=r.Syntax.ConditionalExpression,this.test=e,this.consequent=t,this.alternate=n}return e}(),t.ContinueStatement=function(){function e(e){this.type=r.Syntax.ContinueStatement,this.label=e}return e}(),t.DebuggerStatement=function(){function e(){this.type=r.Syntax.DebuggerStatement}return e}(),t.Directive=function(){function e(e,t){this.type=r.Syntax.ExpressionStatement,this.expression=e,this.directive=t}return e}(),t.DoWhileStatement=function(){function e(e,t){this.type=r.Syntax.DoWhileStatement,this.body=e,this.test=t}return e}(),t.EmptyStatement=function(){function e(){this.type=r.Syntax.EmptyStatement}return e}(),t.ExportAllDeclaration=function(){function e(e){this.type=r.Syntax.ExportAllDeclaration,this.source=e}return e}(),t.ExportDefaultDeclaration=function(){function e(e){this.type=r.Syntax.ExportDefaultDeclaration,this.declaration=e}return e}(),t.ExportNamedDeclaration=function(){function e(e,t,n){this.type=r.Syntax.ExportNamedDeclaration,this.declaration=e,this.specifiers=t,this.source=n}return e}(),t.ExportSpecifier=function(){function e(e,t){this.type=r.Syntax.ExportSpecifier,this.exported=t,this.local=e}return e}(),t.ExpressionStatement=function(){function e(e){this.type=r.Syntax.ExpressionStatement,this.expression=e}return e}(),t.ForInStatement=function(){function e(e,t,n){this.type=r.Syntax.ForInStatement,this.left=e,this.right=t,this.body=n,this.each=!1}return e}(),t.ForOfStatement=function(){function e(e,t,n){this.type=r.Syntax.ForOfStatement,this.left=e,this.right=t,this.body=n}return e}(),t.ForStatement=function(){function e(e,t,n,i){this.type=r.Syntax.ForStatement,this.init=e,this.test=t,this.update=n,this.body=i}return e}(),t.FunctionDeclaration=function(){function e(e,t,n,i){this.type=r.Syntax.FunctionDeclaration,this.id=e,this.params=t,this.body=n,this.generator=i,this.expression=!1,this.async=!1}return e}(),t.FunctionExpression=function(){function e(e,t,n,i){this.type=r.Syntax.FunctionExpression,this.id=e,this.params=t,this.body=n,this.generator=i,this.expression=!1,this.async=!1}return e}(),t.Identifier=function(){function e(e){this.type=r.Syntax.Identifier,this.name=e}return e}(),t.IfStatement=function(){function e(e,t,n){this.type=r.Syntax.IfStatement,this.test=e,this.consequent=t,this.alternate=n}return e}(),t.ImportDeclaration=function(){function e(e,t){this.type=r.Syntax.ImportDeclaration,this.specifiers=e,this.source=t}return e}(),t.ImportDefaultSpecifier=function(){function e(e){this.type=r.Syntax.ImportDefaultSpecifier,this.local=e}return e}(),t.ImportNamespaceSpecifier=function(){function e(e){this.type=r.Syntax.ImportNamespaceSpecifier,this.local=e}return e}(),t.ImportSpecifier=function(){function e(e,t){this.type=r.Syntax.ImportSpecifier,this.local=e,this.imported=t}return e}(),t.LabeledStatement=function(){function e(e,t){this.type=r.Syntax.LabeledStatement,this.label=e,this.body=t}return e}(),t.Literal=function(){function e(e,t){this.type=r.Syntax.Literal,this.value=e,this.raw=t}return e}(),t.MetaProperty=function(){function e(e,t){this.type=r.Syntax.MetaProperty,this.meta=e,this.property=t}return e}(),t.MethodDefinition=function(){function e(e,t,n,i,a){this.type=r.Syntax.MethodDefinition,this.key=e,this.computed=t,this.value=n,this.kind=i,this.static=a}return e}(),t.Module=function(){function e(e){this.type=r.Syntax.Program,this.body=e,this.sourceType=`module`}return e}(),t.NewExpression=function(){function e(e,t){this.type=r.Syntax.NewExpression,this.callee=e,this.arguments=t}return e}(),t.ObjectExpression=function(){function e(e){this.type=r.Syntax.ObjectExpression,this.properties=e}return e}(),t.ObjectPattern=function(){function e(e){this.type=r.Syntax.ObjectPattern,this.properties=e}return e}(),t.Property=function(){function e(e,t,n,i,a,o){this.type=r.Syntax.Property,this.key=t,this.computed=n,this.value=i,this.kind=e,this.method=a,this.shorthand=o}return e}(),t.RegexLiteral=function(){function e(e,t,n,i){this.type=r.Syntax.Literal,this.value=e,this.raw=t,this.regex={pattern:n,flags:i}}return e}(),t.RestElement=function(){function e(e){this.type=r.Syntax.RestElement,this.argument=e}return e}(),t.ReturnStatement=function(){function e(e){this.type=r.Syntax.ReturnStatement,this.argument=e}return e}(),t.Script=function(){function e(e){this.type=r.Syntax.Program,this.body=e,this.sourceType=`script`}return e}(),t.SequenceExpression=function(){function e(e){this.type=r.Syntax.SequenceExpression,this.expressions=e}return e}(),t.SpreadElement=function(){function e(e){this.type=r.Syntax.SpreadElement,this.argument=e}return e}(),t.StaticMemberExpression=function(){function e(e,t){this.type=r.Syntax.MemberExpression,this.computed=!1,this.object=e,this.property=t}return e}(),t.Super=function(){function e(){this.type=r.Syntax.Super}return e}(),t.SwitchCase=function(){function e(e,t){this.type=r.Syntax.SwitchCase,this.test=e,this.consequent=t}return e}(),t.SwitchStatement=function(){function e(e,t){this.type=r.Syntax.SwitchStatement,this.discriminant=e,this.cases=t}return e}(),t.TaggedTemplateExpression=function(){function e(e,t){this.type=r.Syntax.TaggedTemplateExpression,this.tag=e,this.quasi=t}return e}(),t.TemplateElement=function(){function e(e,t){this.type=r.Syntax.TemplateElement,this.value=e,this.tail=t}return e}(),t.TemplateLiteral=function(){function e(e,t){this.type=r.Syntax.TemplateLiteral,this.quasis=e,this.expressions=t}return e}(),t.ThisExpression=function(){function e(){this.type=r.Syntax.ThisExpression}return e}(),t.ThrowStatement=function(){function e(e){this.type=r.Syntax.ThrowStatement,this.argument=e}return e}(),t.TryStatement=function(){function e(e,t,n){this.type=r.Syntax.TryStatement,this.block=e,this.handler=t,this.finalizer=n}return e}(),t.UnaryExpression=function(){function e(e,t){this.type=r.Syntax.UnaryExpression,this.operator=e,this.argument=t,this.prefix=!0}return e}(),t.UpdateExpression=function(){function e(e,t,n){this.type=r.Syntax.UpdateExpression,this.operator=e,this.argument=t,this.prefix=n}return e}(),t.VariableDeclaration=function(){function e(e,t){this.type=r.Syntax.VariableDeclaration,this.declarations=e,this.kind=t}return e}(),t.VariableDeclarator=function(){function e(e,t){this.type=r.Syntax.VariableDeclarator,this.id=e,this.init=t}return e}(),t.WhileStatement=function(){function e(e,t){this.type=r.Syntax.WhileStatement,this.test=e,this.body=t}return e}(),t.WithStatement=function(){function e(e,t){this.type=r.Syntax.WithStatement,this.object=e,this.body=t}return e}(),t.YieldExpression=function(){function e(e,t){this.type=r.Syntax.YieldExpression,this.argument=e,this.delegate=t}return e}()},function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(9),i=n(10),a=n(11),o=n(7),s=n(12),c=n(2),l=n(13),u=`ArrowParameterPlaceHolder`;t.Parser=function(){function e(e,t,n){t===void 0&&(t={}),this.config={range:typeof t.range==`boolean`&&t.range,loc:typeof t.loc==`boolean`&&t.loc,source:null,tokens:typeof t.tokens==`boolean`&&t.tokens,comment:typeof t.comment==`boolean`&&t.comment,tolerant:typeof t.tolerant==`boolean`&&t.tolerant},this.config.loc&&t.source&&t.source!==null&&(this.config.source=String(t.source)),this.delegate=n,this.errorHandler=new i.ErrorHandler,this.errorHandler.tolerant=this.config.tolerant,this.scanner=new s.Scanner(e,this.errorHandler),this.scanner.trackComment=this.config.comment,this.operatorPrecedence={")":0,";":0,",":0,"=":0,"]":0,"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"===":6,"!==":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,">>>":8,"+":9,"-":9,"*":11,"/":11,"%":11},this.lookahead={type:2,value:``,lineNumber:this.scanner.lineNumber,lineStart:0,start:0,end:0},this.hasLineTerminator=!1,this.context={isModule:!1,await:!1,allowIn:!0,allowStrictDirective:!0,allowYield:!0,firstCoverInitializedNameError:null,isAssignmentTarget:!1,isBindingElement:!1,inFunctionBody:!1,inIteration:!1,inSwitch:!1,labelSet:{},strict:!1},this.tokens=[],this.startMarker={index:0,line:this.scanner.lineNumber,column:0},this.lastMarker={index:0,line:this.scanner.lineNumber,column:0},this.nextToken(),this.lastMarker={index:this.scanner.index,line:this.scanner.lineNumber,column:this.scanner.index-this.scanner.lineStart}}return e.prototype.throwError=function(e){var t=Array.prototype.slice.call(arguments,1),n=e.replace(/%(\d)/g,function(e,n){return r.assert(n<t.length,`Message reference must be in range`),t[n]}),i=this.lastMarker.index,a=this.lastMarker.line,o=this.lastMarker.column+1;throw this.errorHandler.createError(i,a,o,n)},e.prototype.tolerateError=function(e){var t=Array.prototype.slice.call(arguments,1),n=e.replace(/%(\d)/g,function(e,n){return r.assert(n<t.length,`Message reference must be in range`),t[n]}),i=this.lastMarker.index,a=this.scanner.lineNumber,o=this.lastMarker.column+1;this.errorHandler.tolerateError(i,a,o,n)},e.prototype.unexpectedTokenError=function(e,t){var n=t||a.Messages.UnexpectedToken,r;if(e?(t||(n=e.type===2?a.Messages.UnexpectedEOS:e.type===3?a.Messages.UnexpectedIdentifier:e.type===6?a.Messages.UnexpectedNumber:e.type===8?a.Messages.UnexpectedString:e.type===10?a.Messages.UnexpectedTemplate:a.Messages.UnexpectedToken,e.type===4&&(this.scanner.isFutureReservedWord(e.value)?n=a.Messages.UnexpectedReserved:this.context.strict&&this.scanner.isStrictModeReservedWord(e.value)&&(n=a.Messages.StrictReservedWord))),r=e.value):r=`ILLEGAL`,n=n.replace(`%0`,r),e&&typeof e.lineNumber==`number`){var i=e.start,o=e.lineNumber,s=this.lastMarker.index-this.lastMarker.column,c=e.start-s+1;return this.errorHandler.createError(i,o,c,n)}var i=this.lastMarker.index,o=this.lastMarker.line,c=this.lastMarker.column+1;return this.errorHandler.createError(i,o,c,n)},e.prototype.throwUnexpectedToken=function(e,t){throw this.unexpectedTokenError(e,t)},e.prototype.tolerateUnexpectedToken=function(e,t){this.errorHandler.tolerate(this.unexpectedTokenError(e,t))},e.prototype.collectComments=function(){if(!this.config.comment)this.scanner.scanComments();else{var e=this.scanner.scanComments();if(e.length>0&&this.delegate)for(var t=0;t<e.length;++t){var n=e[t],r=void 0;r={type:n.multiLine?`BlockComment`:`LineComment`,value:this.scanner.source.slice(n.slice[0],n.slice[1])},this.config.range&&(r.range=n.range),this.config.loc&&(r.loc=n.loc);var i={start:{line:n.loc.start.line,column:n.loc.start.column,offset:n.range[0]},end:{line:n.loc.end.line,column:n.loc.end.column,offset:n.range[1]}};this.delegate(r,i)}}},e.prototype.getTokenRaw=function(e){return this.scanner.source.slice(e.start,e.end)},e.prototype.convertToken=function(e){var t={type:l.TokenName[e.type],value:this.getTokenRaw(e)};return this.config.range&&(t.range=[e.start,e.end]),this.config.loc&&(t.loc={start:{line:this.startMarker.line,column:this.startMarker.column},end:{line:this.scanner.lineNumber,column:this.scanner.index-this.scanner.lineStart}}),e.type===9&&(t.regex={pattern:e.pattern,flags:e.flags}),t},e.prototype.nextToken=function(){var e=this.lookahead;this.lastMarker.index=this.scanner.index,this.lastMarker.line=this.scanner.lineNumber,this.lastMarker.column=this.scanner.index-this.scanner.lineStart,this.collectComments(),this.scanner.index!==this.startMarker.index&&(this.startMarker.index=this.scanner.index,this.startMarker.line=this.scanner.lineNumber,this.startMarker.column=this.scanner.index-this.scanner.lineStart);var t=this.scanner.lex();return this.hasLineTerminator=e.lineNumber!==t.lineNumber,t&&this.context.strict&&t.type===3&&this.scanner.isStrictModeReservedWord(t.value)&&(t.type=4),this.lookahead=t,this.config.tokens&&t.type!==2&&this.tokens.push(this.convertToken(t)),e},e.prototype.nextRegexToken=function(){this.collectComments();var e=this.scanner.scanRegExp();return this.config.tokens&&(this.tokens.pop(),this.tokens.push(this.convertToken(e))),this.lookahead=e,this.nextToken(),e},e.prototype.createNode=function(){return{index:this.startMarker.index,line:this.startMarker.line,column:this.startMarker.column}},e.prototype.startNode=function(e,t){t===void 0&&(t=0);var n=e.start-e.lineStart,r=e.lineNumber;return n<0&&(n+=t,r--),{index:e.start,line:r,column:n}},e.prototype.finalize=function(e,t){if(this.config.range&&(t.range=[e.index,this.lastMarker.index]),this.config.loc&&(t.loc={start:{line:e.line,column:e.column},end:{line:this.lastMarker.line,column:this.lastMarker.column}},this.config.source&&(t.loc.source=this.config.source)),this.delegate){var n={start:{line:e.line,column:e.column,offset:e.index},end:{line:this.lastMarker.line,column:this.lastMarker.column,offset:this.lastMarker.index}};this.delegate(t,n)}return t},e.prototype.expect=function(e){var t=this.nextToken();(t.type!==7||t.value!==e)&&this.throwUnexpectedToken(t)},e.prototype.expectCommaSeparator=function(){if(this.config.tolerant){var e=this.lookahead;e.type===7&&e.value===`,`?this.nextToken():e.type===7&&e.value===`;`?(this.nextToken(),this.tolerateUnexpectedToken(e)):this.tolerateUnexpectedToken(e,a.Messages.UnexpectedToken)}else this.expect(`,`)},e.prototype.expectKeyword=function(e){var t=this.nextToken();(t.type!==4||t.value!==e)&&this.throwUnexpectedToken(t)},e.prototype.match=function(e){return this.lookahead.type===7&&this.lookahead.value===e},e.prototype.matchKeyword=function(e){return this.lookahead.type===4&&this.lookahead.value===e},e.prototype.matchContextualKeyword=function(e){return this.lookahead.type===3&&this.lookahead.value===e},e.prototype.matchAssign=function(){if(this.lookahead.type!==7)return!1;var e=this.lookahead.value;return e===`=`||e===`*=`||e===`**=`||e===`/=`||e===`%=`||e===`+=`||e===`-=`||e===`<<=`||e===`>>=`||e===`>>>=`||e===`&=`||e===`^=`||e===`|=`},e.prototype.isolateCoverGrammar=function(e){var t=this.context.isBindingElement,n=this.context.isAssignmentTarget,r=this.context.firstCoverInitializedNameError;this.context.isBindingElement=!0,this.context.isAssignmentTarget=!0,this.context.firstCoverInitializedNameError=null;var i=e.call(this);return this.context.firstCoverInitializedNameError!==null&&this.throwUnexpectedToken(this.context.firstCoverInitializedNameError),this.context.isBindingElement=t,this.context.isAssignmentTarget=n,this.context.firstCoverInitializedNameError=r,i},e.prototype.inheritCoverGrammar=function(e){var t=this.context.isBindingElement,n=this.context.isAssignmentTarget,r=this.context.firstCoverInitializedNameError;this.context.isBindingElement=!0,this.context.isAssignmentTarget=!0,this.context.firstCoverInitializedNameError=null;var i=e.call(this);return this.context.isBindingElement=this.context.isBindingElement&&t,this.context.isAssignmentTarget=this.context.isAssignmentTarget&&n,this.context.firstCoverInitializedNameError=r||this.context.firstCoverInitializedNameError,i},e.prototype.consumeSemicolon=function(){this.match(`;`)?this.nextToken():this.hasLineTerminator||(this.lookahead.type!==2&&!this.match(`}`)&&this.throwUnexpectedToken(this.lookahead),this.lastMarker.index=this.startMarker.index,this.lastMarker.line=this.startMarker.line,this.lastMarker.column=this.startMarker.column)},e.prototype.parsePrimaryExpression=function(){var e=this.createNode(),t,n,r;switch(this.lookahead.type){case 3:(this.context.isModule||this.context.await)&&this.lookahead.value===`await`&&this.tolerateUnexpectedToken(this.lookahead),t=this.matchAsyncFunction()?this.parseFunctionExpression():this.finalize(e,new o.Identifier(this.nextToken().value));break;case 6:case 8:this.context.strict&&this.lookahead.octal&&this.tolerateUnexpectedToken(this.lookahead,a.Messages.StrictOctalLiteral),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1,n=this.nextToken(),r=this.getTokenRaw(n),t=this.finalize(e,new o.Literal(n.value,r));break;case 1:this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1,n=this.nextToken(),r=this.getTokenRaw(n),t=this.finalize(e,new o.Literal(n.value===`true`,r));break;case 5:this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1,n=this.nextToken(),r=this.getTokenRaw(n),t=this.finalize(e,new o.Literal(null,r));break;case 10:t=this.parseTemplateLiteral();break;case 7:switch(this.lookahead.value){case`(`:this.context.isBindingElement=!1,t=this.inheritCoverGrammar(this.parseGroupExpression);break;case`[`:t=this.inheritCoverGrammar(this.parseArrayInitializer);break;case`{`:t=this.inheritCoverGrammar(this.parseObjectInitializer);break;case`/`:case`/=`:this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1,this.scanner.index=this.startMarker.index,n=this.nextRegexToken(),r=this.getTokenRaw(n),t=this.finalize(e,new o.RegexLiteral(n.regex,r,n.pattern,n.flags));break;default:t=this.throwUnexpectedToken(this.nextToken())}break;case 4:!this.context.strict&&this.context.allowYield&&this.matchKeyword(`yield`)?t=this.parseIdentifierName():!this.context.strict&&this.matchKeyword(`let`)?t=this.finalize(e,new o.Identifier(this.nextToken().value)):(this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1,this.matchKeyword(`function`)?t=this.parseFunctionExpression():this.matchKeyword(`this`)?(this.nextToken(),t=this.finalize(e,new o.ThisExpression)):t=this.matchKeyword(`class`)?this.parseClassExpression():this.throwUnexpectedToken(this.nextToken()));break;default:t=this.throwUnexpectedToken(this.nextToken())}return t},e.prototype.parseSpreadElement=function(){var e=this.createNode();this.expect(`...`);var t=this.inheritCoverGrammar(this.parseAssignmentExpression);return this.finalize(e,new o.SpreadElement(t))},e.prototype.parseArrayInitializer=function(){var e=this.createNode(),t=[];for(this.expect(`[`);!this.match(`]`);)if(this.match(`,`))this.nextToken(),t.push(null);else if(this.match(`...`)){var n=this.parseSpreadElement();this.match(`]`)||(this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1,this.expect(`,`)),t.push(n)}else t.push(this.inheritCoverGrammar(this.parseAssignmentExpression)),this.match(`]`)||this.expect(`,`);return this.expect(`]`),this.finalize(e,new o.ArrayExpression(t))},e.prototype.parsePropertyMethod=function(e){this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1;var t=this.context.strict,n=this.context.allowStrictDirective;this.context.allowStrictDirective=e.simple;var r=this.isolateCoverGrammar(this.parseFunctionSourceElements);return this.context.strict&&e.firstRestricted&&this.tolerateUnexpectedToken(e.firstRestricted,e.message),this.context.strict&&e.stricted&&this.tolerateUnexpectedToken(e.stricted,e.message),this.context.strict=t,this.context.allowStrictDirective=n,r},e.prototype.parsePropertyMethodFunction=function(){var e=!1,t=this.createNode(),n=this.context.allowYield;this.context.allowYield=!0;var r=this.parseFormalParameters(),i=this.parsePropertyMethod(r);return this.context.allowYield=n,this.finalize(t,new o.FunctionExpression(null,r.params,i,e))},e.prototype.parsePropertyMethodAsyncFunction=function(){var e=this.createNode(),t=this.context.allowYield,n=this.context.await;this.context.allowYield=!1,this.context.await=!0;var r=this.parseFormalParameters(),i=this.parsePropertyMethod(r);return this.context.allowYield=t,this.context.await=n,this.finalize(e,new o.AsyncFunctionExpression(null,r.params,i))},e.prototype.parseObjectPropertyKey=function(){var e=this.createNode(),t=this.nextToken(),n;switch(t.type){case 8:case 6:this.context.strict&&t.octal&&this.tolerateUnexpectedToken(t,a.Messages.StrictOctalLiteral);var r=this.getTokenRaw(t);n=this.finalize(e,new o.Literal(t.value,r));break;case 3:case 1:case 5:case 4:n=this.finalize(e,new o.Identifier(t.value));break;case 7:t.value===`[`?(n=this.isolateCoverGrammar(this.parseAssignmentExpression),this.expect(`]`)):n=this.throwUnexpectedToken(t);break;default:n=this.throwUnexpectedToken(t)}return n},e.prototype.isPropertyKey=function(e,t){return e.type===c.Syntax.Identifier&&e.name===t||e.type===c.Syntax.Literal&&e.value===t},e.prototype.parseObjectProperty=function(e){var t=this.createNode(),n=this.lookahead,r,i=null,s=null,c=!1,l=!1,u=!1,d=!1;if(n.type===3){var f=n.value;this.nextToken(),c=this.match(`[`),d=!this.hasLineTerminator&&f===`async`&&!this.match(`:`)&&!this.match(`(`)&&!this.match(`*`)&&!this.match(`,`),i=d?this.parseObjectPropertyKey():this.finalize(t,new o.Identifier(f))}else this.match(`*`)?this.nextToken():(c=this.match(`[`),i=this.parseObjectPropertyKey());var p=this.qualifiedPropertyName(this.lookahead);if(n.type===3&&!d&&n.value===`get`&&p)r=`get`,c=this.match(`[`),i=this.parseObjectPropertyKey(),this.context.allowYield=!1,s=this.parseGetterMethod();else if(n.type===3&&!d&&n.value===`set`&&p)r=`set`,c=this.match(`[`),i=this.parseObjectPropertyKey(),s=this.parseSetterMethod();else if(n.type===7&&n.value===`*`&&p)r=`init`,c=this.match(`[`),i=this.parseObjectPropertyKey(),s=this.parseGeneratorMethod(),l=!0;else if(i||this.throwUnexpectedToken(this.lookahead),r=`init`,this.match(`:`)&&!d)!c&&this.isPropertyKey(i,`__proto__`)&&(e.value&&this.tolerateError(a.Messages.DuplicateProtoProperty),e.value=!0),this.nextToken(),s=this.inheritCoverGrammar(this.parseAssignmentExpression);else if(this.match(`(`))s=d?this.parsePropertyMethodAsyncFunction():this.parsePropertyMethodFunction(),l=!0;else if(n.type===3){var f=this.finalize(t,new o.Identifier(n.value));if(this.match(`=`)){this.context.firstCoverInitializedNameError=this.lookahead,this.nextToken(),u=!0;var m=this.isolateCoverGrammar(this.parseAssignmentExpression);s=this.finalize(t,new o.AssignmentPattern(f,m))}else u=!0,s=f}else this.throwUnexpectedToken(this.nextToken());return this.finalize(t,new o.Property(r,i,c,s,l,u))},e.prototype.parseObjectInitializer=function(){var e=this.createNode();this.expect(`{`);for(var t=[],n={value:!1};!this.match(`}`);)t.push(this.parseObjectProperty(n)),this.match(`}`)||this.expectCommaSeparator();return this.expect(`}`),this.finalize(e,new o.ObjectExpression(t))},e.prototype.parseTemplateHead=function(){r.assert(this.lookahead.head,`Template literal must start with a template head`);var e=this.createNode(),t=this.nextToken(),n=t.value,i=t.cooked;return this.finalize(e,new o.TemplateElement({raw:n,cooked:i},t.tail))},e.prototype.parseTemplateElement=function(){this.lookahead.type!==10&&this.throwUnexpectedToken();var e=this.createNode(),t=this.nextToken(),n=t.value,r=t.cooked;return this.finalize(e,new o.TemplateElement({raw:n,cooked:r},t.tail))},e.prototype.parseTemplateLiteral=function(){var e=this.createNode(),t=[],n=[],r=this.parseTemplateHead();for(n.push(r);!r.tail;)t.push(this.parseExpression()),r=this.parseTemplateElement(),n.push(r);return this.finalize(e,new o.TemplateLiteral(n,t))},e.prototype.reinterpretExpressionAsPattern=function(e){switch(e.type){case c.Syntax.Identifier:case c.Syntax.MemberExpression:case c.Syntax.RestElement:case c.Syntax.AssignmentPattern:break;case c.Syntax.SpreadElement:e.type=c.Syntax.RestElement,this.reinterpretExpressionAsPattern(e.argument);break;case c.Syntax.ArrayExpression:e.type=c.Syntax.ArrayPattern;for(var t=0;t<e.elements.length;t++)e.elements[t]!==null&&this.reinterpretExpressionAsPattern(e.elements[t]);break;case c.Syntax.ObjectExpression:e.type=c.Syntax.ObjectPattern;for(var t=0;t<e.properties.length;t++)this.reinterpretExpressionAsPattern(e.properties[t].value);break;case c.Syntax.AssignmentExpression:e.type=c.Syntax.AssignmentPattern,delete e.operator,this.reinterpretExpressionAsPattern(e.left)}},e.prototype.parseGroupExpression=function(){var e;if(this.expect(`(`),this.match(`)`))this.nextToken(),this.match(`=>`)||this.expect(`=>`),e={type:u,params:[],async:!1};else{var t=this.lookahead,n=[];if(this.match(`...`))e=this.parseRestElement(n),this.expect(`)`),this.match(`=>`)||this.expect(`=>`),e={type:u,params:[e],async:!1};else{var r=!1;if(this.context.isBindingElement=!0,e=this.inheritCoverGrammar(this.parseAssignmentExpression),this.match(`,`)){var i=[];for(this.context.isAssignmentTarget=!1,i.push(e);this.lookahead.type!==2&&this.match(`,`);){if(this.nextToken(),this.match(`)`)){this.nextToken();for(var a=0;a<i.length;a++)this.reinterpretExpressionAsPattern(i[a]);r=!0,e={type:u,params:i,async:!1}}else if(this.match(`...`)){this.context.isBindingElement||this.throwUnexpectedToken(this.lookahead),i.push(this.parseRestElement(n)),this.expect(`)`),this.match(`=>`)||this.expect(`=>`),this.context.isBindingElement=!1;for(var a=0;a<i.length;a++)this.reinterpretExpressionAsPattern(i[a]);r=!0,e={type:u,params:i,async:!1}}else i.push(this.inheritCoverGrammar(this.parseAssignmentExpression));if(r)break}r||(e=this.finalize(this.startNode(t),new o.SequenceExpression(i)))}if(!r){if(this.expect(`)`),this.match(`=>`)&&(e.type===c.Syntax.Identifier&&e.name===`yield`&&(r=!0,e={type:u,params:[e],async:!1}),!r)){if(this.context.isBindingElement||this.throwUnexpectedToken(this.lookahead),e.type===c.Syntax.SequenceExpression)for(var a=0;a<e.expressions.length;a++)this.reinterpretExpressionAsPattern(e.expressions[a]);else this.reinterpretExpressionAsPattern(e);e={type:u,params:e.type===c.Syntax.SequenceExpression?e.expressions:[e],async:!1}}this.context.isBindingElement=!1}}}return e},e.prototype.parseArguments=function(){this.expect(`(`);var e=[];if(!this.match(`)`))for(;;){var t=this.match(`...`)?this.parseSpreadElement():this.isolateCoverGrammar(this.parseAssignmentExpression);if(e.push(t),this.match(`)`)||(this.expectCommaSeparator(),this.match(`)`)))break}return this.expect(`)`),e},e.prototype.isIdentifierName=function(e){return e.type===3||e.type===4||e.type===1||e.type===5},e.prototype.parseIdentifierName=function(){var e=this.createNode(),t=this.nextToken();return this.isIdentifierName(t)||this.throwUnexpectedToken(t),this.finalize(e,new o.Identifier(t.value))},e.prototype.parseNewExpression=function(){var e=this.createNode(),t=this.parseIdentifierName();r.assert(t.name===`new`,"New expression must start with `new`");var n;if(this.match(`.`)){if(this.nextToken(),this.lookahead.type===3&&this.context.inFunctionBody&&this.lookahead.value===`target`){var i=this.parseIdentifierName();n=new o.MetaProperty(t,i)}else this.throwUnexpectedToken(this.lookahead)}else{var a=this.isolateCoverGrammar(this.parseLeftHandSideExpression),s=this.match(`(`)?this.parseArguments():[];n=new o.NewExpression(a,s),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1}return this.finalize(e,n)},e.prototype.parseAsyncArgument=function(){var e=this.parseAssignmentExpression();return this.context.firstCoverInitializedNameError=null,e},e.prototype.parseAsyncArguments=function(){this.expect(`(`);var e=[];if(!this.match(`)`))for(;;){var t=this.match(`...`)?this.parseSpreadElement():this.isolateCoverGrammar(this.parseAsyncArgument);if(e.push(t),this.match(`)`)||(this.expectCommaSeparator(),this.match(`)`)))break}return this.expect(`)`),e},e.prototype.parseLeftHandSideExpressionAllowCall=function(){var e=this.lookahead,t=this.matchContextualKeyword(`async`),n=this.context.allowIn;this.context.allowIn=!0;var r;for(this.matchKeyword(`super`)&&this.context.inFunctionBody?(r=this.createNode(),this.nextToken(),r=this.finalize(r,new o.Super),this.match(`(`)||this.match(`.`)||this.match(`[`)||this.throwUnexpectedToken(this.lookahead)):r=this.inheritCoverGrammar(this.matchKeyword(`new`)?this.parseNewExpression:this.parsePrimaryExpression);;)if(this.match(`.`)){this.context.isBindingElement=!1,this.context.isAssignmentTarget=!0,this.expect(`.`);var i=this.parseIdentifierName();r=this.finalize(this.startNode(e),new o.StaticMemberExpression(r,i))}else if(this.match(`(`)){var a=t&&e.lineNumber===this.lookahead.lineNumber;this.context.isBindingElement=!1,this.context.isAssignmentTarget=!1;var s=a?this.parseAsyncArguments():this.parseArguments();if(r=this.finalize(this.startNode(e),new o.CallExpression(r,s)),a&&this.match(`=>`)){for(var c=0;c<s.length;++c)this.reinterpretExpressionAsPattern(s[c]);r={type:u,params:s,async:!0}}}else if(this.match(`[`)){this.context.isBindingElement=!1,this.context.isAssignmentTarget=!0,this.expect(`[`);var i=this.isolateCoverGrammar(this.parseExpression);this.expect(`]`),r=this.finalize(this.startNode(e),new o.ComputedMemberExpression(r,i))}else if(this.lookahead.type===10&&this.lookahead.head){var l=this.parseTemplateLiteral();r=this.finalize(this.startNode(e),new o.TaggedTemplateExpression(r,l))}else break;return this.context.allowIn=n,r},e.prototype.parseSuper=function(){var e=this.createNode();return this.expectKeyword(`super`),!this.match(`[`)&&!this.match(`.`)&&this.throwUnexpectedToken(this.lookahead),this.finalize(e,new o.Super)},e.prototype.parseLeftHandSideExpression=function(){r.assert(this.context.allowIn,`callee of new expression always allow in keyword.`);for(var e=this.startNode(this.lookahead),t=this.matchKeyword(`super`)&&this.context.inFunctionBody?this.parseSuper():this.inheritCoverGrammar(this.matchKeyword(`new`)?this.parseNewExpression:this.parsePrimaryExpression);;)if(this.match(`[`)){this.context.isBindingElement=!1,this.context.isAssignmentTarget=!0,this.expect(`[`);var n=this.isolateCoverGrammar(this.parseExpression);this.expect(`]`),t=this.finalize(e,new o.ComputedMemberExpression(t,n))}else if(this.match(`.`)){this.context.isBindingElement=!1,this.context.isAssignmentTarget=!0,this.expect(`.`);var n=this.parseIdentifierName();t=this.finalize(e,new o.StaticMemberExpression(t,n))}else if(this.lookahead.type===10&&this.lookahead.head){var i=this.parseTemplateLiteral();t=this.finalize(e,new o.TaggedTemplateExpression(t,i))}else break;return t},e.prototype.parseUpdateExpression=function(){var e,t=this.lookahead;if(this.match(`++`)||this.match(`--`)){var n=this.startNode(t),r=this.nextToken();e=this.inheritCoverGrammar(this.parseUnaryExpression),this.context.strict&&e.type===c.Syntax.Identifier&&this.scanner.isRestrictedWord(e.name)&&this.tolerateError(a.Messages.StrictLHSPrefix),this.context.isAssignmentTarget||this.tolerateError(a.Messages.InvalidLHSInAssignment);var i=!0;e=this.finalize(n,new o.UpdateExpression(r.value,e,i)),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1}else if(e=this.inheritCoverGrammar(this.parseLeftHandSideExpressionAllowCall),!this.hasLineTerminator&&this.lookahead.type===7&&(this.match(`++`)||this.match(`--`))){this.context.strict&&e.type===c.Syntax.Identifier&&this.scanner.isRestrictedWord(e.name)&&this.tolerateError(a.Messages.StrictLHSPostfix),this.context.isAssignmentTarget||this.tolerateError(a.Messages.InvalidLHSInAssignment),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1;var s=this.nextToken().value,i=!1;e=this.finalize(this.startNode(t),new o.UpdateExpression(s,e,i))}return e},e.prototype.parseAwaitExpression=function(){var e=this.createNode();this.nextToken();var t=this.parseUnaryExpression();return this.finalize(e,new o.AwaitExpression(t))},e.prototype.parseUnaryExpression=function(){var e;if(this.match(`+`)||this.match(`-`)||this.match(`~`)||this.match(`!`)||this.matchKeyword(`delete`)||this.matchKeyword(`void`)||this.matchKeyword(`typeof`)){var t=this.startNode(this.lookahead),n=this.nextToken();e=this.inheritCoverGrammar(this.parseUnaryExpression),e=this.finalize(t,new o.UnaryExpression(n.value,e)),this.context.strict&&e.operator===`delete`&&e.argument.type===c.Syntax.Identifier&&this.tolerateError(a.Messages.StrictDelete),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1}else e=this.context.await&&this.matchContextualKeyword(`await`)?this.parseAwaitExpression():this.parseUpdateExpression();return e},e.prototype.parseExponentiationExpression=function(){var e=this.lookahead,t=this.inheritCoverGrammar(this.parseUnaryExpression);if(t.type!==c.Syntax.UnaryExpression&&this.match(`**`)){this.nextToken(),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1;var n=t,r=this.isolateCoverGrammar(this.parseExponentiationExpression);t=this.finalize(this.startNode(e),new o.BinaryExpression(`**`,n,r))}return t},e.prototype.binaryPrecedence=function(e){var t=e.value;return e.type===7?this.operatorPrecedence[t]||0:e.type===4&&(t===`instanceof`||this.context.allowIn&&t===`in`)?7:0},e.prototype.parseBinaryExpression=function(){var e=this.lookahead,t=this.inheritCoverGrammar(this.parseExponentiationExpression),n=this.lookahead,r=this.binaryPrecedence(n);if(r>0){this.nextToken(),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1;for(var i=[e,this.lookahead],a=t,s=this.isolateCoverGrammar(this.parseExponentiationExpression),c=[a,n.value,s],l=[r];r=this.binaryPrecedence(this.lookahead),!(r<=0);){for(;c.length>2&&r<=l[l.length-1];){s=c.pop();var u=c.pop();l.pop(),a=c.pop(),i.pop();var d=this.startNode(i[i.length-1]);c.push(this.finalize(d,new o.BinaryExpression(u,a,s)))}c.push(this.nextToken().value),l.push(r),i.push(this.lookahead),c.push(this.isolateCoverGrammar(this.parseExponentiationExpression))}var f=c.length-1;t=c[f];for(var p=i.pop();f>1;){var m=i.pop(),h=p&&p.lineStart,d=this.startNode(m,h),u=c[f-1];t=this.finalize(d,new o.BinaryExpression(u,c[f-2],t)),f-=2,p=m}}return t},e.prototype.parseConditionalExpression=function(){var e=this.lookahead,t=this.inheritCoverGrammar(this.parseBinaryExpression);if(this.match(`?`)){this.nextToken();var n=this.context.allowIn;this.context.allowIn=!0;var r=this.isolateCoverGrammar(this.parseAssignmentExpression);this.context.allowIn=n,this.expect(`:`);var i=this.isolateCoverGrammar(this.parseAssignmentExpression);t=this.finalize(this.startNode(e),new o.ConditionalExpression(t,r,i)),this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1}return t},e.prototype.checkPatternParam=function(e,t){switch(t.type){case c.Syntax.Identifier:this.validateParam(e,t,t.name);break;case c.Syntax.RestElement:this.checkPatternParam(e,t.argument);break;case c.Syntax.AssignmentPattern:this.checkPatternParam(e,t.left);break;case c.Syntax.ArrayPattern:for(var n=0;n<t.elements.length;n++)t.elements[n]!==null&&this.checkPatternParam(e,t.elements[n]);break;case c.Syntax.ObjectPattern:for(var n=0;n<t.properties.length;n++)this.checkPatternParam(e,t.properties[n].value)}e.simple=e.simple&&t instanceof o.Identifier},e.prototype.reinterpretAsCoverFormalsList=function(e){var t=[e],n,r=!1;switch(e.type){case c.Syntax.Identifier:break;case u:t=e.params,r=e.async;break;default:return null}n={simple:!0,paramSet:{}};for(var i=0;i<t.length;++i){var o=t[i];o.type===c.Syntax.AssignmentPattern?o.right.type===c.Syntax.YieldExpression&&(o.right.argument&&this.throwUnexpectedToken(this.lookahead),o.right.type=c.Syntax.Identifier,o.right.name=`yield`,delete o.right.argument,delete o.right.delegate):r&&o.type===c.Syntax.Identifier&&o.name===`await`&&this.throwUnexpectedToken(this.lookahead),this.checkPatternParam(n,o),t[i]=o}if(this.context.strict||!this.context.allowYield)for(var i=0;i<t.length;++i){var o=t[i];o.type===c.Syntax.YieldExpression&&this.throwUnexpectedToken(this.lookahead)}if(n.message===a.Messages.StrictParamDupe){var s=this.context.strict?n.stricted:n.firstRestricted;this.throwUnexpectedToken(s,n.message)}return{simple:n.simple,params:t,stricted:n.stricted,firstRestricted:n.firstRestricted,message:n.message}},e.prototype.parseAssignmentExpression=function(){var e;if(!this.context.allowYield&&this.matchKeyword(`yield`))e=this.parseYieldExpression();else{var t=this.lookahead,n=t;if(e=this.parseConditionalExpression(),n.type===3&&n.lineNumber===this.lookahead.lineNumber&&n.value===`async`&&(this.lookahead.type===3||this.matchKeyword(`yield`))){var r=this.parsePrimaryExpression();this.reinterpretExpressionAsPattern(r),e={type:u,params:[r],async:!0}}if(e.type===u||this.match(`=>`)){this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1;var i=e.async,s=this.reinterpretAsCoverFormalsList(e);if(s){this.hasLineTerminator&&this.tolerateUnexpectedToken(this.lookahead),this.context.firstCoverInitializedNameError=null;var l=this.context.strict,d=this.context.allowStrictDirective;this.context.allowStrictDirective=s.simple;var f=this.context.allowYield,p=this.context.await;this.context.allowYield=!0,this.context.await=i;var m=this.startNode(t);this.expect(`=>`);var h=void 0;if(this.match(`{`)){var g=this.context.allowIn;this.context.allowIn=!0,h=this.parseFunctionSourceElements(),this.context.allowIn=g}else h=this.isolateCoverGrammar(this.parseAssignmentExpression);var _=h.type!==c.Syntax.BlockStatement;this.context.strict&&s.firstRestricted&&this.throwUnexpectedToken(s.firstRestricted,s.message),this.context.strict&&s.stricted&&this.tolerateUnexpectedToken(s.stricted,s.message),e=i?this.finalize(m,new o.AsyncArrowFunctionExpression(s.params,h,_)):this.finalize(m,new o.ArrowFunctionExpression(s.params,h,_)),this.context.strict=l,this.context.allowStrictDirective=d,this.context.allowYield=f,this.context.await=p}}else if(this.matchAssign()){if(this.context.isAssignmentTarget||this.tolerateError(a.Messages.InvalidLHSInAssignment),this.context.strict&&e.type===c.Syntax.Identifier){var v=e;this.scanner.isRestrictedWord(v.name)&&this.tolerateUnexpectedToken(n,a.Messages.StrictLHSAssignment),this.scanner.isStrictModeReservedWord(v.name)&&this.tolerateUnexpectedToken(n,a.Messages.StrictReservedWord)}this.match(`=`)?this.reinterpretExpressionAsPattern(e):(this.context.isAssignmentTarget=!1,this.context.isBindingElement=!1),n=this.nextToken();var y=n.value,b=this.isolateCoverGrammar(this.parseAssignmentExpression);e=this.finalize(this.startNode(t),new o.AssignmentExpression(y,e,b)),this.context.firstCoverInitializedNameError=null}}return e},e.prototype.parseExpression=function(){var e=this.lookahead,t=this.isolateCoverGrammar(this.parseAssignmentExpression);if(this.match(`,`)){var n=[];for(n.push(t);this.lookahead.type!==2&&this.match(`,`);)this.nextToken(),n.push(this.isolateCoverGrammar(this.parseAssignmentExpression));t=this.finalize(this.startNode(e),new o.SequenceExpression(n))}return t},e.prototype.parseStatementListItem=function(){var e;if(this.context.isAssignmentTarget=!0,this.context.isBindingElement=!0,this.lookahead.type===4)switch(this.lookahead.value){case`export`:this.context.isModule||this.tolerateUnexpectedToken(this.lookahead,a.Messages.IllegalExportDeclaration),e=this.parseExportDeclaration();break;case`import`:this.context.isModule||this.tolerateUnexpectedToken(this.lookahead,a.Messages.IllegalImportDeclaration),e=this.parseImportDeclaration();break;case`const`:e=this.parseLexicalDeclaration({inFor:!1});break;case`function`:e=this.parseFunctionDeclaration();break;case`class`:e=this.parseClassDeclaration();break;case`let`:e=this.isLexicalDeclaration()?this.parseLexicalDeclaration({inFor:!1}):this.parseStatement();break;default:e=this.parseStatement()}else e=this.parseStatement();return e},e.prototype.parseBlock=function(){var e=this.createNode();this.expect(`{`);for(var t=[];!this.match(`}`);)t.push(this.parseStatementListItem());return this.expect(`}`),this.finalize(e,new o.BlockStatement(t))},e.prototype.parseLexicalBinding=function(e,t){var n=this.createNode(),r=this.parsePattern([],e);this.context.strict&&r.type===c.Syntax.Identifier&&this.scanner.isRestrictedWord(r.name)&&this.tolerateError(a.Messages.StrictVarName);var i=null;return e===`const`?!this.matchKeyword(`in`)&&!this.matchContextualKeyword(`of`)&&(this.match(`=`)?(this.nextToken(),i=this.isolateCoverGrammar(this.parseAssignmentExpression)):this.throwError(a.Messages.DeclarationMissingInitializer,`const`)):(!t.inFor&&r.type!==c.Syntax.Identifier||this.match(`=`))&&(this.expect(`=`),i=this.isolateCoverGrammar(this.parseAssignmentExpression)),this.finalize(n,new o.VariableDeclarator(r,i))},e.prototype.parseBindingList=function(e,t){for(var n=[this.parseLexicalBinding(e,t)];this.match(`,`);)this.nextToken(),n.push(this.parseLexicalBinding(e,t));return n},e.prototype.isLexicalDeclaration=function(){var e=this.scanner.saveState();this.scanner.scanComments();var t=this.scanner.lex();return this.scanner.restoreState(e),t.type===3||t.type===7&&t.value===`[`||t.type===7&&t.value===`{`||t.type===4&&t.value===`let`||t.type===4&&t.value===`yield`},e.prototype.parseLexicalDeclaration=function(e){var t=this.createNode(),n=this.nextToken().value;r.assert(n===`let`||n===`const`,`Lexical declaration must be either let or const`);var i=this.parseBindingList(n,e);return this.consumeSemicolon(),this.finalize(t,new o.VariableDeclaration(i,n))},e.prototype.parseBindingRestElement=function(e,t){var n=this.createNode();this.expect(`...`);var r=this.parsePattern(e,t);return this.finalize(n,new o.RestElement(r))},e.prototype.parseArrayPattern=function(e,t){var n=this.createNode();this.expect(`[`);for(var r=[];!this.match(`]`);)if(this.match(`,`))this.nextToken(),r.push(null);else{if(this.match(`...`)){r.push(this.parseBindingRestElement(e,t));break}r.push(this.parsePatternWithDefault(e,t)),this.match(`]`)||this.expect(`,`)}return this.expect(`]`),this.finalize(n,new o.ArrayPattern(r))},e.prototype.parsePropertyPattern=function(e,t){var n=this.createNode(),r=!1,i=!1,a=!1,s,c;if(this.lookahead.type===3){var l=this.lookahead;s=this.parseVariableIdentifier();var u=this.finalize(n,new o.Identifier(l.value));if(this.match(`=`)){e.push(l),i=!0,this.nextToken();var d=this.parseAssignmentExpression();c=this.finalize(this.startNode(l),new o.AssignmentPattern(u,d))}else this.match(`:`)?(this.expect(`:`),c=this.parsePatternWithDefault(e,t)):(e.push(l),i=!0,c=u)}else r=this.match(`[`),s=this.parseObjectPropertyKey(),this.expect(`:`),c=this.parsePatternWithDefault(e,t);return this.finalize(n,new o.Property(`init`,s,r,c,a,i))},e.prototype.parseObjectPattern=function(e,t){var n=this.createNode(),r=[];for(this.expect(`{`);!this.match(`}`);)r.push(this.parsePropertyPattern(e,t)),this.match(`}`)||this.expect(`,`);return this.expect(`}`),this.finalize(n,new o.ObjectPattern(r))},e.prototype.parsePattern=function(e,t){var n;return this.match(`[`)?n=this.parseArrayPattern(e,t):this.match(`{`)?n=this.parseObjectPattern(e,t):(this.matchKeyword(`let`)&&(t===`const`||t===`let`)&&this.tolerateUnexpectedToken(this.lookahead,a.Messages.LetInLexicalBinding),e.push(this.lookahead),n=this.parseVariableIdentifier(t)),n},e.prototype.parsePatternWithDefault=function(e,t){var n=this.lookahead,r=this.parsePattern(e,t);if(this.match(`=`)){this.nextToken();var i=this.context.allowYield;this.context.allowYield=!0;var a=this.isolateCoverGrammar(this.parseAssignmentExpression);this.context.allowYield=i,r=this.finalize(this.startNode(n),new o.AssignmentPattern(r,a))}return r},e.prototype.parseVariableIdentifier=function(e){var t=this.createNode(),n=this.nextToken();return n.type===4&&n.value===`yield`?this.context.strict?this.tolerateUnexpectedToken(n,a.Messages.StrictReservedWord):this.context.allowYield||this.throwUnexpectedToken(n):n.type===3?(this.context.isModule||this.context.await)&&n.type===3&&n.value===`await`&&this.tolerateUnexpectedToken(n):this.context.strict&&n.type===4&&this.scanner.isStrictModeReservedWord(n.value)?this.tolerateUnexpectedToken(n,a.Messages.StrictReservedWord):(this.context.strict||n.value!==`let`||e!==`var`)&&this.throwUnexpectedToken(n),this.finalize(t,new o.Identifier(n.value))},e.prototype.parseVariableDeclaration=function(e){var t=this.createNode(),n=this.parsePattern([],`var`);this.context.strict&&n.type===c.Syntax.Identifier&&this.scanner.isRestrictedWord(n.name)&&this.tolerateError(a.Messages.StrictVarName);var r=null;return this.match(`=`)?(this.nextToken(),r=this.isolateCoverGrammar(this.parseAssignmentExpression)):n.type!==c.Syntax.Identifier&&!e.inFor&&this.expect(`=`),this.finalize(t,new o.VariableDeclarator(n,r))},e.prototype.parseVariableDeclarationList=function(e){var t={inFor:e.inFor},n=[];for(n.push(this.parseVariableDeclaration(t));this.match(`,`);)this.nextToken(),n.push(this.parseVariableDeclaration(t));return n},e.prototype.parseVariableStatement=function(){var e=this.createNode();this.expectKeyword(`var`);var t=this.parseVariableDeclarationList({inFor:!1});return this.consumeSemicolon(),this.finalize(e,new o.VariableDeclaration(t,`var`))},e.prototype.parseEmptyStatement=function(){var e=this.createNode();return this.expect(`;`),this.finalize(e,new o.EmptyStatement)},e.prototype.parseExpressionStatement=function(){var e=this.createNode(),t=this.parseExpression();return this.consumeSemicolon(),this.finalize(e,new o.ExpressionStatement(t))},e.prototype.parseIfClause=function(){return this.context.strict&&this.matchKeyword(`function`)&&this.tolerateError(a.Messages.StrictFunction),this.parseStatement()},e.prototype.parseIfStatement=function(){var e=this.createNode(),t,n=null;this.expectKeyword(`if`),this.expect(`(`);var r=this.parseExpression();return!this.match(`)`)&&this.config.tolerant?(this.tolerateUnexpectedToken(this.nextToken()),t=this.finalize(this.createNode(),new o.EmptyStatement)):(this.expect(`)`),t=this.parseIfClause(),this.matchKeyword(`else`)&&(this.nextToken(),n=this.parseIfClause())),this.finalize(e,new o.IfStatement(r,t,n))},e.prototype.parseDoWhileStatement=function(){var e=this.createNode();this.expectKeyword(`do`);var t=this.context.inIteration;this.context.inIteration=!0;var n=this.parseStatement();this.context.inIteration=t,this.expectKeyword(`while`),this.expect(`(`);var r=this.parseExpression();return!this.match(`)`)&&this.config.tolerant?this.tolerateUnexpectedToken(this.nextToken()):(this.expect(`)`),this.match(`;`)&&this.nextToken()),this.finalize(e,new o.DoWhileStatement(n,r))},e.prototype.parseWhileStatement=function(){var e=this.createNode(),t;this.expectKeyword(`while`),this.expect(`(`);var n=this.parseExpression();if(!this.match(`)`)&&this.config.tolerant)this.tolerateUnexpectedToken(this.nextToken()),t=this.finalize(this.createNode(),new o.EmptyStatement);else{this.expect(`)`);var r=this.context.inIteration;this.context.inIteration=!0,t=this.parseStatement(),this.context.inIteration=r}return this.finalize(e,new o.WhileStatement(n,t))},e.prototype.parseForStatement=function(){var e=null,t=null,n=null,r=!0,i,s,l=this.createNode();if(this.expectKeyword(`for`),this.expect(`(`),this.match(`;`))this.nextToken();else if(this.matchKeyword(`var`)){e=this.createNode(),this.nextToken();var u=this.context.allowIn;this.context.allowIn=!1;var d=this.parseVariableDeclarationList({inFor:!0});if(this.context.allowIn=u,d.length===1&&this.matchKeyword(`in`)){var f=d[0];f.init&&(f.id.type===c.Syntax.ArrayPattern||f.id.type===c.Syntax.ObjectPattern||this.context.strict)&&this.tolerateError(a.Messages.ForInOfLoopInitializer,`for-in`),e=this.finalize(e,new o.VariableDeclaration(d,`var`)),this.nextToken(),i=e,s=this.parseExpression(),e=null}else d.length===1&&d[0].init===null&&this.matchContextualKeyword(`of`)?(e=this.finalize(e,new o.VariableDeclaration(d,`var`)),this.nextToken(),i=e,s=this.parseAssignmentExpression(),e=null,r=!1):(e=this.finalize(e,new o.VariableDeclaration(d,`var`)),this.expect(`;`))}else if(this.matchKeyword(`const`)||this.matchKeyword(`let`)){e=this.createNode();var p=this.nextToken().value;if(!this.context.strict&&this.lookahead.value===`in`)e=this.finalize(e,new o.Identifier(p)),this.nextToken(),i=e,s=this.parseExpression(),e=null;else{var u=this.context.allowIn;this.context.allowIn=!1;var d=this.parseBindingList(p,{inFor:!0});this.context.allowIn=u,d.length===1&&d[0].init===null&&this.matchKeyword(`in`)?(e=this.finalize(e,new o.VariableDeclaration(d,p)),this.nextToken(),i=e,s=this.parseExpression(),e=null):d.length===1&&d[0].init===null&&this.matchContextualKeyword(`of`)?(e=this.finalize(e,new o.VariableDeclaration(d,p)),this.nextToken(),i=e,s=this.parseAssignmentExpression(),e=null,r=!1):(this.consumeSemicolon(),e=this.finalize(e,new o.VariableDeclaration(d,p)))}}else{var m=this.lookahead,u=this.context.allowIn;if(this.context.allowIn=!1,e=this.inheritCoverGrammar(this.parseAssignmentExpression),this.context.allowIn=u,this.matchKeyword(`in`))this.context.isAssignmentTarget&&e.type!==c.Syntax.AssignmentExpression||this.tolerateError(a.Messages.InvalidLHSInForIn),this.nextToken(),this.reinterpretExpressionAsPattern(e),i=e,s=this.parseExpression(),e=null;else if(this.matchContextualKeyword(`of`))this.context.isAssignmentTarget&&e.type!==c.Syntax.AssignmentExpression||this.tolerateError(a.Messages.InvalidLHSInForLoop),this.nextToken(),this.reinterpretExpressionAsPattern(e),i=e,s=this.parseAssignmentExpression(),e=null,r=!1;else{if(this.match(`,`)){for(var h=[e];this.match(`,`);)this.nextToken(),h.push(this.isolateCoverGrammar(this.parseAssignmentExpression));e=this.finalize(this.startNode(m),new o.SequenceExpression(h))}this.expect(`;`)}}i===void 0&&(this.match(`;`)||(t=this.parseExpression()),this.expect(`;`),this.match(`)`)||(n=this.parseExpression()));var g;if(!this.match(`)`)&&this.config.tolerant)this.tolerateUnexpectedToken(this.nextToken()),g=this.finalize(this.createNode(),new o.EmptyStatement);else{this.expect(`)`);var _=this.context.inIteration;this.context.inIteration=!0,g=this.isolateCoverGrammar(this.parseStatement),this.context.inIteration=_}return i===void 0?this.finalize(l,new o.ForStatement(e,t,n,g)):r?this.finalize(l,new o.ForInStatement(i,s,g)):this.finalize(l,new o.ForOfStatement(i,s,g))},e.prototype.parseContinueStatement=function(){var e=this.createNode();this.expectKeyword(`continue`);var t=null;if(this.lookahead.type===3&&!this.hasLineTerminator){var n=this.parseVariableIdentifier();t=n;var r=`$`+n.name;Object.prototype.hasOwnProperty.call(this.context.labelSet,r)||this.throwError(a.Messages.UnknownLabel,n.name)}return this.consumeSemicolon(),t===null&&!this.context.inIteration&&this.throwError(a.Messages.IllegalContinue),this.finalize(e,new o.ContinueStatement(t))},e.prototype.parseBreakStatement=function(){var e=this.createNode();this.expectKeyword(`break`);var t=null;if(this.lookahead.type===3&&!this.hasLineTerminator){var n=this.parseVariableIdentifier(),r=`$`+n.name;Object.prototype.hasOwnProperty.call(this.context.labelSet,r)||this.throwError(a.Messages.UnknownLabel,n.name),t=n}return this.consumeSemicolon(),t===null&&!this.context.inIteration&&!this.context.inSwitch&&this.throwError(a.Messages.IllegalBreak),this.finalize(e,new o.BreakStatement(t))},e.prototype.parseReturnStatement=function(){this.context.inFunctionBody||this.tolerateError(a.Messages.IllegalReturn);var e=this.createNode();this.expectKeyword(`return`);var t=!this.match(`;`)&&!this.match(`}`)&&!this.hasLineTerminator&&this.lookahead.type!==2||this.lookahead.type===8||this.lookahead.type===10?this.parseExpression():null;return this.consumeSemicolon(),this.finalize(e,new o.ReturnStatement(t))},e.prototype.parseWithStatement=function(){this.context.strict&&this.tolerateError(a.Messages.StrictModeWith);var e=this.createNode(),t;this.expectKeyword(`with`),this.expect(`(`);var n=this.parseExpression();return!this.match(`)`)&&this.config.tolerant?(this.tolerateUnexpectedToken(this.nextToken()),t=this.finalize(this.createNode(),new o.EmptyStatement)):(this.expect(`)`),t=this.parseStatement()),this.finalize(e,new o.WithStatement(n,t))},e.prototype.parseSwitchCase=function(){var e=this.createNode(),t;this.matchKeyword(`default`)?(this.nextToken(),t=null):(this.expectKeyword(`case`),t=this.parseExpression()),this.expect(`:`);for(var n=[];!(this.match(`}`)||this.matchKeyword(`default`)||this.matchKeyword(`case`));)n.push(this.parseStatementListItem());return this.finalize(e,new o.SwitchCase(t,n))},e.prototype.parseSwitchStatement=function(){var e=this.createNode();this.expectKeyword(`switch`),this.expect(`(`);var t=this.parseExpression();this.expect(`)`);var n=this.context.inSwitch;this.context.inSwitch=!0;var r=[],i=!1;for(this.expect(`{`);!this.match(`}`);){var s=this.parseSwitchCase();s.test===null&&(i&&this.throwError(a.Messages.MultipleDefaultsInSwitch),i=!0),r.push(s)}return this.expect(`}`),this.context.inSwitch=n,this.finalize(e,new o.SwitchStatement(t,r))},e.prototype.parseLabelledStatement=function(){var e=this.createNode(),t=this.parseExpression(),n;if(t.type===c.Syntax.Identifier&&this.match(`:`)){this.nextToken();var r=t,i=`$`+r.name;Object.prototype.hasOwnProperty.call(this.context.labelSet,i)&&this.throwError(a.Messages.Redeclaration,`Label`,r.name),this.context.labelSet[i]=!0;var s=void 0;if(this.matchKeyword(`class`))this.tolerateUnexpectedToken(this.lookahead),s=this.parseClassDeclaration();else if(this.matchKeyword(`function`)){var l=this.lookahead,u=this.parseFunctionDeclaration();this.context.strict?this.tolerateUnexpectedToken(l,a.Messages.StrictFunction):u.generator&&this.tolerateUnexpectedToken(l,a.Messages.GeneratorInLegacyContext),s=u}else s=this.parseStatement();delete this.context.labelSet[i],n=new o.LabeledStatement(r,s)}else this.consumeSemicolon(),n=new o.ExpressionStatement(t);return this.finalize(e,n)},e.prototype.parseThrowStatement=function(){var e=this.createNode();this.expectKeyword(`throw`),this.hasLineTerminator&&this.throwError(a.Messages.NewlineAfterThrow);var t=this.parseExpression();return this.consumeSemicolon(),this.finalize(e,new o.ThrowStatement(t))},e.prototype.parseCatchClause=function(){var e=this.createNode();this.expectKeyword(`catch`),this.expect(`(`),this.match(`)`)&&this.throwUnexpectedToken(this.lookahead);for(var t=[],n=this.parsePattern(t),r={},i=0;i<t.length;i++){var s=`$`+t[i].value;Object.prototype.hasOwnProperty.call(r,s)&&this.tolerateError(a.Messages.DuplicateBinding,t[i].value),r[s]=!0}this.context.strict&&n.type===c.Syntax.Identifier&&this.scanner.isRestrictedWord(n.name)&&this.tolerateError(a.Messages.StrictCatchVariable),this.expect(`)`);var l=this.parseBlock();return this.finalize(e,new o.CatchClause(n,l))},e.prototype.parseFinallyClause=function(){return this.expectKeyword(`finally`),this.parseBlock()},e.prototype.parseTryStatement=function(){var e=this.createNode();this.expectKeyword(`try`);var t=this.parseBlock(),n=this.matchKeyword(`catch`)?this.parseCatchClause():null,r=this.matchKeyword(`finally`)?this.parseFinallyClause():null;return!n&&!r&&this.throwError(a.Messages.NoCatchOrFinally),this.finalize(e,new o.TryStatement(t,n,r))},e.prototype.parseDebuggerStatement=function(){var e=this.createNode();return this.expectKeyword(`debugger`),this.consumeSemicolon(),this.finalize(e,new o.DebuggerStatement)},e.prototype.parseStatement=function(){var e;switch(this.lookahead.type){case 1:case 5:case 6:case 8:case 10:case 9:e=this.parseExpressionStatement();break;case 7:var t=this.lookahead.value;e=t===`{`?this.parseBlock():t===`(`?this.parseExpressionStatement():t===`;`?this.parseEmptyStatement():this.parseExpressionStatement();break;case 3:e=this.matchAsyncFunction()?this.parseFunctionDeclaration():this.parseLabelledStatement();break;case 4:switch(this.lookahead.value){case`break`:e=this.parseBreakStatement();break;case`continue`:e=this.parseContinueStatement();break;case`debugger`:e=this.parseDebuggerStatement();break;case`do`:e=this.parseDoWhileStatement();break;case`for`:e=this.parseForStatement();break;case`function`:e=this.parseFunctionDeclaration();break;case`if`:e=this.parseIfStatement();break;case`return`:e=this.parseReturnStatement();break;case`switch`:e=this.parseSwitchStatement();break;case`throw`:e=this.parseThrowStatement();break;case`try`:e=this.parseTryStatement();break;case`var`:e=this.parseVariableStatement();break;case`while`:e=this.parseWhileStatement();break;case`with`:e=this.parseWithStatement();break;default:e=this.parseExpressionStatement()}break;default:e=this.throwUnexpectedToken(this.lookahead)}return e},e.prototype.parseFunctionSourceElements=function(){var e=this.createNode();this.expect(`{`);var t=this.parseDirectivePrologues(),n=this.context.labelSet,r=this.context.inIteration,i=this.context.inSwitch,a=this.context.inFunctionBody;for(this.context.labelSet={},this.context.inIteration=!1,this.context.inSwitch=!1,this.context.inFunctionBody=!0;this.lookahead.type!==2&&!this.match(`}`);)t.push(this.parseStatementListItem());return this.expect(`}`),this.context.labelSet=n,this.context.inIteration=r,this.context.inSwitch=i,this.context.inFunctionBody=a,this.finalize(e,new o.BlockStatement(t))},e.prototype.validateParam=function(e,t,n){var r=`$`+n;this.context.strict?(this.scanner.isRestrictedWord(n)&&(e.stricted=t,e.message=a.Messages.StrictParamName),Object.prototype.hasOwnProperty.call(e.paramSet,r)&&(e.stricted=t,e.message=a.Messages.StrictParamDupe)):e.firstRestricted||(this.scanner.isRestrictedWord(n)?(e.firstRestricted=t,e.message=a.Messages.StrictParamName):this.scanner.isStrictModeReservedWord(n)?(e.firstRestricted=t,e.message=a.Messages.StrictReservedWord):Object.prototype.hasOwnProperty.call(e.paramSet,r)&&(e.stricted=t,e.message=a.Messages.StrictParamDupe)),typeof Object.defineProperty==`function`?Object.defineProperty(e.paramSet,r,{value:!0,enumerable:!0,writable:!0,configurable:!0}):e.paramSet[r]=!0},e.prototype.parseRestElement=function(e){var t=this.createNode();this.expect(`...`);var n=this.parsePattern(e);return this.match(`=`)&&this.throwError(a.Messages.DefaultRestParameter),this.match(`)`)||this.throwError(a.Messages.ParameterAfterRestParameter),this.finalize(t,new o.RestElement(n))},e.prototype.parseFormalParameter=function(e){for(var t=[],n=this.match(`...`)?this.parseRestElement(t):this.parsePatternWithDefault(t),r=0;r<t.length;r++)this.validateParam(e,t[r],t[r].value);e.simple=e.simple&&n instanceof o.Identifier,e.params.push(n)},e.prototype.parseFormalParameters=function(e){var t={simple:!0,params:[],firstRestricted:e};if(this.expect(`(`),!this.match(`)`))for(t.paramSet={};this.lookahead.type!==2&&(this.parseFormalParameter(t),!(this.match(`)`)||(this.expect(`,`),this.match(`)`)))););return this.expect(`)`),{simple:t.simple,params:t.params,stricted:t.stricted,firstRestricted:t.firstRestricted,message:t.message}},e.prototype.matchAsyncFunction=function(){var e=this.matchContextualKeyword(`async`);if(e){var t=this.scanner.saveState();this.scanner.scanComments();var n=this.scanner.lex();this.scanner.restoreState(t),e=t.lineNumber===n.lineNumber&&n.type===4&&n.value===`function`}return e},e.prototype.parseFunctionDeclaration=function(e){var t=this.createNode(),n=this.matchContextualKeyword(`async`);n&&this.nextToken(),this.expectKeyword(`function`);var r=!n&&this.match(`*`);r&&this.nextToken();var i,s=null,c=null;if(!e||!this.match(`(`)){var l=this.lookahead;s=this.parseVariableIdentifier(),this.context.strict?this.scanner.isRestrictedWord(l.value)&&this.tolerateUnexpectedToken(l,a.Messages.StrictFunctionName):this.scanner.isRestrictedWord(l.value)?(c=l,i=a.Messages.StrictFunctionName):this.scanner.isStrictModeReservedWord(l.value)&&(c=l,i=a.Messages.StrictReservedWord)}var u=this.context.await,d=this.context.allowYield;this.context.await=n,this.context.allowYield=!r;var f=this.parseFormalParameters(c),p=f.params,m=f.stricted;c=f.firstRestricted,f.message&&(i=f.message);var h=this.context.strict,g=this.context.allowStrictDirective;this.context.allowStrictDirective=f.simple;var _=this.parseFunctionSourceElements();return this.context.strict&&c&&this.throwUnexpectedToken(c,i),this.context.strict&&m&&this.tolerateUnexpectedToken(m,i),this.context.strict=h,this.context.allowStrictDirective=g,this.context.await=u,this.context.allowYield=d,n?this.finalize(t,new o.AsyncFunctionDeclaration(s,p,_)):this.finalize(t,new o.FunctionDeclaration(s,p,_,r))},e.prototype.parseFunctionExpression=function(){var e=this.createNode(),t=this.matchContextualKeyword(`async`);t&&this.nextToken(),this.expectKeyword(`function`);var n=!t&&this.match(`*`);n&&this.nextToken();var r,i=null,s,c=this.context.await,l=this.context.allowYield;if(this.context.await=t,this.context.allowYield=!n,!this.match(`(`)){var u=this.lookahead;i=!this.context.strict&&!n&&this.matchKeyword(`yield`)?this.parseIdentifierName():this.parseVariableIdentifier(),this.context.strict?this.scanner.isRestrictedWord(u.value)&&this.tolerateUnexpectedToken(u,a.Messages.StrictFunctionName):this.scanner.isRestrictedWord(u.value)?(s=u,r=a.Messages.StrictFunctionName):this.scanner.isStrictModeReservedWord(u.value)&&(s=u,r=a.Messages.StrictReservedWord)}var d=this.parseFormalParameters(s),f=d.params,p=d.stricted;s=d.firstRestricted,d.message&&(r=d.message);var m=this.context.strict,h=this.context.allowStrictDirective;this.context.allowStrictDirective=d.simple;var g=this.parseFunctionSourceElements();return this.context.strict&&s&&this.throwUnexpectedToken(s,r),this.context.strict&&p&&this.tolerateUnexpectedToken(p,r),this.context.strict=m,this.context.allowStrictDirective=h,this.context.await=c,this.context.allowYield=l,t?this.finalize(e,new o.AsyncFunctionExpression(i,f,g)):this.finalize(e,new o.FunctionExpression(i,f,g,n))},e.prototype.parseDirective=function(){var e=this.lookahead,t=this.createNode(),n=this.parseExpression(),r=n.type===c.Syntax.Literal?this.getTokenRaw(e).slice(1,-1):null;return this.consumeSemicolon(),this.finalize(t,r?new o.Directive(n,r):new o.ExpressionStatement(n))},e.prototype.parseDirectivePrologues=function(){for(var e=null,t=[];;){var n=this.lookahead;if(n.type!==8)break;var r=this.parseDirective();t.push(r);var i=r.directive;if(typeof i!=`string`)break;i===`use strict`?(this.context.strict=!0,e&&this.tolerateUnexpectedToken(e,a.Messages.StrictOctalLiteral),this.context.allowStrictDirective||this.tolerateUnexpectedToken(n,a.Messages.IllegalLanguageModeDirective)):!e&&n.octal&&(e=n)}return t},e.prototype.qualifiedPropertyName=function(e){switch(e.type){case 3:case 8:case 1:case 5:case 6:case 4:return!0;case 7:return e.value===`[`}return!1},e.prototype.parseGetterMethod=function(){var e=this.createNode(),t=!1,n=this.context.allowYield;this.context.allowYield=!0;var r=this.parseFormalParameters();r.params.length>0&&this.tolerateError(a.Messages.BadGetterArity);var i=this.parsePropertyMethod(r);return this.context.allowYield=n,this.finalize(e,new o.FunctionExpression(null,r.params,i,t))},e.prototype.parseSetterMethod=function(){var e=this.createNode(),t=!1,n=this.context.allowYield;this.context.allowYield=!0;var r=this.parseFormalParameters();r.params.length===1?r.params[0]instanceof o.RestElement&&this.tolerateError(a.Messages.BadSetterRestParameter):this.tolerateError(a.Messages.BadSetterArity);var i=this.parsePropertyMethod(r);return this.context.allowYield=n,this.finalize(e,new o.FunctionExpression(null,r.params,i,t))},e.prototype.parseGeneratorMethod=function(){var e=this.createNode(),t=!0,n=this.context.allowYield;this.context.allowYield=!0;var r=this.parseFormalParameters();this.context.allowYield=!1;var i=this.parsePropertyMethod(r);return this.context.allowYield=n,this.finalize(e,new o.FunctionExpression(null,r.params,i,t))},e.prototype.isStartOfExpression=function(){var e=!0,t=this.lookahead.value;switch(this.lookahead.type){case 7:e=t===`[`||t===`(`||t===`{`||t===`+`||t===`-`||t===`!`||t===`~`||t===`++`||t===`--`||t===`/`||t===`/=`;break;case 4:e=t===`class`||t===`delete`||t===`function`||t===`let`||t===`new`||t===`super`||t===`this`||t===`typeof`||t===`void`||t===`yield`}return e},e.prototype.parseYieldExpression=function(){var e=this.createNode();this.expectKeyword(`yield`);var t=null,n=!1;if(!this.hasLineTerminator){var r=this.context.allowYield;this.context.allowYield=!1,n=this.match(`*`),n?(this.nextToken(),t=this.parseAssignmentExpression()):this.isStartOfExpression()&&(t=this.parseAssignmentExpression()),this.context.allowYield=r}return this.finalize(e,new o.YieldExpression(t,n))},e.prototype.parseClassElement=function(e){var t=this.lookahead,n=this.createNode(),r=``,i=null,s=null,c=!1,l=!1,u=!1,d=!1;if(this.match(`*`))this.nextToken();else if(c=this.match(`[`),i=this.parseObjectPropertyKey(),i.name===`static`&&(this.qualifiedPropertyName(this.lookahead)||this.match(`*`))&&(t=this.lookahead,u=!0,c=this.match(`[`),this.match(`*`)?this.nextToken():i=this.parseObjectPropertyKey()),t.type===3&&!this.hasLineTerminator&&t.value===`async`){var f=this.lookahead.value;f!==`:`&&f!==`(`&&f!==`*`&&(d=!0,t=this.lookahead,i=this.parseObjectPropertyKey(),t.type===3&&t.value===`constructor`&&this.tolerateUnexpectedToken(t,a.Messages.ConstructorIsAsync))}var p=this.qualifiedPropertyName(this.lookahead);return t.type===3?t.value===`get`&&p?(r=`get`,c=this.match(`[`),i=this.parseObjectPropertyKey(),this.context.allowYield=!1,s=this.parseGetterMethod()):t.value===`set`&&p&&(r=`set`,c=this.match(`[`),i=this.parseObjectPropertyKey(),s=this.parseSetterMethod()):t.type===7&&t.value===`*`&&p&&(r=`init`,c=this.match(`[`),i=this.parseObjectPropertyKey(),s=this.parseGeneratorMethod(),l=!0),!r&&i&&this.match(`(`)&&(r=`init`,s=d?this.parsePropertyMethodAsyncFunction():this.parsePropertyMethodFunction(),l=!0),r||this.throwUnexpectedToken(this.lookahead),r===`init`&&(r=`method`),c||(u&&this.isPropertyKey(i,`prototype`)&&this.throwUnexpectedToken(t,a.Messages.StaticPrototype),!u&&this.isPropertyKey(i,`constructor`)&&((r!==`method`||!l||s&&s.generator)&&this.throwUnexpectedToken(t,a.Messages.ConstructorSpecialMethod),e.value?this.throwUnexpectedToken(t,a.Messages.DuplicateConstructor):e.value=!0,r=`constructor`)),this.finalize(n,new o.MethodDefinition(i,c,s,r,u))},e.prototype.parseClassElementList=function(){var e=[],t={value:!1};for(this.expect(`{`);!this.match(`}`);)this.match(`;`)?this.nextToken():e.push(this.parseClassElement(t));return this.expect(`}`),e},e.prototype.parseClassBody=function(){var e=this.createNode(),t=this.parseClassElementList();return this.finalize(e,new o.ClassBody(t))},e.prototype.parseClassDeclaration=function(e){var t=this.createNode(),n=this.context.strict;this.context.strict=!0,this.expectKeyword(`class`);var r=e&&this.lookahead.type!==3?null:this.parseVariableIdentifier(),i=null;this.matchKeyword(`extends`)&&(this.nextToken(),i=this.isolateCoverGrammar(this.parseLeftHandSideExpressionAllowCall));var a=this.parseClassBody();return this.context.strict=n,this.finalize(t,new o.ClassDeclaration(r,i,a))},e.prototype.parseClassExpression=function(){var e=this.createNode(),t=this.context.strict;this.context.strict=!0,this.expectKeyword(`class`);var n=this.lookahead.type===3?this.parseVariableIdentifier():null,r=null;this.matchKeyword(`extends`)&&(this.nextToken(),r=this.isolateCoverGrammar(this.parseLeftHandSideExpressionAllowCall));var i=this.parseClassBody();return this.context.strict=t,this.finalize(e,new o.ClassExpression(n,r,i))},e.prototype.parseModule=function(){this.context.strict=!0,this.context.isModule=!0,this.scanner.isModule=!0;for(var e=this.createNode(),t=this.parseDirectivePrologues();this.lookahead.type!==2;)t.push(this.parseStatementListItem());return this.finalize(e,new o.Module(t))},e.prototype.parseScript=function(){for(var e=this.createNode(),t=this.parseDirectivePrologues();this.lookahead.type!==2;)t.push(this.parseStatementListItem());return this.finalize(e,new o.Script(t))},e.prototype.parseModuleSpecifier=function(){var e=this.createNode();this.lookahead.type!==8&&this.throwError(a.Messages.InvalidModuleSpecifier);var t=this.nextToken(),n=this.getTokenRaw(t);return this.finalize(e,new o.Literal(t.value,n))},e.prototype.parseImportSpecifier=function(){var e=this.createNode(),t,n;return this.lookahead.type===3?(t=this.parseVariableIdentifier(),n=t,this.matchContextualKeyword(`as`)&&(this.nextToken(),n=this.parseVariableIdentifier())):(t=this.parseIdentifierName(),n=t,this.matchContextualKeyword(`as`)?(this.nextToken(),n=this.parseVariableIdentifier()):this.throwUnexpectedToken(this.nextToken())),this.finalize(e,new o.ImportSpecifier(n,t))},e.prototype.parseNamedImports=function(){this.expect(`{`);for(var e=[];!this.match(`}`);)e.push(this.parseImportSpecifier()),this.match(`}`)||this.expect(`,`);return this.expect(`}`),e},e.prototype.parseImportDefaultSpecifier=function(){var e=this.createNode(),t=this.parseIdentifierName();return this.finalize(e,new o.ImportDefaultSpecifier(t))},e.prototype.parseImportNamespaceSpecifier=function(){var e=this.createNode();this.expect(`*`),this.matchContextualKeyword(`as`)||this.throwError(a.Messages.NoAsAfterImportNamespace),this.nextToken();var t=this.parseIdentifierName();return this.finalize(e,new o.ImportNamespaceSpecifier(t))},e.prototype.parseImportDeclaration=function(){this.context.inFunctionBody&&this.throwError(a.Messages.IllegalImportDeclaration);var e=this.createNode();this.expectKeyword(`import`);var t,n=[];if(this.lookahead.type===8)t=this.parseModuleSpecifier();else{if(this.match(`{`)?n=n.concat(this.parseNamedImports()):this.match(`*`)?n.push(this.parseImportNamespaceSpecifier()):this.isIdentifierName(this.lookahead)&&!this.matchKeyword(`default`)?(n.push(this.parseImportDefaultSpecifier()),this.match(`,`)&&(this.nextToken(),this.match(`*`)?n.push(this.parseImportNamespaceSpecifier()):this.match(`{`)?n=n.concat(this.parseNamedImports()):this.throwUnexpectedToken(this.lookahead))):this.throwUnexpectedToken(this.nextToken()),!this.matchContextualKeyword(`from`)){var r=this.lookahead.value?a.Messages.UnexpectedToken:a.Messages.MissingFromClause;this.throwError(r,this.lookahead.value)}this.nextToken(),t=this.parseModuleSpecifier()}return this.consumeSemicolon(),this.finalize(e,new o.ImportDeclaration(n,t))},e.prototype.parseExportSpecifier=function(){var e=this.createNode(),t=this.parseIdentifierName(),n=t;return this.matchContextualKeyword(`as`)&&(this.nextToken(),n=this.parseIdentifierName()),this.finalize(e,new o.ExportSpecifier(t,n))},e.prototype.parseExportDeclaration=function(){this.context.inFunctionBody&&this.throwError(a.Messages.IllegalExportDeclaration);var e=this.createNode();this.expectKeyword(`export`);var t;if(this.matchKeyword(`default`)){if(this.nextToken(),this.matchKeyword(`function`)){var n=this.parseFunctionDeclaration(!0);t=this.finalize(e,new o.ExportDefaultDeclaration(n))}else if(this.matchKeyword(`class`)){var n=this.parseClassDeclaration(!0);t=this.finalize(e,new o.ExportDefaultDeclaration(n))}else if(this.matchContextualKeyword(`async`)){var n=this.matchAsyncFunction()?this.parseFunctionDeclaration(!0):this.parseAssignmentExpression();t=this.finalize(e,new o.ExportDefaultDeclaration(n))}else{this.matchContextualKeyword(`from`)&&this.throwError(a.Messages.UnexpectedToken,this.lookahead.value);var n=this.match(`{`)?this.parseObjectInitializer():this.match(`[`)?this.parseArrayInitializer():this.parseAssignmentExpression();this.consumeSemicolon(),t=this.finalize(e,new o.ExportDefaultDeclaration(n))}}else if(this.match(`*`)){if(this.nextToken(),!this.matchContextualKeyword(`from`)){var r=this.lookahead.value?a.Messages.UnexpectedToken:a.Messages.MissingFromClause;this.throwError(r,this.lookahead.value)}this.nextToken();var i=this.parseModuleSpecifier();this.consumeSemicolon(),t=this.finalize(e,new o.ExportAllDeclaration(i))}else if(this.lookahead.type===4){var n=void 0;switch(this.lookahead.value){case`let`:case`const`:n=this.parseLexicalDeclaration({inFor:!1});break;case`var`:case`class`:case`function`:n=this.parseStatementListItem();break;default:this.throwUnexpectedToken(this.lookahead)}t=this.finalize(e,new o.ExportNamedDeclaration(n,[],null))}else if(this.matchAsyncFunction()){var n=this.parseFunctionDeclaration();t=this.finalize(e,new o.ExportNamedDeclaration(n,[],null))}else{var s=[],c=null,l=!1;for(this.expect(`{`);!this.match(`}`);)l||=this.matchKeyword(`default`),s.push(this.parseExportSpecifier()),this.match(`}`)||this.expect(`,`);if(this.expect(`}`),this.matchContextualKeyword(`from`))this.nextToken(),c=this.parseModuleSpecifier(),this.consumeSemicolon();else if(l){var r=this.lookahead.value?a.Messages.UnexpectedToken:a.Messages.MissingFromClause;this.throwError(r,this.lookahead.value)}else this.consumeSemicolon();t=this.finalize(e,new o.ExportNamedDeclaration(null,s,c))}return t},e}()},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.assert=function(e,t){if(!e)throw Error(`ASSERT: `+t)}},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.ErrorHandler=function(){function e(){this.errors=[],this.tolerant=!1}return e.prototype.recordError=function(e){this.errors.push(e)},e.prototype.tolerate=function(e){if(this.tolerant)this.recordError(e);else throw e},e.prototype.constructError=function(e,t){var n=Error(e);try{throw n}catch(e){Object.create&&Object.defineProperty&&(n=Object.create(e),Object.defineProperty(n,"column",{value:t}))}return n},e.prototype.createError=function(e,t,n,r){var i=`Line `+t+`: `+r,a=this.constructError(i,n);return a.index=e,a.lineNumber=t,a.description=r,a},e.prototype.throwError=function(e,t,n,r){throw this.createError(e,t,n,r)},e.prototype.tolerateError=function(e,t,n,r){var i=this.createError(e,t,n,r);if(this.tolerant)this.recordError(i);else throw i},e}()},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.Messages={BadGetterArity:`Getter must not have any formal parameters`,BadSetterArity:`Setter must have exactly one formal parameter`,BadSetterRestParameter:`Setter function argument must not be a rest parameter`,ConstructorIsAsync:`Class constructor may not be an async method`,ConstructorSpecialMethod:`Class constructor may not be an accessor`,DeclarationMissingInitializer:`Missing initializer in %0 declaration`,DefaultRestParameter:`Unexpected token =`,DuplicateBinding:`Duplicate binding %0`,DuplicateConstructor:`A class may only have one constructor`,DuplicateProtoProperty:`Duplicate __proto__ fields are not allowed in object literals`,ForInOfLoopInitializer:`%0 loop variable declaration may not have an initializer`,GeneratorInLegacyContext:`Generator declarations are not allowed in legacy contexts`,IllegalBreak:`Illegal break statement`,IllegalContinue:`Illegal continue statement`,IllegalExportDeclaration:`Unexpected token`,IllegalImportDeclaration:`Unexpected token`,IllegalLanguageModeDirective:`Illegal 'use strict' directive in function with non-simple parameter list`,IllegalReturn:`Illegal return statement`,InvalidEscapedReservedWord:`Keyword must not contain escaped characters`,InvalidHexEscapeSequence:`Invalid hexadecimal escape sequence`,InvalidLHSInAssignment:`Invalid left-hand side in assignment`,InvalidLHSInForIn:`Invalid left-hand side in for-in`,InvalidLHSInForLoop:`Invalid left-hand side in for-loop`,InvalidModuleSpecifier:`Unexpected token`,InvalidRegExp:`Invalid regular expression`,LetInLexicalBinding:`let is disallowed as a lexically bound name`,MissingFromClause:`Unexpected token`,MultipleDefaultsInSwitch:`More than one default clause in switch statement`,NewlineAfterThrow:`Illegal newline after throw`,NoAsAfterImportNamespace:`Unexpected token`,NoCatchOrFinally:`Missing catch or finally after try`,ParameterAfterRestParameter:`Rest parameter must be last formal parameter`,Redeclaration:`%0 '%1' has already been declared`,StaticPrototype:`Classes may not have static property named prototype`,StrictCatchVariable:`Catch variable may not be eval or arguments in strict mode`,StrictDelete:`Delete of an unqualified identifier in strict mode.`,StrictFunction:`In strict mode code, functions can only be declared at top level or inside a block`,StrictFunctionName:`Function name may not be eval or arguments in strict mode`,StrictLHSAssignment:`Assignment to eval or arguments is not allowed in strict mode`,StrictLHSPostfix:`Postfix increment/decrement may not have eval or arguments operand in strict mode`,StrictLHSPrefix:`Prefix increment/decrement may not have eval or arguments operand in strict mode`,StrictModeWith:`Strict mode code may not include a with statement`,StrictOctalLiteral:`Octal literals are not allowed in strict mode.`,StrictParamDupe:`Strict mode function may not have duplicate parameter names`,StrictParamName:`Parameter name eval or arguments is not allowed in strict mode`,StrictReservedWord:`Use of future reserved word in strict mode`,StrictVarName:`Variable name may not be eval or arguments in strict mode`,TemplateOctalLiteral:`Octal literals are not allowed in template strings.`,UnexpectedEOS:`Unexpected end of input`,UnexpectedIdentifier:`Unexpected identifier`,UnexpectedNumber:`Unexpected number`,UnexpectedReserved:`Unexpected reserved word`,UnexpectedString:`Unexpected string`,UnexpectedTemplate:`Unexpected quasi %0`,UnexpectedToken:`Unexpected token %0`,UnexpectedTokenIllegal:`Unexpected token ILLEGAL`,UnknownLabel:`Undefined label '%0'`,UnterminatedRegExp:`Invalid regular expression: missing /`}},function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(9),i=n(4),a=n(11);function o(e){return`0123456789abcdef`.indexOf(e.toLowerCase())}function s(e){return`01234567`.indexOf(e)}t.Scanner=function(){function e(e,t){this.source=e,this.errorHandler=t,this.trackComment=!1,this.isModule=!1,this.length=e.length,this.index=0,this.lineNumber=+(e.length>0),this.lineStart=0,this.curlyStack=[]}return e.prototype.saveState=function(){return{index:this.index,lineNumber:this.lineNumber,lineStart:this.lineStart}},e.prototype.restoreState=function(e){this.index=e.index,this.lineNumber=e.lineNumber,this.lineStart=e.lineStart},e.prototype.eof=function(){return this.index>=this.length},e.prototype.throwUnexpectedToken=function(e){return e===void 0&&(e=a.Messages.UnexpectedTokenIllegal),this.errorHandler.throwError(this.index,this.lineNumber,this.index-this.lineStart+1,e)},e.prototype.tolerateUnexpectedToken=function(e){e===void 0&&(e=a.Messages.UnexpectedTokenIllegal),this.errorHandler.tolerateError(this.index,this.lineNumber,this.index-this.lineStart+1,e)},e.prototype.skipSingleLineComment=function(e){var t=[],n,r;for(this.trackComment&&(t=[],n=this.index-e,r={start:{line:this.lineNumber,column:this.index-this.lineStart-e},end:{}});!this.eof();){var a=this.source.charCodeAt(this.index);if(++this.index,i.Character.isLineTerminator(a)){if(this.trackComment){r.end={line:this.lineNumber,column:this.index-this.lineStart-1};var o={multiLine:!1,slice:[n+e,this.index-1],range:[n,this.index-1],loc:r};t.push(o)}return a===13&&this.source.charCodeAt(this.index)===10&&++this.index,++this.lineNumber,this.lineStart=this.index,t}}if(this.trackComment){r.end={line:this.lineNumber,column:this.index-this.lineStart};var o={multiLine:!1,slice:[n+e,this.index],range:[n,this.index],loc:r};t.push(o)}return t},e.prototype.skipMultiLineComment=function(){var e=[],t,n;for(this.trackComment&&(e=[],t=this.index-2,n={start:{line:this.lineNumber,column:this.index-this.lineStart-2},end:{}});!this.eof();){var r=this.source.charCodeAt(this.index);if(i.Character.isLineTerminator(r))r===13&&this.source.charCodeAt(this.index+1)===10&&++this.index,++this.lineNumber,++this.index,this.lineStart=this.index;else if(r===42){if(this.source.charCodeAt(this.index+1)===47){if(this.index+=2,this.trackComment){n.end={line:this.lineNumber,column:this.index-this.lineStart};var a={multiLine:!0,slice:[t+2,this.index-2],range:[t,this.index],loc:n};e.push(a)}return e}++this.index}else++this.index}if(this.trackComment){n.end={line:this.lineNumber,column:this.index-this.lineStart};var a={multiLine:!0,slice:[t+2,this.index],range:[t,this.index],loc:n};e.push(a)}return this.tolerateUnexpectedToken(),e},e.prototype.scanComments=function(){var e;this.trackComment&&(e=[]);for(var t=this.index===0;!this.eof();){var n=this.source.charCodeAt(this.index);if(i.Character.isWhiteSpace(n))++this.index;else if(i.Character.isLineTerminator(n))++this.index,n===13&&this.source.charCodeAt(this.index)===10&&++this.index,++this.lineNumber,this.lineStart=this.index,t=!0;else if(n===47){if(n=this.source.charCodeAt(this.index+1),n===47){this.index+=2;var r=this.skipSingleLineComment(2);this.trackComment&&(e=e.concat(r)),t=!0}else if(n===42){this.index+=2;var r=this.skipMultiLineComment();this.trackComment&&(e=e.concat(r))}else break}else if(t&&n===45){if(this.source.charCodeAt(this.index+1)===45&&this.source.charCodeAt(this.index+2)===62){this.index+=3;var r=this.skipSingleLineComment(3);this.trackComment&&(e=e.concat(r))}else break}else if(n===60&&!this.isModule){if(this.source.slice(this.index+1,this.index+4)===`!--`){this.index+=4;var r=this.skipSingleLineComment(4);this.trackComment&&(e=e.concat(r))}else break}else break}return e},e.prototype.isFutureReservedWord=function(e){switch(e){case`enum`:case`export`:case`import`:case`super`:return!0;default:return!1}},e.prototype.isStrictModeReservedWord=function(e){switch(e){case`implements`:case`interface`:case`package`:case`private`:case`protected`:case`public`:case`static`:case`yield`:case`let`:return!0;default:return!1}},e.prototype.isRestrictedWord=function(e){return e===`eval`||e===`arguments`},e.prototype.isKeyword=function(e){switch(e.length){case 2:return e===`if`||e===`in`||e===`do`;case 3:return e===`var`||e===`for`||e===`new`||e===`try`||e===`let`;case 4:return e===`this`||e===`else`||e===`case`||e===`void`||e===`with`||e===`enum`;case 5:return e===`while`||e===`break`||e===`catch`||e===`throw`||e===`const`||e===`yield`||e===`class`||e===`super`;case 6:return e===`return`||e===`typeof`||e===`delete`||e===`switch`||e===`export`||e===`import`;case 7:return e==="default"||e===`finally`||e===`extends`;case 8:return e===`function`||e===`continue`||e===`debugger`;case 10:return e===`instanceof`;default:return!1}},e.prototype.codePointAt=function(e){var t=this.source.charCodeAt(e);if(t>=55296&&t<=56319){var n=this.source.charCodeAt(e+1);n>=56320&&n<=57343&&(t=(t-55296)*1024+n-56320+65536)}return t},e.prototype.scanHexEscape=function(e){for(var t=e===`u`?4:2,n=0,r=0;r<t;++r)if(!this.eof()&&i.Character.isHexDigit(this.source.charCodeAt(this.index)))n=n*16+o(this.source[this.index++]);else return null;return String.fromCharCode(n)},e.prototype.scanUnicodeCodePointEscape=function(){var e=this.source[this.index],t=0;for(e===`}`&&this.throwUnexpectedToken();!this.eof()&&(e=this.source[this.index++],i.Character.isHexDigit(e.charCodeAt(0)));)t=t*16+o(e);return(t>1114111||e!==`}`)&&this.throwUnexpectedToken(),i.Character.fromCodePoint(t)},e.prototype.getIdentifier=function(){for(var e=this.index++;!this.eof();){var t=this.source.charCodeAt(this.index);if(t===92||t>=55296&&t<57343)return this.index=e,this.getComplexIdentifier();if(i.Character.isIdentifierPart(t))++this.index;else break}return this.source.slice(e,this.index)},e.prototype.getComplexIdentifier=function(){var e=this.codePointAt(this.index),t=i.Character.fromCodePoint(e);this.index+=t.length;var n;for(e===92&&(this.source.charCodeAt(this.index)!==117&&this.throwUnexpectedToken(),++this.index,this.source[this.index]===`{`?(++this.index,n=this.scanUnicodeCodePointEscape()):(n=this.scanHexEscape(`u`),n!==null&&n!==`\\`&&i.Character.isIdentifierStart(n.charCodeAt(0))||this.throwUnexpectedToken()),t=n);!this.eof()&&(e=this.codePointAt(this.index),i.Character.isIdentifierPart(e));)n=i.Character.fromCodePoint(e),t+=n,this.index+=n.length,e===92&&(t=t.substr(0,t.length-1),this.source.charCodeAt(this.index)!==117&&this.throwUnexpectedToken(),++this.index,this.source[this.index]===`{`?(++this.index,n=this.scanUnicodeCodePointEscape()):(n=this.scanHexEscape(`u`),n!==null&&n!==`\\`&&i.Character.isIdentifierPart(n.charCodeAt(0))||this.throwUnexpectedToken()),t+=n);return t},e.prototype.octalToDecimal=function(e){var t=e!==`0`,n=s(e);return!this.eof()&&i.Character.isOctalDigit(this.source.charCodeAt(this.index))&&(t=!0,n=n*8+s(this.source[this.index++]),`0123`.indexOf(e)>=0&&!this.eof()&&i.Character.isOctalDigit(this.source.charCodeAt(this.index))&&(n=n*8+s(this.source[this.index++]))),{code:n,octal:t}},e.prototype.scanIdentifier=function(){var e,t=this.index,n=this.source.charCodeAt(t)===92?this.getComplexIdentifier():this.getIdentifier();if(e=n.length===1?3:this.isKeyword(n)?4:n===`null`?5:n===`true`||n===`false`?1:3,e!==3&&t+n.length!==this.index){var r=this.index;this.index=t,this.tolerateUnexpectedToken(a.Messages.InvalidEscapedReservedWord),this.index=r}return{type:e,value:n,lineNumber:this.lineNumber,lineStart:this.lineStart,start:t,end:this.index}},e.prototype.scanPunctuator=function(){var e=this.index,t=this.source[this.index];switch(t){case`(`:case`{`:t===`{`&&this.curlyStack.push(`{`),++this.index;break;case`.`:++this.index,this.source[this.index]===`.`&&this.source[this.index+1]===`.`&&(this.index+=2,t=`...`);break;case`}`:++this.index,this.curlyStack.pop();break;case`)`:case`;`:case`,`:case`[`:case`]`:case`:`:case`?`:case`~`:++this.index;break;default:t=this.source.substr(this.index,4),t===`>>>=`?this.index+=4:(t=t.substr(0,3),t===`===`||t===`!==`||t===`>>>`||t===`<<=`||t===`>>=`||t===`**=`?this.index+=3:(t=t.substr(0,2),t===`&&`||t===`||`||t===`==`||t===`!=`||t===`+=`||t===`-=`||t===`*=`||t===`/=`||t===`++`||t===`--`||t===`<<`||t===`>>`||t===`&=`||t===`|=`||t===`^=`||t===`%=`||t===`<=`||t===`>=`||t===`=>`||t===`**`?this.index+=2:(t=this.source[this.index],`<>=!+-*%&|^/`.indexOf(t)>=0&&++this.index)))}return this.index===e&&this.throwUnexpectedToken(),{type:7,value:t,lineNumber:this.lineNumber,lineStart:this.lineStart,start:e,end:this.index}},e.prototype.scanHexLiteral=function(e){for(var t=``;!this.eof()&&i.Character.isHexDigit(this.source.charCodeAt(this.index));)t+=this.source[this.index++];return t.length===0&&this.throwUnexpectedToken(),i.Character.isIdentifierStart(this.source.charCodeAt(this.index))&&this.throwUnexpectedToken(),{type:6,value:parseInt(`0x`+t,16),lineNumber:this.lineNumber,lineStart:this.lineStart,start:e,end:this.index}},e.prototype.scanBinaryLiteral=function(e){for(var t=``,n;!this.eof()&&(n=this.source[this.index],n===`0`||n===`1`);)t+=this.source[this.index++];return t.length===0&&this.throwUnexpectedToken(),this.eof()||(n=this.source.charCodeAt(this.index),(i.Character.isIdentifierStart(n)||i.Character.isDecimalDigit(n))&&this.throwUnexpectedToken()),{type:6,value:parseInt(t,2),lineNumber:this.lineNumber,lineStart:this.lineStart,start:e,end:this.index}},e.prototype.scanOctalLiteral=function(e,t){var n=``,r=!1;for(i.Character.isOctalDigit(e.charCodeAt(0))?(r=!0,n=`0`+this.source[this.index++]):++this.index;!this.eof()&&i.Character.isOctalDigit(this.source.charCodeAt(this.index));)n+=this.source[this.index++];return!r&&n.length===0&&this.throwUnexpectedToken(),(i.Character.isIdentifierStart(this.source.charCodeAt(this.index))||i.Character.isDecimalDigit(this.source.charCodeAt(this.index)))&&this.throwUnexpectedToken(),{type:6,value:parseInt(n,8),octal:r,lineNumber:this.lineNumber,lineStart:this.lineStart,start:t,end:this.index}},e.prototype.isImplicitOctalLiteral=function(){for(var e=this.index+1;e<this.length;++e){var t=this.source[e];if(t===`8`||t===`9`)return!1;if(!i.Character.isOctalDigit(t.charCodeAt(0)))return!0}return!0},e.prototype.scanNumericLiteral=function(){var e=this.index,t=this.source[e];r.assert(i.Character.isDecimalDigit(t.charCodeAt(0))||t===`.`,`Numeric literal must start with a decimal digit or a decimal point`);var n=``;if(t!==`.`){if(n=this.source[this.index++],t=this.source[this.index],n===`0`){if(t===`x`||t===`X`)return++this.index,this.scanHexLiteral(e);if(t===`b`||t===`B`)return++this.index,this.scanBinaryLiteral(e);if(t===`o`||t===`O`||t&&i.Character.isOctalDigit(t.charCodeAt(0))&&this.isImplicitOctalLiteral())return this.scanOctalLiteral(t,e)}for(;i.Character.isDecimalDigit(this.source.charCodeAt(this.index));)n+=this.source[this.index++];t=this.source[this.index]}if(t===`.`){for(n+=this.source[this.index++];i.Character.isDecimalDigit(this.source.charCodeAt(this.index));)n+=this.source[this.index++];t=this.source[this.index]}if(t===`e`||t===`E`){if(n+=this.source[this.index++],t=this.source[this.index],(t===`+`||t===`-`)&&(n+=this.source[this.index++]),i.Character.isDecimalDigit(this.source.charCodeAt(this.index)))for(;i.Character.isDecimalDigit(this.source.charCodeAt(this.index));)n+=this.source[this.index++];else this.throwUnexpectedToken()}return i.Character.isIdentifierStart(this.source.charCodeAt(this.index))&&this.throwUnexpectedToken(),{type:6,value:parseFloat(n),lineNumber:this.lineNumber,lineStart:this.lineStart,start:e,end:this.index}},e.prototype.scanStringLiteral=function(){var e=this.index,t=this.source[e];r.assert(t===`'`||t===`"`,`String literal must starts with a quote`),++this.index;for(var n=!1,o=``;!this.eof();){var s=this.source[this.index++];if(s===t){t=``;break}if(s===`\\`){if(s=this.source[this.index++],!s||!i.Character.isLineTerminator(s.charCodeAt(0)))switch(s){case`u`:if(this.source[this.index]===`{`)++this.index,o+=this.scanUnicodeCodePointEscape();else{var c=this.scanHexEscape(s);c===null&&this.throwUnexpectedToken(),o+=c}break;case`x`:var l=this.scanHexEscape(s);l===null&&this.throwUnexpectedToken(a.Messages.InvalidHexEscapeSequence),o+=l;break;case`n`:o+=`
`;break;case`r`:o+=`\r`;break;case`t`:o+=`	`;break;case`b`:o+=`\b`;break;case`f`:o+=`\f`;break;case`v`:o+=`\v`;break;case`8`:case`9`:o+=s,this.tolerateUnexpectedToken();break;default:if(s&&i.Character.isOctalDigit(s.charCodeAt(0))){var u=this.octalToDecimal(s);n=u.octal||n,o+=String.fromCharCode(u.code)}else o+=s}else++this.lineNumber,s===`\r`&&this.source[this.index]===`
`&&++this.index,this.lineStart=this.index}else if(i.Character.isLineTerminator(s.charCodeAt(0)))break;else o+=s}return t!==``&&(this.index=e,this.throwUnexpectedToken()),{type:8,value:o,octal:n,lineNumber:this.lineNumber,lineStart:this.lineStart,start:e,end:this.index}},e.prototype.scanTemplate=function(){var e=``,t=!1,n=this.index,r=this.source[n]==="`",o=!1,s=2;for(++this.index;!this.eof();){var c=this.source[this.index++];if(c==="`"){s=1,o=!0,t=!0;break}if(c===`$`){if(this.source[this.index]===`{`){this.curlyStack.push("${"),++this.index,t=!0;break}e+=c}else if(c===`\\`){if(c=this.source[this.index++],i.Character.isLineTerminator(c.charCodeAt(0)))++this.lineNumber,c===`\r`&&this.source[this.index]===`
`&&++this.index,this.lineStart=this.index;else switch(c){case`n`:e+=`
`;break;case`r`:e+=`\r`;break;case`t`:e+=`	`;break;case`u`:if(this.source[this.index]===`{`)++this.index,e+=this.scanUnicodeCodePointEscape();else{var l=this.index,u=this.scanHexEscape(c);u===null?(this.index=l,e+=c):e+=u}break;case`x`:var d=this.scanHexEscape(c);d===null&&this.throwUnexpectedToken(a.Messages.InvalidHexEscapeSequence),e+=d;break;case`b`:e+=`\b`;break;case`f`:e+=`\f`;break;case`v`:e+=`\v`;break;default:c===`0`?(i.Character.isDecimalDigit(this.source.charCodeAt(this.index))&&this.throwUnexpectedToken(a.Messages.TemplateOctalLiteral),e+=`\0`):i.Character.isOctalDigit(c.charCodeAt(0))?this.throwUnexpectedToken(a.Messages.TemplateOctalLiteral):e+=c}}else i.Character.isLineTerminator(c.charCodeAt(0))?(++this.lineNumber,c===`\r`&&this.source[this.index]===`
`&&++this.index,this.lineStart=this.index,e+=`
`):e+=c}return t||this.throwUnexpectedToken(),r||this.curlyStack.pop(),{type:10,value:this.source.slice(n+1,this.index-s),cooked:e,head:r,tail:o,lineNumber:this.lineNumber,lineStart:this.lineStart,start:n,end:this.index}},e.prototype.testRegExp=function(e,t){var n=`￿`,r=e,i=this;t.indexOf(`u`)>=0&&(r=r.replace(/\\u\{([0-9a-fA-F]+)\}|\\u([a-fA-F0-9]{4})/g,function(e,t,r){var o=parseInt(t||r,16);return o>1114111&&i.throwUnexpectedToken(a.Messages.InvalidRegExp),o<=65535?String.fromCharCode(o):n}).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,n));try{RegExp(r)}catch{this.throwUnexpectedToken(a.Messages.InvalidRegExp)}try{return new RegExp(e,t)}catch{return null}},e.prototype.scanRegExpBody=function(){var e=this.source[this.index];r.assert(e===`/`,`Regular expression literal must start with a slash`);for(var t=this.source[this.index++],n=!1,o=!1;!this.eof();)if(e=this.source[this.index++],t+=e,e===`\\`)e=this.source[this.index++],i.Character.isLineTerminator(e.charCodeAt(0))&&this.throwUnexpectedToken(a.Messages.UnterminatedRegExp),t+=e;else if(i.Character.isLineTerminator(e.charCodeAt(0)))this.throwUnexpectedToken(a.Messages.UnterminatedRegExp);else if(n)e===`]`&&(n=!1);else if(e===`/`){o=!0;break}else e===`[`&&(n=!0);return o||this.throwUnexpectedToken(a.Messages.UnterminatedRegExp),t.substr(1,t.length-2)},e.prototype.scanRegExpFlags=function(){for(var e=``,t=``;!this.eof();){var n=this.source[this.index];if(!i.Character.isIdentifierPart(n.charCodeAt(0)))break;if(++this.index,n===`\\`&&!this.eof()){if(n=this.source[this.index],n===`u`){++this.index;var r=this.index,a=this.scanHexEscape(`u`);if(a!==null)for(t+=a,e+=`\\u`;r<this.index;++r)e+=this.source[r];else this.index=r,t+=`u`,e+=`\\u`;this.tolerateUnexpectedToken()}else e+=`\\`,this.tolerateUnexpectedToken()}else t+=n,e+=n}return t},e.prototype.scanRegExp=function(){var e=this.index,t=this.scanRegExpBody(),n=this.scanRegExpFlags();return{type:9,value:``,pattern:t,flags:n,regex:this.testRegExp(t,n),lineNumber:this.lineNumber,lineStart:this.lineStart,start:e,end:this.index}},e.prototype.lex=function(){if(this.eof())return{type:2,value:``,lineNumber:this.lineNumber,lineStart:this.lineStart,start:this.index,end:this.index};var e=this.source.charCodeAt(this.index);return i.Character.isIdentifierStart(e)?this.scanIdentifier():e===40||e===41||e===59?this.scanPunctuator():e===39||e===34?this.scanStringLiteral():e===46?i.Character.isDecimalDigit(this.source.charCodeAt(this.index+1))?this.scanNumericLiteral():this.scanPunctuator():i.Character.isDecimalDigit(e)?this.scanNumericLiteral():e===96||e===125&&this.curlyStack[this.curlyStack.length-1]==="${"?this.scanTemplate():e>=55296&&e<57343&&i.Character.isIdentifierStart(this.codePointAt(this.index))?this.scanIdentifier():this.scanPunctuator()},e}()},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.TokenName={},t.TokenName[1]=`Boolean`,t.TokenName[2]=`<end>`,t.TokenName[3]=`Identifier`,t.TokenName[4]=`Keyword`,t.TokenName[5]=`Null`,t.TokenName[6]=`Numeric`,t.TokenName[7]=`Punctuator`,t.TokenName[8]=`String`,t.TokenName[9]=`RegularExpression`,t.TokenName[10]=`Template`},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.XHTMLEntities={quot:`"`,amp:`&`,apos:`'`,gt:`>`,nbsp:`\xA0`,iexcl:`¡`,cent:`¢`,pound:`£`,curren:`¤`,yen:`¥`,brvbar:`¦`,sect:`§`,uml:`¨`,copy:`©`,ordf:`ª`,laquo:`«`,not:`¬`,shy:`­`,reg:`®`,macr:`¯`,deg:`°`,plusmn:`±`,sup2:`²`,sup3:`³`,acute:`´`,micro:`µ`,para:`¶`,middot:`·`,cedil:`¸`,sup1:`¹`,ordm:`º`,raquo:`»`,frac14:`¼`,frac12:`½`,frac34:`¾`,iquest:`¿`,Agrave:`À`,Aacute:`Á`,Acirc:`Â`,Atilde:`Ã`,Auml:`Ä`,Aring:`Å`,AElig:`Æ`,Ccedil:`Ç`,Egrave:`È`,Eacute:`É`,Ecirc:`Ê`,Euml:`Ë`,Igrave:`Ì`,Iacute:`Í`,Icirc:`Î`,Iuml:`Ï`,ETH:`Ð`,Ntilde:`Ñ`,Ograve:`Ò`,Oacute:`Ó`,Ocirc:`Ô`,Otilde:`Õ`,Ouml:`Ö`,times:`×`,Oslash:`Ø`,Ugrave:`Ù`,Uacute:`Ú`,Ucirc:`Û`,Uuml:`Ü`,Yacute:`Ý`,THORN:`Þ`,szlig:`ß`,agrave:`à`,aacute:`á`,acirc:`â`,atilde:`ã`,auml:`ä`,aring:`å`,aelig:`æ`,ccedil:`ç`,egrave:`è`,eacute:`é`,ecirc:`ê`,euml:`ë`,igrave:`ì`,iacute:`í`,icirc:`î`,iuml:`ï`,eth:`ð`,ntilde:`ñ`,ograve:`ò`,oacute:`ó`,ocirc:`ô`,otilde:`õ`,ouml:`ö`,divide:`÷`,oslash:`ø`,ugrave:`ù`,uacute:`ú`,ucirc:`û`,uuml:`ü`,yacute:`ý`,thorn:`þ`,yuml:`ÿ`,OElig:`Œ`,oelig:`œ`,Scaron:`Š`,scaron:`š`,Yuml:`Ÿ`,fnof:`ƒ`,circ:`ˆ`,tilde:`˜`,Alpha:`Α`,Beta:`Β`,Gamma:`Γ`,Delta:`Δ`,Epsilon:`Ε`,Zeta:`Ζ`,Eta:`Η`,Theta:`Θ`,Iota:`Ι`,Kappa:`Κ`,Lambda:`Λ`,Mu:`Μ`,Nu:`Ν`,Xi:`Ξ`,Omicron:`Ο`,Pi:`Π`,Rho:`Ρ`,Sigma:`Σ`,Tau:`Τ`,Upsilon:`Υ`,Phi:`Φ`,Chi:`Χ`,Psi:`Ψ`,Omega:`Ω`,alpha:`α`,beta:`β`,gamma:`γ`,delta:`δ`,epsilon:`ε`,zeta:`ζ`,eta:`η`,theta:`θ`,iota:`ι`,kappa:`κ`,lambda:`λ`,mu:`μ`,nu:`ν`,xi:`ξ`,omicron:`ο`,pi:`π`,rho:`ρ`,sigmaf:`ς`,sigma:`σ`,tau:`τ`,upsilon:`υ`,phi:`φ`,chi:`χ`,psi:`ψ`,omega:`ω`,thetasym:`ϑ`,upsih:`ϒ`,piv:`ϖ`,ensp:` `,emsp:` `,thinsp:` `,zwnj:`‌`,zwj:`‍`,lrm:`‎`,rlm:`‏`,ndash:`–`,mdash:`—`,lsquo:`‘`,rsquo:`’`,sbquo:`‚`,ldquo:`“`,rdquo:`”`,bdquo:`„`,dagger:`†`,Dagger:`‡`,bull:`•`,hellip:`…`,permil:`‰`,prime:`′`,Prime:`″`,lsaquo:`‹`,rsaquo:`›`,oline:`‾`,frasl:`⁄`,euro:`€`,image:`ℑ`,weierp:`℘`,real:`ℜ`,trade:`™`,alefsym:`ℵ`,larr:`←`,uarr:`↑`,rarr:`→`,darr:`↓`,harr:`↔`,crarr:`↵`,lArr:`⇐`,uArr:`⇑`,rArr:`⇒`,dArr:`⇓`,hArr:`⇔`,forall:`∀`,part:`∂`,exist:`∃`,empty:`∅`,nabla:`∇`,isin:`∈`,notin:`∉`,ni:`∋`,prod:`∏`,sum:`∑`,minus:`−`,lowast:`∗`,radic:`√`,prop:`∝`,infin:`∞`,ang:`∠`,and:`∧`,or:`∨`,cap:`∩`,cup:`∪`,int:`∫`,there4:`∴`,sim:`∼`,cong:`≅`,asymp:`≈`,ne:`≠`,equiv:`≡`,le:`≤`,ge:`≥`,sub:`⊂`,sup:`⊃`,nsub:`⊄`,sube:`⊆`,supe:`⊇`,oplus:`⊕`,otimes:`⊗`,perp:`⊥`,sdot:`⋅`,lceil:`⌈`,rceil:`⌉`,lfloor:`⌊`,rfloor:`⌋`,loz:`◊`,spades:`♠`,clubs:`♣`,hearts:`♥`,diams:`♦`,lang:`⟨`,rang:`⟩`}},function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0});var r=n(10),i=n(12),a=n(13),o=function(){function e(){this.values=[],this.curly=this.paren=-1}return e.prototype.beforeFunctionExpression=function(e){return`(.{.[.in.typeof.instanceof.new.return.case.delete.throw.void.=.+=.-=.*=.**=./=.%=.<<=.>>=.>>>=.&=.|=.^=.,.+.-.*.**./.%.++.--.<<.>>.>>>.&.|.^.!.~.&&.||.?.:.===.==.>=.<=.<.>.!=.!==`.split(`.`).indexOf(e)>=0},e.prototype.isRegexStart=function(){var e=this.values[this.values.length-1],t=e!==null;switch(e){case`this`:case`]`:t=!1;break;case`)`:var n=this.values[this.paren-1];t=n===`if`||n===`while`||n===`for`||n===`with`;break;case`}`:if(t=!1,this.values[this.curly-3]===`function`){var r=this.values[this.curly-4];t=r?!this.beforeFunctionExpression(r):!1}else if(this.values[this.curly-4]===`function`){var r=this.values[this.curly-5];t=!r||!this.beforeFunctionExpression(r)}}return t},e.prototype.push=function(e){e.type===7||e.type===4?(e.value===`{`?this.curly=this.values.length:e.value===`(`&&(this.paren=this.values.length),this.values.push(e.value)):this.values.push(null)},e}();t.Tokenizer=function(){function e(e,t){this.errorHandler=new r.ErrorHandler,this.errorHandler.tolerant=t?typeof t.tolerant==`boolean`&&t.tolerant:!1,this.scanner=new i.Scanner(e,this.errorHandler),this.scanner.trackComment=t?typeof t.comment==`boolean`&&t.comment:!1,this.trackRange=t?typeof t.range==`boolean`&&t.range:!1,this.trackLoc=t?typeof t.loc==`boolean`&&t.loc:!1,this.buffer=[],this.reader=new o}return e.prototype.errors=function(){return this.errorHandler.errors},e.prototype.getNextToken=function(){if(this.buffer.length===0){var e=this.scanner.scanComments();if(this.scanner.trackComment)for(var t=0;t<e.length;++t){var n=e[t],r=this.scanner.source.slice(n.slice[0],n.slice[1]),i={type:n.multiLine?`BlockComment`:`LineComment`,value:r};this.trackRange&&(i.range=n.range),this.trackLoc&&(i.loc=n.loc),this.buffer.push(i)}if(!this.scanner.eof()){var o=void 0;this.trackLoc&&(o={start:{line:this.scanner.lineNumber,column:this.scanner.index-this.scanner.lineStart},end:{}});var s=this.scanner.source[this.scanner.index]===`/`&&this.reader.isRegexStart()?this.scanner.scanRegExp():this.scanner.lex();this.reader.push(s);var c={type:a.TokenName[s.type],value:this.scanner.source.slice(s.start,s.end)};this.trackRange&&(c.range=[s.start,s.end]),this.trackLoc&&(o.end={line:this.scanner.lineNumber,column:this.scanner.index-this.scanner.lineStart},c.loc=o),s.type===9&&(c.regex={pattern:s.pattern,flags:s.flags}),this.buffer.push(c)}}return this.buffer.shift()},e}()}])})})),Qe=t(((e,t)=>{var n;try{n=Ze()}catch{typeof window<`u`&&(n=window.esprima)}var r=q();function i(e){if(e===null)return!1;try{var t=`(`+e+`)`,r=n.parse(t,{range:!0});return!(r.type!==`Program`||r.body.length!==1||r.body[0].type!==`ExpressionStatement`||r.body[0].expression.type!==`ArrowFunctionExpression`&&r.body[0].expression.type!==`FunctionExpression`)}catch{return!1}}function a(e){var t=`(`+e+`)`,r=n.parse(t,{range:!0}),i=[],a;if(r.type!==`Program`||r.body.length!==1||r.body[0].type!==`ExpressionStatement`||r.body[0].expression.type!==`ArrowFunctionExpression`&&r.body[0].expression.type!==`FunctionExpression`)throw Error(`Failed to resolve function`);return r.body[0].expression.params.forEach(function(e){i.push(e.name)}),a=r.body[0].expression.body.range,r.body[0].expression.body.type===`BlockStatement`?Function(i,t.slice(a[0]+1,a[1]-1)):Function(i,`return `+t.slice(a[0],a[1]))}function o(e){return e.toString()}function s(e){return Object.prototype.toString.call(e)===`[object Function]`}t.exports=new r(`tag:yaml.org,2002:js/function`,{kind:`scalar`,resolve:i,construct:a,predicate:s,represent:o})})),$e=t(((e,t)=>{var n=Ae();t.exports=n.DEFAULT=new n({include:[Je()],explicit:[Ye(),Xe(),Qe()]})})),et=t(((e,t)=>{var n=De(),r=Oe(),i=ke(),a=Je(),o=$e(),s=Object.prototype.hasOwnProperty,c=1,l=2,u=3,d=4,f=1,p=2,m=3,h=20,g=256,_=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,v=/[\x85\u2028\u2029]/,y=/[,\[\]\{\}]/,b=/^(?:!|!!|![a-z\-]+!)$/i,x=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;function S(e){return Object.prototype.toString.call(e)}function C(e){return e===10||e===13}function w(e){return e===9||e===32}function T(e){return e===9||e===32||e===10||e===13}function E(e){return e===44||e===91||e===93||e===123||e===125}function D(e){var t;return 48<=e&&e<=57?e-48:(t=e|32,97<=t&&t<=102?t-97+10:-1)}function ee(e){return e===120?2:e===117?4:e===85?8:0}function O(e){return 48<=e&&e<=57?e-48:-1}function k(e){return e===48?`\0`:e===97?`\x07`:e===98?`\b`:e===116||e===9?`	`:e===110?`
`:e===118?`\v`:e===102?`\f`:e===114?`\r`:e===101?`\x1B`:e===32?` `:e===34?`"`:e===47?`/`:e===92?`\\`:e===78?``:e===95?`\xA0`:e===76?`\u2028`:e===80?`\u2029`:``}function te(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function A(e,t,n){t===`__proto__`?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,writable:!0,value:n}):e[t]=n}for(var j=Array(256),ne=Array(256),M=0;M<256;M++)j[M]=+!!k(M),ne[M]=k(M);function N(e,t){this.input=e,this.filename=t.filename||null,this.schema=t.schema||o,this.onWarning=t.onWarning||null,this.legacy=t.legacy||!1,this.json=t.json||!1,this.listener=t.listener||null,this.maxTotalMergeKeys=typeof t.maxTotalMergeKeys==`number`?t.maxTotalMergeKeys:1e4,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=e.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.totalMergeKeys=0,this.documents=[]}function re(e,t){return new r(t,new i(e.filename,e.input,e.position,e.line,e.position-e.lineStart))}function P(e,t){throw re(e,t)}function F(e,t){e.onWarning&&e.onWarning.call(null,re(e,t))}var I={YAML:function(e,t,n){var r,i,a;e.version!==null&&P(e,`duplication of %YAML directive`),n.length!==1&&P(e,`YAML directive accepts exactly one argument`),r=/^([0-9]+)\.([0-9]+)$/.exec(n[0]),r===null&&P(e,`ill-formed argument of the YAML directive`),i=parseInt(r[1],10),a=parseInt(r[2],10),i!==1&&P(e,`unacceptable YAML version of the document`),e.version=n[0],e.checkLineBreaks=a<2,a!==1&&a!==2&&F(e,`unsupported YAML version of the document`)},TAG:function(e,t,n){var r,i;n.length!==2&&P(e,`TAG directive accepts exactly two arguments`),r=n[0],i=n[1],b.test(r)||P(e,`ill-formed tag handle (first argument) of the TAG directive`),s.call(e.tagMap,r)&&P(e,`there is a previously declared suffix for "`+r+`" tag handle`),x.test(i)||P(e,`ill-formed tag prefix (second argument) of the TAG directive`),e.tagMap[r]=i}};function L(e,t,n,r){var i,a,o,s;if(t<n){if(s=e.input.slice(t,n),r)for(i=0,a=s.length;i<a;i+=1)o=s.charCodeAt(i),o===9||32<=o&&o<=1114111||P(e,`expected valid JSON character`);else _.test(s)&&P(e,`the stream contains non-printable characters`);e.result+=s}}function R(e){e.totalMergeKeys+=1,e.maxTotalMergeKeys!==-1&&e.totalMergeKeys>e.maxTotalMergeKeys&&P(e,`merge keys exceeded maxTotalMergeKeys (`+e.maxTotalMergeKeys+`)`)}function z(e,t,r,i){var a,o,c,l;for(n.isObject(r)||P(e,`cannot merge mappings; the provided source object is unacceptable`),R(e),a=Object.keys(r),c=0,l=a.length;c<l;c+=1)o=a[c],R(e),s.call(t,o)||(A(t,o,r[o]),i[o]=!0)}function ie(e){var t,n,r,i,a,o;if(Array.isArray(e)){for(t=``,n=0;n<e.length;n+=1){if(n===h||t.length===g)return t+`...`;if(r=e[n],Array.isArray(r))return null;if(n>0&&(t+=`,`),i=g-t.length,r==null?r=``:typeof r==`object`&&(a=S(r),a===`[object Object]`?r=`[object Object]`:a===`[object Uint8Array]`&&(r=`[Binary]`)),o=String(r),o.length>i)return t+o.slice(0,i)+`...`;t+=o}return t}if(typeof e==`object`&&e){if(a=S(e),a===`[object Object]`)return`[object Object]`;if(a===`[object Uint8Array]`)return null}return String(e)}function B(e,t,n,r,i,a,o,c){var l,u,d=ie(i);if(d===null&&P(e,Array.isArray(i)?`nested arrays are not supported inside keys`:`binary keys are not supported`),i=d,t===null&&(t={}),r===`tag:yaml.org,2002:merge`){if(Array.isArray(a))for(a.length>100&&P(e,`abnormal merge sequence size`),l=0,u=a.length;l<u;l+=1)z(e,t,a[l],n);else z(e,t,a,n)}else!e.json&&!s.call(n,i)&&s.call(t,i)&&(e.line=o||e.line,e.position=c||e.position,P(e,`duplicated mapping key`)),A(t,i,a),delete n[i];return t}function ae(e){var t=e.input.charCodeAt(e.position);t===10?e.position++:t===13?(e.position++,e.input.charCodeAt(e.position)===10&&e.position++):P(e,`a line break is expected`),e.line+=1,e.lineStart=e.position}function V(e,t,n){for(var r=0,i=e.input.charCodeAt(e.position);i!==0;){for(;w(i);)i=e.input.charCodeAt(++e.position);if(t&&i===35)do i=e.input.charCodeAt(++e.position);while(i!==10&&i!==13&&i!==0);if(C(i))for(ae(e),i=e.input.charCodeAt(e.position),r++,e.lineIndent=0;i===32;)e.lineIndent++,i=e.input.charCodeAt(++e.position);else break}return n!==-1&&r!==0&&e.lineIndent<n&&F(e,`deficient indentation`),r}function H(e){var t=e.position,n=e.input.charCodeAt(t);return!!((n===45||n===46)&&n===e.input.charCodeAt(t+1)&&n===e.input.charCodeAt(t+2)&&(t+=3,n=e.input.charCodeAt(t),n===0||T(n)))}function U(e,t){t===1?e.result+=` `:t>1&&(e.result+=n.repeat(`
`,t-1))}function W(e,t,n){var r,i,a,o,s,c,l,u,d=e.kind,f=e.result,p=e.input.charCodeAt(e.position);if(T(p)||E(p)||p===35||p===38||p===42||p===33||p===124||p===62||p===39||p===34||p===37||p===64||p===96||(p===63||p===45)&&(i=e.input.charCodeAt(e.position+1),T(i)||n&&E(i)))return!1;for(e.kind=`scalar`,e.result=``,a=o=e.position,s=!1;p!==0;){if(p===58){if(i=e.input.charCodeAt(e.position+1),T(i)||n&&E(i))break}else if(p===35){if(r=e.input.charCodeAt(e.position-1),T(r))break}else if(e.position===e.lineStart&&H(e)||n&&E(p))break;else if(C(p)){if(c=e.line,l=e.lineStart,u=e.lineIndent,V(e,!1,-1),e.lineIndent>=t){s=!0,p=e.input.charCodeAt(e.position);continue}e.position=o,e.line=c,e.lineStart=l,e.lineIndent=u;break}s&&=(L(e,a,o,!1),U(e,e.line-c),a=o=e.position,!1),w(p)||(o=e.position+1),p=e.input.charCodeAt(++e.position)}return L(e,a,o,!1),e.result?!0:(e.kind=d,e.result=f,!1)}function oe(e,t){var n=e.input.charCodeAt(e.position),r,i;if(n!==39)return!1;for(e.kind=`scalar`,e.result=``,e.position++,r=i=e.position;(n=e.input.charCodeAt(e.position))!==0;)if(n===39){if(L(e,r,e.position,!0),n=e.input.charCodeAt(++e.position),n===39)r=e.position,e.position++,i=e.position;else return!0}else C(n)?(L(e,r,i,!0),U(e,V(e,!1,t)),r=i=e.position):e.position===e.lineStart&&H(e)?P(e,`unexpected end of the document within a single quoted scalar`):(e.position++,i=e.position);P(e,`unexpected end of the stream within a single quoted scalar`)}function se(e,t){var n,r,i,a,o,s=e.input.charCodeAt(e.position);if(s!==34)return!1;for(e.kind=`scalar`,e.result=``,e.position++,n=r=e.position;(s=e.input.charCodeAt(e.position))!==0;)if(s===34)return L(e,n,e.position,!0),e.position++,!0;else if(s===92){if(L(e,n,e.position,!0),s=e.input.charCodeAt(++e.position),C(s))V(e,!1,t);else if(s<256&&j[s])e.result+=ne[s],e.position++;else if((o=ee(s))>0){for(i=o,a=0;i>0;i--)s=e.input.charCodeAt(++e.position),(o=D(s))>=0?a=(a<<4)+o:P(e,`expected hexadecimal character`);e.result+=te(a),e.position++}else P(e,`unknown escape sequence`);n=r=e.position}else C(s)?(L(e,n,r,!0),U(e,V(e,!1,t)),n=r=e.position):e.position===e.lineStart&&H(e)?P(e,`unexpected end of the document within a double quoted scalar`):(e.position++,r=e.position);P(e,`unexpected end of the stream within a double quoted scalar`)}function ce(e,t){var n=!0,r,i=e.tag,a,o=e.anchor,s,l,u,d,f,p={},m,h,g,_=e.input.charCodeAt(e.position);if(_===91)l=93,f=!1,a=[];else if(_===123)l=125,f=!0,a={};else return!1;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),_=e.input.charCodeAt(++e.position);_!==0;){if(V(e,!0,t),_=e.input.charCodeAt(e.position),_===l)return e.position++,e.tag=i,e.anchor=o,e.kind=f?`mapping`:`sequence`,e.result=a,!0;n||P(e,`missed comma between flow collection entries`),h=m=g=null,u=d=!1,_===63&&(s=e.input.charCodeAt(e.position+1),T(s)&&(u=d=!0,e.position++,V(e,!0,t))),r=e.line,G(e,t,c,!1,!0),h=e.tag,m=e.result,V(e,!0,t),_=e.input.charCodeAt(e.position),(d||e.line===r)&&_===58&&(u=!0,_=e.input.charCodeAt(++e.position),V(e,!0,t),G(e,t,c,!1,!0),g=e.result),f?B(e,a,p,h,m,g):u?a.push(B(e,null,p,h,m,g)):a.push(m),V(e,!0,t),_=e.input.charCodeAt(e.position),_===44?(n=!0,_=e.input.charCodeAt(++e.position)):n=!1}P(e,`unexpected end of the stream within a flow collection`)}function le(e,t){var r,i,a=f,o=!1,s=!1,c=t,l=0,u=!1,d,h=e.input.charCodeAt(e.position);if(h===124)i=!1;else if(h===62)i=!0;else return!1;for(e.kind=`scalar`,e.result=``;h!==0;)if(h=e.input.charCodeAt(++e.position),h===43||h===45)f===a?a=h===43?m:p:P(e,`repeat of a chomping mode identifier`);else if((d=O(h))>=0)d===0?P(e,`bad explicit indentation width of a block scalar; it cannot be less than one`):s?P(e,`repeat of an indentation width identifier`):(c=t+d-1,s=!0);else break;if(w(h)){do h=e.input.charCodeAt(++e.position);while(w(h));if(h===35)do h=e.input.charCodeAt(++e.position);while(!C(h)&&h!==0)}for(;h!==0;){for(ae(e),e.lineIndent=0,h=e.input.charCodeAt(e.position);(!s||e.lineIndent<c)&&h===32;)e.lineIndent++,h=e.input.charCodeAt(++e.position);if(!s&&e.lineIndent>c&&(c=e.lineIndent),C(h))l++;else{if(e.lineIndent<c){a===m?e.result+=n.repeat(`
`,o?1+l:l):a===f&&o&&(e.result+=`
`);break}for(i?w(h)?(u=!0,e.result+=n.repeat(`
`,o?1+l:l)):u?(u=!1,e.result+=n.repeat(`
`,l+1)):l===0?o&&(e.result+=` `):e.result+=n.repeat(`
`,l):e.result+=n.repeat(`
`,o?1+l:l),o=!0,s=!0,l=0,r=e.position;!C(h)&&h!==0;)h=e.input.charCodeAt(++e.position);L(e,r,e.position,!1)}}return!0}function ue(e,t){var n,r=e.tag,i=e.anchor,a=[],o,s=!1,c;for(e.anchor!==null&&(e.anchorMap[e.anchor]=a),c=e.input.charCodeAt(e.position);c!==0&&!(c!==45||(o=e.input.charCodeAt(e.position+1),!T(o)));)if(s=!0,e.position++,V(e,!0,-1)&&e.lineIndent<=t)a.push(null),c=e.input.charCodeAt(e.position);else if(n=e.line,G(e,t,u,!1,!0),a.push(e.result),V(e,!0,-1),c=e.input.charCodeAt(e.position),(e.line===n||e.lineIndent>t)&&c!==0)P(e,`bad indentation of a sequence entry`);else if(e.lineIndent<t)break;return s?(e.tag=r,e.anchor=i,e.kind=`sequence`,e.result=a,!0):!1}function de(e,t,n){var r,i,a,o,s=e.tag,c=e.anchor,u={},f={},p=null,m=null,h=null,g=!1,_=!1,v;for(e.anchor!==null&&(e.anchorMap[e.anchor]=u),v=e.input.charCodeAt(e.position);v!==0;){if(r=e.input.charCodeAt(e.position+1),a=e.line,o=e.position,(v===63||v===58)&&T(r))v===63?(g&&(B(e,u,f,p,m,null),p=m=h=null),_=!0,g=!0,i=!0):g?(g=!1,i=!0):P(e,`incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line`),e.position+=1,v=r;else if(G(e,n,l,!1,!0)){if(e.line===a){for(v=e.input.charCodeAt(e.position);w(v);)v=e.input.charCodeAt(++e.position);if(v===58)v=e.input.charCodeAt(++e.position),T(v)||P(e,`a whitespace character is expected after the key-value separator within a block mapping`),g&&(B(e,u,f,p,m,null),p=m=h=null),_=!0,g=!1,i=!1,p=e.tag,m=e.result;else if(_)P(e,`can not read an implicit mapping pair; a colon is missed`);else return e.tag=s,e.anchor=c,!0}else if(_)P(e,`can not read a block mapping entry; a multiline key may not be an implicit key`);else return e.tag=s,e.anchor=c,!0}else break;if((e.line===a||e.lineIndent>t)&&(G(e,t,d,!0,i)&&(g?m=e.result:h=e.result),g||(B(e,u,f,p,m,h,a,o),p=m=h=null),V(e,!0,-1),v=e.input.charCodeAt(e.position)),e.lineIndent>t&&v!==0)P(e,`bad indentation of a mapping entry`);else if(e.lineIndent<t)break}return g&&B(e,u,f,p,m,null),_&&(e.tag=s,e.anchor=c,e.kind=`mapping`,e.result=u),_}function fe(e){var t,n=!1,r=!1,i,a,o=e.input.charCodeAt(e.position);if(o!==33)return!1;if(e.tag!==null&&P(e,`duplication of a tag property`),o=e.input.charCodeAt(++e.position),o===60?(n=!0,o=e.input.charCodeAt(++e.position)):o===33?(r=!0,i=`!!`,o=e.input.charCodeAt(++e.position)):i=`!`,t=e.position,n){do o=e.input.charCodeAt(++e.position);while(o!==0&&o!==62);e.position<e.length?(a=e.input.slice(t,e.position),o=e.input.charCodeAt(++e.position)):P(e,`unexpected end of the stream within a verbatim tag`)}else{for(;o!==0&&!T(o);)o===33&&(r?P(e,`tag suffix cannot contain exclamation marks`):(i=e.input.slice(t-1,e.position+1),b.test(i)||P(e,`named tag handle cannot contain such characters`),r=!0,t=e.position+1)),o=e.input.charCodeAt(++e.position);a=e.input.slice(t,e.position),y.test(a)&&P(e,`tag suffix cannot contain flow indicator characters`)}return a&&!x.test(a)&&P(e,`tag name cannot contain such characters: `+a),n?e.tag=a:s.call(e.tagMap,i)?e.tag=e.tagMap[i]+a:i===`!`?e.tag=`!`+a:i===`!!`?e.tag=`tag:yaml.org,2002:`+a:P(e,`undeclared tag handle "`+i+`"`),!0}function pe(e){var t,n=e.input.charCodeAt(e.position);if(n!==38)return!1;for(e.anchor!==null&&P(e,`duplication of an anchor property`),n=e.input.charCodeAt(++e.position),t=e.position;n!==0&&!T(n)&&!E(n);)n=e.input.charCodeAt(++e.position);return e.position===t&&P(e,`name of an anchor node must contain at least one character`),e.anchor=e.input.slice(t,e.position),!0}function me(e){var t,n,r=e.input.charCodeAt(e.position);if(r!==42)return!1;for(r=e.input.charCodeAt(++e.position),t=e.position;r!==0&&!T(r)&&!E(r);)r=e.input.charCodeAt(++e.position);return e.position===t&&P(e,`name of an alias node must contain at least one character`),n=e.input.slice(t,e.position),s.call(e.anchorMap,n)||P(e,`unidentified alias "`+n+`"`),e.result=e.anchorMap[n],V(e,!0,-1),!0}function G(e,t,n,r,i){var a,o,f,p=1,m=!1,h=!1,g,_,v,y,b;if(e.listener!==null&&e.listener(`open`,e),e.tag=null,e.anchor=null,e.kind=null,e.result=null,a=o=f=d===n||u===n,r&&V(e,!0,-1)&&(m=!0,e.lineIndent>t?p=1:e.lineIndent===t?p=0:e.lineIndent<t&&(p=-1)),p===1)for(;fe(e)||pe(e);)V(e,!0,-1)?(m=!0,f=a,e.lineIndent>t?p=1:e.lineIndent===t?p=0:e.lineIndent<t&&(p=-1)):f=!1;if(f&&=m||i,(p===1||d===n)&&(y=c===n||l===n?t:t+1,b=e.position-e.lineStart,p===1?f&&(ue(e,b)||de(e,b,y))||ce(e,y)?h=!0:(o&&le(e,y)||oe(e,y)||se(e,y)?h=!0:me(e)?(h=!0,(e.tag!==null||e.anchor!==null)&&P(e,`alias node should not have any properties`)):W(e,y,c===n)&&(h=!0,e.tag===null&&(e.tag=`?`)),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):p===0&&(h=f&&ue(e,b))),e.tag!==null&&e.tag!==`!`){if(e.tag===`?`){for(e.result!==null&&e.kind!==`scalar`&&P(e,`unacceptable node kind for !<?> tag; it should be "scalar", not "`+e.kind+`"`),g=0,_=e.implicitTypes.length;g<_;g+=1)if(v=e.implicitTypes[g],v.resolve(e.result)){e.result=v.construct(e.result),e.tag=v.tag,e.anchor!==null&&(e.anchorMap[e.anchor]=e.result);break}}else s.call(e.typeMap[e.kind||`fallback`],e.tag)?(v=e.typeMap[e.kind||`fallback`][e.tag],e.result!==null&&v.kind!==e.kind&&P(e,`unacceptable node kind for !<`+e.tag+`> tag; it should be "`+v.kind+`", not "`+e.kind+`"`),v.resolve(e.result)?(e.result=v.construct(e.result),e.anchor!==null&&(e.anchorMap[e.anchor]=e.result)):P(e,`cannot resolve a node with !<`+e.tag+`> explicit tag`)):P(e,`unknown tag !<`+e.tag+`>`)}return e.listener!==null&&e.listener(`close`,e),e.tag!==null||e.anchor!==null||h}function he(e){var t=e.position,n,r,i,a=!1,o;for(e.version=null,e.checkLineBreaks=e.legacy,e.tagMap={},e.anchorMap={};(o=e.input.charCodeAt(e.position))!==0&&(V(e,!0,-1),o=e.input.charCodeAt(e.position),!(e.lineIndent>0||o!==37));){for(a=!0,o=e.input.charCodeAt(++e.position),n=e.position;o!==0&&!T(o);)o=e.input.charCodeAt(++e.position);for(r=e.input.slice(n,e.position),i=[],r.length<1&&P(e,`directive name must not be less than one character in length`);o!==0;){for(;w(o);)o=e.input.charCodeAt(++e.position);if(o===35){do o=e.input.charCodeAt(++e.position);while(o!==0&&!C(o));break}if(C(o))break;for(n=e.position;o!==0&&!T(o);)o=e.input.charCodeAt(++e.position);i.push(e.input.slice(n,e.position))}o!==0&&ae(e),s.call(I,r)?I[r](e,r,i):F(e,`unknown document directive "`+r+`"`)}if(V(e,!0,-1),e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45?(e.position+=3,V(e,!0,-1)):a&&P(e,`directives end mark is expected`),G(e,e.lineIndent-1,d,!1,!0),V(e,!0,-1),e.checkLineBreaks&&v.test(e.input.slice(t,e.position))&&F(e,`non-ASCII line breaks are interpreted as content`),e.documents.push(e.result),e.position===e.lineStart&&H(e))e.input.charCodeAt(e.position)===46&&(e.position+=3,V(e,!0,-1));else if(e.position<e.length-1)P(e,`end of the stream or a document separator is expected`);else return}function ge(e,t){e=String(e),t||={},e.length!==0&&(e.charCodeAt(e.length-1)!==10&&e.charCodeAt(e.length-1)!==13&&(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1)));var n=new N(e,t),r=e.indexOf(`\0`);for(r!==-1&&(n.position=r,P(n,`null byte is not allowed in input`)),n.input+=`\0`;n.input.charCodeAt(n.position)===32;)n.lineIndent+=1,n.position+=1;for(;n.position<n.length-1;)he(n);return n.documents}function K(e,t,n){typeof t==`object`&&t&&n===void 0&&(n=t,t=null);var r=ge(e,n);if(typeof t!=`function`)return r;for(var i=0,a=r.length;i<a;i+=1)t(r[i])}function _e(e,t){var n=ge(e,t);if(n.length!==0){if(n.length===1)return n[0];throw new r(`expected a single document in the stream, but found more`)}}t.exports.loadAll=K,t.exports.load=_e,t.exports.safeLoadAll=function(e,t,r){return typeof t==`object`&&t&&r===void 0&&(r=t,t=null),K(e,t,n.extend({schema:a},r))},t.exports.safeLoad=function(e,t){return _e(e,n.extend({schema:a},t))}})),tt=t(((e,t)=>{var n=De(),r=Oe(),i=$e(),a=Je(),o=Object.prototype.toString,s=Object.prototype.hasOwnProperty,c=9,l=10,u=13,d=32,f=33,p=34,m=35,h=37,g=38,_=39,v=42,y=44,b=45,x=58,S=61,C=62,w=63,T=64,E=91,D=93,ee=96,O=123,k=124,te=125,A={};A[0]=`\\0`,A[7]=`\\a`,A[8]=`\\b`,A[9]=`\\t`,A[10]=`\\n`,A[11]=`\\v`,A[12]=`\\f`,A[13]=`\\r`,A[27]=`\\e`,A[34]=`\\"`,A[92]=`\\\\`,A[133]=`\\N`,A[160]=`\\_`,A[8232]=`\\L`,A[8233]=`\\P`;var j=[`y`,`Y`,`yes`,`Yes`,`YES`,`on`,`On`,`ON`,`n`,`N`,`no`,`No`,`NO`,`off`,`Off`,`OFF`];function ne(e,t){var n,r,i,a,o,c,l;if(t===null)return{};for(n={},r=Object.keys(t),i=0,a=r.length;i<a;i+=1)o=r[i],c=String(t[o]),o.slice(0,2)===`!!`&&(o=`tag:yaml.org,2002:`+o.slice(2)),l=e.compiledTypeMap.fallback[o],l&&s.call(l.styleAliases,c)&&(c=l.styleAliases[c]),n[o]=c;return n}function M(e){var t=e.toString(16).toUpperCase(),i,a;if(e<=255)i=`x`,a=2;else if(e<=65535)i=`u`,a=4;else if(e<=0xffffffff)i=`U`,a=8;else throw new r(`code point within a string may not be greater than 0xFFFFFFFF`);return`\\`+i+n.repeat(`0`,a-t.length)+t}function N(e){this.schema=e.schema||i,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=n.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=ne(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result=``,this.duplicates=[],this.usedDuplicates=null}function re(e,t){for(var r=n.repeat(` `,t),i=0,a=-1,o=``,s,c=e.length;i<c;)a=e.indexOf(`
`,i),a===-1?(s=e.slice(i),i=c):(s=e.slice(i,a+1),i=a+1),s.length&&s!==`
`&&(o+=r),o+=s;return o}function P(e,t){return`
`+n.repeat(` `,e.indent*t)}function F(e,t){for(var n=0,r=e.implicitTypes.length,i;n<r;n+=1)if(i=e.implicitTypes[n],i.resolve(t))return!0;return!1}function I(e){return e===d||e===c}function L(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==65279||65536<=e&&e<=1114111}function R(e){return L(e)&&!I(e)&&e!==65279&&e!==u&&e!==l}function z(e,t){return L(e)&&e!==65279&&e!==y&&e!==E&&e!==D&&e!==O&&e!==te&&e!==x&&(e!==m||t&&R(t))}function ie(e){return L(e)&&e!==65279&&!I(e)&&e!==b&&e!==w&&e!==x&&e!==y&&e!==E&&e!==D&&e!==O&&e!==te&&e!==m&&e!==g&&e!==v&&e!==f&&e!==k&&e!==S&&e!==C&&e!==_&&e!==p&&e!==h&&e!==T&&e!==ee}function B(e){return/^\n* /.test(e)}var ae=1,V=2,H=3,U=4,W=5;function oe(e,t,n,r,i){var a,o,s,c=!1,u=!1,d=r!==-1,f=-1,p=ie(e.charCodeAt(0))&&!I(e.charCodeAt(e.length-1));if(t)for(a=0;a<e.length;a++){if(o=e.charCodeAt(a),!L(o))return W;s=a>0?e.charCodeAt(a-1):null,p&&=z(o,s)}else{for(a=0;a<e.length;a++){if(o=e.charCodeAt(a),o===l)c=!0,d&&(u||=a-f-1>r&&e[f+1]!==` `,f=a);else if(!L(o))return W;s=a>0?e.charCodeAt(a-1):null,p&&=z(o,s)}u||=d&&a-f-1>r&&e[f+1]!==` `}return!c&&!u?p&&!i(e)?ae:V:n>9&&B(e)?W:u?U:H}function se(e,t,n,i){e.dump=function(){if(t.length===0)return`''`;if(!e.noCompatMode&&j.indexOf(t)!==-1)return`'`+t+`'`;var a=e.indent*Math.max(1,n),o=e.lineWidth===-1?-1:Math.max(Math.min(e.lineWidth,40),e.lineWidth-a),s=i||e.flowLevel>-1&&n>=e.flowLevel;function c(t){return F(e,t)}switch(oe(t,s,e.indent,o,c)){case ae:return t;case V:return`'`+t.replace(/'/g,`''`)+`'`;case H:return`|`+ce(t,e.indent)+le(re(t,a));case U:return`>`+ce(t,e.indent)+le(re(ue(t,o),a));case W:return`"`+fe(t,o)+`"`;default:throw new r(`impossible error: invalid scalar style`)}}()}function ce(e,t){var n=B(e)?String(t):``,r=e[e.length-1]===`
`;return n+(r&&(e[e.length-2]===`
`||e===`
`)?`+`:r?``:`-`)+`
`}function le(e){return e[e.length-1]===`
`?e.slice(0,-1):e}function ue(e,t){for(var n=/(\n+)([^\n]*)/g,r=function(){var r=e.indexOf(`
`);return r=r===-1?e.length:r,n.lastIndex=r,de(e.slice(0,r),t)}(),i=e[0]===`
`||e[0]===` `,a,o;o=n.exec(e);){var s=o[1],c=o[2];a=c[0]===` `,r+=s+(!i&&!a&&c!==``?`
`:``)+de(c,t),i=a}return r}function de(e,t){if(e===``||e[0]===` `)return e;for(var n=/ [^ ]/g,r,i=0,a,o=0,s=0,c=``;r=n.exec(e);)s=r.index,s-i>t&&(a=o>i?o:s,c+=`
`+e.slice(i,a),i=a+1),o=s;return c+=`
`,e.length-i>t&&o>i?c+=e.slice(i,o)+`
`+e.slice(o+1):c+=e.slice(i),c.slice(1)}function fe(e){for(var t=``,n,r,i,a=0;a<e.length;a++)n=e.charCodeAt(a),n>=55296&&n<=56319&&(r=e.charCodeAt(a+1),r>=56320&&r<=57343)?(t+=M((n-55296)*1024+r-56320+65536),a++):(i=A[n],t+=!i&&L(n)?e[a]:i||M(n));return t}function pe(e,t,n){for(var r=``,i=e.tag,a=0,o=n.length;a<o;a+=1)K(e,t,n[a],!1,!1)&&(a!==0&&(r+=`,`+(e.condenseFlow?``:` `)),r+=e.dump);e.tag=i,e.dump=`[`+r+`]`}function me(e,t,n,r){for(var i=``,a=e.tag,o=0,s=n.length;o<s;o+=1)K(e,t+1,n[o],!0,!0)&&(r&&o===0||(i+=P(e,t)),e.dump&&l===e.dump.charCodeAt(0)?i+=`-`:i+=`- `,i+=e.dump);e.tag=a,e.dump=i||`[]`}function G(e,t,n){for(var r=``,i=e.tag,a=Object.keys(n),o=0,s=a.length,c,l,u;o<s;o+=1)u=``,o!==0&&(u+=`, `),e.condenseFlow&&(u+=`"`),c=a[o],l=n[c],K(e,t,c,!1,!1)&&(e.dump.length>1024&&(u+=`? `),u+=e.dump+(e.condenseFlow?`"`:``)+`:`+(e.condenseFlow?``:` `),K(e,t,l,!1,!1)&&(u+=e.dump,r+=u));e.tag=i,e.dump=`{`+r+`}`}function he(e,t,n,i){var a=``,o=e.tag,s=Object.keys(n),c,u,d,f,p,m;if(e.sortKeys===!0)s.sort();else if(typeof e.sortKeys==`function`)s.sort(e.sortKeys);else if(e.sortKeys)throw new r(`sortKeys must be a boolean or a function`);for(c=0,u=s.length;c<u;c+=1)m=``,i&&c===0||(m+=P(e,t)),d=s[c],f=n[d],K(e,t+1,d,!0,!0,!0)&&(p=e.tag!==null&&e.tag!==`?`||e.dump&&e.dump.length>1024,p&&(e.dump&&l===e.dump.charCodeAt(0)?m+=`?`:m+=`? `),m+=e.dump,p&&(m+=P(e,t)),K(e,t+1,f,!0,p)&&(e.dump&&l===e.dump.charCodeAt(0)?m+=`:`:m+=`: `,m+=e.dump,a+=m));e.tag=o,e.dump=a||`{}`}function ge(e,t,n){for(var i,a=n?e.explicitTypes:e.implicitTypes,c=0,l=a.length,u,d;c<l;c+=1)if(u=a[c],(u.instanceOf||u.predicate)&&(!u.instanceOf||typeof t==`object`&&t instanceof u.instanceOf)&&(!u.predicate||u.predicate(t))){if(e.tag=n?u.tag:`?`,u.represent){if(d=e.styleMap[u.tag]||u.defaultStyle,o.call(u.represent)===`[object Function]`)i=u.represent(t,d);else if(s.call(u.represent,d))i=u.represent[d](t,d);else throw new r(`!<`+u.tag+`> tag resolver accepts not "`+d+`" style`);e.dump=i}return!0}return!1}function K(e,t,n,i,a,s){e.tag=null,e.dump=n,ge(e,n,!1)||ge(e,n,!0);var c=o.call(e.dump);i&&=e.flowLevel<0||e.flowLevel>t;var l=c===`[object Object]`||c===`[object Array]`,u,d;if(l&&(u=e.duplicates.indexOf(n),d=u!==-1),(e.tag!==null&&e.tag!==`?`||d||e.indent!==2&&t>0)&&(a=!1),d&&e.usedDuplicates[u])e.dump=`*ref_`+u;else{if(l&&d&&!e.usedDuplicates[u]&&(e.usedDuplicates[u]=!0),c===`[object Object]`)i&&Object.keys(e.dump).length!==0?(he(e,t,e.dump,a),d&&(e.dump=`&ref_`+u+e.dump)):(G(e,t,e.dump),d&&(e.dump=`&ref_`+u+` `+e.dump));else if(c===`[object Array]`){var f=e.noArrayIndent&&t>0?t-1:t;i&&e.dump.length!==0?(me(e,f,e.dump,a),d&&(e.dump=`&ref_`+u+e.dump)):(pe(e,f,e.dump),d&&(e.dump=`&ref_`+u+` `+e.dump))}else if(c===`[object String]`)e.tag!==`?`&&se(e,e.dump,t,s);else{if(e.skipInvalid)return!1;throw new r(`unacceptable kind of an object to dump `+c)}e.tag!==null&&e.tag!==`?`&&(e.dump=`!<`+e.tag+`> `+e.dump)}return!0}function _e(e,t){var n=[],r=[],i,a;for(ve(e,n,r),i=0,a=r.length;i<a;i+=1)t.duplicates.push(n[r[i]]);t.usedDuplicates=Array(a)}function ve(e,t,n){var r,i,a;if(typeof e==`object`&&e){if(i=t.indexOf(e),i!==-1)n.indexOf(i)===-1&&n.push(i);else if(t.push(e),Array.isArray(e))for(i=0,a=e.length;i<a;i+=1)ve(e[i],t,n);else for(r=Object.keys(e),i=0,a=r.length;i<a;i+=1)ve(e[r[i]],t,n)}}function ye(e,t){t||={};var n=new N(t);return n.noRefs||_e(e,n),K(n,0,e,!0,!0)?n.dump+`
`:``}t.exports.dump=ye,t.exports.safeDump=function(e,t){return ye(e,n.extend({schema:a},t))}})),nt=t(((e,t)=>{var n=et(),r=tt();function i(e){return function(){throw Error(`Function `+e+` is deprecated and cannot be used.`)}}t.exports.Type=q(),t.exports.Schema=Ae(),t.exports.FAILSAFE_SCHEMA=Pe(),t.exports.JSON_SCHEMA=ze(),t.exports.CORE_SCHEMA=Be(),t.exports.DEFAULT_SAFE_SCHEMA=Je(),t.exports.DEFAULT_FULL_SCHEMA=$e(),t.exports.load=n.load,t.exports.loadAll=n.loadAll,t.exports.safeLoad=n.safeLoad,t.exports.safeLoadAll=n.safeLoadAll,t.exports.dump=r.dump,t.exports.safeDump=r.safeDump,t.exports.YAMLException=Oe(),t.exports.MINIMAL_SCHEMA=Pe(),t.exports.SAFE_SCHEMA=Je(),t.exports.DEFAULT_SCHEMA=$e(),t.exports.scan=i(`scan`),t.exports.parse=i(`parse`),t.exports.compose=i(`compose`),t.exports.addConstructor=i(`addConstructor`)})),rt=t(((e,t)=>{t.exports=nt()})),it=e(t(((e,t)=>{var n=rt(),r=`\\ufeff?`,i=typeof process<`u`?process.platform:``,a=`^(`+r+`(= yaml =|---)$([\\s\\S]*?)^(?:\\2|\\.\\.\\.)\\s*$`+(i===`win32`?`\\r?`:``)+`(?:\\n)?)`,o=new RegExp(a,`m`);t.exports=s,t.exports.test=u;function s(e,t){e||=``;var n={allowUnsafe:!1};t=t instanceof Object?{...n,...t}:n,t.allowUnsafe=!!t.allowUnsafe;var r=e.split(/(\r?\n)/);return r[0]&&/= yaml =|---/.test(r[0])?l(e,t.allowUnsafe):{attributes:{},body:e,bodyBegin:1}}function c(e,t){for(var n=1,r=t.indexOf(`
`),i=e.index+e[0].length;r!==-1;){if(r>=i)return n;n++,r=t.indexOf(`
`,r+1)}return n}function l(e,t){var r=o.exec(e);if(!r)return{attributes:{},body:e,bodyBegin:1};var i=t?n.load:n.safeLoad,a=r[r.length-1].replace(/^\s+|\s+$/g,``);return{attributes:i(a)||{},body:e.replace(r[0],``),bodyBegin:c(r,e),frontmatter:a}}function u(e){return e||=``,o.test(e)}}))(),1),at=Object.assign({"../content/blog/core-java/core-java-oops.md":ue,"../content/blog/cypress/cypress-api-testing.md":de,"../content/blog/playwright/Introduction.md":fe,"../content/blog/playwright/Typescript-Arrays..md":pe,"../content/blog/playwright/Typescript-ArraysMethods.md":me,"../content/blog/playwright/Typescript-Comments.md":G,"../content/blog/playwright/Typescript-ConditionalStatement.md":he,"../content/blog/playwright/Typescript-DataTypes.md":ge,"../content/blog/playwright/Typescript-Functions.md":K,"../content/blog/playwright/Typescript-Introduction.md":_e,"../content/blog/playwright/Typescript-Loops.md":ve,"../content/blog/playwright/Typescript-Objects.md":ye,"../content/blog/playwright/Typescript-Operators.md":be,"../content/blog/playwright/Typescript-String.md":xe,"../content/blog/playwright/Typescript-Variables.md":Se,"../content/blog/playwright/playwright-environment-setup.md":Ce,"../content/blog/react/react-basics.md":we,"../content/blog/selenium/selenium-locators.md":Te,"../content/blog/tailwind/tailwind-tips.md":Ee}),ot=[`Core Java`,`Selenium`,`Cypress`,`Playwright`,`JavaScript`,`React`,`API Testing`,`Manual Testing`,`Automation Testing`,`Data Analysis`],J=(e,t=``)=>String(e??t),st=e=>Array.isArray(e)?e.map(String):[],ct=e=>typeof e==`number`?e:Number(e);function lt(e,t){return e.series&&e.series===t.series&&e.seriesOrder!==void 0&&t.seriesOrder!==void 0?e.seriesOrder-t.seriesOrder:t.date.localeCompare(e.date)}var Y=Object.values(at).map(e=>{let t=(0,it.default)(e);return{slug:String(t.attributes.slug),title:String(t.attributes.title),category:String(t.attributes.category),technology:J(t.attributes.technology,J(t.attributes.category)),series:J(t.attributes.series)||void 0,seriesOrder:Number.isFinite(ct(t.attributes.seriesOrder))?ct(t.attributes.seriesOrder):void 0,tags:st(t.attributes.tags),date:J(t.attributes.date),summary:J(t.attributes.summary),readingTime:J(t.attributes.readingTime),featured:t.attributes.featured===!0||t.attributes.featured===`true`,coverImage:J(t.attributes.coverImage)||void 0,content:t.body.trim()}}).sort(lt);function ut(e){return e.toLowerCase().replace(/\s+/g,`-`)}function dt(e){return ot.find(t=>ut(t)===e)}function X(e){return e.toLowerCase().replace(/\s+/g,`-`)}function ft(e){return Array.from(new Set(Y.map(e=>e.technology))).find(t=>X(t)===e)}function pt(e){return e.readingTime?e.readingTime:`${Math.max(1,Math.ceil(e.content.split(/\s+/).length/200))} min read`}function mt(e,t=3){return Y.filter(t=>t.slug!==e.slug).map(t=>{let n=t.tags.filter(t=>e.tags.includes(t)).length;return{candidate:t,score:(t.technology===e.technology?4:0)+(t.category===e.category?2:0)+n}}).filter(({score:e})=>e>0).sort((e,t)=>t.score-e.score).slice(0,t).map(({candidate:e})=>e)}function ht({post:e,index:t}){return(0,N.jsxs)(`article`,{className:`group flex h-full min-h-[360px] flex-col overflow-hidden rounded-2xl border border-primary/15 bg-primary/5 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10`,children:[(0,N.jsxs)(`div`,{className:`relative flex h-40 items-end overflow-hidden bg-gradient-to-br from-primary via-secondary to-slate-900 p-6`,children:[e.coverImage?(0,N.jsx)(`img`,{src:e.coverImage,alt:``,className:`absolute inset-0 h-full w-full object-cover opacity-60`}):null,(0,N.jsx)(`span`,{className:`absolute right-5 top-5 text-5xl font-black text-white/15`,children:String(t+1).padStart(2,`0`)}),(0,N.jsxs)(`div`,{className:`relative z-10 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white`,children:[(0,N.jsx)(`span`,{children:e.category}),(0,N.jsx)(i,{to:`/blog/technology/${X(e.technology)}`,className:`text-white/60 underline-offset-4 hover:underline`,children:e.technology})]})]}),(0,N.jsxs)(`div`,{className:`flex flex-1 flex-col p-6 sm:p-8`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-4 text-sm text-text/55`,children:[(0,N.jsx)(`time`,{dateTime:e.date,children:new Date(e.date).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}),(0,N.jsx)(`span`,{children:pt(e)})]}),(0,N.jsx)(i,{to:`/blog/${e.slug}`,className:`mt-4 block text-2xl font-bold text-secondary hover:text-primary`,children:e.title}),(0,N.jsx)(`p`,{className:`mt-3 leading-7 text-text/75`,children:e.summary}),(0,N.jsx)(`div`,{className:`mt-5 flex flex-wrap gap-2`,children:e.tags.slice(0,3).map(e=>(0,N.jsxs)(`span`,{className:`rounded-full border border-primary/20 px-3 py-1 text-xs text-primary`,children:[`#`,e]},e))}),(0,N.jsxs)(i,{to:`/blog/${e.slug}`,className:`mt-auto pt-8 font-semibold text-primary`,children:[`Read article `,(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]})]})}var gt=[`All`,...ot];function _t({search:e,category:t,technology:n,sort:r,posts:i,onSearchChange:a,onCategoryChange:o,onTechnologyChange:s,onSortChange:c,onReset:l}){let u=Array.from(new Set(i.map(e=>e.technology))).sort(),d=!!(e||t!==`All`||n!==`All`||r!==`latest`);return(0,N.jsxs)(`div`,{className:`space-y-5 rounded-2xl border border-primary/15 bg-primary/5 p-5 sm:p-6`,"aria-label":`Blog search and filters`,children:[(0,N.jsxs)(`div`,{className:`relative`,children:[(0,N.jsx)(`span`,{className:`sr-only`,children:`Search articles`}),(0,N.jsx)(`input`,{type:`search`,value:e,onChange:e=>a(e.target.value),placeholder:`Search title, topic, technology, or tag...`,className:`w-full rounded-xl border border-primary/20 bg-background px-4 py-3 pr-11 text-text outline-none transition placeholder:text-text/45 focus:border-primary focus:ring-2 focus:ring-primary/20`}),e&&(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(``),"aria-label":`Clear article search`,className:`absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-lg leading-none text-text/50 transition hover:bg-primary/10 hover:text-primary`,children:`×`})]}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:gt.map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>o(e),"aria-pressed":t===e,className:`rounded-full border px-4 py-2 text-sm font-semibold transition ${t===e?`border-primary bg-primary text-white`:`border-primary/20 text-primary hover:bg-primary/10`}`,children:e},e))}),(0,N.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,N.jsxs)(`select`,{value:n,onChange:e=>s(e.target.value),className:`rounded-lg border border-primary/20 bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary`,children:[(0,N.jsx)(`option`,{value:`All`,children:`All technologies`}),u.map(e=>(0,N.jsx)(`option`,{value:e,children:e},e))]}),(0,N.jsxs)(`select`,{value:r,onChange:e=>c(e.target.value),className:`rounded-lg border border-primary/20 bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary`,children:[(0,N.jsx)(`option`,{value:`latest`,children:`Latest first`}),(0,N.jsx)(`option`,{value:`oldest`,children:`Oldest first`})]}),d&&(0,N.jsx)(`button`,{type:`button`,onClick:l,className:`rounded-lg border border-primary/20 px-3 py-2 text-sm font-semibold text-primary transition hover:bg-primary/10`,children:`Reset filters`})]})]})}function vt({technology:e,posts:t,index:n}){return(0,N.jsx)(i,{to:`/blog/technology/${X(e)}`,className:`group block`,children:(0,N.jsxs)(`article`,{className:`relative overflow-hidden rounded-2xl border border-primary/15 bg-primary/5 p-6 transition duration-300 group-hover:-translate-y-2 group-hover:border-primary/40 group-hover:shadow-xl group-hover:shadow-primary/10`,children:[(0,N.jsx)(`span`,{className:`absolute right-5 top-3 text-6xl font-black text-primary/10`,children:String(n+1).padStart(2,`0`)}),(0,N.jsxs)(`div`,{className:`relative`,children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-[0.2em] text-accent`,children:`Technology archive`}),(0,N.jsx)(`h3`,{className:`mt-3 text-2xl font-bold text-secondary`,children:e}),(0,N.jsxs)(`p`,{className:`mt-3 text-sm leading-6 text-text/70`,children:[t.length,` article`,t.length===1?``:`s`,` dedicated to `,e,`.`]}),(0,N.jsx)(`span`,{className:`mt-6 inline-block font-semibold text-primary`,children:`Open index →`})]})]})})}function yt(){let[e,t]=(0,M.useState)(``),[n,r]=(0,M.useState)(`All`),[i,a]=(0,M.useState)(`All`),[o,s]=(0,M.useState)(`latest`),c=()=>{t(``),r(`All`),a(`All`),s(`latest`)},l=(0,M.useMemo)(()=>Y.filter(e=>n===`All`||e.technology===n||e.category===n).filter(e=>i===`All`||e.technology===i).filter(t=>`${t.title} ${t.summary} ${t.category} ${t.technology} ${t.tags.join(` `)}`.toLowerCase().includes(e.toLowerCase())).sort((e,t)=>o===`latest`?t.date.localeCompare(e.date):e.date.localeCompare(t.date)),[e,n,i,o]),u=l.filter(e=>e.featured),d=Array.from(new Set(Y.map(e=>e.technology))).map(e=>({technology:e,posts:Y.filter(t=>t.technology===e)}));return(0,N.jsxs)(`main`,{className:`min-h-screen bg-transparent px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8 text-text`,children:[(0,N.jsxs)(`div`,{className:`mx-auto mb-12 max-w-2xl text-center`,children:[(0,N.jsx)(`p`,{className:`mb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent`,children:`Articles & Tutorials`}),(0,N.jsx)(`h1`,{className:`text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-5xl`,children:`Engineering Journal`}),(0,N.jsx)(`p`,{className:`mt-3 text-sm sm:text-base leading-relaxed text-text/70`,children:`Notes on frontend engineering, automated testing, and building robust web products.`})]}),(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsx)(_t,{search:e,category:n,technology:i,sort:o,posts:Y,onSearchChange:t,onCategoryChange:r,onTechnologyChange:a,onSortChange:s,onReset:c}),!e&&n===`All`&&i===`All`?(0,N.jsxs)(`section`,{className:`mt-12`,children:[(0,N.jsx)(`div`,{className:`mb-5 flex items-center justify-between`,children:(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-wider text-accent`,children:`Browse by track`}),(0,N.jsx)(`h2`,{className:`text-xl sm:text-2xl font-bold text-text`,children:`Choose your track`})]})}),(0,N.jsx)(`div`,{className:`grid gap-5 sm:grid-cols-2 lg:grid-cols-3`,children:d.map((e,t)=>(0,N.jsx)(vt,{technology:e.technology,posts:e.posts,index:t},e.technology))})]}):null,u.length>0&&!e&&n===`All`&&i===`All`?(0,N.jsxs)(`section`,{className:`mt-14`,children:[(0,N.jsxs)(`div`,{className:`mb-5 flex items-end justify-between gap-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-wider text-accent`,children:`Spotlight`}),(0,N.jsx)(`h2`,{className:`text-xl sm:text-2xl font-bold text-text`,children:`Featured articles`})]}),(0,N.jsxs)(`span`,{className:`text-xs text-text/50`,children:[u.length,` selected`]})]}),(0,N.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:u.slice(0,2).map((e,t)=>(0,N.jsx)(ht,{post:e,index:t},e.slug))})]}):null,(0,N.jsxs)(`section`,{className:`mt-14`,children:[(0,N.jsxs)(`div`,{className:`mb-5 flex items-end justify-between gap-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-wider text-accent`,children:`Library`}),(0,N.jsx)(`h2`,{className:`text-xl sm:text-2xl font-bold text-text`,children:`All articles`})]}),(0,N.jsxs)(`span`,{className:`text-xs text-text/50`,children:[l.length,` found`]})]}),l.length>0?(0,N.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2 lg:grid-cols-3`,children:l.map((e,t)=>(0,N.jsx)(ht,{post:e,index:t},e.slug))}):(0,N.jsxs)(`div`,{className:`rounded-2xl border border-dashed border-slate-200/60 dark:border-white/10 p-12 text-center backdrop-blur-sm`,children:[(0,N.jsx)(`h3`,{className:`text-lg font-bold text-text`,children:`No articles found`}),(0,N.jsx)(`p`,{className:`mt-2 text-sm text-text/65`,children:`Try adjusting your search terms or clearing the selected filters.`}),(0,N.jsx)(`button`,{type:`button`,onClick:c,className:`mt-5 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-primary/20 transition hover:bg-secondary`,children:`Reset filters`})]})]})]})]})}function bt(){let[e,t]=(0,M.useState)({title:``,category:``,date:``,content:``}),n=n=>{t({...e,[n.target.name]:n.target.value})};return(0,N.jsxs)(`div`,{className:`min-h-screen bg-background text-text px-6 py-16 flex flex-col items-center`,children:[(0,N.jsx)(`h2`,{className:`text-4xl font-bold text-primary mb-8`,children:`Add New Blog`}),(0,N.jsxs)(`form`,{className:`w-full max-w-md bg-gray-800 p-6 rounded-lg shadow-lg space-y-4`,children:[(0,N.jsx)(`input`,{type:`text`,name:`title`,placeholder:`Blog Title`,value:e.title,onChange:n,className:`w-full p-3 rounded bg-background text-text border border-gray-600 focus:border-primary focus:outline-none`}),(0,N.jsx)(`input`,{type:`text`,name:`category`,placeholder:`Category`,value:e.category,onChange:n,className:`w-full p-3 rounded bg-background text-text border border-gray-600 focus:border-primary focus:outline-none`}),(0,N.jsx)(`input`,{type:`text`,name:`date`,placeholder:`Date (e.g. Sep 2026)`,value:e.date,onChange:n,className:`w-full p-3 rounded bg-background text-text border border-gray-600 focus:border-primary focus:outline-none`}),(0,N.jsx)(`textarea`,{name:`content`,placeholder:`Blog Content`,rows:5,value:e.content,onChange:n,className:`w-full p-3 rounded bg-background text-text border border-gray-600 focus:border-primary focus:outline-none`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>{let n={id:Date.now(),...e},r=JSON.parse(localStorage.getItem(`blogs`)||`[]`);r.push(n),localStorage.setItem(`blogs`,JSON.stringify(r)),alert(`✅ Blog added successfully!`),t({title:``,category:``,date:``,content:``})},className:`w-full bg-primary text-text py-3 rounded font-semibold hover:bg-secondary transition-colors`,children:`Save Blog`})]})]})}function xt(e,t){let n=String(e);if(typeof t!=`string`)throw TypeError(`Expected character`);let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function St(e){if(typeof e!=`string`)throw TypeError(`Expected a string`);return e.replace(/[|\\{}()[\]^$+*?.]/g,`\\$&`).replace(/-/g,`\\x2d`)}function Ct(e,t,n){let r=w((n||{}).ignore||[]),i=wt(t),a=-1;for(;++a<i.length;)d(e,`text`,o);function o(e,t){let n=-1,i;for(;++n<t.length;){let e=t[n],a=i?i.children:void 0;if(r(e,a?a.indexOf(e):void 0,i))return;i=e}if(i)return s(e,t)}function s(e,t){let n=t[t.length-1],r=i[a][0],o=i[a][1],s=0,c=n.children.indexOf(e),l=!1,u=[];r.lastIndex=0;let d=r.exec(e.value);for(;d;){let n=d.index,i={index:d.index,input:d.input,stack:[...t,e]},a=o(...d,i);if(typeof a==`string`&&(a=a.length>0?{type:`text`,value:a}:void 0),a===!1?r.lastIndex=n+1:(s!==n&&u.push({type:`text`,value:e.value.slice(s,n)}),Array.isArray(a)?u.push(...a):a&&u.push(a),s=n+d[0].length,l=!0),!r.global)break;d=r.exec(e.value)}return l?(s<e.value.length&&u.push({type:`text`,value:e.value.slice(s)}),n.children.splice(c,1,...u)):u=[e],c+u.length}}function wt(e){let t=[];if(!Array.isArray(e))throw TypeError(`Expected find and replace tuple or list of tuples`);let n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let e=n[r];t.push([Tt(e[0]),Et(e[1])])}return t}function Tt(e){return typeof e==`string`?new RegExp(St(e),`g`):e}function Et(e){return typeof e==`function`?e:function(){return e}}var Dt=`phrasing`,Ot=[`autolink`,`link`,`image`,`label`];function kt(){return{transforms:[Lt],enter:{literalAutolink:jt,literalAutolinkEmail:Mt,literalAutolinkHttp:Mt,literalAutolinkWww:Mt},exit:{literalAutolink:It,literalAutolinkEmail:Ft,literalAutolinkHttp:Nt,literalAutolinkWww:Pt}}}function At(){return{unsafe:[{character:`@`,before:`[+\\-.\\w]`,after:`[\\-.\\w]`,inConstruct:Dt,notInConstruct:Ot},{character:`.`,before:`[Ww]`,after:`[\\-.\\w]`,inConstruct:Dt,notInConstruct:Ot},{character:`:`,before:`[ps]`,after:`\\/`,inConstruct:Dt,notInConstruct:Ot}]}}function jt(e){this.enter({type:`link`,title:null,url:``,children:[]},e)}function Mt(e){this.config.enter.autolinkProtocol.call(this,e)}function Nt(e){this.config.exit.autolinkProtocol.call(this,e)}function Pt(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url=`http://`+this.sliceSerialize(e)}function Ft(e){this.config.exit.autolinkEmail.call(this,e)}function It(e){this.exit(e)}function Lt(e){Ct(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,Rt],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,zt]],{ignore:[`link`,`linkReference`]})}function Rt(e,t,n,r,i){let a=``;if(!Ht(i)||(/^w/i.test(t)&&(n=t+n,t=``,a=`http://`),!Bt(n)))return!1;let o=Vt(n+r);if(!o[0])return!1;let s={type:`link`,title:null,url:a+t+o[0],children:[{type:`text`,value:t+o[0]}]};return o[1]?[s,{type:`text`,value:o[1]}]:s}function zt(e,t,n,r){return!Ht(r,!0)||/[-\d_]$/.test(n)?!1:{type:`link`,title:null,url:`mailto:`+t+`@`+n,children:[{type:`text`,value:t+`@`+n}]}}function Bt(e){let t=e.split(`.`);return!(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function Vt(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return[e,void 0];e=e.slice(0,t.index);let n=t[0],r=n.indexOf(`)`),i=xt(e,`(`),a=xt(e,`)`);for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(`)`),a++;return[e,n]}function Ht(e,t){let n=e.input.charCodeAt(e.index-1);return(e.index===0||k(n)||u(n))&&(!t||n!==47)}Qt.peek=Zt;function Ut(){this.buffer()}function Wt(e){this.enter({type:`footnoteReference`,identifier:``,label:``},e)}function Gt(){this.buffer()}function Kt(e){this.enter({type:`footnoteDefinition`,identifier:``,label:``,children:[]},e)}function qt(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=j(this.sliceSerialize(e)).toLowerCase(),n.label=t}function Jt(e){this.exit(e)}function Yt(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=j(this.sliceSerialize(e)).toLowerCase(),n.label=t}function Xt(e){this.exit(e)}function Zt(){return`[`}function Qt(e,t,n,r){let i=n.createTracker(r),a=i.move(`[^`),o=n.enter(`footnoteReference`),s=n.enter(`reference`);return a+=i.move(n.safe(n.associationId(e),{after:`]`,before:a})),s(),o(),a+=i.move(`]`)}function $t(){return{enter:{gfmFootnoteCallString:Ut,gfmFootnoteCall:Wt,gfmFootnoteDefinitionLabelString:Gt,gfmFootnoteDefinition:Kt},exit:{gfmFootnoteCallString:qt,gfmFootnoteCall:Jt,gfmFootnoteDefinitionLabelString:Yt,gfmFootnoteDefinition:Xt}}}function en(e){let t=!1;return e&&e.firstLineBlank&&(t=!0),{handlers:{footnoteDefinition:n,footnoteReference:Qt},unsafe:[{character:`[`,inConstruct:[`label`,`phrasing`,`reference`]}]};function n(e,n,r,i){let a=r.createTracker(i),o=a.move(`[^`),s=r.enter(`footnoteDefinition`),c=r.enter(`label`);return o+=a.move(r.safe(r.associationId(e),{before:o,after:`]`})),c(),o+=a.move(`]:`),e.children&&e.children.length>0&&(a.shift(4),o+=a.move((t?`
`:` `)+r.indentLines(r.containerFlow(e,a.current()),t?nn:tn))),s(),o}}function tn(e,t,n){return t===0?e:nn(e,t,n)}function nn(e,t,n){return(n?``:`    `)+e}var rn=[`autolink`,`destinationLiteral`,`destinationRaw`,`reference`,`titleQuote`,`titleApostrophe`];ln.peek=un;function an(){return{canContainEols:[`delete`],enter:{strikethrough:sn},exit:{strikethrough:cn}}}function on(){return{unsafe:[{character:`~`,inConstruct:`phrasing`,notInConstruct:rn}],handlers:{delete:ln}}}function sn(e){this.enter({type:`delete`,children:[]},e)}function cn(e){this.exit(e)}function ln(e,t,n,r){let i=n.createTracker(r),a=n.enter(`strikethrough`),o=i.move(`~~`);return o+=n.containerPhrasing(e,{...i.current(),before:o,after:`~`}),o+=i.move(`~~`),a(),o}function un(){return`~`}function dn(e){return e.length}function fn(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||dn,a=[],o=[],s=[],c=[],l=0,u=-1;for(;++u<e.length;){let t=[],r=[],a=-1;for(e[u].length>l&&(l=e[u].length);++a<e[u].length;){let o=pn(e[u][a]);if(n.alignDelimiters!==!1){let e=i(o);r[a]=e,(c[a]===void 0||e>c[a])&&(c[a]=e)}t.push(o)}o[u]=t,s[u]=r}let d=-1;if(typeof r==`object`&&`length`in r)for(;++d<l;)a[d]=mn(r[d]);else{let e=mn(r);for(;++d<l;)a[d]=e}d=-1;let f=[],p=[];for(;++d<l;){let e=a[d],t=``,r=``;e===99?(t=`:`,r=`:`):e===108?t=`:`:e===114&&(r=`:`);let i=n.alignDelimiters===!1?1:Math.max(1,c[d]-t.length-r.length),o=t+`-`.repeat(i)+r;n.alignDelimiters!==!1&&(i=t.length+i+r.length,i>c[d]&&(c[d]=i),p[d]=i),f[d]=o}o.splice(1,0,f),s.splice(1,0,p),u=-1;let m=[];for(;++u<o.length;){let e=o[u],t=s[u];d=-1;let r=[];for(;++d<l;){let i=e[d]||``,o=``,s=``;if(n.alignDelimiters!==!1){let e=c[d]-(t[d]||0),n=a[d];n===114?o=` `.repeat(e):n===99?e%2?(o=` `.repeat(e/2+.5),s=` `.repeat(e/2-.5)):(o=` `.repeat(e/2),s=o):s=` `.repeat(e)}n.delimiterStart!==!1&&!d&&r.push(`|`),n.padding===!1||n.alignDelimiters===!1&&i===``||n.delimiterStart===!1&&!d||r.push(` `),n.alignDelimiters!==!1&&r.push(o),r.push(i),n.alignDelimiters!==!1&&r.push(s),n.padding!==!1&&r.push(` `),(n.delimiterEnd!==!1||d!==l-1)&&r.push(`|`)}m.push(n.delimiterEnd===!1?r.join(``).replace(/ +$/,``):r.join(``))}return m.join(`
`)}function pn(e){return e==null?``:String(e)}function mn(e){let t=typeof e==`string`?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}function hn(e,t,n,r){let i=n.enter(`blockquote`),a=n.createTracker(r);a.move(`> `),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),gn);return i(),o}function gn(e,t,n){return`>`+(n?``:` `)+e}function _n(e,t){return vn(e,t.inConstruct,!0)&&!vn(e,t.notInConstruct,!1)}function vn(e,t,n){if(typeof t==`string`&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return!0;return!1}function yn(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;)if(n.unsafe[i].character===`
`&&_n(n.stack,n.unsafe[i]))return/[ \t]/.test(r.before)?``:` `;return`\\
`}function bn(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!=`string`)throw TypeError(`Expected substring`);for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function xn(e,t){return!(t.options.fences!==!1||!e.value||e.lang||!/[^ \r\n]/.test(e.value)||/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value))}function Sn(e){let t=e.options.fence||"`";if(t!=="`"&&t!==`~`)throw Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Cn(e,t,n,r){let i=Sn(n),a=e.value||``,o=i==="`"?`GraveAccent`:`Tilde`;if(xn(e,n)){let e=n.enter(`codeIndented`),t=n.indentLines(a,wn);return e(),t}let s=n.createTracker(r),c=i.repeat(Math.max(bn(a,i)+1,3)),l=n.enter(`codeFenced`),u=s.move(c);if(e.lang){let t=n.enter(`codeFencedLang${o}`);u+=s.move(n.safe(e.lang,{before:u,after:` `,encode:["`"],...s.current()})),t()}if(e.lang&&e.meta){let t=n.enter(`codeFencedMeta${o}`);u+=s.move(` `),u+=s.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...s.current()})),t()}return u+=s.move(`
`),a&&(u+=s.move(a+`
`)),u+=s.move(c),l(),u}function wn(e,t,n){return(n?``:`    `)+e}function Tn(e){let t=e.options.quote||`"`;if(t!==`"`&&t!==`'`)throw Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function En(e,t,n,r){let i=Tn(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`definition`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`[`);return l+=c.move(n.safe(n.associationId(e),{before:l,after:`]`,...c.current()})),l+=c.move(`]: `),s(),!e.url||/[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`
`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),o(),l}function Dn(e){let t=e.options.emphasis||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function On(e){return`&#x`+e.toString(16).toUpperCase()+`;`}function kn(e,t,n){let r=x(e),i=x(t);return r===void 0?i===void 0?n===`_`?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}An.peek=jn;function An(e,t,n,r){let i=Dn(n),a=n.enter(`emphasis`),o=n.createTracker(r),s=o.move(i),c=o.move(n.containerPhrasing(e,{after:i,before:s,...o.current()})),l=c.charCodeAt(0),u=kn(r.before.charCodeAt(r.before.length-1),l,i);u.inside&&(c=On(l)+c.slice(1));let d=c.charCodeAt(c.length-1),f=kn(r.after.charCodeAt(0),d,i);f.inside&&(c=c.slice(0,-1)+On(d));let p=o.move(i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},s+c+p}function jn(e,t,n){return n.options.emphasis||`*`}function Mn(e,t){let n=!1;return v(e,function(e){if(`value`in e&&/\r?\n|\r/.test(e.value)||e.type===`break`)return n=!0,!1}),!!((!e.depth||e.depth<3)&&c(e)&&(t.options.setext||n))}function Nn(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(Mn(e,n)){let t=n.enter(`headingSetext`),r=n.enter(`phrasing`),o=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return r(),t(),o+`
`+(i===1?`=`:`-`).repeat(o.length-(Math.max(o.lastIndexOf(`\r`),o.lastIndexOf(`
`))+1))}let o=`#`.repeat(i),s=n.enter(`headingAtx`),c=n.enter(`phrasing`);a.move(o+` `);let l=n.containerPhrasing(e,{before:`# `,after:`
`,...a.current()});return/^[\t ]/.test(l)&&(l=On(l.charCodeAt(0))+l.slice(1)),l=l?o+` `+l:o,n.options.closeAtx&&(l+=` `+o),c(),s(),l}Pn.peek=Fn;function Pn(e){return e.value||``}function Fn(){return`<`}In.peek=Ln;function In(e,t,n,r){let i=Tn(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`image`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`![`);return l+=c.move(n.safe(e.alt,{before:l,after:`]`,...c.current()})),l+=c.move(`](`),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),l+=c.move(`)`),o(),l}function Ln(){return`!`}Rn.peek=zn;function Rn(e,t,n,r){let i=e.referenceType,a=n.enter(`imageReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`![`),l=n.safe(e.alt,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=[],o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function zn(){return`!`}Bn.peek=Vn;function Bn(e,t,n){let r=e.value||``,i="`",a=-1;for(;RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=` `+r+` `);++a<n.unsafe.length;){let e=n.unsafe[a],t=n.compilePattern(e),i;if(e.atBreak)for(;i=t.exec(r);){let e=i.index;r.charCodeAt(e)===10&&r.charCodeAt(e-1)===13&&e--,r=r.slice(0,e)+` `+r.slice(i.index+1)}}return i+r+i}function Vn(){return"`"}function Hn(e,t){let n=c(e);return!(t.options.resourceLink||!e.url||e.title||!e.children||e.children.length!==1||e.children[0].type!==`text`||n!==e.url&&`mailto:`+n!==e.url||!/^[a-z][a-z+.-]+:/i.test(e.url)||/[\0- <>\u007F]/.test(e.url))}Un.peek=Wn;function Un(e,t,n,r){let i=Tn(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.createTracker(r),s,c;if(Hn(e,n)){let t=n.stack;n.stack=[],s=n.enter(`autolink`);let r=o.move(`<`);return r+=o.move(n.containerPhrasing(e,{before:r,after:`>`,...o.current()})),r+=o.move(`>`),s(),n.stack=t,r}s=n.enter(`link`),c=n.enter(`label`);let l=o.move(`[`);return l+=o.move(n.containerPhrasing(e,{before:l,after:`](`,...o.current()})),l+=o.move(`](`),c(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(c=n.enter(`destinationLiteral`),l+=o.move(`<`),l+=o.move(n.safe(e.url,{before:l,after:`>`,...o.current()})),l+=o.move(`>`)):(c=n.enter(`destinationRaw`),l+=o.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...o.current()}))),c(),e.title&&(c=n.enter(`title${a}`),l+=o.move(` `+i),l+=o.move(n.safe(e.title,{before:l,after:i,...o.current()})),l+=o.move(i),c()),l+=o.move(`)`),s(),l}function Wn(e,t,n){return Hn(e,n)?`<`:`[`}Gn.peek=Kn;function Gn(e,t,n,r){let i=e.referenceType,a=n.enter(`linkReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`[`),l=n.containerPhrasing(e,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=[],o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function Kn(){return`[`}function qn(e){let t=e.options.bullet||`*`;if(t!==`*`&&t!==`+`&&t!==`-`)throw Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Jn(e){let t=qn(e),n=e.options.bulletOther;if(!n)return t===`*`?`-`:`*`;if(n!==`*`&&n!==`+`&&n!==`-`)throw Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function Yn(e){let t=e.options.bulletOrdered||`.`;if(t!==`.`&&t!==`)`)throw Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function Xn(e){let t=e.options.rule||`*`;if(t!==`*`&&t!==`-`&&t!==`_`)throw Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function Zn(e,t,n,r){let i=n.enter(`list`),a=n.bulletCurrent,o=e.ordered?Yn(n):qn(n),s=e.ordered?o===`.`?`)`:`.`:Jn(n),c=t&&n.bulletLastUsed?o===n.bulletLastUsed:!1;if(!e.ordered){let t=e.children?e.children[0]:void 0;if(o!==`*`&&o!==`-`||!t||t.children&&t.children[0]||n.stack[n.stack.length-1]!==`list`||n.stack[n.stack.length-2]!==`listItem`||n.stack[n.stack.length-3]!==`list`||n.stack[n.stack.length-4]!==`listItem`||n.indexStack[n.indexStack.length-1]!==0||n.indexStack[n.indexStack.length-2]!==0||n.indexStack[n.indexStack.length-3]!==0||(c=!0),Xn(n)===o&&t){let t=-1;for(;++t<e.children.length;){let n=e.children[t];if(n&&n.type===`listItem`&&n.children&&n.children[0]&&n.children[0].type===`thematicBreak`){c=!0;break}}}}c&&(o=s),n.bulletCurrent=o;let l=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),l}function Qn(e){let t=e.options.listItemIndent||`one`;if(t!==`tab`&&t!==`one`&&t!==`mixed`)throw Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function $n(e,t,n,r){let i=Qn(n),a=n.bulletCurrent||qn(n);t&&t.type===`list`&&t.ordered&&(a=(typeof t.start==`number`&&t.start>-1?t.start:1)+(n.options.incrementListMarker===!1?0:t.children.indexOf(e))+a);let o=a.length+1;(i===`tab`||i===`mixed`&&(t&&t.type===`list`&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let s=n.createTracker(r);s.move(a+` `.repeat(o-a.length)),s.shift(o);let c=n.enter(`listItem`),l=n.indentLines(n.containerFlow(e,s.current()),u);return c(),l;function u(e,t,n){return t?(n?``:` `.repeat(o))+e:(n?a:a+` `.repeat(o-a.length))+e}}function er(e,t,n,r){let i=n.enter(`paragraph`),a=n.enter(`phrasing`),o=n.containerPhrasing(e,r);return a(),i(),o}var tr=w([`break`,`delete`,`emphasis`,`footnote`,`footnoteReference`,`image`,`imageReference`,`inlineCode`,`inlineMath`,`link`,`linkReference`,`mdxJsxTextElement`,`mdxTextExpression`,`strong`,`text`,`textDirective`]);function nr(e,t,n,r){return(e.children.some(function(e){return tr(e)})?n.containerPhrasing:n.containerFlow).call(n,e,r)}function rr(e){let t=e.options.strong||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}ir.peek=ar;function ir(e,t,n,r){let i=rr(n),a=n.enter(`strong`),o=n.createTracker(r),s=o.move(i+i),c=o.move(n.containerPhrasing(e,{after:i,before:s,...o.current()})),l=c.charCodeAt(0),u=kn(r.before.charCodeAt(r.before.length-1),l,i);u.inside&&(c=On(l)+c.slice(1));let d=c.charCodeAt(c.length-1),f=kn(r.after.charCodeAt(0),d,i);f.inside&&(c=c.slice(0,-1)+On(d));let p=o.move(i+i);return a(),n.attentionEncodeSurroundingInfo={after:f.outside,before:u.outside},s+c+p}function ar(e,t,n){return n.options.strong||`*`}function or(e,t,n,r){return n.safe(e.value,r)}function sr(e){let t=e.options.ruleRepetition||3;if(t<3)throw Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function cr(e,t,n){let r=(Xn(n)+(n.options.ruleSpaces?` `:``)).repeat(sr(n));return n.options.ruleSpaces?r.slice(0,-1):r}var lr={blockquote:hn,break:yn,code:Cn,definition:En,emphasis:An,hardBreak:yn,heading:Nn,html:Pn,image:In,imageReference:Rn,inlineCode:Bn,link:Un,linkReference:Gn,list:Zn,listItem:$n,paragraph:er,root:nr,strong:ir,text:or,thematicBreak:cr};function ur(){return{enter:{table:dr,tableData:hr,tableHeader:hr,tableRow:pr},exit:{codeText:gr,table:fr,tableData:mr,tableHeader:mr,tableRow:mr}}}function dr(e){let t=e._align;this.enter({type:`table`,align:t.map(function(e){return e===`none`?null:e}),children:[]},e),this.data.inTable=!0}function fr(e){this.exit(e),this.data.inTable=void 0}function pr(e){this.enter({type:`tableRow`,children:[]},e)}function mr(e){this.exit(e)}function hr(e){this.enter({type:`tableCell`,children:[]},e)}function gr(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,_r));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e)}function _r(e,t){return t===`|`?t:e}function vr(e){let t=e||{},n=t.tableCellPadding,r=t.tablePipeAlign,i=t.stringLength,a=n?` `:`|`;return{unsafe:[{character:`\r`,inConstruct:`tableCell`},{character:`
`,inConstruct:`tableCell`},{atBreak:!0,character:`|`,after:`[	 :-]`},{character:`|`,inConstruct:`tableCell`},{atBreak:!0,character:`:`,after:`-`},{atBreak:!0,character:`-`,after:`[:|-]`}],handlers:{inlineCode:f,table:o,tableCell:c,tableRow:s}};function o(e,t,n,r){return l(u(e,n,r),e.align)}function s(e,t,n,r){let i=l([d(e,n,r)]);return i.slice(0,i.indexOf(`
`))}function c(e,t,n,r){let i=n.enter(`tableCell`),o=n.enter(`phrasing`),s=n.containerPhrasing(e,{...r,before:a,after:a});return o(),i(),s}function l(e,t){return fn(e,{align:t,alignDelimiters:r,padding:n,stringLength:i})}function u(e,t,n){let r=e.children,i=-1,a=[],o=t.enter(`table`);for(;++i<r.length;)a[i]=d(r[i],t,n);return o(),a}function d(e,t,n){let r=e.children,i=-1,a=[],o=t.enter(`tableRow`);for(;++i<r.length;)a[i]=c(r[i],e,t,n);return o(),a}function f(e,t,n){let r=lr.inlineCode(e,t,n);return n.stack.includes(`tableCell`)&&(r=r.replace(/\|/g,`\\$&`)),r}}function yr(){return{exit:{taskListCheckValueChecked:xr,taskListCheckValueUnchecked:xr,paragraph:Sr}}}function br(){return{unsafe:[{atBreak:!0,character:`-`,after:`[:|-]`}],handlers:{listItem:Cr}}}function xr(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type===`taskListCheckValueChecked`}function Sr(e){let t=this.stack[this.stack.length-2];if(t&&t.type===`listItem`&&typeof t.checked==`boolean`){let e=this.stack[this.stack.length-1];e.type;let n=e.children[0];if(n&&n.type===`text`){let r=t.children,i=-1,a;for(;++i<r.length;){let e=r[i];if(e.type===`paragraph`){a=e;break}}a===e&&(n.value=n.value.slice(1),n.value.length===0?e.children.shift():e.position&&n.position&&typeof n.position.start.offset==`number`&&(n.position.start.column++,n.position.start.offset++,e.position.start=Object.assign({},n.position.start)))}}this.exit(e)}function Cr(e,t,n,r){let i=e.children[0],a=typeof e.checked==`boolean`&&i&&i.type===`paragraph`,o=`[`+(e.checked?`x`:` `)+`] `,s=n.createTracker(r);a&&s.move(o);let c=lr.listItem(e,t,n,{...r,...s.current()});return a&&(c=c.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,l)),c;function l(e){return e+o}}function wr(){return[kt(),$t(),an(),ur(),yr()]}function Tr(e){return{extensions:[At(),en(e),on(),vr(e),br()]}}var Er={tokenize:Lr,partial:!0},Dr={tokenize:Rr,partial:!0},Or={tokenize:zr,partial:!0},kr={tokenize:Br,partial:!0},Ar={tokenize:Vr,partial:!0},jr={name:`wwwAutolink`,tokenize:Fr,previous:Hr},Mr={name:`protocolAutolink`,tokenize:Ir,previous:Ur},Z={name:`emailAutolink`,tokenize:Pr,previous:Wr},Q={};function Nr(){return{text:Q}}for(var $=48;$<123;)Q[$]=Z,$++,$===58?$=65:$===91&&($=97);Q[43]=Z,Q[45]=Z,Q[46]=Z,Q[95]=Z,Q[72]=[Z,Mr],Q[104]=[Z,Mr],Q[87]=[Z,jr],Q[119]=[Z,jr];function Pr(e,t,n){let r=this,i,a;return o;function o(t){return!Gr(t)||!Wr.call(r,r.previous)||Kr(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkEmail`),s(t))}function s(t){return Gr(t)?(e.consume(t),s):t===64?(e.consume(t),c):n(t)}function c(t){return t===46?e.check(Ar,u,l)(t):t===45||t===95||h(t)?(a=!0,e.consume(t),c):u(t)}function l(t){return e.consume(t),i=!0,c}function u(o){return a&&i&&m(r.previous)?(e.exit(`literalAutolinkEmail`),e.exit(`literalAutolink`),t(o)):n(o)}}function Fr(e,t,n){let r=this;return i;function i(t){return t!==87&&t!==119||!Hr.call(r,r.previous)||Kr(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkWww`),e.check(Er,e.attempt(Dr,e.attempt(Or,a),n),n)(t))}function a(n){return e.exit(`literalAutolinkWww`),e.exit(`literalAutolink`),t(n)}}function Ir(e,t,n){let r=this,i=``,a=!1;return o;function o(t){return(t===72||t===104)&&Ur.call(r,r.previous)&&!Kr(r.events)?(e.enter(`literalAutolink`),e.enter(`literalAutolinkHttp`),i+=String.fromCodePoint(t),e.consume(t),s):n(t)}function s(t){if(m(t)&&i.length<5)return i+=String.fromCodePoint(t),e.consume(t),s;if(t===58){let n=i.toLowerCase();if(n===`http`||n===`https`)return e.consume(t),c}return n(t)}function c(t){return t===47?(e.consume(t),a?l:(a=!0,c)):n(t)}function l(t){return t===null||T(t)||_(t)||k(t)||u(t)?n(t):e.attempt(Dr,e.attempt(Or,d),n)(t)}function d(n){return e.exit(`literalAutolinkHttp`),e.exit(`literalAutolink`),t(n)}}function Lr(e,t,n){let r=0;return i;function i(t){return(t===87||t===119)&&r<3?(r++,e.consume(t),i):t===46&&r===3?(e.consume(t),a):n(t)}function a(e){return e===null?n(e):t(e)}}function Rr(e,t,n){let r,i,a;return o;function o(t){return t===46||t===95?e.check(kr,c,s)(t):t===null||_(t)||k(t)||t!==45&&u(t)?c(t):(a=!0,e.consume(t),o)}function s(t){return t===95?r=!0:(i=r,r=void 0),e.consume(t),o}function c(e){return i||r||!a?n(e):t(e)}}function zr(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(kr,t,a)(o):o===null||_(o)||k(o)?t(o):(e.consume(o),i)}function a(t){return t===41&&r++,e.consume(t),i}}function Br(e,t,n){return r;function r(o){return o===33||o===34||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===63||o===95||o===126?(e.consume(o),r):o===38?(e.consume(o),a):o===93?(e.consume(o),i):o===60||o===null||_(o)||k(o)?t(o):n(o)}function i(e){return e===null||e===40||e===91||_(e)||k(e)?t(e):r(e)}function a(e){return m(e)?o(e):n(e)}function o(t){return t===59?(e.consume(t),r):m(t)?(e.consume(t),o):n(t)}}function Vr(e,t,n){return r;function r(t){return e.consume(t),i}function i(e){return h(e)?n(e):t(e)}}function Hr(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||_(e)}function Ur(e){return!m(e)}function Wr(e){return!(e===47||Gr(e))}function Gr(e){return e===43||e===45||e===46||e===95||h(e)}function Kr(e){let t=e.length,n=!1;for(;t--;){let r=e[t][1];if((r.type===`labelLink`||r.type===`labelImage`)&&!r._balanced){n=!0;break}if(r._gfmAutolinkLiteralWalkedInto){n=!1;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}var qr={tokenize:ti,partial:!0};function Jr(){return{document:{91:{name:`gfmFootnoteDefinition`,tokenize:Qr,continuation:{tokenize:$r},exit:ei}},text:{91:{name:`gfmFootnoteCall`,tokenize:Zr},93:{name:`gfmPotentialFootnoteCall`,add:`after`,tokenize:Yr,resolveTo:Xr}}}}function Yr(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let e=r.events[i][1];if(e.type===`labelImage`){o=e;break}if(e.type===`gfmFootnoteCall`||e.type===`labelLink`||e.type===`label`||e.type===`image`||e.type===`link`)break}return s;function s(i){if(!o||!o._balanced)return n(i);let s=j(r.sliceSerialize({start:o.end,end:r.now()}));return s.codePointAt(0)!==94||!a.includes(s.slice(1))?n(i):(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(i),e.exit(`gfmFootnoteCallLabelMarker`),t(i))}}function Xr(e,t){let n=e.length;for(;n--;)if(e[n][1].type===`labelImage`&&e[n][0]===`enter`){e[n][1];break}e[n+1][1].type=`data`,e[n+3][1].type=`gfmFootnoteCallLabelMarker`;let r={type:`gfmFootnoteCall`,start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},i={type:`gfmFootnoteCallMarker`,start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};i.end.column++,i.end.offset++,i.end._bufferIndex++;let a={type:`gfmFootnoteCallString`,start:Object.assign({},i.end),end:Object.assign({},e[e.length-1][1].start)},o={type:`chunkString`,contentType:`string`,start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],[`enter`,r,t],e[n+3],e[n+4],[`enter`,i,t],[`exit`,i,t],[`enter`,a,t],[`enter`,o,t],[`exit`,o,t],[`exit`,a,t],e[e.length-2],e[e.length-1],[`exit`,r,t]];return e.splice(n,e.length-n+1,...s),e}function Zr(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return s;function s(t){return e.enter(`gfmFootnoteCall`),e.enter(`gfmFootnoteCallLabelMarker`),e.consume(t),e.exit(`gfmFootnoteCallLabelMarker`),c}function c(t){return t===94?(e.enter(`gfmFootnoteCallMarker`),e.consume(t),e.exit(`gfmFootnoteCallMarker`),e.enter(`gfmFootnoteCallString`),e.enter(`chunkString`).contentType=`string`,l):n(t)}function l(s){if(a>999||s===93&&!o||s===null||s===91||_(s))return n(s);if(s===93){e.exit(`chunkString`);let a=e.exit(`gfmFootnoteCallString`);return i.includes(j(r.sliceSerialize(a)))?(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(s),e.exit(`gfmFootnoteCallLabelMarker`),e.exit(`gfmFootnoteCall`),t):n(s)}return _(s)||(o=!0),a++,e.consume(s),s===92?u:l}function u(t){return t===91||t===92||t===93?(e.consume(t),a++,l):l(t)}}function Qr(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,s;return c;function c(t){return e.enter(`gfmFootnoteDefinition`)._container=!0,e.enter(`gfmFootnoteDefinitionLabel`),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),l}function l(t){return t===94?(e.enter(`gfmFootnoteDefinitionMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionMarker`),e.enter(`gfmFootnoteDefinitionLabelString`),e.enter(`chunkString`).contentType=`string`,u):n(t)}function u(t){if(o>999||t===93&&!s||t===null||t===91||_(t))return n(t);if(t===93){e.exit(`chunkString`);let n=e.exit(`gfmFootnoteDefinitionLabelString`);return a=j(r.sliceSerialize(n)),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),e.exit(`gfmFootnoteDefinitionLabel`),f}return _(t)||(s=!0),o++,e.consume(t),t===92?d:u}function d(t){return t===91||t===92||t===93?(e.consume(t),o++,u):u(t)}function f(t){return t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),i.includes(a)||i.push(a),O(e,p,`gfmFootnoteDefinitionWhitespace`)):n(t)}function p(e){return t(e)}}function $r(e,t,n){return e.check(D,t,e.attempt(qr,t,n))}function ei(e){e.exit(`gfmFootnoteDefinition`)}function ti(e,t,n){let r=this;return O(e,i,`gfmFootnoteDefinitionIndent`,5);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`gfmFootnoteDefinitionIndent`&&i[2].sliceSerialize(i[1],!0).length===4?t(e):n(e)}}function ni(e){let t=(e||{}).singleTilde,n={name:`strikethrough`,tokenize:i,resolveAll:r};return t??=!0,{text:{126:n},insideSpan:{null:[n]},attentionMarkers:{null:[126]}};function r(e,t){let n=-1;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`strikethroughSequenceTemporary`&&e[n][1]._close){let r=n;for(;r--;)if(e[r][0]===`exit`&&e[r][1].type===`strikethroughSequenceTemporary`&&e[r][1]._open&&e[n][1].end.offset-e[n][1].start.offset===e[r][1].end.offset-e[r][1].start.offset){e[n][1].type=`strikethroughSequence`,e[r][1].type=`strikethroughSequence`;let i={type:`strikethrough`,start:Object.assign({},e[r][1].start),end:Object.assign({},e[n][1].end)},a={type:`strikethroughText`,start:Object.assign({},e[r][1].end),end:Object.assign({},e[n][1].start)},o=[[`enter`,i,t],[`enter`,e[r][1],t],[`exit`,e[r][1],t],[`enter`,a,t]],s=t.parser.constructs.insideSpan.null;s&&A(o,o.length,0,p(s,e.slice(r+1,n),t)),A(o,o.length,0,[[`exit`,a,t],[`enter`,e[n][1],t],[`exit`,e[n][1],t],[`exit`,i,t]]),A(e,r-1,n-r+3,o),n=r+o.length-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`strikethroughSequenceTemporary`&&(e[n][1].type=`data`);return e}function i(e,n,r){let i=this.previous,a=this.events,o=0;return s;function s(t){return i===126&&a[a.length-1][1].type!==`characterEscape`?r(t):(e.enter(`strikethroughSequenceTemporary`),c(t))}function c(a){let s=x(i);if(a===126)return o>1?r(a):(e.consume(a),o++,c);if(o<2&&!t)return r(a);let l=e.exit(`strikethroughSequenceTemporary`),u=x(a);return l._open=!u||u===2&&!!s,l._close=!s||s===2&&!!u,n(a)}}}var ri=class{constructor(){this.map=[]}add(e,t,n){ii(this,e,t,n)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0}};function ii(e,t,n,r){let i=0;if(n!==0||r.length!==0){for(;i<e.map.length;){if(e.map[i][0]===t){e.map[i][1]+=n,e.map[i][2].push(...r);return}i+=1}e.map.push([t,n,r])}}function ai(e,t){let n=!1,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]===`enter`)i[1].type===`tableContent`&&r.push(e[t+1][1].type===`tableDelimiterMarker`?`left`:`none`);else if(i[1].type===`tableContent`){if(e[t-1][1].type===`tableDelimiterMarker`){let e=r.length-1;r[e]=r[e]===`left`?`center`:`right`}}else if(i[1].type===`tableDelimiterRow`)break}else i[0]===`enter`&&i[1].type===`tableDelimiterRow`&&(n=!0);t+=1}return r}function oi(){return{flow:{null:{name:`table`,tokenize:si,resolveAll:ci}}}}function si(e,t,n){let r=this,i=0,a=0,o;return s;function s(e){let t=r.events.length-1;for(;t>-1;){let e=r.events[t][1].type;if(e===`lineEnding`||e===`linePrefix`)t--;else break}let i=t>-1?r.events[t][1].type:null,a=i===`tableHead`||i===`tableRow`?T:c;return a===T&&r.parser.lazy[r.now().line]?n(e):a(e)}function c(t){return e.enter(`tableHead`),e.enter(`tableRow`),l(t)}function l(e){return e===124||(o=!0,a+=1),u(e)}function u(t){return t===null?n(t):S(t)?a>1?(a=0,r.interrupt=!0,e.exit(`tableRow`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),p):n(t):g(t)?O(e,u,`whitespace`)(t):(a+=1,o&&(o=!1,i+=1),t===124?(e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),o=!0,u):(e.enter(`data`),d(t)))}function d(t){return t===null||t===124||_(t)?(e.exit(`data`),u(t)):(e.consume(t),t===92?f:d)}function f(t){return t===92||t===124?(e.consume(t),d):d(t)}function p(t){return r.interrupt=!1,r.parser.lazy[r.now().line]?n(t):(e.enter(`tableDelimiterRow`),o=!1,g(t)?O(e,m,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):m(t))}function m(t){return t===45||t===58?v(t):t===124?(o=!0,e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),h):w(t)}function h(t){return g(t)?O(e,v,`whitespace`)(t):v(t)}function v(t){return t===58?(a+=1,o=!0,e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),y):t===45?(a+=1,y(t)):t===null||S(t)?C(t):w(t)}function y(t){return t===45?(e.enter(`tableDelimiterFiller`),b(t)):w(t)}function b(t){return t===45?(e.consume(t),b):t===58?(o=!0,e.exit(`tableDelimiterFiller`),e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),x):(e.exit(`tableDelimiterFiller`),x(t))}function x(t){return g(t)?O(e,C,`whitespace`)(t):C(t)}function C(n){return n===124?m(n):n===null||S(n)?!o||i!==a?w(n):(e.exit(`tableDelimiterRow`),e.exit(`tableHead`),t(n)):w(n)}function w(e){return n(e)}function T(t){return e.enter(`tableRow`),E(t)}function E(n){return n===124?(e.enter(`tableCellDivider`),e.consume(n),e.exit(`tableCellDivider`),E):n===null||S(n)?(e.exit(`tableRow`),t(n)):g(n)?O(e,E,`whitespace`)(n):(e.enter(`data`),D(n))}function D(t){return t===null||t===124||_(t)?(e.exit(`data`),E(t)):(e.consume(t),t===92?ee:D)}function ee(t){return t===92||t===124?(e.consume(t),D):D(t)}}function ci(e,t){let n=-1,r=!0,i=0,a=[0,0,0,0],o=[0,0,0,0],s=!1,c=0,l,u,d,f=new ri;for(;++n<e.length;){let p=e[n],m=p[1];p[0]===`enter`?m.type===`tableHead`?(s=!1,c!==0&&(ui(f,t,c,l,u),u=void 0,c=0),l={type:`table`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,l,t]])):m.type===`tableRow`||m.type===`tableDelimiterRow`?(r=!0,d=void 0,a=[0,0,0,0],o=[0,n+1,0,0],s&&(s=!1,u={type:`tableBody`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,u,t]])),i=m.type===`tableDelimiterRow`?2:u?3:1):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)?(r=!1,o[2]===0&&(a[1]!==0&&(o[0]=o[1],d=li(f,t,a,i,void 0,d),a=[0,0,0,0]),o[2]=n)):m.type===`tableCellDivider`&&(r?r=!1:(a[1]!==0&&(o[0]=o[1],d=li(f,t,a,i,void 0,d)),a=o,o=[a[1],n,0,0])):m.type===`tableHead`?(s=!0,c=n):m.type===`tableRow`||m.type===`tableDelimiterRow`?(c=n,a[1]===0?o[1]!==0&&(d=li(f,t,o,i,n,d)):(o[0]=o[1],d=li(f,t,a,i,n,d)),i=0):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)&&(o[3]=n)}for(c!==0&&ui(f,t,c,l,u),f.consume(t.events),n=-1;++n<t.events.length;){let e=t.events[n];e[0]===`enter`&&e[1].type===`table`&&(e[1]._align=ai(t.events,n))}return e}function li(e,t,n,r,i,a){let o=r===1?`tableHeader`:r===2?`tableDelimiter`:`tableData`;n[0]!==0&&(a.end=Object.assign({},di(t.events,n[0])),e.add(n[0],0,[[`exit`,a,t]]));let s=di(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[[`enter`,a,t]]),n[2]!==0){let i=di(t.events,n[2]),a=di(t.events,n[3]),o={type:`tableContent`,start:Object.assign({},i),end:Object.assign({},a)};if(e.add(n[2],0,[[`enter`,o,t]]),r!==2){let r=t.events[n[2]],i=t.events[n[3]];if(r[1].end=Object.assign({},i[1].end),r[1].type=`chunkText`,r[1].contentType=`text`,n[3]>n[2]+1){let t=n[2]+1,r=n[3]-n[2]-1;e.add(t,r,[])}}e.add(n[3]+1,0,[[`exit`,o,t]])}return i!==void 0&&(a.end=Object.assign({},di(t.events,i)),e.add(i,0,[[`exit`,a,t]]),a=void 0),a}function ui(e,t,n,r,i){let a=[],o=di(t.events,n);i&&(i.end=Object.assign({},o),a.push([`exit`,i,t])),r.end=Object.assign({},o),a.push([`exit`,r,t]),e.add(n+1,0,a)}function di(e,t){let n=e[t],r=n[0]===`enter`?`start`:`end`;return n[1][r]}var fi={name:`tasklistCheck`,tokenize:mi};function pi(){return{text:{91:fi}}}function mi(e,t,n){let r=this;return i;function i(t){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(t):(e.enter(`taskListCheck`),e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),a)}function a(t){return _(t)?(e.enter(`taskListCheckValueUnchecked`),e.consume(t),e.exit(`taskListCheckValueUnchecked`),o):t===88||t===120?(e.enter(`taskListCheckValueChecked`),e.consume(t),e.exit(`taskListCheckValueChecked`),o):n(t)}function o(t){return t===93?(e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),e.exit(`taskListCheck`),s):n(t)}function s(r){return S(r)?t(r):g(r)?e.check({tokenize:hi},t,n)(r):n(r)}}function hi(e,t,n){return O(e,r,`whitespace`);function r(e){return e===null?n(e):t(e)}}function gi(e){return f([Nr(),Jr(),ni(e),oi(),pi()])}var _i={};function vi(e){let t=this,n=e||_i,r=t.data(),i=r.micromarkExtensions||=[],a=r.fromMarkdownExtensions||=[],o=r.toMarkdownExtensions||=[];i.push(gi(n)),a.push(wr()),o.push(Tr(n))}function yi({inline:e,className:t,children:n}){let[r,i]=(0,M.useState)(!1),a=String(n).replace(/\n$/,``),o=t?.replace(`language-`,``)||`code`;if(e??(!t&&!a.includes(`
`)))return(0,N.jsx)(`code`,{className:`rounded bg-primary/10 px-1.5 py-0.5 text-[0.9em] font-medium text-primary`,children:n});async function s(){try{await navigator.clipboard.writeText(a),i(!0),window.setTimeout(()=>i(!1),2e3)}catch(e){console.error(`Failed to copy:`,e)}}return(0,N.jsxs)(`div`,{className:`group relative my-6 overflow-hidden rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-950 text-slate-100 shadow-xl backdrop-blur-sm`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsxs)(`span`,{className:`flex gap-1.5`,children:[(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-full bg-rose-500/80`}),(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-full bg-amber-500/80`}),(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-full bg-emerald-500/80`})]}),(0,N.jsx)(`span`,{className:`ml-2 font-mono text-[11px] uppercase tracking-wider text-slate-400`,children:o})]}),(0,N.jsx)(`button`,{type:`button`,onClick:s,className:`flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs transition-all duration-200 ${r?`border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 shadow-sm shadow-emerald-500/10`:`border border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white`}`,children:r?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`svg`,{className:`h-3.5 w-3.5`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,children:(0,N.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M5 13l4 4L19 7`})}),(0,N.jsx)(`span`,{children:`Copied!`})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`svg`,{className:`h-3.5 w-3.5`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,N.jsx)(`rect`,{x:`9`,y:`9`,width:`13`,height:`13`,rx:`2`,ry:`2`}),(0,N.jsx)(`path`,{d:`M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1`})]}),(0,N.jsx)(`span`,{children:`Copy`})]})})]}),(0,N.jsx)(C,{language:o===`code`?`text`:o,style:ee,customStyle:{margin:0,padding:`1.25rem`,background:`transparent`,fontSize:`0.875rem`,lineHeight:`1.75`},children:a})]})}function bi({title:e,summary:t=``}){let[n,r]=(0,M.useState)(!1),i=typeof window>`u`?``:window.location.href,a=`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(i)}`;return(0,N.jsxs)(`div`,{className:`mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/40 pt-5 dark:border-white/10`,children:[(0,N.jsx)(`span`,{className:`mr-1 text-xs font-semibold uppercase tracking-wider text-text/55`,children:`Share article`}),(0,N.jsxs)(`a`,{href:a,target:`_blank`,rel:`noreferrer`,"aria-label":`Share this article on LinkedIn`,className:`inline-flex items-center gap-1.5 rounded-lg bg-[#0a66c2] px-3 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#084d93]`,children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`in`}),`LinkedIn`]}),(0,N.jsxs)(`button`,{type:`button`,onClick:async()=>{if(i)try{await navigator.clipboard.writeText(i),r(!0),window.setTimeout(()=>r(!1),1800)}catch{r(!1)}},className:`inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/10`,children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,children:n?`✓`:`🔗`}),n?`Copied`:`Copy link`]}),typeof navigator<`u`&&`share`in navigator&&(0,N.jsxs)(`button`,{type:`button`,onClick:async()=>{navigator.share&&i&&await navigator.share({title:e,text:t,url:i})},className:`inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/10`,children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`↗`}),`Share`]})]})}function xi({items:e,mobile:t=!1}){return e.length===0?null:(0,N.jsxs)(`nav`,{"aria-label":`Table of contents`,className:t?``:`rounded-2xl border border-primary/15 bg-primary/5 p-5`,children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-[0.2em] text-accent`,children:`On this page`}),(0,N.jsx)(`ol`,{className:`mt-4 space-y-2 border-l border-primary/20 pl-4 text-sm`,children:e.map(e=>(0,N.jsx)(`li`,{className:e.level===3?`pl-4`:``,children:(0,N.jsx)(i,{to:`#${e.id}`,className:`text-text/65 transition hover:text-primary`,children:e.title})},e.id))})]})}function Si(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/(^-|-$)/g,``)}function Ci(e){return e.split(`
`).map(e=>e.match(/^(#{2,3})\s+(.+)$/)).filter(e=>!!e).map(e=>({id:Si(e[2]),title:e[2],level:e[1].length}))}function wi(){let{slug:e}=y(),t=Y.find(t=>t.slug===e),n=(0,M.useMemo)(()=>t?Ci(t.content):[],[t]),r=t?t.series?Y.filter(e=>e.series===t.series).sort((e,t)=>(e.seriesOrder??0)-(t.seriesOrder??0)):Y.filter(e=>e.category===t.category):[],a=t?r.findIndex(e=>e.slug===t.slug):-1,o=a>0?r[a-1]:void 0,s=a>=0&&a<r.length-1?r[a+1]:void 0,c=t?mt(t):[],l=(0,M.useMemo)(()=>t?.content?t.content.replace(/^#\s+[^\n]+(\r?\n)+/,``):``,[t]);if((0,M.useEffect)(()=>{if(!t)return;document.title=`${t.title} | Rohit Bhardwaj`,document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,t.summary);let e=document.createElement(`script`);return e.type=`application/ld+json`,e.textContent=JSON.stringify({"@context":`https://schema.org`,"@type":`Article`,headline:t.title,description:t.summary,datePublished:t.date,author:{"@type":`Person`,name:`Rohit Bhardwaj`}}),document.head.appendChild(e),()=>{document.title=`Rohit Bhardwaj | Frontend Developer`,e.remove()}},[t]),!t)return(0,N.jsx)(`main`,{className:`flex min-h-[70vh] items-center justify-center px-6 pt-32 pb-20 text-center`,children:(0,N.jsxs)(`div`,{className:`max-w-md rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/5 p-8 shadow-xl backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`mb-2 text-xs font-bold uppercase tracking-widest text-accent`,children:`404`}),(0,N.jsx)(`h1`,{className:`mb-3 text-2xl font-bold text-text`,children:`This post is not available`}),(0,N.jsx)(`p`,{className:`mb-6 text-sm text-text/70`,children:`The article may have moved or the URL may be incorrect.`}),(0,N.jsx)(i,{to:`/blog`,className:`inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-secondary`,children:`Back to blog`})]})});let u={h2:({children:e})=>(0,N.jsx)(`h2`,{id:Si(String(e)),className:`mt-8 mb-4 text-xl sm:text-2xl font-bold tracking-tight text-text border-b border-slate-200/40 dark:border-white/10 pb-2`,children:e}),h3:({children:e})=>(0,N.jsx)(`h3`,{id:Si(String(e)),className:`mt-6 mb-3 text-lg font-semibold text-secondary`,children:e}),p:({children:e})=>(0,N.jsx)(`p`,{className:`mb-5 leading-7 text-text/80`,children:e}),ul:({children:e})=>(0,N.jsx)(`ul`,{className:`mb-5 list-disc space-y-2 pl-6 text-text/80`,children:e}),ol:({children:e})=>(0,N.jsx)(`ol`,{className:`mb-5 list-decimal space-y-2 pl-6 text-text/80`,children:e}),li:({children:e})=>(0,N.jsx)(`li`,{className:`leading-7`,children:e}),code:yi};return(0,N.jsx)(`main`,{className:`min-h-screen bg-transparent px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8 text-text`,children:(0,N.jsxs)(`article`,{className:`mx-auto max-w-5xl`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-text/60`,children:[(0,N.jsx)(i,{to:`/blog`,className:`hover:text-primary transition`,children:`Blog`}),(0,N.jsx)(`span`,{children:`/`}),(0,N.jsx)(i,{to:`/blog/category/${ut(t.category)}`,className:`hover:text-primary transition`,children:t.category}),(0,N.jsx)(`span`,{children:`/`}),(0,N.jsx)(`span`,{className:`text-primary truncate max-w-[180px] sm:max-w-xs`,children:t.title})]}),(0,N.jsxs)(`header`,{className:`mt-6 border-b border-slate-200/40 dark:border-white/10 pb-8`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent`,children:[(0,N.jsx)(`span`,{className:`rounded-md bg-accent/10 px-2.5 py-1 text-accent`,children:t.technology}),(0,N.jsx)(`span`,{children:`•`}),(0,N.jsx)(`time`,{dateTime:t.date,children:new Date(t.date).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}),(0,N.jsx)(`span`,{children:`•`}),(0,N.jsx)(`span`,{children:pt(t)})]}),(0,N.jsx)(`h1`,{className:`mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-5xl leading-tight`,children:t.title}),(0,N.jsx)(`p`,{className:`mt-4 text-base sm:text-lg leading-relaxed text-text/75 max-w-3xl`,children:t.summary}),(0,N.jsx)(`div`,{className:`mt-4 flex flex-wrap gap-2`,children:t.tags.map(e=>(0,N.jsxs)(`span`,{className:`rounded-full border border-slate-200/60 dark:border-white/10 bg-slate-100/40 dark:bg-white/5 px-2.5 py-0.5 text-xs text-text/65`,children:[`#`,e]},e))}),(0,N.jsx)(bi,{title:t.title,summary:t.summary})]}),(0,N.jsxs)(`div`,{className:`mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12`,children:[(0,N.jsxs)(`div`,{className:`min-w-0`,children:[n.length>0&&(0,N.jsxs)(`details`,{className:`mb-6 rounded-xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/5 p-4 lg:hidden`,children:[(0,N.jsx)(`summary`,{className:`cursor-pointer text-sm font-semibold text-primary`,children:`Table of contents`}),(0,N.jsx)(`div`,{className:`mt-3`,children:(0,N.jsx)(xi,{items:n,mobile:!0})})]}),(0,N.jsx)(`div`,{className:`prose dark:prose-invert max-w-none`,children:(0,N.jsx)(E,{remarkPlugins:[vi],components:u,children:l})}),(0,N.jsx)(`nav`,{"aria-label":`Article navigation`,className:`mt-12 flex justify-end border-t border-slate-200/40 dark:border-white/10 pt-6`,children:(0,N.jsxs)(`div`,{className:`flex w-full max-w-xl flex-row gap-2 sm:gap-3 sm:justify-end`,children:[o&&(0,N.jsxs)(i,{to:`/blog/${o.slug}`,"aria-label":`Read previous article: ${o.title}`,className:`group min-w-0 flex-1 rounded-xl border border-slate-200/60 bg-slate-100/30 px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 dark:border-white/10 dark:bg-white/5`,children:[(0,N.jsx)(`span`,{className:`block text-[11px] font-bold uppercase tracking-wider text-accent`,children:`Previous article`}),(0,N.jsxs)(`span`,{className:`mt-1 block min-h-8 line-clamp-2 text-xs leading-4 font-semibold text-text transition group-hover:text-primary sm:text-sm sm:leading-5`,children:[`← `,o.title]})]}),s&&(0,N.jsxs)(i,{to:`/blog/${s.slug}`,"aria-label":`Read next article: ${s.title}`,className:`group min-w-0 flex-1 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-right transition hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10`,children:[(0,N.jsx)(`span`,{className:`block text-[11px] font-bold uppercase tracking-wider text-accent`,children:`Next article`}),(0,N.jsxs)(`span`,{className:`mt-1 block min-h-8 line-clamp-2 text-xs leading-4 font-semibold text-text transition group-hover:text-primary sm:text-sm sm:leading-5`,children:[s.title,` →`]})]})]})})]}),(0,N.jsxs)(`aside`,{className:`mt-10 lg:mt-0 space-y-6`,children:[n.length>0&&(0,N.jsxs)(`div`,{className:`hidden lg:block lg:sticky lg:top-24 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/5 p-5 backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-wider text-accent mb-3`,children:`On this page`}),(0,N.jsx)(xi,{items:n})]}),(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/5 p-5 backdrop-blur-md`,children:[(0,N.jsxs)(`p`,{className:`text-xs font-bold uppercase tracking-wider text-accent`,children:[`More in `,t.category]}),(0,N.jsx)(`ol`,{className:`mt-3 space-y-2.5 text-xs sm:text-sm`,children:r.map((e,n)=>(0,N.jsx)(`li`,{children:(0,N.jsxs)(i,{to:`/blog/${e.slug}`,className:`flex gap-2.5 transition hover:text-primary ${e.slug===t.slug?`font-semibold text-primary`:`text-text/70`}`,children:[(0,N.jsx)(`span`,{className:`text-text/40`,children:String(n+1).padStart(2,`0`)}),(0,N.jsx)(`span`,{className:`line-clamp-1`,children:e.title})]})},e.slug))})]})]})]}),c.length>0&&(0,N.jsxs)(`section`,{className:`mt-16 border-t border-slate-200/40 dark:border-white/10 pt-8`,children:[(0,N.jsx)(`p`,{className:`text-xs font-semibold uppercase tracking-wider text-accent`,children:`Recommendations`}),(0,N.jsx)(`h2`,{className:`mt-1 text-2xl font-bold text-text`,children:`Related posts`}),(0,N.jsx)(`div`,{className:`mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3`,children:c.map(e=>(0,N.jsxs)(i,{to:`/blog/${e.slug}`,className:`group rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/5 p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg`,children:[(0,N.jsx)(`p`,{className:`text-[11px] font-bold uppercase tracking-wider text-accent`,children:e.technology}),(0,N.jsx)(`h3`,{className:`mt-2 text-base font-bold text-text group-hover:text-primary transition line-clamp-2`,children:e.title}),(0,N.jsx)(`p`,{className:`mt-2 text-xs leading-relaxed text-text/65 line-clamp-3`,children:e.summary})]},e.slug))})]})]})})}function Ti(){let{slug:e}=y(),t=z.findIndex(t=>t.slug===e),n=z[t];if(!n)return(0,N.jsx)(`main`,{className:`flex min-h-[70vh] items-center justify-center px-6 py-24 text-center`,children:(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`p`,{className:`text-sm font-semibold uppercase tracking-[0.2em] text-accent`,children:`404`}),(0,N.jsx)(`h1`,{className:`mt-3 text-4xl font-bold text-primary`,children:`Project not found`}),(0,N.jsx)(i,{to:`/#projects`,className:`mt-6 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-white`,children:`Back to projects`})]})});let r=z[(t-1+z.length)%z.length],a=z[(t+1)%z.length];return(0,N.jsx)(`main`,{className:`bg-background px-6 py-24 text-text`,children:(0,N.jsxs)(`article`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsx)(i,{to:`/#projects`,className:`font-semibold text-primary hover:text-secondary`,children:`← Back to projects`}),(0,N.jsxs)(`div`,{className:`mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`p`,{className:`text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:[n.number,` / `,n.category]}),(0,N.jsx)(`h1`,{className:`mt-4 text-5xl font-black tracking-tight text-primary sm:text-7xl`,children:n.title}),(0,N.jsx)(`p`,{className:`mt-6 text-xl leading-8 text-text/75`,children:n.description}),(0,N.jsx)(`div`,{className:`mt-8 flex flex-wrap gap-3`,children:n.technologies.map(e=>(0,N.jsx)(`span`,{className:`rounded-full border border-primary/20 px-3 py-1 text-sm font-semibold text-primary`,children:e},e))}),(0,N.jsxs)(`div`,{className:`mt-9 flex flex-wrap gap-4`,children:[(0,N.jsx)(`a`,{href:n.githubUrl,target:`_blank`,rel:`noreferrer`,className:`rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:bg-secondary`,children:`View on GitHub ↗`}),(0,N.jsx)(`a`,{href:n.liveUrl,target:`_blank`,rel:`noreferrer`,className:`rounded-lg border border-primary/30 px-5 py-3 font-semibold text-primary hover:bg-primary/10`,children:`Open live demo ↗`})]})]}),(0,N.jsx)(`img`,{src:n.image,alt:`${n.title} project preview`,className:`aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl shadow-primary/15`})]}),(0,N.jsxs)(`div`,{className:`mt-20 grid gap-8 md:grid-cols-2`,children:[(0,N.jsxs)(`section`,{className:`rounded-2xl border border-primary/15 bg-primary/5 p-6 sm:p-8`,children:[(0,N.jsx)(`h2`,{className:`text-2xl font-bold text-secondary`,children:`What it includes`}),(0,N.jsx)(`ul`,{className:`mt-5 space-y-3 text-text/75`,children:n.features.map(e=>(0,N.jsxs)(`li`,{children:[`✓ `,e]},e))})]}),(0,N.jsxs)(`section`,{className:`rounded-2xl border border-secondary/15 bg-secondary/5 p-6 sm:p-8`,children:[(0,N.jsx)(`h2`,{className:`text-2xl font-bold text-secondary`,children:`The challenge`}),(0,N.jsx)(`p`,{className:`mt-5 leading-7 text-text/75`,children:n.challenge}),(0,N.jsx)(`h3`,{className:`mt-7 font-bold text-primary`,children:`The approach`}),(0,N.jsx)(`p`,{className:`mt-2 leading-7 text-text/75`,children:n.solution})]})]}),(0,N.jsxs)(`nav`,{className:`mt-16 flex justify-between gap-4 border-t border-primary/15 pt-8`,"aria-label":`Project navigation`,children:[(0,N.jsxs)(i,{to:`/projects/${r.slug}`,className:`font-semibold text-primary hover:text-secondary`,children:[`← `,r.title]}),(0,N.jsxs)(i,{to:`/projects/${a.slug}`,className:`text-right font-semibold text-primary hover:text-secondary`,children:[a.title,` →`]})]})]})})}function Ei(){return(0,N.jsx)(`main`,{className:`pt-16`,children:(0,N.jsx)(oe,{featuredOnly:!1})})}function Di(){let{category:e=``}=y(),t=dt(e),[n,r]=(0,M.useState)(``),[a,o]=(0,M.useState)(`latest`);(0,M.useEffect)(()=>{t&&(document.title=`${t} Articles | Rohit Bhardwaj`)},[t]);let s=(0,M.useMemo)(()=>Y.filter(e=>e.category===t||e.technology===t).filter(e=>`${e.title} ${e.summary} ${e.tags.join(` `)}`.toLowerCase().includes(n.toLowerCase())).sort((e,t)=>e.series&&e.series===t.series&&e.seriesOrder!==void 0&&t.seriesOrder!==void 0?e.seriesOrder-t.seriesOrder:a===`latest`?t.date.localeCompare(e.date):e.date.localeCompare(t.date)),[t,n,a]);return t?(0,N.jsx)(`main`,{className:`min-h-screen bg-background px-4 py-24 text-text sm:px-6 lg:px-8`,children:(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsx)(i,{to:`/blog`,className:`font-semibold text-primary hover:text-secondary`,children:`← All articles`}),(0,N.jsxs)(`header`,{className:`mt-10 max-w-3xl`,children:[(0,N.jsx)(`p`,{className:`text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:`Topic archive`}),(0,N.jsx)(`h1`,{className:`mt-4 text-5xl font-black tracking-tight text-primary sm:text-7xl`,children:t}),(0,N.jsxs)(`p`,{className:`mt-5 text-lg leading-8 text-text/70`,children:[`Practical notes, examples, and patterns about `,t,`. `,s.length,` article`,s.length===1?``:`s`,` in this archive.`]})]}),(0,N.jsxs)(`div`,{className:`mt-10 flex flex-wrap gap-3`,children:[(0,N.jsx)(`input`,{value:n,onChange:e=>r(e.target.value),placeholder:`Search ${t} articles...`,className:`min-w-[min(100%,20rem)] flex-1 rounded-xl border border-primary/20 bg-background px-4 py-3 text-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20`}),(0,N.jsxs)(`select`,{value:a,onChange:e=>o(e.target.value),className:`rounded-xl border border-primary/20 bg-background px-4 py-3 text-text outline-none focus:border-primary`,children:[(0,N.jsx)(`option`,{value:`latest`,children:`Latest first`}),(0,N.jsx)(`option`,{value:`oldest`,children:`Oldest first`})]})]}),s.length>0?(0,N.jsx)(`div`,{className:`mt-10 grid gap-8 md:grid-cols-2`,children:s.map((e,t)=>(0,N.jsx)(ht,{post:e,index:t},e.slug))}):(0,N.jsx)(`div`,{className:`mt-10 rounded-2xl border border-dashed border-primary/30 p-10 text-center text-text/70`,children:`No articles match this search.`})]})}):(0,N.jsx)(`main`,{className:`flex min-h-[70vh] items-center justify-center px-6 py-24 text-center`,children:(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h1`,{className:`text-4xl font-bold text-primary`,children:`Category not found`}),(0,N.jsx)(i,{to:`/blog`,className:`mt-6 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-white`,children:`Back to blog`})]})})}function Oi(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/(^-|-$)/g,``)}function ki(){let{technology:e=``,slug:t}=y(),r=n(),[a,o]=(0,M.useState)(!1),s=ft(e),c=(0,M.useMemo)(()=>Y.filter(e=>e.technology===s).sort((e,t)=>e.series&&e.series===t.series&&e.seriesOrder!==void 0&&t.seriesOrder!==void 0?e.seriesOrder-t.seriesOrder:t.date.localeCompare(e.date)),[s]),l=c.find(e=>e.slug===t)??c[0],u=l?c.findIndex(e=>e.slug===l.slug):-1,d=u>0?c[u-1]:void 0,f=u>=0&&u<c.length-1?c[u+1]:void 0;(0,M.useEffect)(()=>{s&&(document.title=`${s} Blog | Rohit Bhardwaj`)},[s]);let p=(0,M.useMemo)(()=>l?.content?l.content.replace(/^#\s+[^\n]+(\r?\n)+/,``):``,[l]);if(!s||!l)return(0,N.jsx)(`main`,{className:`flex min-h-[70vh] items-center justify-center px-6 pt-32 pb-20 text-center`,children:(0,N.jsxs)(`div`,{className:`max-w-md rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/5 p-8 shadow-xl backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`mb-2 text-xs font-bold uppercase tracking-widest text-accent`,children:`Notice`}),(0,N.jsx)(`h1`,{className:`text-2xl font-bold text-text`,children:`Technology archive not found`}),(0,N.jsx)(i,{to:`/blog`,className:`mt-6 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-secondary`,children:`Back to blog`})]})});let m={h2:({children:e})=>(0,N.jsx)(`h2`,{id:Oi(String(e)),className:`mt-8 mb-4 text-xl sm:text-2xl font-bold tracking-tight text-text border-b border-slate-200/40 dark:border-white/10 pb-2`,children:e}),h3:({children:e})=>(0,N.jsx)(`h3`,{id:Oi(String(e)),className:`mt-6 mb-3 text-lg font-semibold text-secondary`,children:e}),p:({children:e})=>(0,N.jsx)(`p`,{className:`mb-5 leading-7 text-text/80`,children:e}),ul:({children:e})=>(0,N.jsx)(`ul`,{className:`mb-5 list-disc space-y-2 pl-6 text-text/80`,children:e}),ol:({children:e})=>(0,N.jsx)(`ol`,{className:`mb-5 list-decimal space-y-2 pl-6 text-text/80`,children:e}),li:({children:e})=>(0,N.jsx)(`li`,{className:`leading-7`,children:e}),code:yi};return(0,N.jsx)(`main`,{className:`min-h-screen bg-transparent px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8 text-text`,children:(0,N.jsxs)(`div`,{className:`mx-auto max-w-7xl`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-text/60`,children:[(0,N.jsx)(i,{to:`/blog`,className:`hover:text-primary transition`,children:`Blog`}),(0,N.jsx)(`span`,{children:`/`}),(0,N.jsx)(`span`,{className:`text-primary capitalize`,children:s})]}),(0,N.jsxs)(`header`,{className:`mt-4 max-w-4xl border-b border-slate-200/40 dark:border-white/10 pb-6`,children:[(0,N.jsx)(`p`,{className:`text-xs font-bold uppercase tracking-[0.2em] text-accent`,children:`Dedicated track`}),(0,N.jsx)(`h1`,{className:`mt-2 text-3xl font-extrabold tracking-tight text-text sm:text-4xl`,children:s}),(0,N.jsxs)(`p`,{className:`mt-2 text-sm sm:text-base leading-relaxed text-text/70`,children:[`A focused collection of `,c.length,` article`,c.length===1?``:`s`,` about `,s,`, from fundamentals to practical workflows.`]})]}),(0,N.jsxs)(`div`,{className:`mt-8 grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10`,children:[(0,N.jsxs)(`aside`,{className:`lg:sticky lg:top-24 lg:h-fit`,children:[(0,N.jsxs)(`div`,{className:`hidden rounded-2xl border border-primary/15 border-l-4 border-l-primary/60 bg-background/55 p-5 shadow-sm backdrop-blur-md lg:block`,children:[(0,N.jsxs)(`p`,{className:`mb-4 text-xs font-bold uppercase tracking-wider text-accent`,children:[s,` Index`]}),(0,N.jsx)(`div`,{className:`space-y-1.5`,children:c.map((e,t)=>{let n=l.slug===e.slug;return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>r(`/blog/technology/${X(s)}/${e.slug}`),className:`flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm font-medium transition-all ${n?`bg-primary text-white shadow-sm shadow-primary/30`:`text-text/70 hover:bg-slate-200/40 dark:hover:bg-white/5 hover:text-text`}`,children:[(0,N.jsx)(`span`,{className:`text-xs ${n?`text-white/80`:`text-text/40`}`,children:String(t+1).padStart(2,`0`)}),(0,N.jsx)(`span`,{className:`line-clamp-2`,children:e.title})]},e.slug)})})]}),(0,N.jsxs)(`details`,{open:a,onToggle:e=>o(e.currentTarget.open),className:`group rounded-2xl border border-primary/20 border-l-4 border-l-primary/60 bg-background/65 p-4 shadow-sm backdrop-blur-md lg:hidden`,children:[(0,N.jsxs)(`summary`,{className:`relative flex cursor-pointer list-none items-center pr-8 text-xs font-bold uppercase tracking-wider text-accent`,children:[(0,N.jsxs)(`span`,{children:[s,` Index`]}),(0,N.jsx)(`span`,{"aria-hidden":`true`,className:`absolute right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b-2 border-r-2 border-primary transition-transform duration-300 group-open:-rotate-[135deg]`})]}),(0,N.jsx)(`div`,{className:`mt-4 space-y-1.5 border-t border-slate-200/40 dark:border-white/10 pt-3`,children:c.map((e,t)=>{let n=l.slug===e.slug;return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>{o(!1),r(`/blog/technology/${X(s)}/${e.slug}`)},className:`flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-all ${n?`bg-primary text-white`:`text-text/70 hover:bg-slate-200/40 dark:hover:bg-white/5`}`,children:[(0,N.jsx)(`span`,{className:n?`text-white/80`:`text-text/40`,children:String(t+1).padStart(2,`0`)}),(0,N.jsx)(`span`,{className:`line-clamp-1`,children:e.title})]},e.slug)})})]})]}),(0,N.jsxs)(`article`,{className:`min-w-0 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/20 dark:bg-white/[0.02] p-6 sm:p-9 backdrop-blur-md`,children:[(0,N.jsxs)(`header`,{className:`border-b border-slate-200/40 dark:border-white/10 pb-6 mb-6`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent`,children:[(0,N.jsx)(`span`,{children:l.category}),(0,N.jsx)(`span`,{children:`•`}),(0,N.jsx)(`time`,{dateTime:l.date,children:new Date(l.date).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}),(0,N.jsx)(`span`,{children:`•`}),(0,N.jsx)(`span`,{children:pt(l)})]}),(0,N.jsx)(`h2`,{className:`mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-text leading-tight`,children:l.title}),l.summary&&(0,N.jsx)(`p`,{className:`mt-3 text-base text-text/75 leading-relaxed`,children:l.summary}),(0,N.jsx)(bi,{title:l.title,summary:l.summary})]}),(0,N.jsx)(`div`,{className:`prose dark:prose-invert max-w-none`,children:(0,N.jsx)(E,{remarkPlugins:[vi],components:m,children:p})}),(0,N.jsx)(`div`,{className:`mt-10 border-t border-slate-200/40 dark:border-white/10 pt-6`,children:(0,N.jsxs)(i,{to:`/blog/${l.slug}`,className:`inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-primary/20 transition hover:bg-secondary hover:-translate-y-0.5`,children:[(0,N.jsx)(`span`,{children:`Open standalone article`}),(0,N.jsx)(`span`,{children:`↗`})]})}),(0,N.jsx)(`nav`,{"aria-label":`Article navigation`,className:`mt-8 flex justify-end border-t border-slate-200/40 dark:border-white/10 pt-6`,children:(0,N.jsxs)(`div`,{className:`flex w-full max-w-xl flex-row gap-2 sm:gap-3 sm:justify-end`,children:[d&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>r(`/blog/technology/${X(s)}/${d.slug}`),className:`group min-w-0 flex-1 rounded-xl border border-slate-200/60 bg-slate-100/30 px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 dark:border-white/10 dark:bg-white/5`,children:[(0,N.jsx)(`span`,{className:`block text-[11px] font-bold uppercase tracking-wider text-accent`,children:`Previous article`}),(0,N.jsxs)(`span`,{className:`mt-1 block min-h-8 line-clamp-2 text-xs leading-4 font-semibold text-text transition group-hover:text-primary sm:text-sm sm:leading-5`,children:[`← `,d.title]})]}),f&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>r(`/blog/technology/${X(s)}/${f.slug}`),className:`group min-w-0 flex-1 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-right transition hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10`,children:[(0,N.jsx)(`span`,{className:`block text-[11px] font-bold uppercase tracking-wider text-accent`,children:`Next article`}),(0,N.jsxs)(`span`,{className:`mt-1 block min-h-8 line-clamp-2 text-xs leading-4 font-semibold text-text transition group-hover:text-primary sm:text-sm sm:leading-5`,children:[f.title,` →`]})]})]})})]})]})]})})}function Ai(){return(0,N.jsxs)(`div`,{className:`fixed inset-0 pointer-events-none z-0 overflow-hidden`,children:[(0,N.jsx)(`div`,{className:`absolute inset-0 opacity-[0.25] dark:opacity-[0.15]`,style:{backgroundImage:`radial-gradient(#3b82f6 1.2px, transparent 1.2px)`,backgroundSize:`28px 28px`}}),(0,N.jsx)(`div`,{className:`absolute -top-20 -left-20 w-[420px] h-[420px] rounded-full bg-blue-500/25 dark:bg-blue-600/30 blur-3xl animate-pulse`,style:{animationDuration:`7s`}}),(0,N.jsx)(`div`,{className:`absolute top-1/2 -right-24 w-[460px] h-[460px] rounded-full bg-purple-500/20 dark:bg-purple-600/25 blur-3xl animate-pulse`,style:{animationDuration:`9s`}}),(0,N.jsx)(`div`,{className:`absolute bottom-10 left-1/3 w-[360px] h-[360px] rounded-full bg-amber-500/20 dark:bg-amber-600/20 blur-3xl animate-pulse`,style:{animationDuration:`11s`}})]})}function ji(){let{pathname:e}=b();return(0,M.useEffect)(()=>{window.scrollTo({top:0,left:0,behavior:`instant`})},[e]),null}function Mi(){let e=R?.badge??`Capabilities & Toolkit`,t=R?.title??`Tech Stack & Skills`,n=R?.description??`Technologies & tools`,r=R?.categories??[],[i,a]=(0,M.useState)(`All`),o=i===`All`?r:r.filter(e=>e.category===i),s=r.flatMap(e=>e.skills),c=e=>{switch(e){case`Advanced`:return`bg-emerald-500/10 text-emerald-500 border-emerald-500/30`;case`Proficient`:return`bg-primary/10 text-primary border-primary/30`;default:return`bg-secondary/10 text-secondary border-secondary/30`}};return(0,N.jsxs)(`section`,{id:`skills`,className:`scroll-mt-20 bg-transparent px-6 py-24 text-text relative`,children:[(0,N.jsx)(`style`,{children:`
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          display: flex;
          width: max-content;
          animation: scrollMarquee 28s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}),(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsxs)(`div`,{className:`mb-10 max-w-2xl`,children:[(0,N.jsx)(`p`,{className:`mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:e}),(0,N.jsx)(`h2`,{className:`text-4xl font-bold tracking-tight text-primary sm:text-5xl`,children:t}),(0,N.jsx)(`p`,{className:`mt-4 text-lg leading-8 text-text/75`,children:n})]}),(0,N.jsxs)(`div`,{className:`relative mb-14 w-full overflow-hidden rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.02] py-4 backdrop-blur-md`,children:[(0,N.jsx)(`div`,{className:`pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background via-background/80 to-transparent z-10`}),(0,N.jsx)(`div`,{className:`pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background via-background/80 to-transparent z-10`}),(0,N.jsx)(`div`,{className:`animate-ticker gap-4`,children:[...s,...s].map((e,t)=>(0,N.jsxs)(`div`,{className:`flex shrink-0 items-center gap-2.5 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 px-4 py-2 text-xs font-semibold text-text shadow-sm backdrop-blur-md transition hover:border-primary/50`,children:[(0,N.jsx)(`span`,{className:`text-base`,children:e.icon}),(0,N.jsx)(`span`,{children:e.name}),(0,N.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-full bg-emerald-500`})]},`${e.name}-${t}`))})]}),(0,N.jsxs)(`div`,{className:`mb-10 flex flex-wrap items-center gap-2.5`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(`All`),className:`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${i===`All`?`bg-primary text-white shadow-lg shadow-primary/25 scale-[1.02]`:`border border-slate-200/60 dark:border-white/10 bg-slate-100/40 dark:bg-white/5 text-text/70 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-text`}`,children:`All Disciplines`}),r.map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(e.category),className:`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${i===e.category?`bg-primary text-white shadow-lg shadow-primary/25 scale-[1.02]`:`border border-slate-200/60 dark:border-white/10 bg-slate-100/40 dark:bg-white/5 text-text/70 hover:bg-slate-200/60 dark:hover:bg-white/10 hover:text-text`}`,children:e.category},e.category))]}),(0,N.jsx)(`div`,{className:`space-y-10`,children:o.map(e=>(0,N.jsxs)(`div`,{className:`rounded-3xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md`,children:[(0,N.jsxs)(`div`,{className:`mb-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-slate-200/40 dark:border-white/10 pb-4`,children:[(0,N.jsx)(`h3`,{className:`text-xl sm:text-2xl font-bold text-text`,children:e.category}),(0,N.jsx)(`p`,{className:`text-xs sm:text-sm text-text/60`,children:e.description})]}),(0,N.jsx)(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6`,children:e.skills.map(e=>(0,N.jsxs)(`div`,{className:`group relative flex flex-col items-center justify-between rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 p-4 text-center backdrop-blur-md cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 hover:border-primary hover:shadow-[0_0_25px_rgba(37,99,235,0.28)] dark:hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]`,children:[(0,N.jsx)(`span`,{className:`mb-2 text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6`,children:e.icon}),(0,N.jsx)(`span`,{className:`text-xs sm:text-sm font-bold text-text line-clamp-1 transition-colors group-hover:text-primary`,children:e.name}),(0,N.jsx)(`span`,{className:`mt-3 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${c(e.level)}`,children:e.level})]},e.name))})]},e.category))})]})]})}function Ni(){let{badge:e,title:t,description:n,username:r}=ae,[i,a]=(0,M.useState)(null),[o,s]=(0,M.useState)([]),[c,l]=(0,M.useState)(!0);return(0,M.useEffect)(()=>{async function e(){try{l(!0);let e=await fetch(`https://api.github.com/users/${r}`);if(e.ok){let t=await e.json();a({public_repos:t.public_repos,followers:t.followers,following:t.following,avatar_url:t.avatar_url})}let t=await fetch(`https://api.github.com/users/${r}/repos?sort=updated&per_page=6`);if(t.ok){let e=await t.json();s(Array.isArray(e)?e:[])}}catch(e){console.error(`Failed to fetch GitHub stats:`,e)}finally{l(!1)}}r&&e()},[r]),(0,N.jsx)(`section`,{id:`github`,className:`scroll-mt-20 bg-transparent px-6 py-24 text-text relative`,children:(0,N.jsxs)(`div`,{className:`mx-auto max-w-6xl`,children:[(0,N.jsxs)(`div`,{className:`mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end`,children:[(0,N.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,N.jsx)(`p`,{className:`mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent`,children:e}),(0,N.jsx)(`h2`,{className:`text-4xl font-bold tracking-tight text-primary sm:text-5xl`,children:t}),(0,N.jsx)(`p`,{className:`mt-4 text-lg leading-8 text-text/75`,children:n})]}),(0,N.jsxs)(`a`,{href:`https://github.com/${r}`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary transition duration-200 hover:-translate-y-0.5 hover:bg-primary/10`,children:[`Visit @`,r,` ↗`]})]}),(0,N.jsxs)(`div`,{className:`mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4`,children:[(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] p-5 text-center backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`text-3xl font-black text-primary`,children:c?`...`:i?.public_repos??`0`}),(0,N.jsx)(`p`,{className:`mt-1 text-xs font-semibold uppercase tracking-wider text-text/60`,children:`Repositories`})]}),(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] p-5 text-center backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`text-3xl font-black text-secondary`,children:c?`...`:i?.followers??`0`}),(0,N.jsx)(`p`,{className:`mt-1 text-xs font-semibold uppercase tracking-wider text-text/60`,children:`Followers`})]}),(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] p-5 text-center backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`text-3xl font-black text-emerald-500`,children:`Active`}),(0,N.jsx)(`p`,{className:`mt-1 text-xs font-semibold uppercase tracking-wider text-text/60`,children:`Dev Status`})]}),(0,N.jsxs)(`div`,{className:`rounded-2xl border border-slate-200/60 dark:border-white/10 bg-slate-100/30 dark:bg-white/[0.03] p-5 text-center backdrop-blur-md`,children:[(0,N.jsx)(`p`,{className:`text-3xl font-black text-accent`,children:`QA & Dev`}),(0,N.jsx)(`p`,{className:`mt-1 text-xs font-semibold uppercase tracking-wider text-text/60`,children:`Focus Domain`})]})]}),(0,N.jsxs)(`div`,{className:`mb-12 grid gap-6 lg:grid-cols-3`,children:[(0,N.jsxs)(`div`,{className:`min-w-0 lg:col-span-2 rounded-3xl border border-slate-200/70 dark:border-white/10 bg-slate-100/40 dark:bg-white/[0.02] p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between mb-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h3`,{className:`text-lg font-bold text-text`,children:`Contribution Heatmap`}),(0,N.jsx)(`p`,{className:`text-xs text-text/60`,children:`Yearly commit frequency & code momentum`})]}),(0,N.jsxs)(`span`,{className:`flex items-center gap-1.5 text-xs text-emerald-500 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20`,children:[(0,N.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse`}),`Live Feed`]})]}),(0,N.jsx)(`div`,{className:`w-full overflow-x-auto pt-2 pb-1`,children:(0,N.jsx)(`img`,{src:`https://ghchart.rshah.org/0284c7/${r}`,alt:`${r}'s GitHub contribution chart`,className:`w-full min-w-[620px] rounded-lg dark:brightness-95 dark:contrast-125 select-none`,loading:`lazy`})}),(0,N.jsxs)(`div`,{className:`mt-4 flex items-center justify-between text-[11px] text-text/50 font-mono border-t border-slate-200/40 dark:border-white/5 pt-3`,children:[(0,N.jsx)(`span`,{children:`Less`}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-sm bg-slate-200 dark:bg-slate-800`}),(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-sm bg-sky-200 dark:bg-sky-900/60`}),(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-sm bg-sky-400 dark:bg-sky-600`}),(0,N.jsx)(`span`,{className:`h-2.5 w-2.5 rounded-sm bg-sky-600 dark:bg-sky-400`})]}),(0,N.jsx)(`span`,{children:`More Contributions`})]})]}),(0,N.jsxs)(`div`,{className:`min-w-0 rounded-3xl border border-slate-200/70 dark:border-white/10 bg-slate-100/40 dark:bg-white/[0.02] p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h3`,{className:`text-lg font-bold text-text`,children:`Dev Streak & Stats`}),(0,N.jsx)(`p`,{className:`text-xs text-text/60 mb-4`,children:`Real-time repository statistics`}),(0,N.jsxs)(`div`,{className:`space-y-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between rounded-xl border border-slate-200/50 dark:border-white/5 bg-white/60 dark:bg-slate-900/40 p-3`,children:[(0,N.jsx)(`span`,{className:`text-xs text-text/70`,children:`Verified Username`}),(0,N.jsxs)(`span`,{className:`text-xs font-mono font-bold text-primary`,children:[`@`,r]})]}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between rounded-xl border border-slate-200/50 dark:border-white/5 bg-white/60 dark:bg-slate-900/40 p-3`,children:[(0,N.jsx)(`span`,{className:`text-xs text-text/70`,children:`Primary Core`}),(0,N.jsx)(`span`,{className:`text-xs font-semibold text-emerald-500`,children:`TypeScript / QA`})]}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between rounded-xl border border-slate-200/50 dark:border-white/5 bg-white/60 dark:bg-slate-900/40 p-3`,children:[(0,N.jsx)(`span`,{className:`text-xs text-text/70`,children:`Source Quality`}),(0,N.jsx)(`span`,{className:`text-xs font-semibold text-accent`,children:`Automated CI/CD`})]})]})]}),(0,N.jsx)(`a`,{href:`https://github.com/${r}?tab=repositories`,target:`_blank`,rel:`noreferrer`,className:`mt-6 w-full text-center rounded-xl bg-primary text-white py-2.5 text-xs font-bold transition hover:bg-secondary shadow-md shadow-primary/20`,children:`Explore Repositories`})]})]}),(0,N.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2 lg:grid-cols-3`,children:c?Array.from({length:6}).map((e,t)=>(0,N.jsx)(`div`,{className:`h-44 animate-pulse rounded-2xl border border-slate-200/50 dark:border-white/5 bg-slate-100/40 dark:bg-white/5 p-6`},t)):o.length>0?o.map(e=>(0,N.jsxs)(`a`,{href:e.html_url,target:`_blank`,rel:`noreferrer`,className:`group flex flex-col justify-between rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-slate-900/50 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,N.jsx)(`span`,{className:`text-xs font-semibold text-accent`,children:`Repo`}),(0,N.jsx)(`span`,{className:`text-xs text-text/50 group-hover:text-primary transition`,children:`↗`})]}),(0,N.jsx)(`h3`,{className:`mt-2 text-lg font-bold text-text transition group-hover:text-primary line-clamp-1`,children:e.name}),(0,N.jsx)(`p`,{className:`mt-2 text-xs leading-relaxed text-text/70 line-clamp-2`,children:e.description||`Public source repository.`})]}),(0,N.jsxs)(`div`,{className:`mt-6 flex items-center justify-between border-t border-slate-200/40 dark:border-white/10 pt-3 text-xs text-text/60`,children:[(0,N.jsxs)(`span`,{className:`flex items-center gap-1.5 font-medium`,children:[(0,N.jsx)(`span`,{className:`h-2 w-2 rounded-full bg-primary`}),e.language||`TypeScript`]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,N.jsxs)(`span`,{children:[`★ `,e.stargazers_count]}),(0,N.jsxs)(`span`,{children:[`⑂ `,e.forks_count]})]})]})]},e.id)):(0,N.jsxs)(`div`,{className:`col-span-full py-8 text-center text-sm text-text/60`,children:[`No public repositories found for @`,r,`.`]})})]})})}function Pi(){let e=(0,M.useRef)(null);return(0,M.useEffect)(()=>{let t,n=()=>{let{scrollTop:t,scrollHeight:n,clientHeight:r}=document.documentElement,i=n-r,a=i>0?t/i*100:0;e.current&&(e.current.style.transform=`scaleX(${a/100})`)},r=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(n)};return window.addEventListener(`scroll`,r,{passive:!0}),n(),()=>{window.removeEventListener(`scroll`,r),cancelAnimationFrame(t)}},[]),(0,N.jsx)(`div`,{className:`fixed top-0 left-0 right-0 z-[100] h-[3px] w-full pointer-events-none bg-transparent`,children:(0,N.jsx)(`div`,{ref:e,className:`h-full w-full origin-left bg-gradient-to-r from-primary via-blue-500 to-accent will-change-transform shadow-[0_0_12px_rgba(37,99,235,0.8)]`,style:{transform:`scaleX(0)`}})})}function Fi(){let[e,t]=(0,M.useState)(!1),[r,i]=(0,M.useState)(``),[a,o]=(0,M.useState)(0),s=(0,M.useRef)(null),c=(0,M.useRef)(null),l=n(),u=b(),d=e=>{if(t(!1),u.pathname===`/`){let t=document.getElementById(e);t&&t.scrollIntoView({behavior:`smooth`})}else l(`/#${e}`)},f=(0,M.useMemo)(()=>{let e=[{id:`nav-home`,title:`Go to Home`,category:`Navigation`,shortcut:`H`,perform:()=>{t(!1),l(`/`),window.scrollTo({top:0,behavior:`smooth`})}},{id:`nav-about`,title:`Go to About`,category:`Navigation`,shortcut:`A`,perform:()=>d(`about`)},{id:`nav-skills`,title:`Go to Skills & Toolkit`,category:`Navigation`,shortcut:`S`,perform:()=>d(`skills`)},{id:`nav-github`,title:`Go to GitHub Activity`,category:`Navigation`,shortcut:`G`,perform:()=>d(`github`)},{id:`nav-projects`,title:`Go to Projects`,category:`Navigation`,shortcut:`P`,perform:()=>d(`projects`)},{id:`nav-contact`,title:`Go to Contact`,category:`Navigation`,shortcut:`C`,perform:()=>d(`contact`)},{id:`nav-blog`,title:`Open Blog Articles`,category:`Navigation`,shortcut:`B`,perform:()=>{t(!1),l(`/blog`)}},{id:`action-resume`,title:`Download Resume`,category:`Actions`,shortcut:`R`,perform:()=>{t(!1),window.open(I.resume.link,`_blank`)}},{id:`social-github`,title:`Visit GitHub Profile`,category:`Socials`,perform:()=>{t(!1),window.open(`https://github.com/rkb-sdet`,`_blank`)}},{id:`social-linkedin`,title:`Visit LinkedIn Profile`,category:`Socials`,perform:()=>{t(!1),window.open(`https://www.linkedin.com/in/rohit-bhardwaj/`,`_blank`)}}],n=(z||[]).map(e=>({id:`project-${e.slug}`,title:`Project: ${e.title} (${e.category})`,category:`Projects`,perform:()=>{t(!1),l(`/projects/${e.slug}`)}}));return[...e,...n]},[u.pathname,l]),p=(0,M.useMemo)(()=>{if(!r.trim())return f;let e=r.toLowerCase();return f.filter(t=>t.title.toLowerCase().includes(e)||t.category.toLowerCase().includes(e))},[f,r]);return(0,M.useEffect)(()=>{let e=e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`?(e.preventDefault(),t(e=>!e)):e.key===`Escape`&&t(!1)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]),(0,M.useEffect)(()=>{e&&(i(``),o(0),setTimeout(()=>s.current?.focus(),50))},[e]),e?(0,N.jsxs)(`div`,{className:`fixed inset-0 z-[120] flex items-start justify-center p-4 pt-20 sm:pt-28`,children:[(0,N.jsx)(`div`,{onClick:()=>t(!1),className:`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity`}),(0,N.jsxs)(`div`,{className:`relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150`,children:[(0,N.jsxs)(`div`,{className:`flex items-center border-b border-slate-200/60 dark:border-white/10 px-4 py-3`,children:[(0,N.jsxs)(`svg`,{className:`h-5 w-5 text-text/40 shrink-0`,fill:`none`,stroke:`currentColor`,viewBox:`0 0 24 24`,children:[(0,N.jsx)(`circle`,{cx:`11`,cy:`11`,r:`8`,strokeWidth:`2`}),(0,N.jsx)(`path`,{d:`M21 21l-4.35-4.35`,strokeWidth:`2`,strokeLinecap:`round`})]}),(0,N.jsx)(`input`,{ref:s,type:`text`,value:r,onChange:e=>{i(e.target.value),o(0)},onKeyDown:e=>{p.length!==0&&(e.key===`ArrowDown`?(e.preventDefault(),o(e=>(e+1)%p.length)):e.key===`ArrowUp`?(e.preventDefault(),o(e=>e===0?p.length-1:e-1)):e.key===`Enter`&&(e.preventDefault(),p[a]?.perform()))},placeholder:`Type a command or search sections...`,className:`w-full bg-transparent px-3 text-sm text-text placeholder-text/40 focus:outline-none`}),(0,N.jsx)(`kbd`,{className:`hidden sm:inline-block rounded border border-slate-200 dark:border-white/10 px-1.5 py-0.5 text-[10px] font-mono text-text/50`,children:`ESC`})]}),(0,N.jsx)(`ul`,{ref:c,className:`max-h-80 overflow-y-auto p-2 text-sm focus:outline-none`,children:p.length===0?(0,N.jsx)(`li`,{className:`py-8 text-center text-xs text-text/50`,children:`No matching commands or pages found.`}):p.map((e,t)=>{let n=t===a;return(0,N.jsxs)(`li`,{onClick:()=>e.perform(),onMouseEnter:()=>o(t),className:`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors ${n?`bg-primary text-white`:`text-text/80 hover:bg-slate-100 dark:hover:bg-white/5`}`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,N.jsx)(`span`,{className:`text-[10px] uppercase tracking-wider font-semibold rounded-md px-1.5 py-0.5 ${n?`bg-white/20 text-white`:`bg-slate-100 dark:bg-white/10 text-text/60`}`,children:e.category}),(0,N.jsx)(`span`,{className:`font-medium text-xs sm:text-sm`,children:e.title})]}),e.shortcut&&(0,N.jsx)(`kbd`,{className:`rounded px-1.5 py-0.5 text-[10px] font-mono ${n?`bg-white/20 text-white`:`border border-slate-200 dark:border-white/10 text-text/40`}`,children:e.shortcut})]},e.id)})}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between border-t border-slate-200/40 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] px-4 py-2 text-[11px] text-text/50 font-mono`,children:[(0,N.jsx)(`span`,{children:`Navigation`}),(0,N.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(`span`,{children:`↑↓ to navigate`}),(0,N.jsx)(`span`,{children:`↵ to select`})]})]})]})]}):null}function Ii(){return(0,N.jsxs)(l,{basename:`/rohit-bhardwaj-portfolio`,children:[(0,N.jsx)(ji,{}),(0,N.jsx)(Pi,{}),(0,N.jsx)(Fi,{}),(0,N.jsxs)(`div`,{className:`bg-background min-h-screen text-text relative overflow-x-hidden`,children:[(0,N.jsx)(Ai,{}),(0,N.jsxs)(`div`,{className:`relative z-10`,children:[(0,N.jsx)(P,{}),(0,N.jsxs)(s,{children:[(0,N.jsx)(r,{path:`/`,element:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(V,{}),(0,N.jsx)(H,{}),(0,N.jsx)(Mi,{}),(0,N.jsx)(Ni,{}),(0,N.jsx)(oe,{}),(0,N.jsx)(le,{}),(0,N.jsx)(ce,{})]})}),(0,N.jsx)(r,{path:`/blog`,element:(0,N.jsx)(yt,{})}),(0,N.jsx)(r,{path:`/blog/category/:category`,element:(0,N.jsx)(Di,{})}),(0,N.jsx)(r,{path:`/blog/technology/:technology/:slug`,element:(0,N.jsx)(ki,{})}),(0,N.jsx)(r,{path:`/blog/technology/:technology`,element:(0,N.jsx)(ki,{})}),(0,N.jsx)(r,{path:`/add-blog`,element:(0,N.jsx)(bt,{})}),(0,N.jsx)(r,{path:`/blog/:slug`,element:(0,N.jsx)(wi,{})}),(0,N.jsx)(r,{path:`/projects`,element:(0,N.jsx)(Ei,{})}),(0,N.jsx)(r,{path:`/projects/:slug`,element:(0,N.jsx)(Ti,{})})]})]})]})]})}ne.createRoot(document.getElementById(`root`)).render((0,N.jsx)(M.StrictMode,{children:(0,N.jsx)(Ii,{})}));