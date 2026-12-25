(function () {
  "use strict";

  const GH = "https://github.com/Adrian-CS/";
  const LANGS = ["es", "en", "ja"];

  // ── Textos de la interfaz ────────────────────────────────────────────
  const UI = {
    es: {
      "nav.projects": "Proyectos",
      "nav.about": "Sobre mí",
      "design.classic": "clásico",
      "design.sumi": "sobrio",
      "design.label": "Diseño: {name}. Cambiar a {other}",
      "theme.light": "Tema claro",
      "theme.dark": "Tema oscuro",
      "hero.eyebrow": "Portfolio de proyectos",
      "hero.title": "Herramientas para aprender idiomas<br>y simplificar el día a día.",
      "hero.lede": "Apps web, PWAs, extensiones y add-ons de Anki. Casi todas nacen de un problema mío y las uso yo mismo; muchas funcionan en español, inglés y japonés.",
      "hero.cta": "Ver proyectos",
      "stats.projects": "proyectos personales",
      "stats.langs": "idiomas de trabajo",
      "stats.jlpt": "en japonés (JLPT)",
      "featured.title": "Destacados",
      "featured.sub": "Los cuatro de los que estoy más orgulloso.",
      "all.title": "Todos los proyectos",
      "archive.title": "Archivo",
      "archive.sub": "Proyectos antiguos, de cuando empezaba.",
      "cat.all": "Todos",
      "cat.lang": "Idiomas",
      "cat.anki": "Anki",
      "cat.life": "Día a día",
      "cat.tools": "Herramientas y hobbies",
      "note.demo": "Las demos de «Probar» funcionan sin servidor, porque GitHub Pages solo sirve archivos estáticos. Por eso lo que necesita backend o cuenta (sincronización, historial en la nube, integraciones) está desactivado, y cada tarjeta indica qué falta: las apps reales hacen más de lo que se ve en la demo. Algunas apps corren en el plan gratuito de Cloudflare y usan APIs con cuota, así que no están abiertas al público. Si quieres verlas en directo, escríbeme y te preparo una demo. Las capturas y vídeos usan datos inventados y, por derechos de autor, las fotos de productos y portadas se han sustituido por ilustraciones genéricas.",
      "btn.code": "Código",
      "btn.demo": "Probar",
      "demo.tag": "Demo en vivo:",
      "demo.short": "Demo sin servidor · qué incluye",
      "demo.langOnly": "Solo en {langs}",
      "btn.watch": "Ver en acción",
      "gallery.close": "Cerrar",
      "gallery.prev": "Anterior",
      "gallery.next": "Siguiente",
      "gallery.note": "Grabado con datos de ejemplo.",
      "gallery.placeholders": "Por derechos de autor, las imágenes de productos son ilustraciones genéricas.",
      "gallery.appLangs": "La interfaz de esta app está en {langs}.",
      "lang.es": "español", "lang.en": "inglés", "lang.ja": "japonés", "and": "y",
      "badge.private": "Repo privado",
      "badge.wip": "En desarrollo",
      "badge.privateTitle": "El código es privado; puedo enseñarlo en una entrevista.",
      "about.title": "Sobre mí",
      "about.body": "<p>Soy Adrián, ingeniero de software full stack. Estudié Ingeniería Informática en la Universidad de La Laguna y desde 2023 he trabajado en España y en Japón. Ahora lidero un equipo de dos personas que desarrolla, en C# (.NET 9) y PostgreSQL, una plataforma interna de flujo de documentos y aprobaciones para una empresa industrial japonesa. Me encargo de los requisitos, del diseño y la implementación, de los manuales y su traducción al inglés y de los informes de avance.</p><p>Antes desarrollé herramientas internas con IA en Python (FastAPI) en Japón y mejoré un ERP hecho con Next.js y Supabase; en España trabajé en aplicaciones web y en un ERP con ASP.NET. Trabajo a diario en japonés (JLPT N1) y en inglés.</p><p>Fuera del trabajo programo las herramientas que me faltan: para estudiar japonés, para llevar las cuentas de casa o para no perderme un evento en Tokio. Me gusta llevarlas de principio a fin: diseñarlas, escribir los tests, desplegarlas y seguir mejorándolas mientras las uso.</p>",
      "about.how": "Cómo trabajo",
      "about.principles": "<li><strong>Coste cero.</strong> Casi todo corre en el plan gratuito de Cloudflare o en GitHub Pages.</li><li><strong>Local-first y offline.</strong> Los datos se quedan en el dispositivo siempre que se pueda.</li><li><strong>Tests antes de desplegar.</strong> Si no pasan los tests y el typecheck, no se publica.</li><li><strong>Multilingüe desde el principio.</strong> Español, inglés y japonés, sin textos sueltos en el código.</li>",
      "about.stack": "Con qué trabajo",
      "about.langs": "Idiomas",
      "about.contactNote": "Email solo para ofertas de trabajo y propuestas profesionales.",
      "about.langsList": "<li><span>Español</span><em>nativo</em></li><li><span>Japonés</span><em>JLPT N1 · uso diario en el trabajo</em></li><li><span>Inglés</span><em>uso diario en el trabajo · Cambridge FCE</em></li><li><span>Coreano</span><em>básico (A1–A2)</em></li>",
      "footer.note": "Hecho a mano, sin frameworks · alojado en GitHub Pages"
    },
    en: {
      "nav.projects": "Projects",
      "nav.about": "About",
      "design.classic": "classic",
      "design.sumi": "minimal",
      "design.label": "Design: {name}. Switch to {other}",
      "theme.light": "Light theme",
      "theme.dark": "Dark theme",
      "hero.eyebrow": "Project portfolio",
      "hero.title": "Tools for learning languages<br>and making everyday life simpler.",
      "hero.lede": "Web apps, PWAs, browser extensions and Anki add-ons. Most of them started as a problem of my own and I use them myself; many work in Spanish, English and Japanese.",
      "hero.cta": "See projects",
      "stats.projects": "personal projects",
      "stats.langs": "working languages",
      "stats.jlpt": "Japanese (JLPT)",
      "featured.title": "Featured",
      "featured.sub": "The four I'm proudest of.",
      "all.title": "All projects",
      "archive.title": "Archive",
      "archive.sub": "Older projects from when I was starting out.",
      "cat.all": "All",
      "cat.lang": "Languages",
      "cat.anki": "Anki",
      "cat.life": "Everyday life",
      "cat.tools": "Tools & hobbies",
      "note.demo": "The “Try it” demos run without a server, because GitHub Pages only serves static files. Anything that needs a backend or an account (sync, cloud history, integrations) is switched off, and each card says what is missing: the real apps do more than the demo shows. Some apps run on Cloudflare's free tier and use rate-limited APIs, so they aren't open to the public. If you'd like to see one live, get in touch and I'll set up a demo. Screenshots and videos use made-up data and, for copyright reasons, product photos and covers have been replaced with generic illustrations.",
      "btn.code": "Code",
      "btn.demo": "Try it",
      "demo.tag": "Live demo:",
      "demo.short": "Serverless demo · what's included",
      "demo.langOnly": "{langs} only",
      "btn.watch": "See it in action",
      "gallery.close": "Close",
      "gallery.prev": "Previous",
      "gallery.next": "Next",
      "gallery.note": "Recorded with sample data.",
      "gallery.placeholders": "For copyright reasons, product images are generic illustrations.",
      "gallery.appLangs": "This app's interface is in {langs} only.",
      "lang.es": "Spanish", "lang.en": "English", "lang.ja": "Japanese", "and": "and",
      "badge.private": "Private repo",
      "badge.wip": "In development",
      "badge.privateTitle": "The code is private; happy to walk through it in an interview.",
      "about.title": "About me",
      "about.body": "<p>I'm Adrián, a full-stack software engineer. I studied Computer Engineering at the University of La Laguna, and since 2023 I've worked in Spain and in Japan. I currently lead a two-person team building an internal document workflow and approval platform for a Japanese industrial company, in C# (.NET 9) and PostgreSQL. I own the requirements, the design and implementation, the manuals and their English translations, and the progress reports.</p><p>Before that I built internal AI tools in Python (FastAPI) in Japan and improved an ERP built with Next.js and Supabase; in Spain I worked on web applications and an ERP in ASP.NET. I use Japanese (JLPT N1) and English at work every day.</p><p>Outside work I build the tools I'm missing: for studying Japanese, keeping track of household spending, or not missing an event in Tokyo. I like owning them end to end: designing them, writing the tests, deploying them and improving them as I use them.</p>",
      "about.how": "How I work",
      "about.principles": "<li><strong>Zero cost.</strong> Almost everything runs on Cloudflare's free tier or GitHub Pages.</li><li><strong>Local-first and offline.</strong> Data stays on the device whenever possible.</li><li><strong>Tests before deploys.</strong> If tests and type checks don't pass, nothing ships.</li><li><strong>Multilingual from day one.</strong> Spanish, English and Japanese, with no hard-coded strings.</li>",
      "about.stack": "What I work with",
      "about.langs": "Languages",
      "about.contactNote": "Email for job offers and professional enquiries only.",
      "about.langsList": "<li><span>Spanish</span><em>native</em></li><li><span>Japanese</span><em>JLPT N1 · daily at work</em></li><li><span>English</span><em>daily at work · Cambridge FCE</em></li><li><span>Korean</span><em>basic (A1–A2)</em></li>",
      "footer.note": "Hand-made, no frameworks · hosted on GitHub Pages"
    },
    ja: {
      "nav.projects": "プロジェクト",
      "nav.about": "自己紹介",
      "design.classic": "クラシック",
      "design.sumi": "シンプル",
      "design.label": "デザイン：{name}（{other}に切り替え）",
      "theme.light": "ライトモード",
      "theme.dark": "ダークモード",
      "hero.eyebrow": "ポートフォリオ",
      "hero.title": "語学学習と毎日の暮らしを<br>もっとシンプルにするツール。",
      "hero.lede": "Webアプリ、PWA、ブラウザ拡張、Ankiアドオンを作っています。ほとんどが自分の困りごとから生まれ、自分でも使っています。多くはスペイン語・英語・日本語に対応しています。",
      "hero.cta": "プロジェクトを見る",
      "stats.projects": "個人開発プロジェクト",
      "stats.langs": "仕事で使える言語",
      "stats.jlpt": "日本語能力試験",
      "featured.title": "注目のプロジェクト",
      "featured.sub": "特に気に入っている4つ。",
      "all.title": "すべてのプロジェクト",
      "archive.title": "アーカイブ",
      "archive.sub": "始めたばかりの頃の古いプロジェクト。",
      "cat.all": "すべて",
      "cat.lang": "語学",
      "cat.anki": "Anki",
      "cat.life": "暮らし",
      "cat.tools": "ツール・趣味",
      "note.demo": "「試す」のデモは、GitHub Pagesが静的ファイルしか配信できないため、サーバーなしで動いています。バックエンドやアカウントが必要な機能（同期・クラウドの履歴・外部連携など）は無効にしており、足りない部分は各カードに書いています。実際のアプリはデモより多くのことができます。一部のアプリはCloudflareの無料枠と利用上限のあるAPIで動いているため、一般公開していません。実際に動くところをご覧になりたい場合は、ご連絡いただければデモをご用意します。スクリーンショットと動画は架空のデータを使用しており、著作権に配慮して商品写真や表紙は汎用のイラストに置き換えています。",
      "btn.code": "コード",
      "btn.demo": "試す",
      "demo.tag": "デモについて：",
      "demo.short": "サーバーなしのデモ・内容",
      "demo.langOnly": "{langs}のみ",
      "btn.watch": "動きを見る",
      "gallery.close": "閉じる",
      "gallery.prev": "前へ",
      "gallery.next": "次へ",
      "gallery.note": "サンプルデータで録画しています。",
      "gallery.placeholders": "著作権に配慮し、商品画像は汎用のイラストに置き換えています。",
      "gallery.appLangs": "このアプリの画面は{langs}のみです。",
      "lang.es": "スペイン語", "lang.en": "英語", "lang.ja": "日本語", "and": "と",
      "badge.private": "非公開リポジトリ",
      "badge.wip": "開発中",
      "badge.privateTitle": "コードは非公開です。面接でご説明できます。",
      "about.title": "自己紹介",
      "about.body": "<p>フルスタックのソフトウェアエンジニア、アドリアンです。ラ・ラグーナ大学（スペイン）でコンピューター工学を学び、2023年からスペインと日本で開発に携わってきました。現在は日本の製造業の企業で、書類のワークフローと承認を一元化する社内プラットフォームをC#（.NET 9）とPostgreSQLで開発する2名のチームのリーダーを務めています。要件定義から設計・実装、マニュアルとその英訳、進捗報告まで担当しています。</p><p>これまでに日本ではPython（FastAPI）による社内AIツールの開発やNext.js・Supabase製ERPの改修を、スペインではASP.NETによるWebアプリやERPの開発を経験しました。仕事では毎日、日本語（JLPT N1）と英語を使っています。</p><p>仕事の外では、日本語の勉強、家計の管理、東京のイベントを見逃さないためなど、自分に必要なツールを作っています。設計からテスト、デプロイ、使いながらの改善まで一貫して手がけるのが好きです。</p>",
      "about.how": "大切にしていること",
      "about.principles": "<li><strong>コストゼロ。</strong>ほぼすべてCloudflareの無料枠かGitHub Pagesで動いています。</li><li><strong>ローカルファースト・オフライン対応。</strong>データはできる限り端末内に保存します。</li><li><strong>デプロイ前にテスト。</strong>テストと型チェックが通らなければ公開しません。</li><li><strong>最初から多言語対応。</strong>スペイン語・英語・日本語。文言はコードに直書きしません。</li>",
      "about.stack": "使っている技術",
      "about.langs": "言語",
      "about.contactNote": "メールは求人・お仕事のご相談のみでお願いします。",
      "about.langsList": "<li><span>スペイン語</span><em>ネイティブ</em></li><li><span>日本語</span><em>JLPT N1・仕事で毎日使用</em></li><li><span>英語</span><em>仕事で毎日使用・Cambridge FCE</em></li><li><span>韓国語</span><em>初級(A1〜A2)</em></li>",
      "footer.note": "フレームワークなしの手作り · GitHub Pagesで公開"
    }
  };

  const ABOUT_STACK = [
    "C# · .NET", "TypeScript", "React", "Next.js", "Python · FastAPI", "PostgreSQL", "Supabase",
    "Cloudflare Workers / D1 / R2", "PWA · Service Workers", "IndexedDB",
    "Vitest · Playwright", "Chrome extensions", "Git · GitHub Actions"
  ];

  const CATS = ["all", "lang", "anki", "life", "tools"];

  let lang = pickLang();
  let cat = "all";

  function pickLang() {
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.languages || [navigator.language || "en"]).map(l => l.slice(0, 2));
    return nav.find(l => LANGS.includes(l)) || "en";
  }

  const t = key => UI[lang][key] ?? UI.es[key] ?? key;
  const txt = p => p[lang] || p.es;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = id => document.getElementById(id);
  // Si la app no tiene el idioma elegido, se enseñan sus capturas en el primero que sí tenga.
  const appLang = p => (!p || !p.appLangs || p.appLangs.includes(lang) ? lang : p.appLangs[0]);
  const loc = (path, p) => path.replace(/\{lang\}/g, appLang(p));
  const langList = codes => {
    const names = codes.map(c => t("lang." + c));
    const sep = lang === "ja" ? t("and") : ` ${t("and")} `;
    return names.length < 2 ? names.join("") : names.slice(0, -1).join(lang === "ja" ? "・" : ", ") + sep + names[names.length - 1];
  };

  // ── Render ───────────────────────────────────────────────────────────
  function links(p) {
    const out = [];
    if (p.media) out.push(`<button type="button" class="link link-btn" data-gallery="${esc(p.repo)}">${playIcon()}${t("btn.watch")}</button>`);
    if (p.demo) out.push(`<a class="link" href="${esc(loc(p.demo))}" target="_blank" rel="noopener">${t("btn.demo")} ↗</a>`);
    if (p.wip) out.push(`<span class="badge-private">${t("badge.wip")}</span>`);
    if (p.private) {
      out.push(`<span class="badge-private" title="${esc(t("badge.privateTitle"))}">${lockIcon()}${t("badge.private")}</span>`);
    } else {
      out.push(`<a class="link" href="${GH + p.repo}" target="_blank" rel="noopener">${ghIcon()}${t("btn.code")}</a>`);
    }
    return out.join("");
  }

  // Qué le falta a la demo en vivo y, si la app no tiene el idioma elegido, en cuál está.
  function demoInfo(p, compact) {
    if (!p.demo) return "";
    const parts = [];
    if (p.demoNote) parts.push(esc(p.demoNote[lang] || p.demoNote.es));
    if (p.appLangs && !p.appLangs.includes(lang)) parts.push(`<strong>${esc(t("gallery.appLangs").replace("{langs}", langList(p.appLangs)))}</strong>`);
    if (!parts.length) return "";
    if (!compact) return `<p class="demo-info"><span class="demo-info-tag">${t("demo.tag")}</span> ${parts.join(" ")}</p>`;
    // Tarjeta pequeña: una sola línea desplegable, para no estirar la fila entera.
    const only = p.appLangs && !p.appLangs.includes(lang) ? `<span class="demo-lang">${esc(t("demo.langOnly").replace("{langs}", langList(p.appLangs)))}</span>` : "";
    return `<details class="demo-info demo-compact"><summary><span class="demo-info-tag">${t("demo.short")}</span>${only}</summary><p>${parts.join(" ")}</p></details>`;
  }

  function stack(p, max) {
    const items = max ? p.stack.slice(0, max) : p.stack;
    return `<ul class="tags">${items.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`;
  }

  function visual(p, big) {
    const glyphClass = /[\uAC00-\uD7AF]/.test(p.glyph || "") ? "glyph ko" : "glyph";
    const cover = p.media ? loc(p.media.shots[0], p) : p.img;
    if (cover && big) {
      const open = p.media ? ` data-gallery="${esc(p.repo)}" role="button" tabindex="0" aria-label="${esc(t("btn.watch"))}"` : "";
      const play = p.media && p.media.video ? `<span class="play-badge" aria-hidden="true">${playIcon(22)}</span>` : "";
      return `<div class="visual visual-img${p.media && p.media.phone ? " is-phone" : ""}"${open}><img src="${cover}" alt="" loading="lazy">${play}<span class="${glyphClass} glyph-badge" aria-hidden="true">${esc(p.glyph)}</span></div>`;
    }
    return `<div class="visual visual-glyph cat-${p.cat}"><span class="${glyphClass}" aria-hidden="true">${esc(p.glyph)}</span></div>`;
  }

  function featuredCard(p) {
    const d = txt(p);
    return `<article class="feat">
      ${visual(p, true)}
      <div class="feat-body">
        <p class="feat-cat">${t("cat." + p.cat)}</p>
        <h3>${esc(d.name || p.repo)}</h3>
        <p class="tagline">${esc(d.tagline)}</p>
        <p class="desc">${esc(d.body)}</p>
        ${stack(p)}
        ${demoInfo(p)}
        <div class="links">${links(p)}</div>
      </div>
    </article>`;
  }

  function card(p) {
    const d = txt(p);
    return `<article class="card" data-cat="${p.cat}">
      <div class="card-top">
        ${visual(p, false)}
        <div>
          <h3>${esc(d.name || p.repo)}</h3>
          <p class="tagline">${esc(d.tagline)}</p>
        </div>
      </div>
      <p class="desc">${esc(d.body)}</p>
      ${stack(p, 4)}
      ${demoInfo(p, true)}
      <div class="links">${links(p)}</div>
    </article>`;
  }

  // ── Tema claro / oscuro ─────────────────────────────────────────────────
  function themeLabel() {
    const b = el("theme-toggle"); if (!b) return;
    const dark = document.documentElement.dataset.theme === "dark";
    const label = t(dark ? "theme.light" : "theme.dark");
    b.setAttribute("aria-label", label); b.title = label;
    const d = el("design-toggle"); if (!d) return;
    const classic = document.documentElement.dataset.design === "classic";
    const dl = t("design.label").replace("{name}", t(classic ? "design.classic" : "design.sumi")).replace("{other}", t(classic ? "design.sumi" : "design.classic"));
    d.setAttribute("aria-label", dl); d.title = dl;
  }
  // ── Diseño: sobrio (por defecto) o clásico ──────────────────────────────
  document.addEventListener("click", e => {
    if (!e.target.closest("#design-toggle")) return;
    const root = document.documentElement;
    if (root.dataset.design === "classic") delete root.dataset.design; else root.dataset.design = "classic";
    try { localStorage.setItem("design", root.dataset.design || "sumi"); } catch (_) {}
    themeLabel();
  });
  document.addEventListener("click", e => {
    if (!e.target.closest("#theme-toggle")) return;
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (_) {}
    themeLabel();
  });

  function render() {
    document.documentElement.lang = lang;
    document.title = (lang === "ja" ? "アドリアン" : "Adrián") + " · " + t("nav.projects");

    document.querySelectorAll("[data-i18n]").forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(n => { n.innerHTML = t(n.dataset.i18nHtml); });
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    themeLabel();

    const main = PROJECTS.filter(p => p.cat !== "archive");
    const featured = PROJECTS.filter(p => p.featured);
    const rest = main.filter(p => !p.featured);

    el("stats").innerHTML = [
      [PROJECTS.length, t("stats.projects")],
      [3, t("stats.langs")],
      ["N1", t("stats.jlpt")]
    ].map(([n, l]) => `<li><strong>${n}</strong><span>${l}</span></li>`).join("");

    el("featured-grid").innerHTML = featured.map(featuredCard).join("");

    el("filters").innerHTML = CATS.map(c => {
      const n = c === "all" ? rest.length : rest.filter(p => p.cat === c).length;
      return `<button type="button" role="tab" data-cat="${c}" aria-selected="${c === cat}">${t("cat." + c)} <span>${n}</span></button>`;
    }).join("");

    el("card-grid").innerHTML = rest.filter(p => cat === "all" || p.cat === cat).map(card).join("");

    el("archive-list").innerHTML = PROJECTS.filter(p => p.cat === "archive").map(p => {
      const d = txt(p);
      return `<li><a href="${GH + p.repo}" target="_blank" rel="noopener"><strong>${esc(d.name)}</strong></a><span>${esc(d.tagline)}</span><em>${p.stack.map(esc).join(" · ")}</em></li>`;
    }).join("");

    // El correo se monta aquí para que no esté entero en el HTML (menos spam de robots).
    const mail = ["adorianfureitasu", "gmail.com"].join("@");
    el("mail-link").href = "mailto:" + mail;
    el("about-stack").innerHTML = ABOUT_STACK.map(s => `<li>${esc(s)}</li>`).join("");
  }

  // ── Eventos ──────────────────────────────────────────────────────────
  document.addEventListener("click", e => {
    const lb = e.target.closest("[data-lang]");
    if (lb) { lang = lb.dataset.lang; localStorage.setItem("lang", lang); closeGallery(); render(); return; }
    const fb = e.target.closest("#filters [data-cat]");
    if (fb) { cat = fb.dataset.cat; render(); return; }
    const gb = e.target.closest("[data-gallery]");
    if (gb) { openGallery(gb.dataset.gallery); return; }
    const sb = e.target.closest("[data-slide]");
    if (sb) { showSlide(Number(sb.dataset.slide)); return; }
    if (e.target.closest("[data-gclose]") || e.target === el("gallery")) closeGallery();
    if (e.target.closest("[data-gprev]")) showSlide(slide - 1);
    if (e.target.closest("[data-gnext]")) showSlide(slide + 1);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches && e.target.matches(".visual[data-gallery]")) openGallery(e.target.dataset.gallery);
    if (!el("gallery").open) return;
    if (e.key === "ArrowLeft") showSlide(slide - 1);
    if (e.key === "ArrowRight") showSlide(slide + 1);
  });

  // ── Galería ("Ver en acción") ──────────────────────────────────────────
  let slides = [], slide = 0;
  function openGallery(repo) {
    const p = PROJECTS.find(x => x.repo === repo);
    if (!p || !p.media) return;
    const m = p.media;
    slides = (m.video ? [{ video: loc(m.video, p), poster: loc(m.shots[0], p) }] : []).concat(m.shots.map(s => ({ img: loc(s, p) })));
    const g = el("gallery");
    g.classList.toggle("is-phone", !!m.phone);
    g.querySelector(".g-title").textContent = txt(p).name || p.repo;
    g.querySelector(".g-thumbs").innerHTML = slides.map((s, i) =>
      `<button type="button" data-slide="${i}" aria-label="${i + 1}">${s.video ? `<img src="${s.poster}" alt=""><span class="thumb-play">${playIcon(16)}</span>` : `<img src="${s.img}" alt="">`}</button>`).join("");
    g.querySelector("[data-gclose]").setAttribute("aria-label", t("gallery.close"));
    g.querySelector("[data-gprev]").setAttribute("aria-label", t("gallery.prev"));
    g.querySelector("[data-gnext]").setAttribute("aria-label", t("gallery.next"));
    const missing = p.appLangs && !p.appLangs.includes(lang);
    g.querySelector(".g-note").textContent = [
      missing ? t("gallery.appLangs").replace("{langs}", langList(p.appLangs)) : m.video ? t("gallery.note") : "",
      m.placeholders ? t("gallery.placeholders") : "",
      m.note ? m.note[lang] || m.note.en : "",
    ].filter(Boolean).join(lang === "ja" ? "" : " ");
    if (!g.open) g.showModal();
    showSlide(0);
  }
  function showSlide(i) {
    if (!slides.length) return;
    slide = (i + slides.length) % slides.length;
    const s = slides[slide];
    const stage = el("gallery").querySelector(".g-stage");
    stage.innerHTML = s.video
      ? `<video src="${s.video}" poster="${s.poster}" autoplay muted loop playsinline controls></video>`
      : `<img src="${s.img}" alt="">`;
    el("gallery").querySelectorAll("[data-slide]").forEach(b => b.setAttribute("aria-current", String(Number(b.dataset.slide) === slide)));
  }
  function closeGallery() {
    const g = el("gallery");
    g.querySelector(".g-stage").innerHTML = "";
    if (g.open) g.close();
  }
  el("gallery").addEventListener("close", () => { el("gallery").querySelector(".g-stage").innerHTML = ""; });

  function ghIcon() {
    return '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  }
  function playIcon(size) {
    size = size || 14;
    return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="M4 2.8v10.4c0 .6.7 1 1.2.6l8-5.2c.5-.3.5-1 0-1.3l-8-5.2C4.7 1.8 4 2.2 4 2.8z"/></svg>`;
  }
  function lockIcon() {
    return '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M4 7V5a4 4 0 118 0v2h.5A1.5 1.5 0 0114 8.5v5a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 012 13.5v-5A1.5 1.5 0 013.5 7H4zm1.5 0h5V5a2.5 2.5 0 00-5 0v2z"/></svg>';
  }

  el("year").textContent = new Date().getFullYear();
  render();
})();
