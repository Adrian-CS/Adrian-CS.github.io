/*
 * Datos de los proyectos. Para añadir uno nuevo, copia un bloque y edítalo.
 *
 *   repo      nombre del repo en github.com/Adrian-CS (se usa para el enlace al código)
 *   private   true = repo privado: se muestra sin enlace al código
 *   wip       true = en desarrollo (se marca en la ficha)
 *   featured  true = aparece arriba, en «Destacados»
 *   cat       lang | anki | life | tools | archive
 *   glyph     carácter grande que hace de portada cuando no hay captura
 *   img       captura en img/ (opcional)
 *   demo      URL de la demo en vivo (opcional). {lang} se cambia por el idioma elegido.
 *   media     capturas y vídeo para «Ver en acción» (opcional). {lang} igual que en demo:
 *               { video: "media/x/x-{lang}.mp4", shots: ["media/x/a-{lang}.jpg", …], phone: true }
 *             La primera captura hace de portada en «Destacados».
 *   media.placeholders  true si las imágenes de productos son ilustraciones genéricas (la galería lo avisa)
 *   appLangs  idiomas de la interfaz de la app si no son los tres. La galería lo avisa y,
 *             si falta el idioma elegido, usa las capturas del primero de la lista.
 *   stack     tecnologías principales
 *   es/en/ja  name (opcional, si cambia por idioma), tagline (una línea), body (2-3 frases)
 */
