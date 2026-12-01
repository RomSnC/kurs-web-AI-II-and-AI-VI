/* ШІ-студія — лендинг: мова, тема, програма, форма заявки. Без залежностей. */
(function () {
  "use strict";

  /* ---------- Тексти ---------- */
  // Українські тексти беруться з розмітки (data-i18n), тут — лише англійські
  // та списки, які малюються скриптом для обох мов.
  var EN = {
    skip: "Skip to content", brand: "AI Studio", navLabel: "Page sections",
    navAbout: "About", navProgram: "Program", navOrganizer: "Organizer", navApply: "Apply",
    navArticles: "Articles",
    langLabel: "Language", themeLabel: "Theme", themeLight: "Light theme", themeDark: "Dark theme",
    login: "Log in", menu: "Menu",
    chipAge: "Ages 14–18", chipLessons: "25 sessions",
    heroTitle: "Build your own <span class=\"hl\">AI studio</span>",
    heroCount: "25 lessons in four modules",
    heroLead: "25 club sessions: memes and class lore, data without fakes, your own meme generator, a class Discord bot and a site on GitHub Pages. And alongside it — your own AI agent.",
    ctaApply: "Join the course", ctaAbout: "About the course",
    illAlt: "Session snippet: the weak prompt “Make a funny caption about exams” becomes a strong one with a role, goal, context, format and limits",
    illWeak: "Weak prompt", illWeakPrompt: "Make a funny caption about exams",
    illStrong: "Strong prompt",
    illStrongPrompt: "You write memes for class 10-B. Make 3 captions for the “before / after the exam” template: a week before the mock exam, up to 8 words, no insults or names.",
    aboutTitle: "About the course",
    aboutP1: "For those who have tried ChatGPT but only scratch the surface. No “what is a chatbot” — straight to practice on school topics: exams, Eurovision, class tournaments, memes of the year.",
    aboutP2: "Every session adds a piece to the class’s shared “AI studio”, and alongside it you build your own AI agent — from a first instruction to a Discord bot that answers on its own. All services are allowed from age 13; ChatGPT under 18 needs written parental consent.",
    toolsTitle: "Course tools",
    f1Title: "Mentor and group", f1Text: "Live sessions in a group: the mentor leads the topic, answers questions and checks your practice.",
    f2Title: "Practice every time", f2Text: "Every session has a hands-on task that adds a piece to the class studio — nothing goes in a drawer.",
    f3Title: "No points or rankings", f3Text: "No scores, levels or leaderboards. The motivation is an agent and a studio that grow before your eyes, and friendly feedback.",
    outTitle: "What you’ll learn",
    o1Title: "Strong prompts", o1Text: "Role, goal, context, format, limits — prompts that give a funny and precise result.",
    o2Title: "Honest data", o2Text: "Clean tables, build charts and catch fake conclusions and misleading graphs.",
    o3Title: "Design and accessibility", o3Text: "The studio’s design system, fonts with Ukrainian letters, contrast and alt text — and your own meme generator.",
    o4Title: "Code with an agent, safely", o4Text: "Codex, Git and GitHub, the class Discord bot. A token is a password, and personal data never goes into a chat.",
    passTitle: "Your AI agent grows with the course",
    passLead: "Everything about your agent lives in its passport — from version 0.1 to 1.0, when it first answers on its own in the class Discord bot.",
    progTitle: "Program: 4 modules, 25 sessions",
    progLead: "From prompts and memes through data and design to the class Discord bot, the studio site and your own AI agent.",
    orgKicker: "Course organizer",
    orgP1: "The course is run by a club at the museum. [A few words about the museum: what it does and why it runs an AI course for teens.]",
    orgP2: "[Where sessions take place: address or online, schedule.]",
    orgLink: "Museum website (sncmuseum.org)",
    formTitle: "Join the course", formLead: "Leave a request and a mentor will get in touch about the schedule and the next group.",
    point1: "For students aged 14–18 who have tried ChatGPT",
    point2: "ChatGPT under 18 needs written parental consent — we’ll send a template",
    point3: "Your mentor creates your account, no sign-up needed",
    fName: "Name", fNamePh: "What should we call you", fNameHint: "A nickname is fine.",
    fAge: "Age", fAgePh: "Choose your age",
    fContact: "Parent contact", fContactPh: "Email or phone", fContactHint: "To discuss the schedule and parental consent.",
    fLang: "Session language", fLangUk: "Ukrainian", fLangEn: "English",
    fNote: "Comment (optional)", fNotePh: "What you’ve tried with AI, what you want to learn",
    fConsent: "My parents or guardians know about this request",
    fSubmit: "Send request",
    fPrivacy: "The request is emailed to the mentors and isn’t stored on the site. More in the <a href=\"#\">privacy policy</a>.",
    eName: "Enter your name or a nickname", eAge: "Choose an age from 14 to 18",
    eContact: "Enter a parent’s email or phone", eConsent: "Confirm that your parents or guardians know about this request",
    eSumTitle: "Request not sent", eSumText: "Fix the fields marked ×.",
    okTitle: "Request sent", okText: "Thank you! A mentor will contact you soon.", okAgain: "Send another",
    footTag: "A club about ChatGPT, Codex and Gemini for teens aged 14–18.", footNav: "Footer",
    footParents: "For parents", footPrivacy: "Privacy policy", footContact: "Email us: [club email]",
    footOrg: "Organizer: Software and Computer Museum",
    progMore: "Full program",
    /* Сторінка програми */
    brandHome: "AI Studio — home", navSite: "Site sections",
    crumbsLabel: "You are here", crumbHome: "AI Studio", crumbProgram: "Course program",
    pgTitle: "From memes to the class <span class=\"hl sk-nowrap\">Discord bot</span>",
    pgLead: "4 modules and 25 sessions. Every time — hands-on practice that adds a new piece to the class’s shared AI studio. And alongside it your own AI agent grows: from version 0.1 to 1.0.",
    stLessonsL: "sessions", stModulesL: "modules", stAgeL: "student age", stPassL: "agent passport",
    routeCap: "Course route: one cell is one session",
    fmtTitle: "How a session works",
    fmtLead: "Live sessions in a group with a mentor. Each one has three parts — always in this order.",
    s1Title: "Theory", s1Text: "Explanations with school examples: “weak → strong” prompt cards, videos and safety notes.",
    s2Title: "Practice", s2Text: "A task that adds a new piece to the class’s AI studio. Nothing goes in a drawer.",
    s3Title: "Agent", s3Text: "A step for your personal AI agent — and a new version of its passport.",
    n1: "Every session lists its skills: <strong>required</strong> and <strong>optional</strong>.",
    n2: "A self-check quiz: after each answer — “Correct” or “Not quite” and an explanation. No points or percentages.",
    modTitle: "Modules and sessions",
    modLead: "Every module ends with a finished piece of the studio and a new version of the agent’s passport.",
    modNavLabel: "Modules",
    joinTitle: "Ready to build your studio?",
    joinText: "Leave a request and a mentor will get in touch about the schedule and the next group.",
    joinNote: "For students aged 14–18. ChatGPT under 18 needs written parental consent — we’ll send a template.",
    /* Статті */
    crumbArticles: "Articles",
    artListTitle: "Articles about <span class=\"hl\">AI</span>",
    artListLead: "Short stories about ChatGPT, Codex and Gemini: what really happened, who counted what, and how to check loud headlines yourself.",
    artLangNote: "The articles are available in Ukrainian only for now.",
    artNum1: "Article 1", readTime5: "≈ 5 min read", backToArticles: "← All articles"
  };

  var META = {
    uk: {
      title: "ШІ-студія — гурток про ChatGPT, Codex і Gemini для підлітків",
      desc: "25 занять гуртка для підлітків 14–18 років: сильні промпти, чесні дані, мем-генератор, Discord-бот класу і власний ШІ-агент.",
      module: "Модуль", expandAll: "Розгорнути всі", collapseAll: "Згорнути всі"
    },
    en: {
      title: "AI Studio — a club about ChatGPT, Codex and Gemini for teens",
      desc: "25 club sessions for teens aged 14–18: strong prompts, honest data, a meme generator, a class Discord bot and your own AI agent.",
      module: "Module", expandAll: "Expand all", collapseAll: "Collapse all"
    }
  };

  // Заголовки інших сторінок (body[data-page]); лендинг бере META.
  var PAGE_META = {
    articles: {
      uk: { title: "Статті — ШІ-студія",
            desc: "Статті гуртка «ШІ-студія» для підлітків: історії про ChatGPT, Codex і Gemini та як перевіряти гучні заголовки." },
      en: { title: "Articles — AI Studio",
            desc: "AI Studio club articles for teens: stories about ChatGPT, Codex and Gemini and how to check loud headlines." }
    },
    "article-chatgpt": {
      uk: { title: "Мільйон за кілька днів: як ChatGPT став зіркою — ШІ-студія",
            desc: "Як ChatGPT набрав перший мільйон користувачів, звідки взялися «5 днів» і «100 мільйонів» та як перевірити будь-який рекорд." },
      en: { title: "A million in a few days: how ChatGPT became a star — AI Studio",
            desc: "How ChatGPT reached its first million users, where “5 days” and “100 million” came from, and how to check any record (article in Ukrainian)." }
    },
    program: {
      uk: { title: "Програма курсу — ШІ-студія",
            desc: "Програма гуртка «ШІ-студія» для підлітків 14–18 років: 4 модулі, 25 занять, паспорт ШІ-агента від 0.1 до 1.0." },
      en: { title: "Course program — AI Studio",
            desc: "The AI Studio club program for teens aged 14–18: 4 modules, 25 sessions, an AI agent passport from 0.1 to 1.0." }
    }
  };

  // Підписи сторінки програми, які малює скрипт.
  var PROG_UI = {
    uk: { tools: "Інструменти", passport: "Паспорт агента", lives: "Де живе агент", lessons: "Заняття модуля",
          extra: "Додаткове", two: "2 заняття", session: "Заняття" },
    en: { tools: "Tools", passport: "Agent passport", lives: "Where the agent lives", lessons: "Module sessions",
          extra: "Extra", two: "2 sessions", session: "Session" }
  };

  // За таблицею «4 модулі, 25 занять» з README дизайн-системи «ШІ-студія».
  var MODULE_INFO = [
    { count: 4, tools: { uk: ["ChatGPT", "Gemini"], en: ["ChatGPT", "Gemini"] } },
    { count: 4, tools: { uk: ["ChatGPT", "Google Таблиці", "Google Форми", "Gemini"], en: ["ChatGPT", "Google Sheets", "Google Forms", "Gemini"] } },
    { count: 4, tools: { uk: ["Canvas у ChatGPT або Gemini", "Google Fonts", "WebAIM"], en: ["Canvas in ChatGPT or Gemini", "Google Fonts", "WebAIM"] } },
    { count: 13, tools: { uk: ["Codex", "Python", "Discord", "GitHub", "Gemini"], en: ["Codex", "Python", "Discord", "GitHub", "Gemini"] } }
  ];

  var TOOLS = {
    uk: [
      ["ChatGPT", "основний помічник: тексти, проєкти, Canvas, аналіз даних"],
      ["Codex", "агент для коду: Discord-бот і сайт студії"],
      ["Gemini", "друга модель для перехресної перевірки"],
      ["Google Таблиці й Форми", "дані, турнірні таблиці, анонімні опитування"],
      ["GitHub", "сховище коду й публікація сайту на GitHub Pages"],
      ["Discord", "закритий сервер класу і бот класу"]
    ],
    en: [
      ["ChatGPT", "main assistant: texts, projects, Canvas, data analysis"],
      ["Codex", "coding agent: the Discord bot and the studio site"],
      ["Gemini", "a second model for cross-checking"],
      ["Google Sheets & Forms", "data, tournament tables, anonymous polls"],
      ["GitHub", "code storage and publishing the site on GitHub Pages"],
      ["Discord", "a private class server and the class bot"]
    ]
  };

  var PASSPORT = {
    uk: [
      ["0.1–0.4", "Модуль 1", "Характер, інструкції, приклади діалогів", "Проєкт у ChatGPT"],
      ["0.5", "Модуль 2", "Файли знань і тест із правильними відповідями", "Проєкт у ChatGPT + Google Таблиці"],
      ["0.6", "Модуль 3", "Аватар, стиль, сторінка-чат, мем-генератор як уміння", "Прототип у Canvas"],
      ["1.0", "Модуль 4", "Власний «мозок», команди, захист, журнал розмов", "Discord-бот класу"]
    ],
    en: [
      ["0.1–0.4", "Module 1", "Character, instructions, sample dialogues", "A ChatGPT project"],
      ["0.5", "Module 2", "Knowledge files and a test with reference answers", "A ChatGPT project + Google Sheets"],
      ["0.6", "Module 3", "Avatar, style, chat page, the meme generator as a skill", "A prototype in Canvas"],
      ["1.0", "Module 4", "Its own “brain”, commands, protection, a chat log", "The class Discord bot"]
    ]
  };

  var MODULES = {
    uk: [
      { title: "Мемолог: тексти, меми й лор класу", range: "4 заняття", result: "Результат: лор класу, персонаж майбутнього бота і перший мем-дайджест.", lessons: [
        ["01", "Чому ШІ не розуміє мемів (і як це виправити)", ["ChatGPT", "Gemini"]],
        ["02", "Лор класу: проєкт і персонаж бота", ["ChatGPT"]],
        ["03", "Сценарій короткого відео в Canvas", ["ChatGPT"]],
        ["04", "Агент і мем-дайджест тижня", ["ChatGPT", "Gemini"]]] },
      { title: "Цифри за хайпом", range: "4 заняття", result: "Результат: дані для вікторин і турнірної таблиці бота. Усі дані — відкриті або анонімні.", lessons: [
        ["01", "Євробачення в цифрах", ["ChatGPT"]],
        ["02", "Турнірна таблиця в Google Таблицях", ["Google Таблиці", "ChatGPT", "Gemini"]],
        ["03", "Чарт класу: регулярний звіт", ["Google Форми", "ChatGPT"]],
        ["04", "Ловець фейкових висновків + підсумковий кейс", ["ChatGPT", "Gemini"]]] },
      { title: "Мем-фабрика", range: "4 заняття", result: "Результат: власний мем-генератор у браузері — завантажуєш картинку, пишеш текст, скачуєш мем.", lessons: [
        ["01", "Технічне завдання на мем-генератор", ["ChatGPT"]],
        ["02", "Дизайн-система студії", ["ChatGPT", "Gemini"]],
        ["03", "Шрифти, кирилиця і доступність мемів", ["Google Fonts", "WebAIM"]],
        ["04", "Збираємо мем-генератор + підсумковий тест", ["ChatGPT", "Gemini"]]] },
      { title: "Ботовод: Discord-бот класу і сайт з Codex", range: "13 занять", result: "Результат: бот із персонажем класу, вікторинами й мемами та сайт студії на GitHub Pages.", lessons: [
        ["01", "Знайомство з Codex: агент оживляє мем-генератор", ["Codex"]],
        ["02", "Безпека: токен бота — це пароль", ["Codex"]],
        ["03", "AGENTS.md: характер бота для агента", ["Codex"]],
        ["04", "Git, термінал і GitHub", ["GitHub"]],
        ["05", "Перший Discord-бот: команда /привіт", ["Codex", "Discord"]],
        ["06", "Команди /мем і /вікторина", ["Codex", "Discord"]],
        ["07", "Контент для бота і сайту", ["ChatGPT", "Gemini"]],
        ["08", "Публікація: сайт студії на GitHub Pages", ["GitHub"]],
        ["09", "Навички для Codex і перехресна рецензія", ["Codex", "Gemini"]],
        ["+", "Додаткове: мозок агента — локальна модель і команда /агент", ["Codex", "Discord"]],
        ["10–11", "Хакатон «ШІ-студія» і демо-день", ["Codex", "Discord", "GitHub"]],
        ["12", "Цифрова безпека: сками, фейки й соцмережі", ["Discord"]]] }
    ],
    en: [
      { title: "Meme lab: texts, memes and class lore", range: "4 sessions", result: "Outcome: class lore, the future bot’s character and the first meme digest.", lessons: [
        ["01", "Why AI doesn’t get memes (and how to fix it)", ["ChatGPT", "Gemini"]],
        ["02", "Class lore: a project and the bot’s character", ["ChatGPT"]],
        ["03", "A short video script in Canvas", ["ChatGPT"]],
        ["04", "Agents and the meme digest of the week", ["ChatGPT", "Gemini"]]] },
      { title: "Numbers behind the hype", range: "4 sessions", result: "Outcome: data for the bot’s quizzes and tournament table. All data is open or anonymous.", lessons: [
        ["01", "Eurovision in numbers", ["ChatGPT"]],
        ["02", "A tournament table in Google Sheets", ["Google Sheets", "ChatGPT", "Gemini"]],
        ["03", "Class chart: a regular report", ["Google Forms", "ChatGPT"]],
        ["04", "Catching fake conclusions + final case", ["ChatGPT", "Gemini"]]] },
      { title: "Meme factory", range: "4 sessions", result: "Outcome: your own meme generator in the browser — upload a picture, add text, download the meme.", lessons: [
        ["01", "A brief for the meme generator", ["ChatGPT"]],
        ["02", "The studio’s design system", ["ChatGPT", "Gemini"]],
        ["03", "Fonts, Cyrillic and accessible memes", ["Google Fonts", "WebAIM"]],
        ["04", "Building the meme generator + final quiz", ["ChatGPT", "Gemini"]]] },
      { title: "Bot builder: the class Discord bot and a site with Codex", range: "13 sessions", result: "Outcome: a bot with the class character, quizzes and memes, plus the studio site on GitHub Pages.", lessons: [
        ["01", "Meet Codex: an agent brings the meme generator to life", ["Codex"]],
        ["02", "Security: a bot token is a password", ["Codex"]],
        ["03", "AGENTS.md: the bot’s character for the agent", ["Codex"]],
        ["04", "Git, the terminal and GitHub", ["GitHub"]],
        ["05", "Your first Discord bot: the /hello command", ["Codex", "Discord"]],
        ["06", "The /meme and /quiz commands", ["Codex", "Discord"]],
        ["07", "Content for the bot and the site", ["ChatGPT", "Gemini"]],
        ["08", "Publishing the studio site on GitHub Pages", ["GitHub"]],
        ["09", "Codex skills and cross-review", ["Codex", "Gemini"]],
        ["+", "Extra: the agent’s brain — a local model and the /agent command", ["Codex", "Discord"]],
        ["10–11", "“AI studio” hackathon and demo day", ["Codex", "Discord", "GitHub"]],
        ["12", "Digital safety: scams, fakes and social media", ["Discord"]]] }
    ]
  };

  /* ---------- Утиліти ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function store(key, val) {
    try { if (val == null) localStorage.removeItem(key); else localStorage.setItem(key, val); } catch (e) {}
  }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ---------- Мова ---------- */
  var UK = {}; // збирається з розмітки
  $$("[data-i18n]").forEach(function (n) { var k = n.getAttribute("data-i18n"); if (!(k in UK)) UK[k] = n.innerHTML; });
  $$("[data-i18n-attr]").forEach(function (n) {
    n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":"); if (!(p[1] in UK)) UK[p[1]] = n.getAttribute(p[0]);
    });
  });

  var lang = "uk";
  var openModules = { 0: true };

  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "uk" || q === "en") return q;
    var s = read("lang");
    return s === "en" ? "en" : "uk";
  }

  function applyLang(next, persist) {
    lang = next;
    var dict = lang === "en" ? EN : UK;
    document.documentElement.lang = lang;
    var pm = (PAGE_META[document.body.getAttribute("data-page")] || META)[lang];
    document.title = pm.title;
    var d = $('meta[name="description"]'); if (d) d.setAttribute("content", pm.desc);
    $$("[data-i18n]").forEach(function (n) {
      var v = dict[n.getAttribute("data-i18n")]; if (v != null) n.innerHTML = v;
    });
    $$("[data-i18n-attr]").forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); var v = dict[p[1]]; if (v != null) n.setAttribute(p[0], v);
      });
    });
    $$("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang)); });
    renderTools(); renderPassport(); renderModules(); renderProgram();
    if (persist) store("lang", lang);
  }

  /* ---------- Списки ---------- */
  function renderTools() {
    var ul = $('[data-list="tools"]'); if (!ul) return;
    ul.textContent = "";
    TOOLS[lang].forEach(function (t) {
      var li = el("li");
      li.appendChild(el("span", "tag", t[0]));
      li.appendChild(el("span", "muted", t[1]));
      ul.appendChild(li);
    });
  }

  function renderPassport() {
    var ol = $('[data-list="passport"]'); if (!ol) return;
    ol.textContent = "";
    PASSPORT[lang].forEach(function (p) {
      var li = el("li", "pstep");
      var meta = el("span", "pmeta");
      meta.appendChild(el("span", "ver", p[0]));
      meta.appendChild(document.createTextNode(p[1]));
      li.appendChild(meta);
      li.appendChild(el("span", "ptitle", p[2]));
      li.appendChild(el("span", "caption muted", p[3]));
      ol.appendChild(li);
    });
  }

  var CHEV = '<svg class="acc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function renderModules() {
    var box = $('[data-list="modules"]'); if (!box) return;
    box.textContent = "";
    MODULES[lang].forEach(function (m, i) {
      var isOpen = !!openModules[i];
      var panelId = "module-panel-" + (i + 1);
      var wrap = el("div", "module");
      var h = el("h3");
      var btn = el("button", "acc-btn");
      btn.type = "button";
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-controls", panelId);
      btn.appendChild(el("span", "acc-num", String(i + 1)));
      var txt = el("span", "acc-text");
      txt.appendChild(el("span", "caption muted", META[lang].module + " " + (i + 1)));
      txt.appendChild(el("span", "acc-title", m.title));
      btn.appendChild(txt);
      btn.appendChild(el("span", "caption muted acc-range", m.range));
      btn.insertAdjacentHTML("beforeend", CHEV);
      btn.addEventListener("click", function () {
        openModules[i] = !openModules[i];
        var open = !!openModules[i];
        btn.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
        syncToggleAll();
      });
      h.appendChild(btn);
      wrap.appendChild(h);

      var panel = el("div", "acc-panel");
      panel.id = panelId;
      panel.hidden = !isOpen;
      panel.appendChild(el("p", "body muted", m.result));
      var ol = el("ol", "lessons");
      m.lessons.forEach(function (l) {
        var li = el("li", "lesson");
        li.appendChild(el("span", "mono lesson-num", l[0]));
        var b = el("span", "lesson-body");
        b.appendChild(el("span", "lesson-title", l[1]));
        var tags = el("span", "chips");
        l[2].forEach(function (t) { tags.appendChild(el("span", "tag", t)); });
        b.appendChild(tags);
        li.appendChild(b);
        ol.appendChild(li);
      });
      panel.appendChild(ol);
      wrap.appendChild(panel);
      box.appendChild(wrap);
    });
    syncToggleAll();
  }

  /* ---------- Сторінка програми ---------- */
  function tagList(items) {
    var ul = el("ul", "chips plain");
    items.forEach(function (t) { var li = el("li"); li.appendChild(el("span", "tag", t)); ul.appendChild(li); });
    return ul;
  }

  function renderProgram() {
    var route = $('[data-list="route"]'), nav = $('[data-list="module-nav"]'), box = $('[data-list="program"]');
    if (!route && !nav && !box) return;
    var ui = PROG_UI[lang], mods = MODULES[lang], pass = PASSPORT[lang];

    // Маршрут: сегмент на кожне заняття, групи за модулями.
    if (route) {
      route.textContent = "";
      mods.forEach(function (m, i) {
        var n = MODULE_INFO[i].count;
        var li = el("li", "route-mod");
        li.style.flexGrow = String(n);
        var a = el("a", "route-link");
        a.href = "#module-" + (i + 1);
        var head = el("span", "route-head");
        head.appendChild(el("span", "route-name", META[lang].module + " " + (i + 1)));
        head.appendChild(el("span", "route-count", m.range));
        a.appendChild(head);
        var cells = el("span", "route-cells");
        cells.setAttribute("aria-hidden", "true");
        for (var k = 0; k < n; k++) cells.appendChild(el("span", "route-cell"));
        a.appendChild(cells);
        a.appendChild(el("span", "route-title", m.title));
        li.appendChild(a);
        route.appendChild(li);
      });
    }

    if (nav) {
      nav.textContent = "";
      mods.forEach(function (m, i) {
        var li = el("li");
        var a = el("a", "mod-nav-link");
        a.href = "#module-" + (i + 1);
        a.appendChild(el("span", "mod-nav-num", String(i + 1)));
        var t = el("span", "mod-nav-text");
        t.appendChild(el("span", "mod-nav-title", m.title));
        t.appendChild(el("span", "caption muted", m.range));
        a.appendChild(t);
        li.appendChild(a);
        nav.appendChild(li);
      });
    }

    if (box) {
      box.textContent = "";
      mods.forEach(function (m, i) {
        var p = pass[i];
        var sec = el("article", "mod");
        sec.id = "module-" + (i + 1);
        sec.setAttribute("aria-labelledby", "module-title-" + (i + 1));

        var head = el("header", "mod-head");
        head.appendChild(el("span", "mod-num", String(i + 1)));
        var ht = el("div", "mod-head-text");
        ht.appendChild(el("span", "caption mod-kicker", META[lang].module + " " + (i + 1) + " · " + m.range));
        var h = el("h3", "h3 mod-title", m.title);
        h.id = "module-title-" + (i + 1);
        ht.appendChild(h);
        head.appendChild(ht);
        sec.appendChild(head);

        var res = el("p", "mod-result body");
        res.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.9 6.9L22 9.3l-5.5 4.7L18.2 21 12 17.3 5.8 21l1.7-7L2 9.3l7.1-.4z"/></svg>');
        res.appendChild(el("span", null, m.result));
        sec.appendChild(res);

        var meta = el("dl", "mod-meta");
        var d1 = el("div");
        d1.appendChild(el("dt", "caption muted", ui.tools));
        var dd1 = el("dd"); dd1.appendChild(tagList(MODULE_INFO[i].tools[lang])); d1.appendChild(dd1);
        var d2 = el("div");
        d2.appendChild(el("dt", "caption muted", ui.passport));
        var dd2 = el("dd", "mod-pass");
        dd2.appendChild(el("span", "ver", p[0]));
        dd2.appendChild(el("span", null, p[2]));
        d2.appendChild(dd2);
        var d3 = el("div");
        d3.appendChild(el("dt", "caption muted", ui.lives));
        d3.appendChild(el("dd", "mod-lives", p[3]));
        meta.appendChild(d1); meta.appendChild(d2); meta.appendChild(d3);
        sec.appendChild(meta);

        var lh = el("h4", "caption muted mod-lessons-h", ui.lessons);
        lh.id = "module-lessons-" + (i + 1);
        sec.appendChild(lh);
        var ol = el("ol", "tl");
        ol.setAttribute("aria-labelledby", "module-lessons-" + (i + 1));
        m.lessons.forEach(function (l) {
          var isExtra = l[0] === "+", isDouble = l[0].indexOf("–") > -1;
          var li = el("li", "tl-item" + (isExtra ? " is-extra" : "") + (isDouble ? " is-double" : ""));
          var num = el("span", "tl-num mono", l[0]);
          num.setAttribute("aria-hidden", "true");
          li.appendChild(num);
          var b = el("div", "tl-body");
          var srNum = isExtra ? ui.extra : ui.session + " " + l[0];
          var title = el("span", "tl-title");
          title.appendChild(el("span", "sr-only", srNum + ". "));
          title.appendChild(document.createTextNode(l[1]));
          b.appendChild(title);
          var row = el("div", "tl-tags");
          if (isDouble) row.appendChild(el("span", "chip chip-sm", ui.two));
          row.appendChild(tagList(l[2]));
          b.appendChild(row);
          li.appendChild(b);
          ol.appendChild(li);
        });
        sec.appendChild(ol);
        box.appendChild(sec);
      });
    }
    spyModules();
  }

  // Поточний модуль у бічному меню під час прокручування.
  var spy = null;
  function spyModules() {
    if (spy) { spy.disconnect(); spy = null; }
    var links = $$(".mod-nav-link");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var vis = {};
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { vis[en.target.id] = en.isIntersecting; });
      var current = null;
      $$(".mod").some(function (s) { if (vis[s.id]) { current = s.id; return true; } return false; });
      if (!current) return;
      links.forEach(function (a) {
        if (a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".mod").forEach(function (s) { spy.observe(s); });
  }

  function allOpen() {
    return MODULES[lang].every(function (_, i) { return !!openModules[i]; });
  }
  function syncToggleAll() {
    var b = $("#toggle-all"); if (!b) return;
    var all = allOpen();
    b.textContent = all ? META[lang].collapseAll : META[lang].expandAll;
    b.setAttribute("aria-expanded", String(all));
  }

  /* ---------- Тема ---------- */
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function effectiveTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return mq && mq.matches ? "dark" : "light";
  }
  function syncTheme() {
    var t = effectiveTheme();
    $$("[data-set-theme]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-theme") === t)); });
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    store("theme", t);
    syncTheme();
  }

  /* ---------- Форма заявки ---------- */
  function initForm() {
    var form = $("#apply-form"); if (!form) return;
    var ok = $("#form-ok"), sum = $("#form-errsum");
    var checks = {
      name: function () { return form.elements.name.value.trim().length > 0; },
      age: function () { return !!form.elements.age.value; },
      contact: function () { return form.elements.contact.value.trim().length >= 5; },
      consent: function () { return form.elements.consent.checked; }
    };

    function mark(key, valid) {
      var input = form.elements[key];
      var err = $("#f-" + key + "-err");
      input.setAttribute("aria-invalid", String(!valid));
      if (err) err.hidden = valid;
    }

    Object.keys(checks).forEach(function (k) {
      var input = form.elements[k];
      input.addEventListener("change", function () { if (input.getAttribute("aria-invalid") === "true") mark(k, checks[k]()); });
      input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") mark(k, checks[k]()); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(checks).forEach(function (k) {
        var valid = checks[k]();
        mark(k, valid);
        if (!valid && !firstBad) firstBad = k;
      });
      if (firstBad) {
        sum.hidden = false;
        form.elements[firstBad].focus();
        return;
      }
      sum.hidden = true;
      if (form.elements.website.value) return; // бот

      var endpoint = form.getAttribute("data-endpoint");
      var done = function () {
        form.hidden = true; ok.hidden = false; ok.focus();
        form.reset();
      };
      if (!endpoint) {
        console.warn("Форма заявки: data-endpoint не задано — заявку нікуди не надіслано (демо-режим).");
        done();
        return;
      }
      var submit = form.querySelector('[type="submit"]');
      submit.disabled = true;
      fetch(endpoint, { method: "POST", body: new FormData(form), credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
        .catch(function () { sum.hidden = false; sum.focus(); })
        .then(function () { submit.disabled = false; });
    });

    $("#form-again").addEventListener("click", function () {
      ok.hidden = true; form.hidden = false;
      Object.keys(checks).forEach(function (k) { form.elements[k].removeAttribute("aria-invalid"); var e = $("#f-" + k + "-err"); if (e) e.hidden = true; });
      form.elements.name.focus();
    });
  }

  /* ---------- Мобільне меню й закріплена кнопка ---------- */
  function initMenu() {
    var btn = $(".menu-btn"), menu = $("#mobile-menu");
    if (!btn || !menu) return;
    function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open; btn.setAttribute("aria-expanded", String(open));
    });
    $$("nav a", menu).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { close(); btn.focus(); }
    });
  }

  function initStickyCta() {
    var bar = $("#sticky-cta"); if (!bar || !("IntersectionObserver" in window)) return;
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      bar.classList.toggle("is-hidden", visible.size > 0);
    });
    [$("#hero-cta"), $("#apply"), $("#join")].forEach(function (t) { if (t) io.observe(t); });
  }

  /* ---------- Старт ---------- */
  $$("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-set-lang"), true); });
  });
  $$("[data-set-theme]").forEach(function (b) {
    b.addEventListener("click", function () { setTheme(b.getAttribute("data-set-theme")); });
  });
  if (mq && mq.addEventListener) mq.addEventListener("change", syncTheme);

  var toggleAll = $("#toggle-all");
  if (toggleAll) toggleAll.addEventListener("click", function () {
    var open = !allOpen();
    openModules = {};
    if (open) MODULES[lang].forEach(function (_, i) { openModules[i] = true; });
    renderModules();
  });

  applyLang(initialLang(), false);
  syncTheme();
  initForm();
  initMenu();
  initStickyCta();
})();
