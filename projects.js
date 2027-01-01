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
 *   media.note  {es,en,ja} aviso propio de la galería de ese proyecto (opcional)
 *   demoNote  {es,en,ja} qué le falta a la demo en vivo respecto a la app real y por qué (opcional).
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
      note: { es: "La canción es una letra escrita para la demo y, por derechos de autor, el vídeo de YouTube del karaoke está sustituido por una animación.", en: "The song's lyrics were written for the demo and, for copyright reasons, the karaoke's YouTube video is replaced by an animation.", ja: "曲の歌詞はデモ用に書いたもので、著作権に配慮し、カラオケのYouTube動画はアニメーションに置き換えています。" },
      shots: ["media/hangul/home-{lang}.jpg", "media/hangul/typing-{lang}.jpg",
              "media/hangul/review-{lang}.jpg", "media/hangul/grammar-{lang}.jpg", "media/hangul/practice-{lang}.jpg",
              "media/hangul/reading-{lang}.jpg", "media/hangul/analysis-{lang}.jpg", "media/hangul/analysis-missing-{lang}.jpg",
              "media/hangul/analysis-words-{lang}.jpg", "media/hangul/karaoke-{lang}.jpg", "media/hangul/karaoke-word-{lang}.jpg",
              "media/hangul/shadowing-{lang}.jpg", "media/hangul/dictation-{lang}.jpg", "media/hangul/progress-{lang}.jpg"]
    },
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "D1 + Drizzle", "Chrome MV3", "pnpm monorepo"],
    es: {
      name: "Hangul Trainer",
      tagline: "App web para aprender coreano: teclear, leer y gramática.",
      body: "Para quien está aprendiendo coreano. Enseña a escribir con el teclado coreano sin mirar, mide y mejora la velocidad de lectura y prepara el TOPIK (el examen oficial de coreano) con gramática y vocabulario que se repasan justo antes de olvidarlos. Tiene modo karaoke: pegas la letra de una canción y el vídeo de YouTube, y cada línea se resalta al ritmo de la música; si mantienes pulsada una palabra ves qué significa y puedes guardarla para estudiarla. Con el mismo vídeo practicas línea a línea, repitiéndola en voz alta más despacio (shadowing) o escribiendo lo que oyes (dictado), que te señala qué sonidos confundiste. También analiza la letra palabra a palabra: qué porcentaje entiendes, qué palabras te faltan por nivel TOPIK (y las añade al repaso de una vez) y cada frase con su pronunciación y las terminaciones enlazadas a su punto de gramática. Por dentro: un motor propio en TypeScript que compone las sílabas coreanas letra a letra, la web en Cloudflare Workers y una extensión de Chrome. Solo se publica una versión nueva si pasan los tests."
    },
    en: {
      name: "Hangul Trainer",
      tagline: "Web app for learning Korean: typing, reading and grammar.",
      body: "For people learning Korean. It teaches you to touch-type on the Korean keyboard, measures and improves your reading speed, and prepares you for the TOPIK (the official Korean exam) with grammar and vocabulary that come back for review just before you'd forget them. It has a karaoke mode: paste a song's lyrics and its YouTube video, and each line lights up in time with the music; hold a word to see what it means and save it for study. With the same video you practise line by line, repeating it aloud at a slower speed (shadowing) or writing down what you hear (dictation), which shows which sounds you mixed up. It also breaks the lyrics down word by word: how much of it you understand, which words you're missing by TOPIK level (added to your reviews in one go), and every line with its pronunciation and its endings linked to the matching grammar point. Under the hood: a hand-written TypeScript engine that builds Korean syllables letter by letter, a web app on Cloudflare Workers and a Chrome extension. A new version only goes live if the tests pass."
    },
    ja: {
      name: "Hangul Trainer",
      tagline: "韓国語を学ぶためのWebアプリ:タイピング・読解・文法。",
      body: "韓国語の学習者向け。韓国語キーボードのブラインドタッチを覚え、読むスピードを測って伸ばし、TOPIK(韓国語の公式検定)に向けて文法と語彙を学べます。復習は忘れかけた頃に自動で出題されます。カラオケモードでは、歌詞とYouTube動画を登録すると曲に合わせて行がハイライトされ、単語を長押しすると意味を確認して学習用に保存できます。同じ動画で一行ずつ、速度を落として声に出して繰り返す(シャドーイング)か、聞こえたとおりに書き取る(ディクテーション)練習ができ、聞き間違えた音を教えてくれます。歌詞を一語ずつ分析し、理解できる割合、TOPIKレベル別の知らない単語(まとめて復習に追加可能)、各行の発音と文法項目にリンクした語尾を表示します。中身は、ハングルを一字ずつ組み立てる自作のTypeScriptエンジン、Cloudflare Workers上のWebアプリ、Chrome拡張。テストに通った場合だけ新しい版が公開されます。"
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
      tagline: "Diccionario para el móvil que convierte palabras en tarjetas de estudio. Nació para japonés, pero sirve para otros idiomas.",
      body: "Buscas una palabra, ves su significado y con un toque la guardas como tarjeta en Anki, la app de tarjetas de memoria más usada para aprender idiomas. Funciona con cualquier idioma del que tengas un diccionario en formato Yomitan (yo lo uso también para coreano), y en japonés y coreano reconoce las palabras aunque estén conjugadas (食べさせられた → 食べる). Para el japonés muestra además la entonación y el orden de trazos de cada kanji, y deja buscar kanji dibujándolos o eligiendo sus partes. Los diccionarios se importan una vez y quedan guardados en el móvil, así que funciona sin conexión."
    },
    en: {
      name: "Kotodex",
      tagline: "Phone dictionary that turns words into flashcards. Built for Japanese, but works with other languages too.",
      body: "Look up a word, read its meaning and save it in one tap as a card in Anki, the most popular flashcard app for language learning. It works with any language you have a Yomitan-format dictionary for (I also use it for Korean), and for Japanese and Korean it recognises words even when conjugated (食べさせられた → 食べる). For Japanese it also shows pitch accent and each kanji's stroke order, and lets you find kanji by drawing them or picking their parts. Dictionaries are imported once and stay on the phone, so it works offline."
    },
    ja: {
      name: "Kotodex",
      tagline: "調べた単語をそのまま暗記カードにできるスマホ辞書。日本語向けに作ったが、他の言語にも使える。",
      body: "単語を調べて意味を確認し、ワンタップでAnki(語学学習で定番の暗記カードアプリ)のカードにできます。Yomitan形式の辞書があればどの言語でも使え(私は韓国語にも使っています)、日本語と韓国語は活用したままの形でも検索できます(食べさせられた → 食べる)。日本語ではアクセントや漢字の筆順も表示し、漢字は手書きや部首からも探せます。辞書は一度取り込めば端末に保存されるので、オフラインでも使えます。"
    }
  },
  {
    repo: "kakeibo",
    featured: true,
    cat: "life",
    glyph: "帳",
    demo: "demos/kakeibo/?lang={lang}",
    demoNote: { es: "Demo sin servidor: los datos son inventados y se guardan solo en tu navegador. La app real además sincroniza entre dispositivos y comparte los gastos en pareja a través de Supabase; eso aquí está desactivado.", en: "Serverless demo: the data is made up and stays in your browser. The real app also syncs across devices and shares expenses with a partner through Supabase; that part is switched off here.", ja: "サーバーなしのデモです。データは架空で、このブラウザの中だけに保存されます。実際のアプリはSupabaseを使って端末間の同期やパートナーとの共有もできますが、ここでは無効にしています。" },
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
      tagline: "Control de gastos mensual con topes por categoría y previsión de ahorro.",
      body: "Apuntas los gastos del mes, cada categoría tiene un tope y la app calcula cuánto te queda, cuánto ahorrarás si sigues a este ritmo y cómo evolucionas mes a mes (kakeibo es el nombre japonés del libro de cuentas de casa). Para no empezar de cero, importa el historial de movimientos desde el CSV que descargas de tu banco. Los datos se guardan en el navegador, y se pueden sincronizar entre dispositivos si quieres."
    },
    en: {
      name: "Kakeibo",
      tagline: "Monthly expense tracker with category caps and a savings forecast.",
      body: "You log the month's expenses, each category has a cap, and the app works out how much you have left, how much you'll save at this pace and how you're doing month by month (kakeibo is the Japanese name for a household account book). So you don't start from scratch, it imports your transaction history from the CSV file your bank lets you download. Data stays in the browser, with optional sync between devices."
    },
    ja: {
      name: "家計簿",
      tagline: "カテゴリーごとの上限と貯金の見通しがわかる、月ごとの家計簿。",
      body: "その月の支出を記録すると、カテゴリーごとの上限に対してあといくら使えるか、このペースでいくら貯まるか、月ごとの推移がわかります。銀行からダウンロードしたCSVで過去の取引履歴を取り込めるので、ゼロから始める必要はありません。データはブラウザ内に保存され、必要なら端末間で同期できます。"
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
      tagline: "Lista de la compra para compartir en casa, con fotos y precios.",
      body: "Una lista que compartes con quien vive contigo y se usa desde el móvil, en español, inglés o japonés. Cada producto puede llevar una foto (para reconocer la marca en la tienda), el supermercado y el precio. Dentro del súper, el «modo tienda» enseña solo lo de esa tienda en letra grande; lo que compras a menudo se sugiere al escribir; y con una foto del ticket una IA lee los precios para que los revises antes de guardarlos. Funciona entera dentro del plan gratuito de Cloudflare."
    },
    en: {
      name: "Kaimono Risuto",
      tagline: "Shopping list to share at home, with photos and prices.",
      body: "A list you share with the people you live with and use from your phone, in Spanish, English or Japanese. Each item can have a photo (to spot the right brand in the shop), a store and a price. In the shop, “at the store” mode shows only that store's items in large print; things you buy often are suggested as you type; and from a photo of the receipt an AI reads the prices so you can check them before saving. It runs entirely on Cloudflare's free tier."
    },
    ja: {
      name: "買い物リスト",
      tagline: "写真と値段つきの、家族で共有する買い物リスト。",
      body: "一緒に暮らす人と共有し、スマホで使う買い物リスト。日本語・スペイン語・英語に対応。商品ごとに写真(お店で銘柄を見分けるため)、お店、値段を登録できます。お店では「買い物中」モードでその店の分だけを大きく表示し、よく買う物は入力中に候補として出ます。レシートの写真からはAIが値段を読み取り、確認してから保存できます。すべてCloudflareの無料枠で動いています。"
    }
  },

  // ───────────── Hobbies ─────────────
  {
    repo: "Mahjongrenshu",
    cat: "tools",
    glyph: "牌",
    demo: "demos/nanikiru/",
    demoNote: { es: "Demo sin servidor: falta lo que depende de la base de datos, como repasar tus fallos guardados («Repaso», «Mis fallos») y el historial de estadísticas. Problemas, lecciones, partidas y analizador son los de la app completa.", en: "Serverless demo: anything that needs the database is missing, such as reviewing your saved mistakes and the long-term stats history. Problems, lessons, games and the analyzer are the full app.", ja: "サーバーなしのデモです。データベースが必要な機能（保存したミスの復習や成績の履歴など）は使えません。問題・講座・対局・分析は完全版と同じです。" },
    media: {
      video: "media/nanikiru/nanikiru-{lang}.mp4",
      shots: ["media/nanikiru/problem-{lang}.jpg", "media/nanikiru/result-{lang}.jpg", "media/nanikiru/why-{lang}.jpg", "media/nanikiru/lessons-{lang}.jpg", "media/nanikiru/timed-{lang}.jpg", "media/nanikiru/guided-{lang}.jpg", "media/nanikiru/match-{lang}.jpg", "media/nanikiru/analyze-{lang}.jpg"],
    },
    stack: ["Next.js", "TypeScript", "Vitest", "Cloudflare Pages + D1"],
    es: {
      name: "Nanikiru Trainer",
      tagline: "Entrenador para decidir qué ficha descartar en el mahjong japonés.",
      body: "En el mahjong japonés (riichi) cada turno hay que tirar una ficha, y elegir bien es la habilidad más básica. La app te reparte una mano, eliges qué tirar y te dice si era la mejor opción: la que te deja más cerca de ganar y con más fichas que te servirían. El cálculo lo hace un motor propio de unas 150 líneas, comprobado contra una librería de referencia en miles de manos aleatorias. Incluye lecciones, contrarreloj y partidas contra la máquina."
    },
    en: {
      name: "Nanikiru Trainer",
      tagline: "Trainer for choosing which tile to discard in Japanese mahjong.",
      body: "In Japanese (riichi) mahjong you discard a tile every turn, and choosing well is the most basic skill. The app deals you a hand, you pick a discard, and it tells you whether it was the best choice: the one that leaves you closest to a winning hand with the most useful tiles still to draw. The maths runs on a hand-written engine of about 150 lines, checked against a reference library on thousands of random hands. Includes lessons, a timed mode and games against the computer."
    },
    ja: {
      name: "何切るトレーナー",
      tagline: "リーチ麻雀の「何切る」を練習するアプリ。",
      body: "毎巡どの牌を切るかを練習します。手牌が配られ、切る牌を選ぶと、それが最善か(向聴数が最も少なく、同じなら受け入れ枚数が最も多いか)を判定します。判定は約150行の自作エンジンで、数千のランダムな手牌で参照ライブラリと一致することを確認済み。レッスン、早切り、CPU対戦もあります。"
    }
  },
  // ───────────── Idiomas ─────────────
  {
    repo: "yomi-gassen",
    cat: "lang",
    glyph: "読",
    media: {
      video: "media/yomi/yomi-{lang}.mp4",
      shots: ["media/yomi/ronda-{lang}.jpg", "media/yomi/movil-{lang}.jpg", "media/yomi/resultado-{lang}.jpg",
              "media/yomi/repeticion-{lang}.jpg"],
    },
    stack: ["C#", ".NET", "ASP.NET Core", "SignalR", "Blazor WebAssembly", "PostgreSQL", "Docker", "Testcontainers"],
    es: {
      name: "Yomi Gassen",
      tagline: "Juego multijugador en tiempo real: sale una palabra en kanji y gana quien antes escriba su lectura.",
      body: "Se juega en salas con amigos o bots, o en partida rápida contra gente de tu nivel, desde el ordenador (rōmaji) o el móvil (teclado flick). El servidor decide todo, así que no se puede hacer trampa; las partidas se guardan con cada evento para ver repeticiones, y hay clasificaciones por temporada con Glicko-2. Todo en C#, con tests contra un PostgreSQL real y una prueba de carga: 500 jugadores a la vez con respuestas en menos de 2 ms (p95)."
    },
    en: {
      name: "Yomi Gassen",
      tagline: "Real-time multiplayer game: a word appears in kanji and whoever types its reading first wins.",
      body: "Play in rooms with friends or bots, or in quick match against players of your level, on a computer (rōmaji) or a phone (flick keyboard). The server decides everything, so cheating isn't possible; every game is saved event by event for replays, and seasonal rankings use Glicko-2. All in C#, tested against a real PostgreSQL, with a load test: 500 players at once with responses under 2 ms (p95)."
    },
    ja: {
      name: "読み合戦",
      tagline: "リアルタイム対戦ゲーム。漢字の単語が出たら、いちばん早く読みを入力した人の勝ち。",
      body: "友達やボットと部屋で遊ぶほか、同じくらいの実力の相手とクイックマッチもできます。PCではローマ字、スマホではフリック入力。判定はすべてサーバー側なので不正はできず、対局はイベント単位で保存してリプレイを見られます。シーズンごとのランキングはGlicko-2。すべてC#で書き、本物のPostgreSQLを使ったテストと負荷試験(同時500人でp95の応答2ms未満)を行っています。"
    }
  },
  {
    repo: "KanjiRenshuKen",
    private: true,
    cat: "lang",
    glyph: "漢",
    appLangs: ["ja"],
    media: {
      phone: true,
      video: "media/kanken/kanken-{lang}.mp4",
      shots: ["media/kanken/home-{lang}.jpg", "media/kanken/correct-{lang}.jpg", "media/kanken/game-play-{lang}.jpg",
              "media/kanken/game-result-{lang}.jpg", "media/kanken/write-{lang}.jpg", "media/kanken/judged-{lang}.jpg",
              "media/kanken/wrong-{lang}.jpg", "media/kanken/kanji-{lang}.jpg", "media/kanken/yoji-{lang}.jpg",
              "media/kanken/sources-{lang}.jpg"],
    },
    stack: ["Next.js", "TypeScript", "PWA offline", "FSRS", "pdf.js"],
    es: {
      name: "Kanken Renshū",
      tagline: "Práctica para el Kanji Kentei, el examen japonés de kanji (niveles 10 a 2).",
      body: "El Kanji Kentei es un examen oficial de Japón que certifica el dominio de los kanji, con niveles del 10 (el más fácil) al 1. Esta app para el móvil sirve para practicar del 10 al 2 y funciona sin conexión. Todas las preguntas salen solo de los PDF oficiales, extraídas con scripts que se detienen si algún dato no cuadra. Nada está generado con IA, y un test lo comprueba. Incluye 早読み, un juego contra reloj en el que escribes la lectura en kana o rōmaji, por nivel del Kanken o del JLPT."
    },
    en: {
      name: "Kanken Renshū",
      tagline: "Practice app for the Kanji Kentei, Japan's kanji exam (levels 10 to 2).",
      body: "The Kanji Kentei is an official Japanese exam that certifies kanji knowledge, with levels from 10 (easiest) to 1. This phone app lets you practise levels 10 to 2 and works offline. Every question comes only from the official PDFs, extracted by scripts that stop if any check fails. Nothing is AI-generated, and a test enforces it. It includes 早読み, a timed game where you type the reading in kana or rōmaji, by Kanken or JLPT level."
    },
    ja: {
      name: "漢検練習",
      tagline: "日本漢字能力検定(10級〜2級)の対策アプリ。",
      body: "オフラインで使えるスマホ向けの漢検対策アプリです。問題データはすべて公式PDFのみから抽出し、整合性チェックに一つでも通らなければスクリプトが止まります。AI生成のデータは一切なく、テストでそれを保証しています。漢検またはJLPTのレベル別に、かなやローマ字で読みを入力するタイムアタック「早読み」も入っています。"
    }
  },
  {
    repo: "flick-renshu",
    cat: "lang",
    glyph: "あ",
    demo: "demos/flick/?lang={lang}",
    demoNote: { es: "Es la app tal cual: no necesita servidor. Está pensada para el móvil; en el ordenador se desliza arrastrando con el ratón.", en: "This is the app as it is: it doesn't need a server. It's designed for phones; on a computer, flick by dragging with the mouse.", ja: "サーバー不要のアプリをそのまま公開しています。スマホ向けですが、パソコンではマウスのドラッグでフリックできます。" },
    media: {
      phone: true, video: "media/flick/flick-{lang}.mp4",
      shots: ["media/flick/home-{lang}.jpg", "media/flick/lessons-{lang}.jpg", "media/flick/lessons2-{lang}.jpg", "media/flick/session-{lang}.jpg", "media/flick/summary-{lang}.jpg", "media/flick/textpractice-{lang}.jpg", "media/flick/karaoke-{lang}.jpg", "media/flick/progress-{lang}.jpg", "media/flick/heatmap-{lang}.jpg", "media/flick/libre-{lang}.jpg"],
    },
    stack: ["Next.js", "TypeScript", "PWA offline", "IndexedDB"],
    es: {
      name: "Flick Renshū",
      tagline: "Aprender a escribir en japonés con el teclado del móvil.",
      body: "En Japón se escribe en el móvil con un teclado de 12 teclas: cada tecla agrupa varias sílabas y se elige una deslizando el dedo hacia un lado (フリック入力, «entrada por deslizamiento»). Esta app lo enseña con lecciones fila a fila que repiten más lo que más fallas, palabras y frases reales, y tus propios textos o letras de canciones (también en modo karaoke con un vídeo de YouTube). Muestra tu velocidad y un mapa de los gestos que más te cuestan. Funciona sin conexión y todo se guarda en el propio móvil, sin servidor ni cuentas."
    },
    en: {
      name: "Flick Renshū",
      tagline: "Learn to type Japanese on a phone keyboard.",
      body: "In Japan people type on their phones with a 12-key keyboard: each key holds several syllables and you pick one by swiping in a direction (フリック入力, “flick input”). The app teaches it with row-by-row lessons that repeat what you miss most, real words and phrases, and your own texts or song lyrics (also as karaoke with a YouTube video). It shows your speed and a map of the gestures you struggle with. It works offline and everything is stored on the phone: no server, no accounts."
    },
    ja: {
      name: "フリック練習",
      tagline: "スマホのフリック入力を身につける練習アプリ。",
      body: "12キーのキーボードで、指を滑らせて文字を選ぶフリック入力を練習できます。行ごとのレッスン(苦手な文字ほど多く出題)、実際の単語やフレーズ、自分で貼った文章や歌詞(YouTube動画に合わせたカラオケモードも)で練習し、入力速度と苦手なジェスチャーのヒートマップを確認できます。オフラインで動き、データはすべて端末内に保存。サーバーもアカウントも不要です。"
    }
  },

  // ───────────── Anki ─────────────
  {
    repo: "CanvasDrawingAnki",
    cat: "anki",
    glyph: "筆",
    demo: "demos/canvas/?lang={lang}",
    demoNote: { es: "Es el mismo script de la tarjeta del add-on, pero fuera de Anki: en el add-on real aparece en tus propias tarjetas, con tus mazos, el repaso espaciado de Anki y su configuración.", en: "It's the same card script as the add-on, but outside Anki: the real add-on runs on your own cards, with your decks, Anki's spaced repetition and its settings.", ja: "アドオンと同じカード用スクリプトをAnkiの外で動かしています。実際のアドオンは自分のカード上で、デッキやAnkiの間隔反復、設定と一緒に使えます。" },
    media: {
      video: "media/canvas/canvas-{lang}.mp4",
      shots: ["media/canvas/card-{lang}.jpg", "media/canvas/done-{lang}.jpg", "media/canvas/order-{lang}.jpg", "media/canvas/grid-{lang}.jpg", "media/canvas/check-{lang}.jpg"],
    },
    stack: ["Python", "JavaScript", "HTML5 Canvas", "Anki add-on"],
    es: {
      name: "Kanji Drawing Canvas",
      tagline: "Complemento de Anki para practicar la escritura a mano de kanji y hangul.",
      body: "Anki es una app de tarjetas de memoria muy usada para estudiar idiomas. Este complemento añade a las tarjetas un recuadro con cuadrícula de caligrafía donde escribir con el dedo o el ratón, y corrige la forma, el orden y la dirección de cada trazo. Tiene un modo guiado para aprender caracteres nuevos y funciona también en el móvil (AnkiDroid y AnkiMobile) sin instalar nada más."
    },
    en: {
      name: "Kanji Drawing Canvas",
      tagline: "Anki add-on for practising handwritten kanji and hangul.",
      body: "Anki is a flashcard app widely used for language learning. This add-on gives your cards a box with a calligraphy grid to write in with your finger or mouse, and checks each stroke's shape, order and direction. It has a guided mode for learning new characters and also works on phones (AnkiDroid and AnkiMobile) with nothing extra to install."
    },
    ja: {
      name: "Kanji Drawing Canvas",
      tagline: "Ankiで漢字やハングルを手書き練習できるアドオン。",
      body: "暗記カードアプリAnkiのカードに、田字格・米字格つきの手書き欄を追加します。一画ごとに形・筆順・書く方向を判定し、新しい字を覚えるためのガイド付き練習モードもあります。スマホ(AnkiDroid・AnkiMobile)でも追加のインストールなしで動きます。"
    }
  },
  {
    repo: "dictSearchWhileReview",
    cat: "anki",
    glyph: "引",
    stack: ["Python", "Qt6", "Jisho / Wiktionary", "Yomitan"],
    es: {
      name: "Jisho Lookup",
      tagline: "Complemento de Anki que busca una palabra y pega su definición en la tarjeta.",
      body: "Mientras repasas tarjetas en Anki, seleccionas una palabra, pulsas un atajo y su definición se añade al campo de la tarjeta que elijas. Funciona entre japonés, español, inglés y coreano (nueve combinaciones), con los diccionarios en línea Jisho y Wiktionary y, sin conexión, con diccionarios descargados en el ordenador. También puede completar un mazo entero de una vez."
    },
    en: {
      name: "Jisho Lookup",
      tagline: "Anki add-on that looks up a word and pastes its definition into the card.",
      body: "While reviewing in Anki, select a word, press a shortcut and its definition goes into the card field you choose. It works between Japanese, Spanish, English and Korean (nine combinations), using the online dictionaries Jisho and Wiktionary and, offline, dictionaries downloaded to your computer. It can also fill a whole deck at once."
    },
    ja: {
      name: "Jisho Lookup",
      tagline: "復習中に単語を調べて、意味をカードに貼り付けるAnkiアドオン。",
      body: "Ankiで復習中に単語を選んでショートカットを押すと、指定したフィールドにその意味が入ります。日本語・スペイン語・英語・韓国語の間の9通りの組み合わせに対応。オンラインではJishoとWiktionary、オフラインではパソコンに入れた辞書を使います。デッキ全体をまとめて埋めることもできます。"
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
      tagline: "Complemento de Anki que añade la pronunciación grabada por nativos a tus tarjetas.",
      body: "Busca grabaciones reales de hablantes nativos en Wiktionary y Wikimedia Commons, en 12 idiomas, y las añade a cada tarjeta del mazo para que oigas cómo se pronuncia cada palabra. Es gratis y no necesita claves de ningún servicio. Si una palabra no tiene grabación, puede usar una voz sintética."
    },
    en: {
      name: "Add Audio to Cards",
      tagline: "Anki add-on that adds native-speaker pronunciation to your cards.",
      body: "It finds real recordings by native speakers on Wiktionary and Wikimedia Commons, in 12 languages, and attaches them to every card in a deck so you can hear how each word sounds. It's free and needs no keys for any service. When a word has no recording, it can fall back to a synthetic voice."
    },
    ja: {
      name: "Add Audio to Cards",
      tagline: "ネイティブが録音した発音をカードに追加するAnkiアドオン。",
      body: "WiktionaryとWikimedia Commonsから12言語のネイティブ話者による実際の録音を探し、デッキの各カードに追加します。単語ごとの発音を耳で確認できます。無料で、どのサービスのAPIキーも不要。録音がない単語は合成音声で補えます。"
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
      shots: ["media/nefuda/list-{lang}.jpg", "media/nefuda/search-{lang}.jpg", "media/nefuda/photos-{lang}.jpg",
              "media/nefuda/series-{lang}.jpg", "media/nefuda/scan-{lang}.jpg", "media/nefuda/item-{lang}.jpg",
              "media/nefuda/prices-{lang}.jpg", "media/nefuda/alerts-{lang}.jpg"],
    },
    stack: ["React", "Cloudflare Workers", "D1", "R2", "Passkeys", "PWA"],
    es: {
      name: "Nefuda",
      tagline: "Para coleccionistas de figuras y juegos: qué tienes, qué te falta y cuándo baja de precio.",
      body: "Pensada para no comprar dos veces lo mismo: en la tienda escaneas el código de barras y te dice al momento si ya lo tienes. Agrupa la colección por series y enseña qué te falta de cada una, guarda cómo ha cambiado el precio y avisa cuando algo baja del precio que quieres pagar. Los precios salen solo de APIs oficiales de las tiendas (sin scraping) y se entra con passkey, sin contraseña."
    },
    en: {
      name: "Nefuda",
      tagline: "For collectors of figures and games: what you have, what's missing and when prices drop.",
      body: "Built so you never buy the same thing twice: scan a barcode in the shop and it tells you right away if you already own it. It groups your collection by series and shows what's missing from each, keeps a price history and alerts you when something drops below the price you want to pay. Prices come only from official store APIs (no scraping), and sign-in uses passkeys, with no password."
    },
    ja: {
      name: "値札",
      tagline: "フィギュアやゲームのコレクターのための、所持品・抜け・値下がりがわかるアプリ。",
      body: "同じ物を二度買わないためのアプリ。お店でバーコードを読み取ると、もう持っているかどうかがすぐにわかります。シリーズごとにまとめて足りない物を表示し、価格の推移を記録して、目標価格を下回ったら通知します。価格は店舗の公式APIのみから取得(スクレイピングなし)、ログインはパスワード不要のパスキーです。"
    }
  },
  {
    repo: "Kajikanri",
    cat: "life",
    glyph: "掃",
    media: {
      phone: true,
      video: "media/kaji/kaji-{lang}.mp4",
      shots: ["media/kaji/today-{lang}.jpg", "media/kaji/quick-{lang}.jpg", "media/kaji/done-{lang}.jpg",
              "media/kaji/form-{lang}.jpg", "media/kaji/tasks-{lang}.jpg", "media/kaji/trash-{lang}.jpg",
              "media/kaji/settings-{lang}.jpg"],
    },
    stack: ["React", "Cloudflare Workers", "D1", "Cron", "Web Push", "Passkeys"],
    es: {
      name: "Kaji Kanri",
      tagline: "Tareas de casa según cada cuánto toca hacerlas, con avisos que no agobian.",
      body: "Cada tarea tiene una frecuencia («el baño, cada 7 días») que se cuenta desde la última vez que se hizo, no desde un día fijo del calendario: si un día se te pasa, no se te acumulan tareas atrasadas. Como mucho manda un aviso al día al móvil, y ninguno si no hay nada pendiente. Sin puntos ni rachas. En español, inglés y japonés, dentro del plan gratuito de Cloudflare."
    },
    en: {
      name: "Kaji Kanri",
      tagline: "House chores tracked by how often they need doing, with reminders that don't nag.",
      body: "Each chore has a frequency (“bathroom every 7 days”) counted from the last time it was done, not from a fixed calendar day, so missing a day doesn't pile up overdue tasks. It sends at most one reminder a day to your phone, and none when nothing is due. No points, no streaks. In Spanish, English and Japanese, on Cloudflare's free tier."
    },
    ja: {
      name: "家事管理",
      tagline: "家事を「何日ごと」で管理し、しつこくない通知で知らせるアプリ。",
      body: "家事ごとに頻度(「お風呂掃除は7日ごと」)を設定し、決まった曜日ではなく前回やった日から数えます。一度忘れても、遅れた分がたまっていくことはありません。スマホへの通知は1日に多くても1回、やることがなければ送りません。ポイントや連続記録はなし。日本語・スペイン語・英語対応で、Cloudflareの無料枠内で動いています。"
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
    repo: "SpotiYoutubePlaylist",
    private: true,
    cat: "tools",
    glyph: "♪",
    appLangs: ["es"],
    media: {
      video: "media/playlist/playlist-{lang}.mp4",
      shots: ["media/playlist/pasar-{lang}.jpg", "media/playlist/conectar-{lang}.jpg",
              "media/playlist/youtube-a-spotify-{lang}.jpg", "media/playlist/texto-{lang}.jpg",
              "media/playlist/limite-{lang}.jpg", "media/playlist/terminar-{lang}.jpg"],
      note: {
        es: "Grabado con las cuentas de Spotify y YouTube simuladas y canciones inventadas.",
        en: "Recorded with simulated Spotify and YouTube accounts and made-up songs.",
        ja: "SpotifyとYouTubeのアカウントは模擬、曲名は架空のものを使って録画しています。"
      }
    },
    stack: ["Python", "CustomTkinter", "Spotify Web API", "YouTube Data API", "ytmusicapi", "OAuth 2.0", "PyInstaller", "GitHub Actions"],
    es: {
      name: "Playlist Converter",
      tagline: "App de escritorio que pasa playlists de Spotify a YouTube y al revés, o las crea desde una lista de texto.",
      body: "Inicias sesión en las dos cuentas desde el navegador y eliges una playlist: la app busca cada canción en el otro servicio y puntúa cada resultado por título, artista y duración, limpiando «Official MV», «feat.» y similares. Las coincidencias dudosas se señalan y se añaden solo si quieres, y cada conversión deja un informe en CSV. También muestra cualquier playlist como texto (Artista - Canción) para copiarla o guardarla, y crea playlists a partir de una lista escrita. Si YouTube llega a su límite diario, guarda lo que falta para terminarlo otro día. Las sesiones se guardan en el almacén seguro del sistema, y GitHub Actions compila los instaladores de Windows y Mac."
    },
    en: {
      name: "Playlist Converter",
      tagline: "Desktop app that moves playlists from Spotify to YouTube and back, or builds them from a text list.",
      body: "You sign in to both accounts in the browser and pick a playlist: the app looks up each song on the other service and scores every result by title, artist and duration, stripping things like “Official MV” and “feat.”. Doubtful matches are flagged and only added if you want them, and every conversion leaves a CSV report. It can also show any playlist as plain text (Artist - Song) to copy or save, and build a playlist from a typed list. If YouTube hits its daily limit, it saves what is left so you can finish another day. Sessions are kept in the operating system's secure store, and GitHub Actions builds the Windows and Mac installers."
    },
    ja: {
      name: "Playlist Converter",
      tagline: "SpotifyとYouTubeの間でプレイリストを移したり、テキストの曲リストから作ったりできるデスクトップアプリ。",
      body: "ブラウザで両方のアカウントにログインしてプレイリストを選ぶと、各曲をもう一方のサービスで検索し、タイトル・アーティスト・再生時間で候補を採点します（「Official MV」や「feat.」などは除いて比較）。自信のない一致は印を付け、希望した場合だけ追加します。変換のたびにCSVのレポートを残します。どのプレイリストも「アーティスト - 曲名」のテキストとして表示でき、コピーや保存も可能。書いたリストからプレイリストを作ることもできます。YouTubeの1日の上限に達した場合は残りを保存し、後日続きから追加できます。ログイン情報はOSの安全な保管場所に保存し、WindowsとMacのインストーラーはGitHub Actionsでビルドしています。"
    }
  },
  {
    repo: "otashuchi",
    private: true,
    cat: "tools",
    glyph: "報",
    media: {
      phone: true,
      video: "media/events/events-{lang}.mp4",
      shots: ["media/events/events-{lang}.jpg", "media/events/tickets-{lang}.jpg", "media/events/tickets-draft-{lang}.jpg",
              "media/events/topic-{lang}.jpg", "media/events/saved-{lang}.jpg",
              "media/events/keywords-{lang}.jpg", "media/events/sources-{lang}.jpg", "media/events/settings-{lang}.jpg",
              "media/events/dark-{lang}.jpg"],
    },
    stack: ["Cloudflare Workers", "Cron Triggers", "D1", "Workers AI", "Web Push", "Discord", "iCal"],
    es: {
      name: "Event Alerts",
      tagline: "Avisos de los eventos de Tokio que te interesan: conciertos, tiendas temporales, cafés temáticos…",
      body: "Cada hora revisa webs y noticias de eventos, se queda con los que coinciden con tus palabras clave y tu zona, y una IA los clasifica sin salir de la cuota gratuita. Te avisa con una notificación en el móvil y genera un calendario al que puedes suscribirte. También sigue los plazos de las entradas (sorteos del club de fans, venta general…): la IA los saca de la web del evento, tú los confirmas y te recuerda cuándo abre, cuándo cierra, el resultado y el pago. Solo se publica una versión nueva si pasan los tests (GitHub Actions)."
    },
    en: {
      name: "Event Alerts",
      tagline: "Alerts for the Tokyo events you care about: concerts, pop-up shops, themed cafés…",
      body: "Every hour it checks event websites and news, keeps the ones matching your keywords and area, and an AI classifies them without leaving the free quota. It notifies you on your phone and publishes a calendar you can subscribe to. It also tracks ticket deadlines (fan-club lotteries, general sale…): the AI pulls them from the event page, you confirm them, and it reminds you when entries open and close, results day and the payment deadline. A new version only goes live if the tests pass (GitHub Actions)."
    },
    ja: {
      name: "Event Alerts",
      tagline: "東京のライブ、ポップアップストア、コラボカフェなど、気になるイベントを知らせるアプリ。",
      body: "1時間ごとにイベント情報のサイトやニュースを確認し、登録したキーワードとエリアに合うものを残して、無料枠の範囲内でAIが分類します。スマホに通知し、購読できるカレンダーも配信します。チケットの締切(FC先行・一般発売など)も管理でき、AIがイベントページから日程を読み取り、確認したものについて受付開始・締切・当落発表・入金期限を知らせます。テストが通った時だけGitHub Actionsで公開されます。"
    }
  },
  {
    repo: "SpainTabi",
    private: true,
    cat: "tools",
    glyph: "✈",
    media: {
      video: "media/flight/flight-{lang}.mp4",
      shots: ["media/flight/home-{lang}.jpg", "media/flight/watch-{lang}.jpg", "media/flight/matrix-{lang}.jpg",
              "media/flight/chart-{lang}.jpg", "media/flight/details-{lang}.jpg", "media/flight/edit-{lang}.jpg",
              "media/flight/new-{lang}.jpg", "media/flight/run-{lang}.jpg"],
    },
    stack: ["Cloudflare Workers", "D1", "Next.js (OpenNext)", "SerpApi", "Web Push"],
    es: {
      name: "Flight Watch",
      tagline: "Vigila precios de vuelos y avisa solo cuando de verdad bajan.",
      body: "Le dices desde dónde y adónde quieres volar, en qué fechas y con cuántas escalas, y te avisa cuando el precio baja de lo que quieres pagar, marca el mínimo visto o cae un porcentaje. La API de vuelos tiene un límite de consultas al mes, así que la app las reparte sin pasarse nunca y consulta menos las fechas que nunca se acercan al precio buscado. Un panel muestra una tabla de precios por día de ida y de vuelta."
    },
    en: {
      name: "Flight Watch",
      tagline: "Watches flight prices and alerts you only when they really drop.",
      body: "Tell it where you want to fly from and to, on which dates and with how many stops, and it alerts you when the price drops below what you want to pay, hits a new low or falls by a set percentage. The flight API has a monthly query limit, so the app spreads its queries without ever going over and checks less often the dates that never come close to your target. A dashboard shows a price table by outbound and return day."
    },
    ja: {
      name: "Flight Watch",
      tagline: "航空券の価格を見張り、本当に下がった時だけ知らせるアプリ。",
      body: "出発地・目的地・日程・乗り継ぎ回数を設定すると、価格が希望額を下回った時、過去最安値を更新した時、一定の割合下がった時に通知します。フライトAPIには月ごとの検索回数の上限があるため、決して超えないように配分し、希望額に届きそうにない日程は検索の頻度を下げます。ダッシュボードには往路×復路の価格表を表示します。"
    }
  },
  {
    repo: "sight-read-trainer",
    cat: "tools",
    glyph: "♪",
    demo: "demos/sightread/",
    demoNote: { es: "Solo falta la reproducción con Spotify, que necesita una cuenta Premium y registrar la web en Spotify. Sin teclado MIDI puedes tocar con el teclado en pantalla; si tienes uno, también funciona en Chrome o Edge.", en: "Only Spotify playback is missing: it needs a Premium account and the site registered with Spotify. Without a MIDI keyboard you can play on the on-screen keyboard; if you have one, it works in Chrome or Edge too.", ja: "Spotifyでの再生だけは使えません（Premiumアカウントとサイトの登録が必要なため）。MIDIキーボードがなくても画面の鍵盤で弾けます。お持ちならChromeやEdgeでそのまま使えます。" },
    media: {
      video: "media/sightread/sightread-{lang}.mp4",
      shots: ["media/sightread/home-{lang}.jpg", "media/sightread/course-{lang}.jpg", "media/sightread/lesson-{lang}.jpg", "media/sightread/result-{lang}.jpg", "media/sightread/bass-{lang}.jpg", "media/sightread/library-{lang}.jpg", "media/sightread/piece-{lang}.jpg", "media/sightread/stats-{lang}.jpg"],
    },
    stack: ["Next.js", "TypeScript", "Web MIDI", "Web Audio", "OpenSheetMusicDisplay"],
    es: {
      name: "Sightread Trainer",
      tagline: "Aprender a leer partituras tocando un teclado conectado al ordenador.",
      body: "Conectas un teclado electrónico (MIDI) al ordenador, la app muestra una partitura y solo avanza cuando tocas la nota correcta; también puede ir con metrónomo y evaluar el ritmo. Tiene un curso que empieza con pocas notas y añade otras nuevas a medida que aciertas y respondes rápido, y te pregunta más las notas que más te cuestan. Abre partituras en formato MusicXML."
    },
    en: {
      name: "Sightread Trainer",
      tagline: "Learn to read sheet music by playing a keyboard connected to your computer.",
      body: "Connect an electronic keyboard (MIDI) to your computer: the app shows a score and only moves on when you play the right note, or runs with a metronome and scores your timing. A course starts with a few notes and adds new ones as you get them right and answer quickly, and asks more often about the notes you struggle with. It opens scores in MusicXML format."
    },
    ja: {
      name: "Sightread Trainer",
      tagline: "パソコンにつないだキーボードを弾きながら、楽譜の読み方を覚えるアプリ。",
      body: "電子キーボード(MIDI)をパソコンにつなぐと、表示された楽譜の正しい音を弾いた時だけ先に進みます。メトロノームに合わせてリズムを評価するモードもあります。少ない音から始めて、正確さと反応の速さに応じて新しい音が増えていくコースがあり、苦手な音ほど多く出題されます。MusicXML形式の楽譜を開けます。"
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