window.PROJECTS = [
  // ───────────── Destacados ─────────────
  {
    repo: "HangulTraining",
    private: true,
    featured: true,
    cat: "lang",
    glyph: "한",
    media: {
      video: "media/hangul/hangul-{lang}.mp4",
      shots: ["media/hangul/home-{lang}.jpg", "media/hangul/typing-{lang}.jpg", "media/hangul/study-{lang}.jpg",
              "media/hangul/review-{lang}.jpg", "media/hangul/grammar-{lang}.jpg", "media/hangul/practice-{lang}.jpg",
              "media/hangul/reading-{lang}.jpg", "media/hangul/progress-{lang}.jpg"]
    },
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "D1 + Drizzle", "Chrome MV3", "pnpm monorepo"],
    es: {
      name: "Hangul Trainer",
      tagline: "Practicar coreano: teclear, leer y gramática del TOPIK.",
      body: "Tres modos: escribir en 두벌식 de memoria, leer a velocidad y gramática de TOPIK I y II con repetición espaciada (FSRS). Monorepo con un motor propio de composición de hangul en TypeScript puro y sin dependencias, la web en Cloudflare Workers y una extensión de Chrome. Solo se despliega si pasan los tests y el typecheck."
    },
    en: {
      name: "Hangul Trainer",
      tagline: "Korean practice: typing, reading and TOPIK grammar.",
      body: "Three modes: touch-typing 두벌식 from memory, speed reading and TOPIK I & II grammar with spaced repetition (FSRS). A monorepo with a hand-written, dependency-free hangul composition engine in TypeScript, a web app on Cloudflare Workers and a Chrome extension. It only deploys if tests and type checks pass."
    },
    ja: {
      name: "Hangul Trainer",
      tagline: "韓国語練習:タイピング・速読・TOPIK文法。",
      body: "두벌식の暗記タイピング、速読、TOPIK I・IIの文法(FSRSによる間隔反復)の3モード。依存ゼロの純TypeScriptで書いたハングル合成エンジン、Cloudflare Workers上のWebアプリ、Chrome拡張をまとめたモノレポ。テストと型チェックが通った時だけ自動デプロイされます。"
    }
  },
  {
    repo: "kotodex",
    featured: true,
    cat: "lang",
    glyph: "辞",
    media: {
      phone: true,
      video: "media/kotodex/kotodex-{lang}.mp4",
      shots: ["media/kotodex/deinflect-{lang}.jpg", "media/kotodex/kanji-{lang}.jpg", "media/kotodex/search-{lang}.jpg",
              "media/kotodex/phrase-{lang}.jpg", "media/kotodex/radicals-{lang}.jpg", "media/kotodex/draw-{lang}.jpg",
              "media/kotodex/history-{lang}.jpg", "media/kotodex/dicts-{lang}.jpg"]
    },
    stack: ["React", "TypeScript", "Vite", "PWA", "IndexedDB (Dexie)", "Playwright"],
    es: {
      name: "Kotodex",
      tagline: "Diccionario japonés local-first que crea tarjetas de Anki.",
      body: "Importa diccionarios en formato Yomitan y los guarda en el propio dispositivo. Deshace conjugaciones (食べさせられた → 食べる), dibuja el acento tonal en SVG y manda la palabra a Anki con un toque, desde AnkiMobile o desde un servidor propio que añade el audio."
    },
    en: {
      name: "Kotodex",
      tagline: "Local-first Japanese dictionary that makes Anki cards.",
      body: "Imports Yomitan-format dictionaries and stores them on the device. It deinflects verbs (食べさせられた → 食べる), draws pitch accent as SVG and sends a word to Anki in one tap, via AnkiMobile or a small server that attaches audio."
    },
    ja: {
      name: "Kotodex",
      tagline: "Ankiカードを作れる、ローカルファーストの国語辞書。",
      body: "Yomitan形式の辞書を端末内に取り込んで検索。活用形を元に戻し(食べさせられた → 食べる)、アクセントをSVGで描画し、ワンタップでAnkiへ送れます。AnkiMobile経由か、音声を付ける自前サーバー経由を選べます。"
    }
  },
  {
    repo: "kakeibo",
    featured: true,
    cat: "life",
    glyph: "帳",
    demo: "demos/kakeibo/?lang={lang}",
    media: {
      phone: true,
      video: "media/kakeibo/kakeibo-{lang}.mp4",
      shots: ["media/kakeibo/month-{lang}.jpg", "media/kakeibo/categories-{lang}.jpg", "media/kakeibo/add-{lang}.jpg",
              "media/kakeibo/stats-{lang}.jpg", "media/kakeibo/stats2-{lang}.jpg", "media/kakeibo/stats3-{lang}.jpg",
              "media/kakeibo/savings-{lang}.jpg", "media/kakeibo/savings2-{lang}.jpg"]
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Vitest", "Supabase (sync)"],
    es: {
      name: "Kakeibo",
      tagline: "Control de gastos que sustituye a un Excel de años.",
      body: "Una pestaña por mes, topes por categoría, ahorros con varias divisas y una previsión a 3, 6 y 12 meses. Las estadísticas muestran la evolución, el reparto y el ritmo del mes. Importa el Excel original con sus cabeceras en japonés. Los datos viven en el navegador, con sincronización opcional entre dispositivos."
    },
    en: {
      name: "Kakeibo",
      tagline: "Expense tracker that replaced a years-old spreadsheet.",
      body: "One tab per month, per-category caps, savings in several currencies and a 3/6/12-month forecast. The stats show trends, the category split and how the month is pacing. It imports the original Excel file with its Japanese headers. Data lives in the browser, with optional sync between devices."
    },
    ja: {
      name: "家計簿",
      tagline: "長年使ったExcelに代わる家計簿アプリ。",
      body: "月ごとのタブ、カテゴリー別の上限、複数通貨の貯金記録、3・6・12か月の貯蓄予測。統計では推移・内訳・月のペースを確認できます。日本語見出しの元のExcelをそのまま取り込めます。データはブラウザ内に保存し、端末間の同期は任意。"
    }
  },
  {
    repo: "kaimonorisuto",
    featured: true,
    cat: "life",
    glyph: "買",
    media: {
      phone: true,
      placeholders: true,
      video: "media/kaimono/kaimono-{lang}.mp4",
      shots: ["media/kaimono/list-{lang}.jpg", "media/kaimono/detail-{lang}.jpg", "media/kaimono/usual-{lang}.jpg",
              "media/kaimono/category-{lang}.jpg", "media/kaimono/review-{lang}.jpg", "media/kaimono/shop-{lang}.jpg",
              "media/kaimono/receipt-{lang}.jpg"]
    },
    stack: ["Next.js 16", "TypeScript", "Tailwind 4", "Cloudflare Workers", "D1", "R2", "Workers AI"],
    es: {
      name: "Kaimono Risuto",
      tagline: "Lista de la compra compartida, con fotos y por supermercado.",
      body: "Pensada para el móvil y en tres idiomas. Cada artículo puede llevar foto, tienda y precio, y la lista se agrupa por tienda o por categoría. Tiene «modo tienda», sugerencias de lo de siempre y deshacer. Los precios de los tickets se leen con IA y se revisan antes de guardar. Funciona entera dentro del plan gratuito de Cloudflare."
    },
    en: {
      name: "Kaimono Risuto",
      tagline: "Shared shopping list with photos, grouped by store.",
      body: "Mobile-first and trilingual. Each item can have a photo, a store and a price, and the list groups by store or category. It has an in-store mode, suggestions for regular buys and undo. Prices are read from receipts with AI and reviewed before saving. It runs entirely on Cloudflare's free tier."
    },
    ja: {
      name: "買い物リスト",
      tagline: "写真付き・スーパー別の共有買い物リスト。",
      body: "スマホ向けで3か国語対応。商品ごとに写真・店・価格を登録でき、店別やカテゴリー別にまとめて表示。店内モード、いつもの品の候補、元に戻す機能付き。レシートの価格はAIで読み取り、保存前に確認できます。Cloudflareの無料枠だけで動いています。"
    }
  },

  // ───────────── Hobbies ─────────────
  {
    repo: "Mahjongrenshu",
    cat: "tools",
    glyph: "牌",
    demo: "demos/nanikiru/",
    appLangs: ["es"],
    media: { shots: ["media/nanikiru/hand.jpg", "media/nanikiru/result.jpg", "media/nanikiru/match.jpg", "media/nanikiru/lessons.jpg"] },
    stack: ["Next.js", "TypeScript", "Vitest", "Cloudflare Pages + D1"],
    es: {
      name: "Nanikiru Trainer",
      tagline: "Entrenador de eficiencia para riichi mahjong.",
      body: "Genera manos de 14 fichas y compara tu descarte con el óptimo (mínimo shanten y, a igualdad, máximo ukeire). El motor de shanten es propio, de unas 150 líneas, y está validado contra una librería de referencia en miles de manos aleatorias. Incluye lecciones, repaso de fallos, contrarreloj y partidas contra la máquina."
    },
    en: {
      name: "Nanikiru Trainer",
      tagline: "Tile-efficiency trainer for riichi mahjong.",
      body: "Deals 14-tile hands and checks your discard against the optimal one (lowest shanten, then highest ukeire). The shanten engine is hand-written in about 150 lines and validated against a reference library on thousands of random hands. Includes lessons, mistake review, a timed mode and full games against the computer."
    },
    ja: {
      name: "何切るトレーナー",
      tagline: "リーチ麻雀の牌効率トレーナー。",
      body: "14枚の手牌を配り、選んだ打牌を最適解(向聴数最小、同じなら受け入れ最大)と比較します。向聴数エンジンは約150行の自作で、数千のランダム手牌で参照ライブラリと照合済み。レッスン、間違いの復習、早切り、CPU対戦も搭載。"
    }
  },
  // ───────────── Idiomas ─────────────
  {
    repo: "KanjiRenshuKen",
    private: true,
    cat: "lang",
    glyph: "漢",
    appLangs: ["ja"],
    media: {
      phone: true,
      video: "media/kanken/kanken-{lang}.mp4",
      shots: ["media/kanken/correct.jpg", "media/kanken/wrong.jpg", "media/kanken/home.jpg", "media/kanken/sources.jpg"],
    },
    stack: ["Next.js", "TypeScript", "PWA offline", "FSRS", "pdf.js"],
    es: {
      name: "Kanken Renshū",
      tagline: "Práctica para el examen Kanji Kentei (10級〜2級).",
      body: "PWA mobile-first que funciona sin conexión. Todos los datos salen solo de los PDF oficiales, extraídos con scripts que fallan si alguna comprobación de integridad no pasa. Nada está generado con IA, y un test lo comprueba."
    },
    en: {
      name: "Kanken Renshū",
      tagline: "Study app for the Kanji Kentei exam (levels 10 to 2).",
      body: "Mobile-first offline PWA. All data comes only from the official PDFs, extracted by scripts that fail if any integrity check does not pass. Nothing is AI-generated, and a test enforces it."
    },
    ja: {
      name: "漢検練習",
      tagline: "日本漢字能力検定(10級〜2級)の対策アプリ。",
      body: "オフラインで使えるモバイル向けPWA。データはすべて公式PDFのみから抽出し、整合性チェックに一つでも通らなければスクリプトが止まります。AI生成のデータは一切なく、テストでそれを保証しています。"
    }
  },
  {
    repo: "flick-renshu",
    cat: "lang",
    glyph: "あ",
    demo: "demos/flick/libre/",
    appLangs: ["es"],
    media: { phone: true, shots: ["media/flick/keyboard.jpg"] },
    stack: ["Next.js", "TypeScript", "PWA offline", "IndexedDB"],
    es: {
      name: "Flick Renshū",
      tagline: "Aprender a escribir japonés con フリック入力 en el móvil.",
      body: "PWA mobile-first y offline para practicar el teclado de 12 teclas deslizando. Todo se guarda en el propio móvil, sin servidor ni cuentas."
    },
    en: {
      name: "Flick Renshū",
      tagline: "Learn Japanese flick input on a phone keyboard.",
      body: "Mobile-first offline PWA for practising the 12-key swipe keyboard. Everything is stored on the phone: no server, no accounts."
    },
    ja: {
      name: "フリック練習",
      tagline: "スマホのフリック入力を身につける練習アプリ。",
      body: "12キーのフリック入力を練習するオフライン対応PWA。データはすべて端末内に保存され、サーバーもアカウントも不要です。"
    }
  },

  // ───────────── Anki ─────────────
  {
    repo: "CanvasDrawingAnki",
    cat: "anki",
    glyph: "筆",
    demo: "demos/canvas/?lang={lang}",
    media: {
      video: "media/canvas/canvas-{lang}.mp4",
      shots: ["media/canvas/done-{lang}.jpg", "media/canvas/order-{lang}.jpg"],
    },
    stack: ["Python", "JavaScript", "HTML5 Canvas", "Anki add-on"],
    es: {
      name: "Kanji Drawing Canvas",
      tagline: "Add-on de Anki para escribir kanji y hangul a mano al repasar.",
      body: "Añade un canvas con cuadrícula 田字格 o 米字格 a cualquier tipo de nota. Comprueba la forma, el orden y la dirección de cada trazo, y tiene un modo de práctica guiada. Funciona también en AnkiDroid y AnkiMobile sin instalar nada en el móvil."
    },
    en: {
      name: "Kanji Drawing Canvas",
      tagline: "Anki add-on for handwriting kanji and hangul during reviews.",
      body: "Adds a canvas with a 田字格 or 米字格 grid to any note type. It checks each stroke's shape, order and direction, and has a guided practice mode. Works on AnkiDroid and AnkiMobile with nothing to install on the phone."
    },
    ja: {
      name: "Kanji Drawing Canvas",
      tagline: "復習中に漢字やハングルを手書きできるAnkiアドオン。",
      body: "どのノートタイプにも田字格・米字格付きのキャンバスを追加。一画ごとに形・筆順・方向を判定し、ガイド付き練習モードもあります。AnkiDroidとAnkiMobileでも、スマホ側に何も入れずに動きます。"
    }
  },
  {
    repo: "dictSearchWhileReview",
    cat: "anki",
    glyph: "引",
    stack: ["Python", "Qt6", "Jisho / Wiktionary", "Yomitan"],
    es: {
      name: "Jisho Lookup",
      tagline: "Busca una palabra al repasar y pega la definición en la tarjeta.",
      body: "Seleccionas una palabra, pulsas un atajo y la definición entra en el campo que elijas. Cubre nueve pares de idiomas entre japonés, español, inglés y coreano. Usa Jisho y Wiktionary, con diccionarios Yomitan locales como respaldo sin conexión. También rellena mazos enteros de una vez."
    },
    en: {
      name: "Jisho Lookup",
      tagline: "Look up a word mid-review and paste the definition into the card.",
      body: "Select a word, press a shortcut and the definition lands in the field you choose. It covers nine language pairs across Japanese, Spanish, English and Korean. It uses Jisho and Wiktionary, with local Yomitan dictionaries as an offline fallback. It can also fill whole decks at once."
    },
    ja: {
      name: "Jisho Lookup",
      tagline: "復習中に単語を調べ、定義をカードに貼り付ける。",
      body: "単語を選んでショートカットを押すと、指定したフィールドに定義が入ります。日・西・英・韓の9つの言語ペアに対応。JishoとWiktionaryを使い、オフライン時はローカルのYomitan辞書で補います。デッキ全体の一括入力も可能。"
    }
  },
  {
    repo: "AddAudioToCardOfAnki",
    cat: "anki",
    glyph: "音",
    img: "img/anki-audio.jpg",
    stack: ["Python", "Wiktionary API", "Anki add-on"],
    es: {
      name: "Add Audio to Cards",
      tagline: "Añade a tus tarjetas audio grabado por hablantes nativos.",
      body: "Busca grabaciones reales de Wiktionary y Wikimedia Commons en 12 idiomas y las añade a cada tarjeta del mazo. Sin clave de API y gratis. Si no hay grabación, puede usar TTS como respaldo."
    },
    en: {
      name: "Add Audio to Cards",
      tagline: "Adds native-speaker recordings to your Anki cards.",
      body: "Finds real recordings on Wiktionary and Wikimedia Commons in 12 languages and attaches them to every card in a deck. No API key and free. When no recording exists, it can fall back to TTS."
    },
    ja: {
      name: "Add Audio to Cards",
      tagline: "ネイティブの録音音声をAnkiカードに追加。",
      body: "WiktionaryとWikimedia Commonsから12言語の実際の録音を探し、デッキ内の各カードに追加します。APIキー不要・無料。録音がない場合はTTSで補えます。"
    }
  },

  // ───────────── Vida diaria ─────────────
  {
    repo: "Nefuda",
    cat: "life",
    glyph: "札",
    media: {
      phone: true,
      placeholders: true,
      video: "media/nefuda/nefuda-{lang}.mp4",
      shots: ["media/nefuda/photos-{lang}.jpg", "media/nefuda/series-{lang}.jpg", "media/nefuda/prices-{lang}.jpg", "media/nefuda/alerts-{lang}.jpg"],
    },
    stack: ["React", "Cloudflare Workers", "D1", "R2", "Passkeys", "PWA"],
    es: {
      name: "Nefuda",
      tagline: "Colección y precios de figuras y juegos.",
      body: "Sirve para saber qué tienes y qué no sin buscar en la galería: escaneas el código de barras y avisa si ya lo tienes. Agrupa por series con sus huecos, guarda el histórico de precios y avisa cuando algo baja del precio objetivo. Usa solo APIs oficiales de tiendas, sin scraping. Login con passkeys."
    },
    en: {
      name: "Nefuda",
      tagline: "Collection and price tracker for figures and games.",
      body: "Tells you what you own and what you're missing without digging through your photo gallery: scan a barcode and it warns if you already have it. It groups items by series with their gaps, keeps price history and alerts you when something drops below your target. Official store APIs only, no scraping. Passkey login."
    },
    ja: {
      name: "値札",
      tagline: "フィギュア・ゲームのコレクション&価格トラッカー。",
      body: "持っている物と持っていない物を、写真フォルダを探さずに確認できます。バーコードを読むと所持済みなら知らせてくれます。シリーズごとに抜けを表示し、価格履歴を記録して目標価格を下回ったら通知。ショップ公式APIのみ使用(スクレイピングなし)。パスキーでログイン。"
    }
  },
  {
    repo: "Kajikanri",
    cat: "life",
    glyph: "掃",
    media: {
      phone: true,
      video: "media/kaji/kaji-{lang}.mp4",
      shots: ["media/kaji/today-{lang}.jpg", "media/kaji/tasks-{lang}.jpg", "media/kaji/form-{lang}.jpg", "media/kaji/trash-{lang}.jpg"],
    },
    stack: ["React", "Cloudflare Workers", "D1", "Cron", "Web Push", "Passkeys"],
    es: {
      name: "Kaji Kanri",
      tagline: "Tareas de limpieza de casa por frecuencia, con avisos discretos.",
      body: "«Baño cada 7 días» cuenta desde la última vez que se hizo, no desde un día fijo. Envía como mucho un resumen al día por Web Push y nada si no hay nada pendiente. Sin puntos ni rachas. En español, inglés y japonés, y dentro del plan gratuito de Cloudflare."
    },
    en: {
      name: "Kaji Kanri",
      tagline: "Frequency-based house chores with quiet reminders.",
      body: "“Bathroom every 7 days” counts from the last time it was done, not from a fixed weekday. It sends at most one daily summary by Web Push, and nothing when nothing is due. No points, no streaks. Spanish, English and Japanese, on Cloudflare's free tier."
    },
    ja: {
      name: "家事管理",
      tagline: "頻度ベースの家事リスト。通知は控えめ。",
      body: "「お風呂掃除は7日ごと」を固定の曜日ではなく、前回やった日から数えます。Web Pushの通知は1日1回のまとめまで、やることがなければ何も送りません。ポイントや連続記録はなし。スペイン語・英語・日本語対応、Cloudflare無料枠で動作。"
    }
  },

  {
    repo: "ar-flashcards",
    private: true,
    cat: "lang",
    glyph: "看",
    stack: ["Android", "Java", "Kotlin", "SQLite", "Android Studio"],
    es: {
      name: "Japonés con la cámara (TFG)",
      tagline: "Tarjetas de vocabulario a partir de los carteles que ves por la calle.",
      body: "Mi trabajo de fin de grado. Haces una foto a un texto en japonés de la vida diaria (un cartel, un póster) y la app reconoce el texto, lo traduce y crea tarjetas de repaso con ese vocabulario, usando realidad aumentada. App Android en Java y Kotlin con base de datos SQLite local; la hice sola, de los requisitos a las pruebas."
    },
    en: {
      name: "Japanese through the camera (thesis)",
      tagline: "Vocabulary flashcards from the signs you see on the street.",
      body: "My undergraduate thesis. Take a photo of everyday Japanese text (a sign, a poster) and the app recognises the text, translates it and builds review flashcards from that vocabulary, using augmented reality. Android app in Java and Kotlin with a local SQLite database, built on my own from requirements to testing."
    },
    ja: {
      name: "カメラで学ぶ日本語(卒業制作)",
      tagline: "街で見かける看板から単語カードを作る学習アプリ。",
      body: "大学の卒業制作です。看板やポスターなど身の回りの日本語をスマートフォンのカメラで撮影すると、文字を認識・翻訳し、その語彙から復習用の単語カードを自動生成します(拡張現実を活用)。Java・KotlinによるAndroidアプリで、データはSQLiteに保存。要件定義からテストまで一人で担当しました。"
    }
  },
  {
    repo: "photobook",
    private: true,
    wip: true,
    cat: "life",
    glyph: "贈",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Cloudflare"],
    es: {
      name: "Álbum para regalar",
      tagline: "Álbumes de fotos para regalar recuerdos y dar las gracias.",
      body: "Una web para convertir recuerdos y agradecimientos en un regalo: subes fotos, montas un álbum y lo compartes por enlace con la persona a la que va dirigido. Next.js con Supabase para el login, la base de datos y el almacenamiento de las fotos, desplegado en Cloudflare. Todavía en desarrollo."
    },
    en: {
      name: "Gift photo book",
      tagline: "Photo albums to give memories and say thank you.",
      body: "A web app that turns memories and thank-yous into a gift: upload photos, build an album and share it by link with the person it's for. Next.js with Supabase for sign-in, the database and photo storage, deployed on Cloudflare. Still in development."
    },
    ja: {
      name: "贈るフォトブック",
      tagline: "思い出や感謝の気持ちを形にして贈るフォトアルバム。",
      body: "大切な思い出や感謝の気持ちを贈り物として形にするWebアプリです。写真をアップロードしてアルバムを作り、URLで贈りたい相手に共有できます。Next.jsとSupabase(認証・DB・ストレージ)で開発し、Cloudflareにデプロイ。現在開発中です。"
    }
  },
  // ───────────── Herramientas ─────────────
  {
    repo: "otashuchi",
    private: true,
    cat: "tools",
    glyph: "報",
    media: {
      phone: true,
      video: "media/events/events-{lang}.mp4",
      shots: ["media/events/events-{lang}.jpg", "media/events/tab-keywords-{lang}.jpg", "media/events/tab-sources-{lang}.jpg"],
    },
    stack: ["Cloudflare Workers", "Cron Triggers", "D1", "Workers AI", "Web Push", "iCal"],
    es: {
      name: "Event Alerts",
      tagline: "Agregador de eventos en Tokio: conciertos, pop-ups, cafés colaboración…",
      body: "Revisa fuentes RSS y HTML cada hora, filtra por palabras clave y zona, y clasifica con Workers AI sin salir de la cuota gratuita. Avisa por Web Push y publica un feed de calendario .ics. Se despliega con GitHub Actions solo si pasan los tests."
    },
    en: {
      name: "Event Alerts",
      tagline: "Tokyo event aggregator: concerts, pop-ups, collab cafés…",
      body: "Checks RSS and HTML sources every hour, filters by keyword and area, and classifies with Workers AI while staying inside the free quota. It notifies via Web Push and publishes an .ics calendar feed. GitHub Actions deploys it only when tests pass."
    },
    ja: {
      name: "Event Alerts",
      tagline: "東京のイベント情報アグリゲーター(ライブ・ポップアップ・コラボカフェなど)。",
      body: "RSSとHTMLのソースを毎時チェックし、キーワードと地域で絞り込み、無料枠の範囲内でWorkers AIが分類。Web Pushで通知し、.icsカレンダーも配信します。テストが通った時だけGitHub Actionsでデプロイ。"
    }
  },
  {
    repo: "SpainTabi",
    private: true,
    cat: "tools",
    glyph: "✈",
    media: {
      video: "media/flight/flight-{lang}.mp4",
      shots: ["media/flight/watch-{lang}.jpg", "media/flight/matrix-{lang}.jpg", "media/flight/home-{lang}.jpg", "media/flight/edit-{lang}.jpg"],
    },
    stack: ["Cloudflare Workers", "D1", "Next.js (OpenNext)", "SerpApi", "Web Push"],
    es: {
      name: "Flight Watch",
      tagline: "Vigila precios de vuelos y avisa solo cuando merece la pena.",
      body: "Configuras orígenes, destinos, ventanas de fechas y escalas, y avisa cuando el precio baja de un umbral, marca un mínimo histórico o cae un porcentaje. Reparte un presupuesto mensual de llamadas a la API con reservas atómicas, y busca menos a menudo las fechas que nunca se acercan al umbral. El panel muestra una matriz de precios ida × vuelta."
    },
    en: {
      name: "Flight Watch",
      tagline: "Watches flight prices and alerts only when it matters.",
      body: "You set origins, destinations, date windows and layovers, and it alerts when a price drops below a threshold, hits a new low or falls by a set percentage. It spreads a monthly API budget with atomic reservations, and checks less often the dates that never come close to the threshold. The dashboard shows an outbound × return price matrix."
    },
    ja: {
      name: "Flight Watch",
      tagline: "航空券の価格を監視し、条件を満たした時だけ通知。",
      body: "出発地・目的地・日程・乗り継ぎを設定すると、しきい値を下回った時、最安値を更新した時、一定以上値下がりした時に通知します。月間のAPI予算をアトミックに予約して配分し、しきい値に届かない日程は検索頻度を下げます。管理画面では往路×復路の価格マトリクスを表示。"
    }
  },
  {
    repo: "sight-read-trainer",
    cat: "tools",
    glyph: "♪",
    demo: "demos/sightread/",
    appLangs: ["es"],
    media: { shots: ["media/sightread/lesson.jpg", "media/sightread/course.jpg", "media/sightread/home.jpg"] },
    stack: ["Next.js", "TypeScript", "Web MIDI", "Web Audio", "OpenSheetMusicDisplay"],
    es: {
      name: "Sightread Trainer",
      tagline: "Aprender a leer partituras tocando un teclado MIDI.",
      body: "Abre partituras MusicXML y avanza solo cuando tocas la nota correcta, o con metrónomo y evaluación del ritmo. Tiene un curso por claves que desbloquea notas nuevas según tu precisión y tiempo de reacción, con repetición espaciada por nota."
    },
    en: {
      name: "Sightread Trainer",
      tagline: "Learn to read sheet music by playing a MIDI keyboard.",
      body: "Opens MusicXML scores and advances only when you play the right note, or with a metronome and timing feedback. A clef-by-clef course unlocks new notes based on accuracy and reaction time, with per-note spaced repetition."
    },
    ja: {
      name: "Sightread Trainer",
      tagline: "MIDIキーボードを弾きながら楽譜の読み方を練習。",
      body: "MusicXMLの楽譜を開き、正しい音を弾いた時だけ進むモードと、メトロノーム付きでリズムを評価するモードがあります。音部記号ごとのコースでは、正確さと反応時間に応じて新しい音が解放され、音ごとに間隔反復を行います。"
    }
  },
  {
    repo: "youtubeGroups",
    cat: "tools",
    glyph: "▶",
    stack: ["JavaScript", "Chrome MV3", "RSS"],
    es: {
      name: "YouTube Groups",
      tagline: "Extensión de Chrome para agrupar tus suscripciones de YouTube.",
      body: "Muestra los grupos en la barra lateral de YouTube, con un feed por grupo, estado de «visto», contador de no vistos y soporte para varias cuentas. Sin API ni claves: todo funciona en local con los RSS públicos. Interfaz en inglés, español y japonés."
    },
    en: {
      name: "YouTube Groups",
      tagline: "Chrome extension to organise YouTube subscriptions into groups.",
      body: "Puts groups in YouTube's own sidebar, with a feed per group, watched state, unread counts and multi-account support. No API and no keys: everything runs locally from public RSS feeds. UI in English, Spanish and Japanese."
    },
    ja: {
      name: "YouTube Groups",
      tagline: "YouTubeの登録チャンネルをグループ分けするChrome拡張。",
      body: "YouTubeのサイドバーにグループを表示し、グループ別フィード、視聴済み管理、未視聴数、複数アカウントに対応。APIもキーも使わず、公開RSSだけでローカル動作します。英語・スペイン語・日本語対応。"
    }
  },

  // ───────────── Archivo ─────────────
  {
    repo: "Benkyou-to-renshu",
    cat: "archive",
    stack: ["AWS", "Markdown"],
    es: { name: "Benkyou to Renshū", tagline: "Diario de estudio de AWS en japonés, con tarjetas de Anki." },
    en: { name: "Benkyou to Renshū", tagline: "AWS study journal kept in Japanese, with Anki cards." },
    ja: { name: "勉強と練習", tagline: "日本語で書くAWS学習ジャーナル(Ankiカード付き)。" }
  },
  {
    repo: "ShoppingListReact",
    cat: "archive",
    stack: ["React Native", "Expo"],
    es: { name: "Kaimono List (v1)", tagline: "Primera versión de la lista de la compra, como app móvil nativa." },
    en: { name: "Kaimono List (v1)", tagline: "First version of the shopping list, as a native mobile app." },
    ja: { name: "買い物リスト(初代)", tagline: "買い物リストの初代版。ネイティブアプリとして作成。" }
  },
  {
    repo: "buylist",
    cat: "archive",
    stack: ["Flutter", "Dart"],
    es: { name: "Buylist", tagline: "Mi primer proyecto en Flutter, hecho para que lo usara mi padre." },
    en: { name: "Buylist", tagline: "My first Flutter project, built for my father to use." },
    ja: { name: "Buylist", tagline: "初めてのFlutterプロジェクト。父のために作りました。" }
  },
  {
    repo: "client-server-chat-bot-with-voice",
    cat: "archive",
    stack: ["Python", "Sockets", "Tkinter", "pyttsx3"],
    es: { name: "Chat cliente-servidor", tagline: "Chat por sockets con interfaz Tkinter que lee los mensajes en voz alta." },
    en: { name: "Client-server chat", tagline: "Socket chat with a Tkinter UI that reads messages aloud." },
    ja: { name: "クライアント・サーバーチャット", tagline: "Tkinter画面付きのソケットチャット。メッセージを読み上げます。" }
  },
  {
    repo: "perfume-twitter-bot",
    cat: "archive",
    stack: ["Python", "Tweepy"],
    es: { name: "Perfume bot", tagline: "Bot de Twitter que respondía a menciones." },
    en: { name: "Perfume bot", tagline: "Twitter bot that replied to mentions." },
    ja: { name: "Perfume bot", tagline: "メンションに返信するTwitterボット。" }
  }
];
