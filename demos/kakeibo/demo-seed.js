/*
 * Demo de Kakeibo para el portfolio.
 * Siembra datos FICTICIOS en localStorage (solo en el navegador del visitante)
 * y pone la app en el idioma elegido en el portfolio (?lang=es|en|ja).
 * No toca el código de la app: se carga antes que ella en index.html.
 */
(function () {
  "use strict";
  var KEY = "kakeibo-demo:data:v1";
  var SEED_MARK = "kakeibo-demo:demo-seed:v1";
  var LANGS = ["es", "en", "ja"];

  var params = new URLSearchParams(location.search);
  var lang = params.get("lang");
  if (LANGS.indexOf(lang) < 0) lang = localStorage.getItem("lang"); // idioma del portfolio (mismo origen)
  if (LANGS.indexOf(lang) < 0) {
    var nav = (navigator.language || "en").slice(0, 2);
    lang = LANGS.indexOf(nav) >= 0 ? nav : "en";
  }

  var CAT_NAMES = {
    eating_out: { es: "Comer fuera", en: "Eating out", ja: "外食" },
    groceries: { es: "Supermercado", en: "Groceries", ja: "スーパーマーケット" },
    fixed_transport: { es: "Ropa, transporte y mensuales", en: "Clothes, transport & monthly", ja: "服装と電車と毎月消費" },
    leisure: { es: "Ocio", en: "Leisure", ja: "娯楽" },
    home: { es: "Cosas de casa", en: "Home", ja: "部屋のもの" }
  };

  var LABELS = {
    eating_out: {
      es: ["Ramen", "Sushi con amigos", "Café", "Izakaya", "Curry", "Comida del trabajo", "Yakiniku"],
      en: ["Ramen", "Sushi with friends", "Coffee", "Izakaya", "Curry", "Work lunch", "Yakiniku"],
      ja: ["ラーメン", "友達と寿司", "カフェ", "居酒屋", "カレー", "ランチ", "焼肉"]
    },
    groceries: {
      es: ["Supermercado", "Konbini", "Fruta", "Compra semanal", "Arroz"],
      en: ["Supermarket", "Konbini", "Fruit", "Weekly shop", "Rice"],
      ja: ["スーパー", "コンビニ", "果物", "週末のまとめ買い", "お米"]
    },
    fixed_transport: {
      es: ["Abono de tren", "Móvil", "Zapatillas", "Gimnasio", "Chaqueta"],
      en: ["Train pass", "Phone plan", "Sneakers", "Gym", "Jacket"],
      ja: ["定期券", "携帯代", "スニーカー", "ジム", "ジャケット"]
    },
    leisure: {
      es: ["Cine", "Libros", "Concierto", "Karaoke", "Videojuego", "Excursión"],
      en: ["Cinema", "Books", "Concert", "Karaoke", "Video game", "Day trip"],
      ja: ["映画", "本", "ライブ", "カラオケ", "ゲーム", "日帰り旅行"]
    },
    home: {
      es: ["Detergente", "Lámpara", "Plantas", "Toallas", "Menaje"],
      en: ["Detergent", "Lamp", "Plants", "Towels", "Kitchenware"],
      ja: ["洗剤", "ランプ", "観葉植物", "タオル", "キッチン用品"]
    }
  };
  var EXTRAS = {
    es: ["Luz", "Gas", "Agua", "Internet"],
    en: ["Electricity", "Gas", "Water", "Internet"],
    ja: ["電気代", "ガス代", "水道代", "ネット"]
  };
  var ACCOUNTS = {
    es: ["Cuenta nómina", "Ahorro", "Cuenta en España", "Efectivo"],
    en: ["Main account", "Savings", "Spanish account", "Cash"],
    ja: ["給与口座", "貯金口座", "スペインの口座", "現金"]
  };
  var BANNER = {
    es: ["Demo · datos ficticios guardados solo en tu navegador", "Restablecer"],
    en: ["Demo · fictitious data stored only in your browser", "Reset"],
    ja: ["デモ · 架空のデータ(このブラウザ内のみに保存)", "リセット"]
  };

  // generador determinista: la demo sale igual en cada visita
  var seed = 20261223;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function between(a, b, step) { step = step || 10; return Math.round((a + rnd() * (b - a)) / step) * step; }
  var n = 0;
  function id(p) { n += 1; return p + "_demo_" + n; }
  function pad(x) { return String(x).padStart(2, "0"); }

  function build() {
    seed = 20261223; n = 0;
    var now = new Date();
    var months = [], expenses = [], snapshots = [];
    var cats = Object.keys(CAT_NAMES).map(function (cid, i) {
      return {
        id: cid, name: CAT_NAMES[cid][lang === "ja" ? "es" : lang], nameJa: CAT_NAMES[cid].ja,
        bucket: i < 2 ? "daily" : "other", colorSlot: i,
        limitJpy: [40000, 45000, 30000, 25000, 20000][i]
      };
    });
    // por categoría: [nº de apuntes, mín, máx]
    var plan = {
      eating_out: [9, 900, 4800], groceries: [8, 1200, 7000], fixed_transport: [3, 3000, 9000],
      leisure: [3, 1500, 8000], home: [2, 800, 6000]
    };
    var balance = 1450000;
    for (var k = 11; k >= 0; k--) {
      var d = new Date(now.getFullYear(), now.getMonth() - k, 1);
      var mid = d.getFullYear() + "-" + pad(d.getMonth() + 1);
      var daysIn = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      var lastDay = k === 0 ? now.getDate() : daysIn;
      months.push({
        id: mid, rentJpy: 85000, fxRate: 0.0058, limitJpy: 250000, incomeJpy: 380000,
        extras: EXTRAS[lang].map(function (label, i) {
          return { id: id("x"), label: label, amount: [6200, 3100, 2400, 4400][i] + between(-600, 600, 100) };
        })
      });
      var spent = 85000 + 16100;
      Object.keys(plan).forEach(function (cid) {
        var p = plan[cid];
        var count = Math.max(1, Math.round(p[0] * (k === 0 ? lastDay / daysIn : 1) * (0.8 + rnd() * 0.4)));
        for (var j = 0; j < count; j++) {
          var amount = between(p[1], p[2]);
          spent += amount;
          expenses.push({
            id: id("e"), monthId: mid, categoryId: cid, label: pick(LABELS[cid][lang]),
            amount: amount, day: 1 + Math.floor(rnd() * lastDay), kind: "normal"
          });
        }
      });
      // un gasto extraordinario de vez en cuando
      if (k === 8 || k === 3) {
        var big = { es: "Billete a España", en: "Flight to Spain", ja: "スペイン行き航空券" }[lang];
        var hotel = { es: "Viaje a Kioto", en: "Trip to Kyoto", ja: "京都旅行" }[lang];
        var amt = k === 8 ? 168000 : 54000;
        expenses.push({ id: id("e"), monthId: mid, categoryId: "leisure", label: k === 8 ? big : hotel,
          amount: amt, day: 12, kind: "extraordinary" });
        spent += amt;
      }
      if (k > 0) {
        balance += 380000 - spent;
        var main = Math.round(balance * 0.35 / 100) * 100;
        var sav = Math.round(balance * 0.5 / 100) * 100;
        var cash = 30000 + between(0, 20000, 1000);
        snapshots.push({
          id: id("s"), date: mid + "-" + pad(daysIn),
          accounts: [
            { id: id("a"), name: ACCOUNTS[lang][0], amount: main, currency: "JPY" },
            { id: id("a"), name: ACCOUNTS[lang][1], amount: sav, currency: "JPY" },
            { id: id("a"), name: ACCOUNTS[lang][2], amount: 1800, currency: "EUR" },
            { id: id("a"), name: ACCOUNTS[lang][3], amount: cash, currency: "JPY" }
          ]
        });
      }
    }
    return {
      version: 2, categories: cats, expenses: expenses, months: months, snapshots: snapshots,
      settings: {
        lang: lang, theme: "system", defaultFxRate: 0.0058, defaultLimitJpy: 250000, defaultRentJpy: 85000,
        defaultIncomeJpy: 380000, savingsGoalJpy: 3000000, savingsGoalMonths: 12, paydayOfMonth: 25,
        savingsGoalMode: "target", savingsGoalAnchor: "rolling", defaultExtras: [], secondaryCurrency: "EUR",
        autoFillFixed: true, autoFxRate: false, autoDebtOnOverspend: false, autoDebtTarget: "lastSnapshot",
        householdCategoryLinks: []
      }
    };
  }

  function reset() {
    localStorage.setItem(KEY, JSON.stringify(build()));
    localStorage.setItem(SEED_MARK, lang);
  }

  var hasData = !!localStorage.getItem(KEY);
  var seededLang = localStorage.getItem(SEED_MARK);
  // Primera visita, o los datos de la demo están en otro idioma: se vuelven a generar.
  if (!hasData || (seededLang && seededLang !== lang)) reset();
  window.__kakeiboDemoReset = function () { reset(); location.reload(); };

  // Secciones de Ajustes que en la demo no tienen sentido (necesitan cuenta en la nube).
  var HIDE = ["Sincronización", "Pareja", "Sync", "Partner", "同期", "パートナー"];
  function hideSections() {
    var hs = document.querySelectorAll("main section h2");
    for (var k = 0; k < hs.length; k++) {
      var sec = hs[k].closest("section");
      if (sec && HIDE.indexOf(hs[k].textContent.trim()) >= 0 && sec.style.display !== "none") sec.style.display = "none";
    }
  }
  new MutationObserver(hideSections).observe(document.documentElement, { childList: true, subtree: true });

  if (params.get("shot") === "1") return; // sin aviso en las capturas
  document.addEventListener("DOMContentLoaded", function () {
    // Barra fina arriba, sin position:fixed: así no tapa la barra de navegación del móvil.
    var b = document.createElement("div");
    b.setAttribute("style", "display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;" +
      "padding:6px 12px;padding-top:calc(6px + env(safe-area-inset-top));" +
      "background:#1f1c18;color:#fff;font:12px/1.3 system-ui,sans-serif;text-align:center");
    b.innerHTML = "<span>" + BANNER[lang][0] + "</span>";
    var btn = document.createElement("button");
    btn.textContent = BANNER[lang][1];
    btn.setAttribute("style", "border:0;border-radius:999px;padding:3px 10px;background:#c8402a;color:#fff;font:inherit;cursor:pointer");
    btn.onclick = window.__kakeiboDemoReset;
    b.appendChild(btn);
    document.body.insertBefore(b, document.body.firstChild);
  });
})();
