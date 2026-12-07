const LANG_TAG = (document.documentElement.lang || 'en').toLowerCase();
const LANG = LANG_TAG.split('-')[0];
const I18N = {
  "ja": {
    "Copied!": "コピーしました！",
    "Copy failed": "コピーに失敗しました",
    "Copy": "コピー",
    "Search package lists, authors, packages…": "パッケージリスト、作者、パッケージを検索…",
    "Search packages, authors, tags…": "パッケージ、作者、タグを検索…",
    "All packages": "すべてのパッケージ",
    "Built-in": "内蔵",
    "Official": "公式",
    "Community": "コミュニティ",
    "All categories": "すべてのカテゴリ",
    "Server": "サーバー",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Basis Server にもインストールされます。サーバーコードはサーバービルドにコンパイルされます",
    "by {author}": "作者: {author}",
    "License": "ライセンス",
    "Install": "インストール",
    "{n} package": "{n} 件のパッケージ",
    "{n} packages": "{n} 件のパッケージ",
    "No packages found": "パッケージが見つかりません",
    "Try a different search or filter.": "別のキーワードやフィルターをお試しください。",
    "In the Basis Package Manager": "Basis Package Manager を使う",
    "Open {menu} and paste:": "{menu} を開き、次を貼り付けます:",
    "Or add to {file}": "または {file} に追加",
    "{n} stars": "スター {n}",
    "{n} forks": "フォーク {n}",
    "License (SPDX)": "ライセンス (SPDX)",
    "License {v}": "ライセンス {v}",
    "The Basis version this package was built and tested against": "このパッケージのビルドとテストに使われた Basis のバージョン",
    "Built for Basis {v}": "対応 Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "インストールすると、サーバーコードも Basis Server のビルドに追加されます",
    "Includes {name} code": "{name} のコードを含む",
    "Updated {v}": "更新日 {v}",
    "How to install": "インストール方法",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Basis Package Manager アプリを開き、このパッケージを現在のプロジェクトに追加します。アプリのインストールが必要です。",
    "Install in the Basis Package Manager": "Basis Package Manager でインストール",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "デスクトップアプリが必要です。手動で行う場合は、次のいずれかを使ってください:",
    "View on {host}": "{host} で見る",
    "Repository": "リポジトリ",
    "Website": "ウェブサイト",
    "Donate": "寄付する",
    "Dependencies": "依存関係",
    "Loading dependencies…": "依存関係を読み込み中…",
    "{n} pkg": "{n} 件",
    "{n} pkgs": "{n} 件",
    "Preset": "プリセット",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "bpm-manifest.json があるプロジェクトはこのリストをプリセットとして取り込み、リストの変更に追従し続けます",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "bpm-manifest.json があるプロジェクトはこれをプリセットとして取り込み、変更に追従し続けます。",
    "{n} package list": "{n} 件のパッケージリスト",
    "{n} package lists": "{n} 件のパッケージリスト",
    "No package lists yet": "パッケージリストはまだありません",
    "Build one from the Basis Package Manager and submit it.": "Basis Package Manager で作成して投稿してください。",
    "unknown": "不明",
    "Install this package list": "このパッケージリストをインストール",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "オン: 先に新しい Basis をクローンします。オフ: 既存のプロジェクトにこれらのパッケージを追加します。",
    "Clone a fresh Basis": "新しい Basis をクローン",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "新しい Basis ({branch}) をクローンして Unity で開き、次の手順でインストールします:",
    "Clone a fresh Basis and open it in Unity, then install:": "新しい Basis をクローンして Unity で開き、次の手順でインストールします:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Basis Package Manager を開き、選んだプロジェクトにすべてのパッケージを追加します。",
    "Install package list in the app": "アプリでパッケージリストをインストール",
    "No app yet? {link}.": "アプリをまだお持ちでない場合は{link}。",
    "Get it": "こちらから入手",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "その後、クローンした Basis に {n} 件のパッケージを追加します。アプリでそのプロジェクトを選んでください。",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "その後、クローンした Basis に {n} 件のパッケージをすべて追加します。アプリでそのプロジェクトを選んでください。",
    "Adds all {n} package to a project you already have.": "既存のプロジェクトに {n} 件のパッケージを追加します。",
    "Adds all {n} packages to a project you already have.": "既存のプロジェクトに {n} 件のパッケージをすべて追加します。",
    "Submit a package": "パッケージを投稿",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "ステップ 1/2: パッケージの Git URL (UPM) またはリポジトリ URL を貼り付けてください。次に package.json を読み込みます。",
    "Git URL (UPM)": "Git URL (UPM)",
    "Repository URL": "リポジトリ URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  または  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "少なくとも 1 つ入力してください。そこから <code>package.json</code> を読み込み、ID、名前、バージョンなどを自動で入力します。",
    "Enter a Git URL or repository URL to continue.": "続けるには Git URL またはリポジトリ URL を入力してください。",
    "Reading package.json…": "package.json を読み込み中…",
    "Next →": "次へ →",
    "Step 2 of 2 — check the details, then submit.": "ステップ 2/2: 内容を確認してから投稿してください。",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ package.json から入力しました。おかしな点があれば修正してください。",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "その URL から package.json を読み込めませんでした。詳細を手動で入力してください。",
    "Package id *": "パッケージ ID *",
    "Display name *": "表示名 *",
    "My Package": "マイパッケージ",
    "Description": "説明",
    "What does it do?": "どんなことができますか？",
    "Author": "作者",
    "Your name": "あなたの名前",
    "Category": "カテゴリ",
    "Source (auto)": "ソース (自動)",
    "under github.com/BasisVR": "github.com/BasisVR 配下",
    "hosted elsewhere": "外部でホスト",
    "Version": "バージョン",
    "Git URL (UPM) *": "Git URL (UPM) *",
    "Tags (comma-separated)": "タグ (カンマ区切り)",
    "Built against Basis version": "対応する Basis のバージョン",
    "main   or   1.2.0": "main   または   1.2.0",
    "Unity version": "Unity のバージョン",
    "SPDX identifier — e.g. MIT": "SPDX 識別子 (例: MIT)",
    "Website / link": "ウェブサイト / リンク",
    "optional — homepage, docs, or a showcase video": "任意: ホームページ、ドキュメント、紹介動画など",
    "Includes Basis Server code": "Basis Server のコードを含む",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Basis Server にもコンパイルされます。対象は package.json の basisServer セクション、Basis のネットワークアセンブリへの .asmref、または Server~ フォルダーです。",
    "Discord invite": "Discord 招待リンク",
    "optional": "任意",
    "Donation link": "寄付リンク",
    "from package.json — recorded automatically": "package.json から自動で記録",
    "Package image": "パッケージ画像",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "正方形のアイコンを<b>自分のリポジトリ</b>に置いて指定してください。リポジトリ基準のパス (例: <code>icon.png</code>) か、完全な raw URL を使えます。PNG または WebP、256×256 以上。指定がない場合は {icon} の絵文字が使われます。",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   または   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "自分のリポジトリにある PNG/WebP/JPG/GIF を指定してください。",
    "← Back": "← 戻る",
    "Submit package": "パッケージを投稿",
    "Package id and name are required": "パッケージ ID と名前は必須です",
    "A Git URL (GitHub or GitLab) is required": "Git URL (GitHub または GitLab) は必須です",
    "Opening a GitHub issue to submit…": "投稿用の GitHub issue を開いています…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "何も開きませんでしたか？このボタンは Basis Package Manager デスクトップアプリを起動しますが、まだインストールされていないようです。下からダウンロードして、もう一度「インストール」をクリックしてください。",
    "The desktop app clones Basis for you and installs these packages into your projects.": "デスクトップアプリが Basis をクローンし、これらのパッケージをプロジェクトにインストールします。",
    "Download for {os} ({cpu})": "{os} ({cpu}) 版をダウンロード",
    "See all downloads": "すべてのダウンロードを見る",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Package Manager は Windows、macOS、Linux のコンピューターで動作します。下からお使いの環境を選んでください。",
    "After it downloads, run {cmd}, then open it.": "ダウンロード後に {cmd} を実行してから開いてください。",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "お使いの Mac がわからない場合は、Apple メニューの「この Mac について」を確認してください。「チップ」と表示されれば Apple Silicon、「プロセッサ」なら Intel です。",
    "Get the Basis Package Manager": "Basis Package Manager を入手",
    "Other platforms": "その他のプラットフォーム",
    "Downloads": "ダウンロード",
    "All files on GitHub, including portable builds": "ポータブル版を含む GitHub 上のすべてのファイル",
    "Already installed it? Try opening again": "インストール済みですか？もう一度開いてみる"
  },
  "af": {
    "Built-in": "Ingebou",
    "Official": "Amptelik",
    "Community": "Gemeenskap",
    "Copied!": "Gekopieer!",
    "Copy failed": "Kopieer het misluk",
    "Search package lists, authors, packages…": "Soek pakketlyste, outeurs, pakkette…",
    "Search packages, authors, tags…": "Soek pakkette, outeurs, etikette…",
    "All packages": "Alle pakkette",
    "All categories": "Alle kategorieë",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Installeer ook in die Basis Server: sy bedienerkode word in die bedienerbou saamgestel",
    "Server": "Bediener",
    "by {author}": "deur {author}",
    "License": "Lisensie",
    "Install": "Installeer",
    "No packages found": "Geen pakkette gevind nie",
    "Try a different search or filter.": "Probeer 'n ander soektog of filter.",
    "In the Basis Package Manager": "In die Basis Package Manager",
    "Open {menu} and paste:": "Maak {menu} oop en plak:",
    "Copy": "Kopieer",
    "Or add to {file}": "Of voeg dit by {file} by",
    "{n} stars": "{n} sterre",
    "{n} forks": "{n} afsplitsings",
    "License (SPDX)": "Lisensie (SPDX)",
    "License {v}": "Lisensie {v}",
    "The Basis version this package was built and tested against": "Die Basis-weergawe waarteen hierdie pakket gebou en getoets is",
    "Built for Basis {v}": "Gebou vir Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "As jy dit installeer, word sy bedienerkode ook by die Basis Server-bou gevoeg",
    "Includes {name} code": "Bevat {name}-kode",
    "Updated {v}": "Bygewerk {v}",
    "How to install": "Hoe om te installeer",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Maak die Basis Package Manager-toep oop en voeg hierdie pakket by jou aktiewe projek. Die toep moet geïnstalleer wees.",
    "Install in the Basis Package Manager": "Installeer in die Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Vereis die rekenaartoep. Verkies jy om dit self te doen? Gebruik een van hierdie:",
    "View on {host}": "Bekyk op {host}",
    "Repository": "Bewaarplek",
    "Website": "Webwerf",
    "Donate": "Skenk",
    "Dependencies": "Afhanklikhede",
    "Loading dependencies…": "Laai afhanklikhede…",
    "No package lists yet": "Nog geen pakketlyste nie",
    "Build one from the Basis Package Manager and submit it.": "Bou een in die Basis Package Manager en dien dit in.",
    "unknown": "onbekend",
    "Install this package list": "Installeer hierdie pakketlys",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Aan: kloon eers 'n vars Basis. Af: voeg hierdie pakkette by 'n projek wat jy reeds het.",
    "Clone a fresh Basis": "Kloon 'n vars Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Kloon 'n vars Basis ({branch}), maak dit in Unity oop en installeer dan:",
    "Clone a fresh Basis and open it in Unity, then install:": "Kloon 'n vars Basis, maak dit in Unity oop en installeer dan:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Maak die Basis Package Manager oop en voeg elke pakket by 'n projek wat jy kies.",
    "Install package list in the app": "Installeer pakketlys in die toep",
    "No app yet? {link}.": "Nog nie die toep nie? {link}.",
    "Get it": "Kry dit",
    "Submit a package": "Dien 'n pakket in",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Stap 1 van 2: plak jou pakket se Git-URL (UPM) of sy bewaarplek-URL. Ons lees daarna sy package.json.",
    "Git URL (UPM)": "Git-URL (UPM)",
    "Repository URL": "Bewaarplek-URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  of  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Vul ten minste een in. Ons lees <code>package.json</code> daaruit en vul die id, naam, weergawe en meer vooraf in.",
    "Next →": "Volgende →",
    "Enter a Git URL or repository URL to continue.": "Vul 'n Git-URL of bewaarplek-URL in om voort te gaan.",
    "Reading package.json…": "Lees package.json…",
    "Step 2 of 2 — check the details, then submit.": "Stap 2 van 2: gaan die besonderhede na en dien dan in.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Ingevul uit package.json. Wysig enigiets wat verkeerd lyk.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Kon nie 'n package.json by daardie URL lees nie. Vul die besonderhede self in.",
    "Package id *": "Pakket-id *",
    "Display name *": "Vertoonnaam *",
    "My Package": "My Pakket",
    "Description": "Beskrywing",
    "What does it do?": "Wat doen dit?",
    "Author": "Outeur",
    "Your name": "Jou naam",
    "Category": "Kategorie",
    "Source (auto)": "Bron (outomaties)",
    "under github.com/BasisVR": "onder github.com/BasisVR",
    "hosted elsewhere": "elders gehuisves",
    "Version": "Weergawe",
    "Git URL (UPM) *": "Git-URL (UPM) *",
    "Tags (comma-separated)": "Etikette (kommageskei)",
    "Built against Basis version": "Gebou teen Basis-weergawe",
    "main   or   1.2.0": "main   of   1.2.0",
    "Unity version": "Unity-weergawe",
    "SPDX identifier — e.g. MIT": "SPDX-identifiseerder, bv. MIT",
    "Website / link": "Webwerf / skakel",
    "optional — homepage, docs, or a showcase video": "opsioneel: tuisblad, dokumentasie of 'n vertoonvideo",
    "Includes Basis Server code": "Bevat Basis Server-kode",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Dit word ook in die Basis Server saamgestel: 'n basisServer-afdeling in package.json, 'n .asmref na 'n Basis-netwerksamestelling, of 'n Server~-gids.",
    "Discord invite": "Discord-uitnodiging",
    "optional": "opsioneel",
    "Donation link": "Skenkingskakel",
    "from package.json — recorded automatically": "uit package.json, outomaties aangeteken",
    "Package image": "Pakketbeeld",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Huisves 'n vierkantige ikoon <b>in jou eie bewaarplek</b> en wys ons daarheen: 'n pad relatief tot jou bewaarplek (bv. <code>icon.png</code>) of 'n volledige raw-URL. PNG of WebP, 256×256+; anders word die {icon}-emoji gebruik.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   of   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "← Terug",
    "Submit package": "Dien pakket in",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Wys na 'n PNG/WebP/JPG/GIF in jou eie bewaarplek.",
    "Package id and name are required": "Pakket-id en naam word vereis",
    "A Git URL (GitHub or GitLab) is required": "'n Git-URL (GitHub of GitLab) word vereis",
    "Opening a GitHub issue to submit…": "Maak 'n GitHub-issue oop om in te dien…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Het niks oopgemaak nie? Daardie knoppie gee oor aan die Basis Package Manager-rekenaartoep, en dit lyk nie of dit al geïnstalleer is nie. Laai dit hieronder af en klik dan weer op Installeer.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "Die rekenaartoep kloon Basis vir jou en installeer hierdie pakkette in jou projekte.",
    "Download for {os} ({cpu})": "Laai af vir {os} ({cpu})",
    "See all downloads": "Sien alle aflaaie",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Die Package Manager werk op Windows-, macOS- en Linux-rekenaars. Kies joune hieronder.",
    "After it downloads, run {cmd}, then open it.": "Nadat dit afgelaai is, voer {cmd} uit en maak dit dan oop.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Nie seker watter Mac jy het nie? Apple-kieslys, About This Mac: 'n Chip beteken Apple Silicon, 'n Processor beteken Intel.",
    "Get the Basis Package Manager": "Kry die Basis Package Manager",
    "Other platforms": "Ander platforms",
    "Downloads": "Aflaaie",
    "All files on GitHub, including portable builds": "Alle lêers op GitHub, insluitend draagbare weergawes",
    "Already installed it? Try opening again": "Reeds geïnstalleer? Probeer weer oopmaak",
    "{n} package": "{n} pakket",
    "{n} packages": "{n} pakkette",
    "{n} pkg": "{n} pakket",
    "{n} pkgs": "{n} pakkette",
    "Preset": "Voorinstelling",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "'n Projek met 'n bpm-manifest.json neem hierdie lys as 'n voorinstelling en volg dit steeds soos dit verander",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "'n Projek met 'n bpm-manifest.json neem dit as 'n voorinstelling en volg dit steeds.",
    "{n} package list": "{n} pakketlys",
    "{n} package lists": "{n} pakketlyste",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Voeg dan die {n} pakket by die Basis wat jy pas gekloon het. Kies dit in die toep.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Voeg dan al {n} pakkette by die Basis wat jy pas gekloon het. Kies dit in die toep.",
    "Adds all {n} package to a project you already have.": "Voeg die {n} pakket by 'n projek wat jy reeds het.",
    "Adds all {n} packages to a project you already have.": "Voeg al {n} pakkette by 'n projek wat jy reeds het."
  },
  "fr": {
    "Built-in": "Intégré",
    "Official": "Officiel",
    "Community": "Communauté",
    "Copied!": "Copié !",
    "Copy failed": "Échec de la copie",
    "Search package lists, authors, packages…": "Rechercher listes de paquets, auteurs, paquets…",
    "Search packages, authors, tags…": "Rechercher paquets, auteurs, tags…",
    "All packages": "Tous les paquets",
    "All categories": "Toutes les catégories",
    "Also installs into the Basis Server: its server code is compiled into the server build": "S'installe aussi dans le Basis Server : son code serveur est compilé dans la build du serveur",
    "Server": "Serveur",
    "by {author}": "par {author}",
    "License": "Licence",
    "Install": "Installer",
    "No packages found": "Aucun paquet trouvé",
    "Try a different search or filter.": "Essayez une autre recherche ou un autre filtre.",
    "In the Basis Package Manager": "Dans le Basis Package Manager",
    "Open {menu} and paste:": "Ouvrez {menu} et collez :",
    "Copy": "Copier",
    "Or add to {file}": "Ou ajoutez à {file}",
    "{n} stars": "{n} étoiles",
    "{n} forks": "{n} forks",
    "License (SPDX)": "Licence (SPDX)",
    "License {v}": "Licence {v}",
    "The Basis version this package was built and tested against": "La version de Basis avec laquelle ce paquet a été construit et testé",
    "Built for Basis {v}": "Conçu pour Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "L'installer ajoute aussi son code serveur à la build du Basis Server",
    "Includes {name} code": "Inclut du code {name}",
    "Updated {v}": "Mis à jour {v}",
    "How to install": "Comment installer",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Ouvre l'application Basis Package Manager et ajoute ce paquet à votre projet actif. L'application doit être installée.",
    "Install in the Basis Package Manager": "Installer dans le Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Nécessite l'application de bureau. Vous préférez le faire à la main ? Utilisez l'une de ces méthodes :",
    "View on {host}": "Voir sur {host}",
    "Repository": "Dépôt",
    "Website": "Site web",
    "Donate": "Faire un don",
    "Dependencies": "Dépendances",
    "Loading dependencies…": "Chargement des dépendances…",
    "No package lists yet": "Aucune liste de paquets pour l'instant",
    "Build one from the Basis Package Manager and submit it.": "Créez-en une depuis le Basis Package Manager et proposez-la.",
    "unknown": "inconnu",
    "Install this package list": "Installer cette liste de paquets",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Activé : clone d'abord un nouveau Basis. Désactivé : ajoute ces paquets à un projet existant.",
    "Clone a fresh Basis": "Cloner un nouveau Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Clonez un nouveau Basis ({branch}), ouvrez-le dans Unity, puis installez :",
    "Clone a fresh Basis and open it in Unity, then install:": "Clonez un nouveau Basis, ouvrez-le dans Unity, puis installez :",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Ouvre le Basis Package Manager et ajoute tous les paquets au projet de votre choix.",
    "Install package list in the app": "Installer la liste dans l'application",
    "No app yet? {link}.": "Pas encore l'application ? {link}.",
    "Get it": "Obtenez-la",
    "Submit a package": "Proposer un paquet",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Étape 1 sur 2 : collez l'URL Git (UPM) de votre paquet ou l'URL de son dépôt. Nous lirons ensuite son package.json.",
    "Git URL (UPM)": "URL Git (UPM)",
    "Repository URL": "URL du dépôt",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/vous/depot  ou  https://gitlab.com/vous/depot",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Saisissez-en au moins une. Nous y lisons <code>package.json</code> et préremplissons l'identifiant, le nom, la version et plus encore.",
    "Next →": "Suivant →",
    "Enter a Git URL or repository URL to continue.": "Saisissez une URL Git ou une URL de dépôt pour continuer.",
    "Reading package.json…": "Lecture de package.json…",
    "Step 2 of 2 — check the details, then submit.": "Étape 2 sur 2 : vérifiez les détails, puis envoyez.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Rempli depuis package.json. Corrigez ce qui vous semble inexact.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Impossible de lire un package.json à cette URL. Remplissez les détails à la main.",
    "Package id *": "Identifiant du paquet *",
    "Display name *": "Nom affiché *",
    "My Package": "Mon paquet",
    "Description": "Description",
    "What does it do?": "Que fait-il ?",
    "Author": "Auteur",
    "Your name": "Votre nom",
    "Category": "Catégorie",
    "Source (auto)": "Source (auto)",
    "under github.com/BasisVR": "sous github.com/BasisVR",
    "hosted elsewhere": "hébergé ailleurs",
    "Version": "Version",
    "Git URL (UPM) *": "URL Git (UPM) *",
    "Tags (comma-separated)": "Tags (séparés par des virgules)",
    "Built against Basis version": "Conçu pour la version de Basis",
    "main   or   1.2.0": "main   ou   1.2.0",
    "Unity version": "Version de Unity",
    "SPDX identifier — e.g. MIT": "Identifiant SPDX, par ex. MIT",
    "Website / link": "Site web / lien",
    "optional — homepage, docs, or a showcase video": "facultatif : page d'accueil, documentation ou vidéo de démonstration",
    "Includes Basis Server code": "Inclut du code Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Il est aussi compilé dans le Basis Server : une section basisServer dans package.json, un .asmref vers un assembly réseau de Basis, ou un dossier Server~.",
    "Discord invite": "Invitation Discord",
    "optional": "facultatif",
    "Donation link": "Lien de don",
    "from package.json — recorded automatically": "depuis package.json, enregistré automatiquement",
    "Package image": "Image du paquet",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Hébergez une icône carrée <b>dans votre propre dépôt</b> et indiquez-la-nous : un chemin relatif à votre dépôt (par ex. <code>icon.png</code>) ou une URL brute complète. PNG ou WebP, 256×256 minimum ; sinon l'emoji {icon} est utilisé.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   ou   https://raw.githubusercontent.com/vous/depot/HEAD/icon.png",
    "← Back": "← Retour",
    "Submit package": "Envoyer le paquet",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Indiquez un PNG/WebP/JPG/GIF hébergé dans votre propre dépôt.",
    "Package id and name are required": "L'identifiant et le nom du paquet sont requis",
    "A Git URL (GitHub or GitLab) is required": "Une URL Git (GitHub ou GitLab) est requise",
    "Opening a GitHub issue to submit…": "Ouverture d'une issue GitHub pour l'envoi…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Rien ne s'est ouvert ? Ce bouton passe la main à l'application de bureau Basis Package Manager, qui ne semble pas encore installée. Téléchargez-la ci-dessous, puis cliquez à nouveau sur Installer.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "L'application de bureau clone Basis pour vous et installe ces paquets dans vos projets.",
    "Download for {os} ({cpu})": "Télécharger pour {os} ({cpu})",
    "See all downloads": "Voir tous les téléchargements",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Le Package Manager fonctionne sur Windows, macOS et Linux. Choisissez votre système ci-dessous.",
    "After it downloads, run {cmd}, then open it.": "Une fois le téléchargement terminé, exécutez {cmd}, puis ouvrez-le.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Vous ne savez pas quel Mac vous avez ? Menu Pomme, À propos de ce Mac : « Puce » signifie Apple Silicon, « Processeur » signifie Intel.",
    "Get the Basis Package Manager": "Obtenir le Basis Package Manager",
    "Other platforms": "Autres plateformes",
    "Downloads": "Téléchargements",
    "All files on GitHub, including portable builds": "Tous les fichiers sur GitHub, versions portables comprises",
    "Already installed it? Try opening again": "Déjà installé ? Réessayez de l'ouvrir",
    "{n} package": "{n} paquet",
    "{n} packages": "{n} paquets",
    "{n} pkg": "{n} paq.",
    "{n} pkgs": "{n} paq.",
    "Preset": "Préréglage",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Un projet doté d’un bpm-manifest.json prend cette liste comme préréglage et continue de la suivre quand elle change",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Un projet doté d’un bpm-manifest.json la prend comme préréglage et continue de la suivre.",
    "{n} package list": "{n} liste de paquets",
    "{n} package lists": "{n} listes de paquets",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Ajoute ensuite le paquet ({n}) au Basis que vous venez de cloner : sélectionnez-le dans l'application.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Ajoute ensuite les {n} paquets au Basis que vous venez de cloner : sélectionnez-le dans l'application.",
    "Adds all {n} package to a project you already have.": "Ajoute le paquet ({n}) à un projet existant.",
    "Adds all {n} packages to a project you already have.": "Ajoute les {n} paquets à un projet existant."
  },
  "de": {
    "Built-in": "Eingebaut",
    "Official": "Offiziell",
    "Community": "Community",
    "Copied!": "Kopiert!",
    "Copy failed": "Kopieren fehlgeschlagen",
    "Search package lists, authors, packages…": "Paketlisten, Autoren, Pakete suchen…",
    "Search packages, authors, tags…": "Pakete, Autoren, Tags suchen…",
    "All packages": "Alle Pakete",
    "All categories": "Alle Kategorien",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Wird auch in den Basis Server installiert: Sein Servercode wird in den Server-Build kompiliert",
    "Server": "Server",
    "by {author}": "von {author}",
    "License": "Lizenz",
    "Install": "Installieren",
    "No packages found": "Keine Pakete gefunden",
    "Try a different search or filter.": "Versuch es mit einer anderen Suche oder einem anderen Filter.",
    "In the Basis Package Manager": "Im Basis Package Manager",
    "Open {menu} and paste:": "Öffne {menu} und füge ein:",
    "Copy": "Kopieren",
    "Or add to {file}": "Oder zu {file} hinzufügen",
    "{n} stars": "{n} Sterne",
    "{n} forks": "{n} Forks",
    "License (SPDX)": "Lizenz (SPDX)",
    "License {v}": "Lizenz {v}",
    "The Basis version this package was built and tested against": "Die Basis-Version, mit der dieses Paket gebaut und getestet wurde",
    "Built for Basis {v}": "Gebaut für Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "Bei der Installation wird sein Servercode auch in den Basis-Server-Build aufgenommen",
    "Includes {name} code": "Enthält {name}-Code",
    "Updated {v}": "Aktualisiert {v}",
    "How to install": "So installierst du es",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Öffnet die Basis-Package-Manager-App und fügt dieses Paket deinem aktiven Projekt hinzu. Die App muss installiert sein.",
    "Install in the Basis Package Manager": "Im Basis Package Manager installieren",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Benötigt die Desktop-App. Lieber von Hand? Nutze eine dieser Möglichkeiten:",
    "View on {host}": "Auf {host} ansehen",
    "Repository": "Repository",
    "Website": "Website",
    "Donate": "Spenden",
    "Dependencies": "Abhängigkeiten",
    "Loading dependencies…": "Abhängigkeiten werden geladen…",
    "No package lists yet": "Noch keine Paketlisten",
    "Build one from the Basis Package Manager and submit it.": "Stell eine im Basis Package Manager zusammen und reiche sie ein.",
    "unknown": "unbekannt",
    "Install this package list": "Diese Paketliste installieren",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "An: zuerst ein frisches Basis klonen. Aus: diese Pakete einem bestehenden Projekt hinzufügen.",
    "Clone a fresh Basis": "Frisches Basis klonen",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Klone ein frisches Basis ({branch}), öffne es in Unity und installiere dann:",
    "Clone a fresh Basis and open it in Unity, then install:": "Klone ein frisches Basis, öffne es in Unity und installiere dann:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Öffnet den Basis Package Manager und fügt alle Pakete einem Projekt deiner Wahl hinzu.",
    "Install package list in the app": "Paketliste in der App installieren",
    "No app yet? {link}.": "Noch keine App? {link}.",
    "Get it": "Hier holen",
    "Submit a package": "Paket einreichen",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Schritt 1 von 2 — füge die Git-URL (UPM) deines Pakets oder die URL seines Repositorys ein. Danach lesen wir seine package.json.",
    "Git URL (UPM)": "Git-URL (UPM)",
    "Repository URL": "Repository-URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/du/repo  oder  https://gitlab.com/du/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Gib mindestens eine an. Wir lesen daraus die <code>package.json</code> und füllen ID, Name, Version und mehr vorab aus.",
    "Next →": "Weiter →",
    "Enter a Git URL or repository URL to continue.": "Gib eine Git-URL oder Repository-URL ein, um fortzufahren.",
    "Reading package.json…": "package.json wird gelesen…",
    "Step 2 of 2 — check the details, then submit.": "Schritt 2 von 2 — prüfe die Angaben und reiche dann ein.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Aus package.json übernommen — korrigiere, was nicht passt.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Unter dieser URL konnte keine package.json gelesen werden — trag die Angaben von Hand ein.",
    "Package id *": "Paket-ID *",
    "Display name *": "Anzeigename *",
    "My Package": "Mein Paket",
    "Description": "Beschreibung",
    "What does it do?": "Was macht es?",
    "Author": "Autor",
    "Your name": "Dein Name",
    "Category": "Kategorie",
    "Source (auto)": "Quelle (automatisch)",
    "under github.com/BasisVR": "unter github.com/BasisVR",
    "hosted elsewhere": "woanders gehostet",
    "Version": "Version",
    "Git URL (UPM) *": "Git-URL (UPM) *",
    "Tags (comma-separated)": "Tags (durch Kommas getrennt)",
    "Built against Basis version": "Gebaut für Basis-Version",
    "main   or   1.2.0": "main   oder   1.2.0",
    "Unity version": "Unity-Version",
    "SPDX identifier — e.g. MIT": "SPDX-Kennung — z. B. MIT",
    "Website / link": "Website / Link",
    "optional — homepage, docs, or a showcase video": "optional — Homepage, Doku oder ein Showcase-Video",
    "Includes Basis Server code": "Enthält Basis-Server-Code",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Es wird auch in den Basis Server kompiliert: ein basisServer-Abschnitt in der package.json, eine .asmref in eine Basis-Netzwerk-Assembly oder ein Server~-Ordner.",
    "Discord invite": "Discord-Einladung",
    "optional": "optional",
    "Donation link": "Spendenlink",
    "from package.json — recorded automatically": "aus package.json — wird automatisch übernommen",
    "Package image": "Paketbild",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Hoste ein quadratisches Icon <b>in deinem eigenen Repo</b> und verweise darauf — als Pfad relativ zu deinem Repo (z. B. <code>icon.png</code>) oder als vollständige Raw-URL. PNG oder WebP, ab 256×256; sonst wird das Emoji {icon} verwendet.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   oder   https://raw.githubusercontent.com/du/repo/HEAD/icon.png",
    "← Back": "← Zurück",
    "Submit package": "Paket einreichen",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Verweise auf ein PNG/WebP/JPG/GIF in deinem eigenen Repo.",
    "Package id and name are required": "Paket-ID und Name sind erforderlich",
    "A Git URL (GitHub or GitLab) is required": "Eine Git-URL (GitHub oder GitLab) ist erforderlich",
    "Opening a GitHub issue to submit…": "GitHub-Issue zum Einreichen wird geöffnet…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Nichts passiert? Der Button übergibt an die Desktop-App Basis Package Manager — und die scheint noch nicht installiert zu sein. Hol sie dir unten und klick dann erneut auf Installieren.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "Die Desktop-App klont Basis für dich und installiert diese Pakete in deine Projekte.",
    "Download for {os} ({cpu})": "Download für {os} ({cpu})",
    "See all downloads": "Alle Downloads ansehen",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Der Package Manager läuft auf Windows-, macOS- und Linux-Rechnern. Wähle unten dein System.",
    "After it downloads, run {cmd}, then open it.": "Führe nach dem Download {cmd} aus und öffne die App dann.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Unsicher, welchen Mac du hast? Apple-Menü, Über diesen Mac: Steht dort „Chip“, ist es Apple Silicon, steht dort „Prozessor“, ist es Intel.",
    "Get the Basis Package Manager": "Hol dir den Basis Package Manager",
    "Other platforms": "Andere Plattformen",
    "Downloads": "Downloads",
    "All files on GitHub, including portable builds": "Alle Dateien auf GitHub, inklusive portabler Builds",
    "Already installed it? Try opening again": "Schon installiert? Versuch es erneut zu öffnen",
    "{n} package": "{n} Paket",
    "{n} packages": "{n} Pakete",
    "{n} pkg": "{n} Pkt.",
    "{n} pkgs": "{n} Pkt.",
    "Preset": "Voreinstellung",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Ein Projekt mit einer bpm-manifest.json übernimmt diese Liste als Voreinstellung und folgt ihr weiter, wenn sie sich ändert",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Ein Projekt mit einer bpm-manifest.json übernimmt sie als Voreinstellung und folgt ihr weiter.",
    "{n} package list": "{n} Paketliste",
    "{n} package lists": "{n} Paketlisten",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Fügt dann {n} Paket dem eben geklonten Basis hinzu — wähle es in der App aus.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Fügt dann alle {n} Pakete dem eben geklonten Basis hinzu — wähle es in der App aus.",
    "Adds all {n} package to a project you already have.": "Fügt {n} Paket einem bestehenden Projekt hinzu.",
    "Adds all {n} packages to a project you already have.": "Fügt alle {n} Pakete einem bestehenden Projekt hinzu."
  },
  "es": {
    "Built-in": "Integrado",
    "Official": "Oficial",
    "Community": "Comunidad",
    "Copied!": "¡Copiado!",
    "Copy failed": "No se pudo copiar",
    "Search package lists, authors, packages…": "Busca listas de paquetes, autores, paquetes…",
    "Search packages, authors, tags…": "Busca paquetes, autores, etiquetas…",
    "All packages": "Todos los paquetes",
    "All categories": "Todas las categorías",
    "Also installs into the Basis Server: its server code is compiled into the server build": "También se instala en el Basis Server: su código de servidor se compila en la build del servidor",
    "Server": "Servidor",
    "by {author}": "de {author}",
    "License": "Licencia",
    "Install": "Instalar",
    "No packages found": "No se han encontrado paquetes",
    "Try a different search or filter.": "Prueba con otra búsqueda u otro filtro.",
    "In the Basis Package Manager": "En el Basis Package Manager",
    "Open {menu} and paste:": "Abre {menu} y pega:",
    "Copy": "Copiar",
    "Or add to {file}": "O añádelo a {file}",
    "{n} stars": "{n} estrellas",
    "{n} forks": "{n} forks",
    "License (SPDX)": "Licencia (SPDX)",
    "License {v}": "Licencia {v}",
    "The Basis version this package was built and tested against": "La versión de Basis con la que se creó y probó este paquete",
    "Built for Basis {v}": "Creado para Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "Al instalarlo también se añade su código de servidor a la build del Basis Server",
    "Includes {name} code": "Incluye código de {name}",
    "Updated {v}": "Actualizado {v}",
    "How to install": "Cómo instalarlo",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Abre la aplicación Basis Package Manager y añade este paquete a tu proyecto activo. Requiere tener la aplicación instalada.",
    "Install in the Basis Package Manager": "Instalar en el Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Requiere la aplicación de escritorio. ¿Prefieres hacerlo a mano? Usa una de estas opciones:",
    "View on {host}": "Ver en {host}",
    "Repository": "Repositorio",
    "Website": "Sitio web",
    "Donate": "Donar",
    "Dependencies": "Dependencias",
    "Loading dependencies…": "Cargando dependencias…",
    "No package lists yet": "Todavía no hay listas de paquetes",
    "Build one from the Basis Package Manager and submit it.": "Crea una desde el Basis Package Manager y envíala.",
    "unknown": "desconocido",
    "Install this package list": "Instalar esta lista de paquetes",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Activado: primero clona un Basis nuevo. Desactivado: añade estos paquetes a un proyecto que ya tengas.",
    "Clone a fresh Basis": "Clonar un Basis nuevo",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Clona un Basis nuevo ({branch}), ábrelo en Unity y después instala:",
    "Clone a fresh Basis and open it in Unity, then install:": "Clona un Basis nuevo, ábrelo en Unity y después instala:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Abre el Basis Package Manager y añade todos los paquetes al proyecto que elijas.",
    "Install package list in the app": "Instalar la lista de paquetes en la aplicación",
    "No app yet? {link}.": "¿Aún no tienes la aplicación? {link}.",
    "Get it": "Descárgala",
    "Submit a package": "Enviar un paquete",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Paso 1 de 2: pega la URL de Git (UPM) de tu paquete o la URL de su repositorio. Después leeremos su package.json.",
    "Git URL (UPM)": "URL de Git (UPM)",
    "Repository URL": "URL del repositorio",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/tu/repo  o  https://gitlab.com/tu/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Introduce al menos una. Leemos su <code>package.json</code> y rellenamos de antemano el id, el nombre, la versión y más.",
    "Next →": "Siguiente →",
    "Enter a Git URL or repository URL to continue.": "Introduce una URL de Git o del repositorio para continuar.",
    "Reading package.json…": "Leyendo package.json…",
    "Step 2 of 2 — check the details, then submit.": "Paso 2 de 2: revisa los datos y envíalo.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Rellenado a partir de package.json. Corrige lo que no parezca correcto.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "No se ha podido leer un package.json en esa URL. Rellena los datos a mano.",
    "Package id *": "Id del paquete *",
    "Display name *": "Nombre visible *",
    "My Package": "Mi paquete",
    "Description": "Descripción",
    "What does it do?": "¿Qué hace?",
    "Author": "Autor",
    "Your name": "Tu nombre",
    "Category": "Categoría",
    "Source (auto)": "Origen (automático)",
    "under github.com/BasisVR": "en github.com/BasisVR",
    "hosted elsewhere": "alojado en otro sitio",
    "Version": "Versión",
    "Git URL (UPM) *": "URL de Git (UPM) *",
    "Tags (comma-separated)": "Etiquetas (separadas por comas)",
    "Built against Basis version": "Versión de Basis de referencia",
    "main   or   1.2.0": "main   o   1.2.0",
    "Unity version": "Versión de Unity",
    "SPDX identifier — e.g. MIT": "Identificador SPDX, p. ej. MIT",
    "Website / link": "Sitio web / enlace",
    "optional — homepage, docs, or a showcase video": "opcional: página principal, documentación o un vídeo de demostración",
    "Includes Basis Server code": "Incluye código del Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "También se compila en el Basis Server: una sección basisServer en package.json, un .asmref hacia un ensamblado de red de Basis o una carpeta Server~.",
    "Discord invite": "Invitación de Discord",
    "optional": "opcional",
    "Donation link": "Enlace de donación",
    "from package.json — recorded automatically": "de package.json, se registra automáticamente",
    "Package image": "Imagen del paquete",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Aloja un icono cuadrado <b>en tu propio repositorio</b> e indícanos dónde está: una ruta relativa a tu repositorio (p. ej. <code>icon.png</code>) o una URL raw completa. PNG o WebP, 256×256 o más; si no, se usa el emoji {icon}.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   o   https://raw.githubusercontent.com/tu/repo/HEAD/icon.png",
    "← Back": "← Atrás",
    "Submit package": "Enviar paquete",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Indica un PNG/WebP/JPG/GIF alojado en tu propio repositorio.",
    "Package id and name are required": "El id y el nombre del paquete son obligatorios",
    "A Git URL (GitHub or GitLab) is required": "Se necesita una URL de Git (GitHub o GitLab)",
    "Opening a GitHub issue to submit…": "Abriendo una issue de GitHub para enviarlo…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "¿No se ha abierto nada? Ese botón pasa el control a la aplicación de escritorio Basis Package Manager, y parece que aún no está instalada. Descárgala aquí abajo y vuelve a pulsar Instalar.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "La aplicación de escritorio clona Basis por ti e instala estos paquetes en tus proyectos.",
    "Download for {os} ({cpu})": "Descargar para {os} ({cpu})",
    "See all downloads": "Ver todas las descargas",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "El Package Manager funciona en ordenadores con Windows, macOS y Linux. Elige el tuyo aquí abajo.",
    "After it downloads, run {cmd}, then open it.": "Cuando se descargue, ejecuta {cmd} y después ábrelo.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "¿No sabes qué Mac tienes? Menú Apple, Acerca de este Mac: si pone Chip, es Apple Silicon; si pone Procesador, es Intel.",
    "Get the Basis Package Manager": "Descarga el Basis Package Manager",
    "Other platforms": "Otras plataformas",
    "Downloads": "Descargas",
    "All files on GitHub, including portable builds": "Todos los archivos en GitHub, incluidas las versiones portables",
    "Already installed it? Try opening again": "¿Ya lo has instalado? Prueba a abrirlo de nuevo",
    "{n} package": "{n} paquete",
    "{n} packages": "{n} paquetes",
    "{n} pkg": "{n} paq.",
    "{n} pkgs": "{n} paqs.",
    "Preset": "Preajuste",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Un proyecto con un bpm-manifest.json toma esta lista como preajuste y la sigue a medida que cambia",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Un proyecto con un bpm-manifest.json la toma como preajuste y la sigue cuando cambia.",
    "{n} package list": "{n} lista de paquetes",
    "{n} package lists": "{n} listas de paquetes",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Después añade {n} paquete al Basis que acabas de clonar. Elígelo en la aplicación.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Después añade los {n} paquetes al Basis que acabas de clonar. Elígelo en la aplicación.",
    "Adds all {n} package to a project you already have.": "Añade {n} paquete a un proyecto que ya tengas.",
    "Adds all {n} packages to a project you already have.": "Añade los {n} paquetes a un proyecto que ya tengas."
  },
  "es-mx": {
    "Built-in": "Integrado",
    "Official": "Oficial",
    "Community": "Comunidad",
    "Copied!": "¡Copiado!",
    "Copy failed": "No se pudo copiar",
    "Search package lists, authors, packages…": "Buscar listas de paquetes, autores, paquetes…",
    "Search packages, authors, tags…": "Buscar paquetes, autores, etiquetas…",
    "All packages": "Todos los paquetes",
    "All categories": "Todas las categorías",
    "Also installs into the Basis Server: its server code is compiled into the server build": "También se instala en el Basis Server: su código de servidor se compila en la build del servidor",
    "Server": "Servidor",
    "by {author}": "por {author}",
    "License": "Licencia",
    "Install": "Instalar",
    "No packages found": "No se encontraron paquetes",
    "Try a different search or filter.": "Prueba con otra búsqueda u otro filtro.",
    "In the Basis Package Manager": "En el Basis Package Manager",
    "Open {menu} and paste:": "Abre {menu} y pega:",
    "Copy": "Copiar",
    "Or add to {file}": "O agrégalo a {file}",
    "{n} stars": "{n} estrellas",
    "{n} forks": "{n} forks",
    "License (SPDX)": "Licencia (SPDX)",
    "License {v}": "Licencia {v}",
    "The Basis version this package was built and tested against": "La versión de Basis con la que se compiló y probó este paquete",
    "Built for Basis {v}": "Hecho para Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "Al instalarlo también se agrega su código de servidor a la build del Basis Server",
    "Includes {name} code": "Incluye código de {name}",
    "Updated {v}": "Actualizado {v}",
    "How to install": "Cómo instalar",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Abre la app Basis Package Manager y agrega este paquete a tu proyecto activo. Requiere tener la app instalada.",
    "Install in the Basis Package Manager": "Instalar en el Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Requiere la app de escritorio. ¿Prefieres hacerlo a mano? Usa una de estas opciones:",
    "View on {host}": "Ver en {host}",
    "Repository": "Repositorio",
    "Website": "Sitio web",
    "Donate": "Donar",
    "Dependencies": "Dependencias",
    "Loading dependencies…": "Cargando dependencias…",
    "No package lists yet": "Aún no hay listas de paquetes",
    "Build one from the Basis Package Manager and submit it.": "Arma una en el Basis Package Manager y envíala.",
    "unknown": "desconocido",
    "Install this package list": "Instalar esta lista de paquetes",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Activado: primero clona un Basis nuevo. Desactivado: agrega estos paquetes a un proyecto que ya tengas.",
    "Clone a fresh Basis": "Clonar un Basis nuevo",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Clona un Basis nuevo ({branch}), ábrelo en Unity y luego instala:",
    "Clone a fresh Basis and open it in Unity, then install:": "Clona un Basis nuevo, ábrelo en Unity y luego instala:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Abre el Basis Package Manager y agrega todos los paquetes al proyecto que elijas.",
    "Install package list in the app": "Instalar la lista de paquetes en la app",
    "No app yet? {link}.": "¿Aún no tienes la app? {link}.",
    "Get it": "Descárgala",
    "Submit a package": "Enviar un paquete",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Paso 1 de 2: pega la URL de Git (UPM) de tu paquete o la URL de su repositorio. Después leeremos su package.json.",
    "Git URL (UPM)": "URL de Git (UPM)",
    "Repository URL": "URL del repositorio",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/tu/repo  o  https://gitlab.com/tu/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Ingresa al menos una. Leemos su <code>package.json</code> y completamos de antemano el id, el nombre, la versión y más.",
    "Next →": "Siguiente →",
    "Enter a Git URL or repository URL to continue.": "Ingresa una URL de Git o del repositorio para continuar.",
    "Reading package.json…": "Leyendo package.json…",
    "Step 2 of 2 — check the details, then submit.": "Paso 2 de 2: revisa los detalles y luego envía.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Completado a partir de package.json. Corrige lo que no se vea bien.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "No se pudo leer un package.json en esa URL. Completa los detalles a mano.",
    "Package id *": "Id del paquete *",
    "Display name *": "Nombre visible *",
    "My Package": "Mi paquete",
    "Description": "Descripción",
    "What does it do?": "¿Qué hace?",
    "Author": "Autor",
    "Your name": "Tu nombre",
    "Category": "Categoría",
    "Source (auto)": "Origen (automático)",
    "under github.com/BasisVR": "en github.com/BasisVR",
    "hosted elsewhere": "alojado en otro lugar",
    "Version": "Versión",
    "Git URL (UPM) *": "URL de Git (UPM) *",
    "Tags (comma-separated)": "Etiquetas (separadas por comas)",
    "Built against Basis version": "Hecho para la versión de Basis",
    "main   or   1.2.0": "main   o   1.2.0",
    "Unity version": "Versión de Unity",
    "SPDX identifier — e.g. MIT": "Identificador SPDX, p. ej. MIT",
    "Website / link": "Sitio web / enlace",
    "optional — homepage, docs, or a showcase video": "opcional: página principal, documentación o un video de muestra",
    "Includes Basis Server code": "Incluye código del Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "También se compila en el Basis Server: una sección basisServer en package.json, un .asmref hacia un assembly de red de Basis o una carpeta Server~.",
    "Discord invite": "Invitación de Discord",
    "optional": "opcional",
    "Donation link": "Enlace de donación",
    "from package.json — recorded automatically": "de package.json, se registra automáticamente",
    "Package image": "Imagen del paquete",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Aloja un icono cuadrado <b>en tu propio repo</b> e indícanos dónde está: una ruta relativa a tu repo (p. ej. <code>icon.png</code>) o una URL raw completa. PNG o WebP, 256×256 o más; si no, se usa el emoji {icon}.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   o   https://raw.githubusercontent.com/tu/repo/HEAD/icon.png",
    "← Back": "← Atrás",
    "Submit package": "Enviar paquete",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Indica un PNG/WebP/JPG/GIF alojado en tu propio repo.",
    "Package id and name are required": "El id y el nombre del paquete son obligatorios",
    "A Git URL (GitHub or GitLab) is required": "Se requiere una URL de Git (GitHub o GitLab)",
    "Opening a GitHub issue to submit…": "Abriendo un issue de GitHub para el envío…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "¿No se abrió nada? Ese botón pasa el control a la app de escritorio Basis Package Manager, y parece que aún no está instalada. Descárgala abajo y vuelve a hacer clic en Instalar.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "La app de escritorio clona Basis por ti e instala estos paquetes en tus proyectos.",
    "Download for {os} ({cpu})": "Descargar para {os} ({cpu})",
    "See all downloads": "Ver todas las descargas",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "El Package Manager funciona en computadoras con Windows, macOS y Linux. Elige la tuya abajo.",
    "After it downloads, run {cmd}, then open it.": "Cuando termine la descarga, ejecuta {cmd} y luego ábrelo.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "¿No sabes qué Mac tienes? Menú Apple, Acerca de esta Mac: si dice Chip es Apple Silicon; si dice Procesador es Intel.",
    "Get the Basis Package Manager": "Obtén el Basis Package Manager",
    "Other platforms": "Otras plataformas",
    "Downloads": "Descargas",
    "All files on GitHub, including portable builds": "Todos los archivos en GitHub, incluidas las versiones portables",
    "Already installed it? Try opening again": "¿Ya lo instalaste? Intenta abrirlo de nuevo",
    "{n} package": "{n} paquete",
    "{n} packages": "{n} paquetes",
    "{n} pkg": "{n} paq.",
    "{n} pkgs": "{n} paqs.",
    "Preset": "Preajuste",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Un proyecto con un bpm-manifest.json toma esta lista como preajuste y la sigue conforme cambia",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Un proyecto con un bpm-manifest.json la toma como preajuste y la sigue cuando cambia.",
    "{n} package list": "{n} lista de paquetes",
    "{n} package lists": "{n} listas de paquetes",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Luego agrega el {n} paquete al Basis que acabas de clonar. Elígelo en la app.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Luego agrega los {n} paquetes al Basis que acabas de clonar. Elígelo en la app.",
    "Adds all {n} package to a project you already have.": "Agrega el {n} paquete a un proyecto que ya tengas.",
    "Adds all {n} packages to a project you already have.": "Agrega los {n} paquetes a un proyecto que ya tengas."
  },
  "it": {
    "Built-in": "Integrato",
    "Official": "Ufficiale",
    "Community": "Community",
    "Copied!": "Copiato!",
    "Copy failed": "Copia non riuscita",
    "Search package lists, authors, packages…": "Cerca liste di pacchetti, autori, pacchetti…",
    "Search packages, authors, tags…": "Cerca pacchetti, autori, tag…",
    "All packages": "Tutti i pacchetti",
    "All categories": "Tutte le categorie",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Si installa anche nel Basis Server: il suo codice server viene compilato nella build del server",
    "Server": "Server",
    "by {author}": "di {author}",
    "License": "Licenza",
    "Install": "Installa",
    "No packages found": "Nessun pacchetto trovato",
    "Try a different search or filter.": "Prova un'altra ricerca o un altro filtro.",
    "In the Basis Package Manager": "Nel Basis Package Manager",
    "Open {menu} and paste:": "Apri {menu} e incolla:",
    "Copy": "Copia",
    "Or add to {file}": "Oppure aggiungi a {file}",
    "{n} stars": "{n} stelle",
    "{n} forks": "{n} fork",
    "License (SPDX)": "Licenza (SPDX)",
    "License {v}": "Licenza {v}",
    "The Basis version this package was built and tested against": "La versione di Basis con cui questo pacchetto è stato creato e testato",
    "Built for Basis {v}": "Creato per Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "Installandolo si aggiunge anche il suo codice server alla build del Basis Server",
    "Includes {name} code": "Include codice {name}",
    "Updated {v}": "Aggiornato {v}",
    "How to install": "Come installare",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Apre l'app Basis Package Manager e aggiunge questo pacchetto al tuo progetto attivo. Richiede l'app installata.",
    "Install in the Basis Package Manager": "Installa nel Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Richiede l'app desktop. Preferisci farlo a mano? Usa uno di questi metodi:",
    "View on {host}": "Vedi su {host}",
    "Repository": "Repository",
    "Website": "Sito web",
    "Donate": "Dona",
    "Dependencies": "Dipendenze",
    "Loading dependencies…": "Caricamento delle dipendenze…",
    "No package lists yet": "Ancora nessuna lista di pacchetti",
    "Build one from the Basis Package Manager and submit it.": "Creane una dal Basis Package Manager e inviala.",
    "unknown": "sconosciuta",
    "Install this package list": "Installa questa lista di pacchetti",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Attivo: clona prima una copia nuova di Basis. Disattivo: aggiungi questi pacchetti a un progetto che hai già.",
    "Clone a fresh Basis": "Clona una copia nuova di Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Clona una copia nuova di Basis ({branch}) e aprila in Unity, poi installa:",
    "Clone a fresh Basis and open it in Unity, then install:": "Clona una copia nuova di Basis e aprila in Unity, poi installa:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Apre il Basis Package Manager e aggiunge tutti i pacchetti a un progetto a tua scelta.",
    "Install package list in the app": "Installa la lista di pacchetti nell'app",
    "No app yet? {link}.": "Non hai ancora l'app? {link}.",
    "Get it": "Scaricala",
    "Submit a package": "Invia un pacchetto",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Passo 1 di 2: incolla l'URL Git (UPM) del tuo pacchetto o l'URL del suo repository. Poi leggeremo il suo package.json.",
    "Git URL (UPM)": "URL Git (UPM)",
    "Repository URL": "URL del repository",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/tu/repo  oppure  https://gitlab.com/tu/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Inseriscine almeno uno. Leggiamo da lì il <code>package.json</code> e precompiliamo id, nome, versione e altro.",
    "Next →": "Avanti →",
    "Enter a Git URL or repository URL to continue.": "Inserisci un URL Git o l'URL di un repository per continuare.",
    "Reading package.json…": "Lettura di package.json…",
    "Step 2 of 2 — check the details, then submit.": "Passo 2 di 2: controlla i dettagli, poi invia.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Compilato da package.json: modifica ciò che non ti sembra corretto.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Impossibile leggere un package.json a quell'URL: inserisci i dettagli a mano.",
    "Package id *": "Id del pacchetto *",
    "Display name *": "Nome visualizzato *",
    "My Package": "Il mio pacchetto",
    "Description": "Descrizione",
    "What does it do?": "Che cosa fa?",
    "Author": "Autore",
    "Your name": "Il tuo nome",
    "Category": "Categoria",
    "Source (auto)": "Origine (automatica)",
    "under github.com/BasisVR": "sotto github.com/BasisVR",
    "hosted elsewhere": "ospitato altrove",
    "Version": "Versione",
    "Git URL (UPM) *": "URL Git (UPM) *",
    "Tags (comma-separated)": "Tag (separati da virgole)",
    "Built against Basis version": "Creato per la versione di Basis",
    "main   or   1.2.0": "main   oppure   1.2.0",
    "Unity version": "Versione di Unity",
    "SPDX identifier — e.g. MIT": "Identificatore SPDX, ad es. MIT",
    "Website / link": "Sito web / link",
    "optional — homepage, docs, or a showcase video": "facoltativo: homepage, documentazione o un video dimostrativo",
    "Includes Basis Server code": "Include codice per il Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Viene compilato anche nel Basis Server: una sezione basisServer in package.json, un .asmref verso un assembly di rete di Basis o una cartella Server~.",
    "Discord invite": "Invito Discord",
    "optional": "facoltativo",
    "Donation link": "Link per le donazioni",
    "from package.json — recorded automatically": "da package.json, registrato automaticamente",
    "Package image": "Immagine del pacchetto",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Ospita un'icona quadrata <b>nel tuo repository</b> e indicacela: un percorso relativo al tuo repository (ad es. <code>icon.png</code>) o un URL raw completo. PNG o WebP, almeno 256×256; altrimenti viene usata l'emoji {icon}.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   oppure   https://raw.githubusercontent.com/tu/repo/HEAD/icon.png",
    "← Back": "← Indietro",
    "Submit package": "Invia pacchetto",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Indica un PNG/WebP/JPG/GIF ospitato nel tuo repository.",
    "Package id and name are required": "Id e nome del pacchetto sono obbligatori",
    "A Git URL (GitHub or GitLab) is required": "È obbligatorio un URL Git (GitHub o GitLab)",
    "Opening a GitHub issue to submit…": "Apertura di una issue GitHub per l'invio…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Non si è aperto nulla? Quel pulsante passa all'app desktop Basis Package Manager, che sembra non essere ancora installata. Scaricala qui sotto, poi fai di nuovo clic su Installa.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "L'app desktop clona Basis per te e installa questi pacchetti nei tuoi progetti.",
    "Download for {os} ({cpu})": "Scarica per {os} ({cpu})",
    "See all downloads": "Vedi tutti i download",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Il Package Manager funziona su computer Windows, macOS e Linux. Scegli il tuo qui sotto.",
    "After it downloads, run {cmd}, then open it.": "Al termine del download, esegui {cmd}, poi aprilo.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Non sai quale Mac hai? Menu Apple, Informazioni su questo Mac: la voce Chip indica Apple Silicon, la voce Processore indica Intel.",
    "Get the Basis Package Manager": "Scarica il Basis Package Manager",
    "Other platforms": "Altre piattaforme",
    "Downloads": "Download",
    "All files on GitHub, including portable builds": "Tutti i file su GitHub, comprese le build portatili",
    "Already installed it? Try opening again": "Già installato? Prova ad aprirlo di nuovo",
    "{n} package": "{n} pacchetto",
    "{n} packages": "{n} pacchetti",
    "{n} pkg": "{n} pacch.",
    "{n} pkgs": "{n} pacch.",
    "Preset": "Preset",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Un progetto con un bpm-manifest.json adotta questo elenco come preset e continua a seguirlo man mano che cambia",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Un progetto con un bpm-manifest.json lo adotta come preset e continua a seguirlo.",
    "{n} package list": "{n} lista di pacchetti",
    "{n} package lists": "{n} liste di pacchetti",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Poi aggiunge {n} pacchetto alla copia di Basis appena clonata: selezionala nell'app.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Poi aggiunge tutti i {n} pacchetti alla copia di Basis appena clonata: selezionala nell'app.",
    "Adds all {n} package to a project you already have.": "Aggiunge {n} pacchetto a un progetto che hai già.",
    "Adds all {n} packages to a project you already have.": "Aggiunge tutti i {n} pacchetti a un progetto che hai già."
  },
  "ar": {
    "Built-in": "مدمجة",
    "Official": "رسمية",
    "Community": "مجتمعية",
    "Copied!": "تم النسخ!",
    "Copy failed": "فشل النسخ",
    "Search package lists, authors, packages…": "ابحث في قوائم الحزم والمؤلفين والحزم…",
    "Search packages, authors, tags…": "ابحث في الحزم والمؤلفين والوسوم…",
    "All packages": "كل الحزم",
    "All categories": "كل الفئات",
    "Also installs into the Basis Server: its server code is compiled into the server build": "تُثبَّت أيضًا في Basis Server: تُترجَم شيفرة الخادم الخاصة بها ضمن بناء الخادم",
    "Server": "الخادم",
    "by {author}": "بواسطة {author}",
    "License": "الرخصة",
    "Install": "تثبيت",
    "No packages found": "لم يُعثر على حزم",
    "Try a different search or filter.": "جرّب بحثًا أو مرشّحًا مختلفًا.",
    "In the Basis Package Manager": "في Basis Package Manager",
    "Open {menu} and paste:": "افتح {menu} والصق:",
    "Copy": "نسخ",
    "Or add to {file}": "أو أضف إلى {file}",
    "{n} stars": "{n} نجمة",
    "{n} forks": "{n} تفريعة",
    "License (SPDX)": "الرخصة (SPDX)",
    "License {v}": "الرخصة {v}",
    "The Basis version this package was built and tested against": "إصدار Basis الذي بُنيت هذه الحزمة واختُبرت عليه",
    "Built for Basis {v}": "مبنية لـ Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "تثبيتها يضيف أيضًا شيفرة الخادم الخاصة بها إلى بناء Basis Server",
    "Includes {name} code": "تتضمن شيفرة {name}",
    "Updated {v}": "حُدّثت {v}",
    "How to install": "طريقة التثبيت",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "يفتح تطبيق Basis Package Manager ويضيف هذه الحزمة إلى مشروعك النشط. يتطلب تثبيت التطبيق.",
    "Install in the Basis Package Manager": "ثبّت في Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "يتطلب تطبيق سطح المكتب. تفضّل القيام بذلك يدويًا؟ استخدم إحدى هذه الطرق:",
    "View on {host}": "اعرض على {host}",
    "Repository": "المستودع",
    "Website": "الموقع",
    "Donate": "تبرّع",
    "Dependencies": "التبعيات",
    "Loading dependencies…": "جارٍ تحميل التبعيات…",
    "No package lists yet": "لا توجد قوائم حزم بعد",
    "Build one from the Basis Package Manager and submit it.": "أنشئ قائمة من Basis Package Manager وأرسلها.",
    "unknown": "غير معروف",
    "Install this package list": "ثبّت قائمة الحزم هذه",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "مفعّل: استنسخ نسخة جديدة من Basis أولًا. معطّل: أضف هذه الحزم إلى مشروع لديك بالفعل.",
    "Clone a fresh Basis": "استنسخ نسخة جديدة من Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "استنسخ نسخة جديدة من Basis ({branch}) وافتحها في Unity، ثم ثبّت:",
    "Clone a fresh Basis and open it in Unity, then install:": "استنسخ نسخة جديدة من Basis وافتحها في Unity، ثم ثبّت:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "يفتح Basis Package Manager ويضيف كل الحزم إلى مشروع تختاره.",
    "Install package list in the app": "ثبّت قائمة الحزم في التطبيق",
    "No app yet? {link}.": "لا تملك التطبيق بعد؟ {link}.",
    "Get it": "احصل عليه",
    "Submit a package": "أرسل حزمة",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "الخطوة 1 من 2: الصق رابط Git الخاص بحزمتك (UPM) أو رابط مستودعها. سنقرأ ملف package.json الخاص بها بعد ذلك.",
    "Git URL (UPM)": "رابط Git (UPM)",
    "Repository URL": "رابط المستودع",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  أو  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "أدخل واحدًا على الأقل. سنقرأ منه <code>package.json</code> ونملأ مسبقًا المعرّف والاسم والإصدار وغيرها.",
    "Next →": "التالي ←",
    "Enter a Git URL or repository URL to continue.": "أدخل رابط Git أو رابط المستودع للمتابعة.",
    "Reading package.json…": "جارٍ قراءة package.json…",
    "Step 2 of 2 — check the details, then submit.": "الخطوة 2 من 2: راجع التفاصيل ثم أرسل.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ مُلئت من package.json، عدّل أي شيء يبدو غير صحيح.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "تعذّرت قراءة package.json من هذا الرابط، املأ التفاصيل يدويًا.",
    "Package id *": "معرّف الحزمة *",
    "Display name *": "الاسم المعروض *",
    "My Package": "حزمتي",
    "Description": "الوصف",
    "What does it do?": "ماذا تفعل؟",
    "Author": "المؤلف",
    "Your name": "اسمك",
    "Category": "الفئة",
    "Source (auto)": "المصدر (تلقائي)",
    "under github.com/BasisVR": "ضمن github.com/BasisVR",
    "hosted elsewhere": "مستضافة في مكان آخر",
    "Version": "الإصدار",
    "Git URL (UPM) *": "رابط Git (UPM) *",
    "Tags (comma-separated)": "الوسوم (مفصولة بفواصل)",
    "Built against Basis version": "مبنية على إصدار Basis",
    "main   or   1.2.0": "main   أو   1.2.0",
    "Unity version": "إصدار Unity",
    "SPDX identifier — e.g. MIT": "معرّف SPDX، مثل MIT",
    "Website / link": "الموقع / الرابط",
    "optional — homepage, docs, or a showcase video": "اختياري: الصفحة الرئيسية أو التوثيق أو فيديو عرض",
    "Includes Basis Server code": "تتضمن شيفرة Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "تُترجَم أيضًا ضمن Basis Server: قسم basisServer في package.json، أو ملف .asmref يشير إلى تجميعة شبكة في Basis، أو مجلد Server~.",
    "Discord invite": "دعوة Discord",
    "optional": "اختياري",
    "Donation link": "رابط التبرع",
    "from package.json — recorded automatically": "من package.json، يُسجَّل تلقائيًا",
    "Package image": "صورة الحزمة",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "استضف أيقونة مربعة <b>في مستودعك الخاص</b> ووجّهنا إليها: مسار نسبي إلى مستودعك (مثل <code>icon.png</code>) أو رابط raw كامل. بصيغة PNG أو WebP، بحجم 256×256 أو أكبر؛ وإلا فسيُستخدم الرمز التعبيري {icon}.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   أو   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "→ رجوع",
    "Submit package": "أرسل الحزمة",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "أشِر إلى صورة PNG/WebP/JPG/GIF مستضافة في مستودعك الخاص.",
    "Package id and name are required": "معرّف الحزمة واسمها مطلوبان",
    "A Git URL (GitHub or GitLab) is required": "رابط Git (من GitHub أو GitLab) مطلوب",
    "Opening a GitHub issue to submit…": "جارٍ فتح مشكلة على GitHub للإرسال…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "لم يُفتح شيء؟ هذا الزر يحيل إلى تطبيق سطح المكتب Basis Package Manager، ويبدو أنه غير مثبّت بعد. نزّله من الأسفل، ثم انقر «تثبيت» مرة أخرى.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "يستنسخ تطبيق سطح المكتب Basis نيابةً عنك ويثبّت هذه الحزم في مشاريعك.",
    "Download for {os} ({cpu})": "نزّل لـ {os} ({cpu})",
    "See all downloads": "اعرض كل التنزيلات",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "يعمل مدير الحزم على حواسيب Windows وmacOS وLinux. اختر نظامك أدناه.",
    "After it downloads, run {cmd}, then open it.": "بعد اكتمال التنزيل، شغّل {cmd} ثم افتحه.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "لست متأكدًا من نوع جهاز Mac لديك؟ من قائمة Apple اختر About This Mac: إن ظهر Chip فهو Apple Silicon، وإن ظهر Processor فهو Intel.",
    "Get the Basis Package Manager": "احصل على Basis Package Manager",
    "Other platforms": "منصات أخرى",
    "Downloads": "التنزيلات",
    "All files on GitHub, including portable builds": "كل الملفات على GitHub، بما فيها النسخ المحمولة",
    "Already installed it? Try opening again": "ثبّته بالفعل؟ جرّب فتحه مرة أخرى",
    "{n} package": "{n} حزمة",
    "{n} packages": "{n} حزم",
    "{n} pkg": "{n} حزمة",
    "{n} pkgs": "{n} حزم",
    "Preset": "إعداد مسبق",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "المشروع الذي يحتوي على bpm-manifest.json يعتمد هذه القائمة كإعداد مسبق ويواصل متابعتها كلما تغيّرت",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "المشروع الذي يحتوي على bpm-manifest.json يعتمدها كإعداد مسبق ويواصل متابعتها.",
    "{n} package list": "{n} قائمة حزم",
    "{n} package lists": "{n} قوائم حزم",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "ثم يضيف الحزمة ({n}) إلى نسخة Basis التي استنسختها للتو، اخترها في التطبيق.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "ثم يضيف كل الحزم ({n}) إلى نسخة Basis التي استنسختها للتو، اخترها في التطبيق.",
    "Adds all {n} package to a project you already have.": "يضيف الحزمة ({n}) إلى مشروع لديك بالفعل.",
    "Adds all {n} packages to a project you already have.": "يضيف كل الحزم ({n}) إلى مشروع لديك بالفعل."
  },
  "pt": {
    "Built-in": "Integrado",
    "Official": "Oficial",
    "Community": "Comunidade",
    "Copied!": "Copiado!",
    "Copy failed": "Falha ao copiar",
    "Search package lists, authors, packages…": "Buscar listas de pacotes, autores, pacotes…",
    "Search packages, authors, tags…": "Buscar pacotes, autores, tags…",
    "All packages": "Todos os pacotes",
    "All categories": "Todas as categorias",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Também é instalado no Basis Server: seu código de servidor é compilado na build do servidor",
    "Server": "Servidor",
    "by {author}": "por {author}",
    "License": "Licença",
    "Install": "Instalar",
    "No packages found": "Nenhum pacote encontrado",
    "Try a different search or filter.": "Tente outra busca ou outro filtro.",
    "In the Basis Package Manager": "No Basis Package Manager",
    "Open {menu} and paste:": "Abra {menu} e cole:",
    "Copy": "Copiar",
    "Or add to {file}": "Ou adicione a {file}",
    "{n} stars": "{n} estrelas",
    "{n} forks": "{n} forks",
    "License (SPDX)": "Licença (SPDX)",
    "License {v}": "Licença {v}",
    "The Basis version this package was built and tested against": "A versão do Basis com a qual este pacote foi criado e testado",
    "Built for Basis {v}": "Feito para o Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "Instalá-lo também adiciona seu código de servidor à build do Basis Server",
    "Includes {name} code": "Inclui código de {name}",
    "Updated {v}": "Atualizado em {v}",
    "How to install": "Como instalar",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Abre o app Basis Package Manager e adiciona este pacote ao seu projeto ativo. Requer o app instalado.",
    "Install in the Basis Package Manager": "Instalar no Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Requer o app para desktop. Prefere fazer manualmente? Use uma destas opções:",
    "View on {host}": "Ver no {host}",
    "Repository": "Repositório",
    "Website": "Site",
    "Donate": "Doar",
    "Dependencies": "Dependências",
    "Loading dependencies…": "Carregando dependências…",
    "No package lists yet": "Ainda não há listas de pacotes",
    "Build one from the Basis Package Manager and submit it.": "Monte uma no Basis Package Manager e envie.",
    "unknown": "desconhecido",
    "Install this package list": "Instalar esta lista de pacotes",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Ligado: clona um Basis novo primeiro. Desligado: adiciona estes pacotes a um projeto que você já tem.",
    "Clone a fresh Basis": "Clonar um Basis novo",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Clone um Basis novo ({branch}), abra-o no Unity e depois instale:",
    "Clone a fresh Basis and open it in Unity, then install:": "Clone um Basis novo, abra-o no Unity e depois instale:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Abre o Basis Package Manager e adiciona todos os pacotes a um projeto que você escolher.",
    "Install package list in the app": "Instalar lista de pacotes no app",
    "No app yet? {link}.": "Ainda não tem o app? {link}.",
    "Get it": "Baixe aqui",
    "Submit a package": "Enviar um pacote",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Passo 1 de 2: cole a URL Git (UPM) do seu pacote ou a URL do repositório. Em seguida, vamos ler o package.json dele.",
    "Git URL (UPM)": "URL Git (UPM)",
    "Repository URL": "URL do repositório",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/voce/repo  ou  https://gitlab.com/voce/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Informe pelo menos uma. Lemos o <code>package.json</code> e preenchemos o id, o nome, a versão e mais.",
    "Next →": "Avançar →",
    "Enter a Git URL or repository URL to continue.": "Informe uma URL Git ou a URL do repositório para continuar.",
    "Reading package.json…": "Lendo package.json…",
    "Step 2 of 2 — check the details, then submit.": "Passo 2 de 2: confira os detalhes e envie.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Preenchido a partir do package.json. Corrija o que parecer errado.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Não foi possível ler um package.json nessa URL. Preencha os detalhes manualmente.",
    "Package id *": "Id do pacote *",
    "Display name *": "Nome de exibição *",
    "My Package": "Meu pacote",
    "Description": "Descrição",
    "What does it do?": "O que ele faz?",
    "Author": "Autor",
    "Your name": "Seu nome",
    "Category": "Categoria",
    "Source (auto)": "Origem (automática)",
    "under github.com/BasisVR": "em github.com/BasisVR",
    "hosted elsewhere": "hospedado em outro lugar",
    "Version": "Versão",
    "Git URL (UPM) *": "URL Git (UPM) *",
    "Tags (comma-separated)": "Tags (separadas por vírgula)",
    "Built against Basis version": "Feito para a versão do Basis",
    "main   or   1.2.0": "main   ou   1.2.0",
    "Unity version": "Versão do Unity",
    "SPDX identifier — e.g. MIT": "Identificador SPDX, por exemplo MIT",
    "Website / link": "Site / link",
    "optional — homepage, docs, or a showcase video": "opcional: página inicial, documentação ou vídeo de demonstração",
    "Includes Basis Server code": "Inclui código do Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Também é compilado no Basis Server: uma seção basisServer no package.json, um .asmref para um assembly de rede do Basis ou uma pasta Server~.",
    "Discord invite": "Convite do Discord",
    "optional": "opcional",
    "Donation link": "Link de doação",
    "from package.json — recorded automatically": "do package.json, registrado automaticamente",
    "Package image": "Imagem do pacote",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Hospede um ícone quadrado <b>no seu próprio repositório</b> e indique onde ele está: um caminho relativo ao seu repositório (por exemplo <code>icon.png</code>) ou uma URL raw completa. PNG ou WebP, 256×256 ou maior; caso contrário, usamos o emoji {icon}.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   ou   https://raw.githubusercontent.com/voce/repo/HEAD/icon.png",
    "← Back": "← Voltar",
    "Submit package": "Enviar pacote",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Indique um PNG/WebP/JPG/GIF hospedado no seu próprio repositório.",
    "Package id and name are required": "O id e o nome do pacote são obrigatórios",
    "A Git URL (GitHub or GitLab) is required": "Uma URL Git (GitHub ou GitLab) é obrigatória",
    "Opening a GitHub issue to submit…": "Abrindo uma issue no GitHub para o envio…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Nada abriu? Esse botão passa a tarefa para o app Basis Package Manager para desktop, e parece que ele ainda não está instalado. Baixe-o abaixo e clique em Instalar de novo.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "O app para desktop clona o Basis para você e instala estes pacotes nos seus projetos.",
    "Download for {os} ({cpu})": "Baixar para {os} ({cpu})",
    "See all downloads": "Ver todos os downloads",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "O Package Manager roda em computadores Windows, macOS e Linux. Escolha o seu abaixo.",
    "After it downloads, run {cmd}, then open it.": "Depois de baixar, execute {cmd} e abra o app.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Não sabe qual Mac você tem? Menu Apple, Sobre Este Mac: se aparecer Chip, é Apple Silicon; se aparecer Processador, é Intel.",
    "Get the Basis Package Manager": "Baixe o Basis Package Manager",
    "Other platforms": "Outras plataformas",
    "Downloads": "Downloads",
    "All files on GitHub, including portable builds": "Todos os arquivos no GitHub, incluindo builds portáteis",
    "Already installed it? Try opening again": "Já instalou? Tente abrir de novo",
    "{n} package": "{n} pacote",
    "{n} packages": "{n} pacotes",
    "{n} pkg": "{n} pct",
    "{n} pkgs": "{n} pcts",
    "Preset": "Predefinição",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Um projeto com um bpm-manifest.json adota esta lista como predefinição e continua a segui-la à medida que muda",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Um projeto com um bpm-manifest.json adota-a como predefinição e continua a segui-la.",
    "{n} package list": "{n} lista de pacotes",
    "{n} package lists": "{n} listas de pacotes",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Depois adiciona o {n} pacote ao Basis que você acabou de clonar. Escolha-o no app.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Depois adiciona todos os {n} pacotes ao Basis que você acabou de clonar. Escolha-o no app.",
    "Adds all {n} package to a project you already have.": "Adiciona o {n} pacote a um projeto que você já tem.",
    "Adds all {n} packages to a project you already have.": "Adiciona todos os {n} pacotes a um projeto que você já tem."
  },
  "nl": {
    "Built-in": "Ingebouwd",
    "Official": "Officieel",
    "Community": "Community",
    "Copied!": "Gekopieerd!",
    "Copy failed": "Kopiëren mislukt",
    "Search package lists, authors, packages…": "Zoek pakketlijsten, auteurs, pakketten…",
    "Search packages, authors, tags…": "Zoek pakketten, auteurs, tags…",
    "All packages": "Alle pakketten",
    "All categories": "Alle categorieën",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Wordt ook in de Basis Server geïnstalleerd: de servercode wordt mee gecompileerd in de serverbuild",
    "Server": "Server",
    "by {author}": "door {author}",
    "License": "Licentie",
    "Install": "Installeren",
    "No packages found": "Geen pakketten gevonden",
    "Try a different search or filter.": "Probeer een andere zoekopdracht of filter.",
    "In the Basis Package Manager": "In de Basis Package Manager",
    "Open {menu} and paste:": "Open {menu} en plak:",
    "Copy": "Kopiëren",
    "Or add to {file}": "Of voeg toe aan {file}",
    "{n} stars": "{n} sterren",
    "{n} forks": "{n} forks",
    "License (SPDX)": "Licentie (SPDX)",
    "License {v}": "Licentie {v}",
    "The Basis version this package was built and tested against": "De Basis-versie waarmee dit pakket is gebouwd en getest",
    "Built for Basis {v}": "Gebouwd voor Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "Bij installatie komt de servercode ook in de Basis Server-build",
    "Includes {name} code": "Bevat {name}-code",
    "Updated {v}": "Bijgewerkt {v}",
    "How to install": "Zo installeer je het",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Opent de Basis Package Manager-app en voegt dit pakket toe aan je actieve project. De app moet geïnstalleerd zijn.",
    "Install in the Basis Package Manager": "Installeren in de Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Vereist de desktop-app. Liever met de hand? Gebruik een van deze opties:",
    "View on {host}": "Bekijk op {host}",
    "Repository": "Repository",
    "Website": "Website",
    "Donate": "Doneren",
    "Dependencies": "Afhankelijkheden",
    "Loading dependencies…": "Afhankelijkheden laden…",
    "No package lists yet": "Nog geen pakketlijsten",
    "Build one from the Basis Package Manager and submit it.": "Stel er een samen in de Basis Package Manager en dien hem in.",
    "unknown": "onbekend",
    "Install this package list": "Deze pakketlijst installeren",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Aan: eerst een nieuwe Basis clonen. Uit: deze pakketten toevoegen aan een bestaand project.",
    "Clone a fresh Basis": "Nieuwe Basis clonen",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Clone een nieuwe Basis ({branch}), open die in Unity en installeer dan:",
    "Clone a fresh Basis and open it in Unity, then install:": "Clone een nieuwe Basis, open die in Unity en installeer dan:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Opent de Basis Package Manager en voegt alle pakketten toe aan een project naar keuze.",
    "Install package list in the app": "Pakketlijst installeren in de app",
    "No app yet? {link}.": "Nog geen app? {link}.",
    "Get it": "Download hem",
    "Submit a package": "Pakket indienen",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Stap 1 van 2: plak de Git-URL (UPM) of de repository-URL van je pakket. Daarna lezen we de package.json uit.",
    "Git URL (UPM)": "Git-URL (UPM)",
    "Repository URL": "Repository-URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/jij/repo  of  https://gitlab.com/jij/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Vul er minstens één in. We lezen daaruit <code>package.json</code> en vullen alvast de id, naam, versie en meer in.",
    "Next →": "Volgende →",
    "Enter a Git URL or repository URL to continue.": "Vul een Git-URL of repository-URL in om verder te gaan.",
    "Reading package.json…": "package.json lezen…",
    "Step 2 of 2 — check the details, then submit.": "Stap 2 van 2: controleer de gegevens en dien in.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Ingevuld vanuit package.json. Pas aan wat niet klopt.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Kon geen package.json lezen op die URL. Vul de gegevens met de hand in.",
    "Package id *": "Pakket-id *",
    "Display name *": "Weergavenaam *",
    "My Package": "Mijn pakket",
    "Description": "Beschrijving",
    "What does it do?": "Wat doet het?",
    "Author": "Auteur",
    "Your name": "Je naam",
    "Category": "Categorie",
    "Source (auto)": "Bron (automatisch)",
    "under github.com/BasisVR": "onder github.com/BasisVR",
    "hosted elsewhere": "elders gehost",
    "Version": "Versie",
    "Git URL (UPM) *": "Git-URL (UPM) *",
    "Tags (comma-separated)": "Tags (kommagescheiden)",
    "Built against Basis version": "Gebouwd tegen Basis-versie",
    "main   or   1.2.0": "main   of   1.2.0",
    "Unity version": "Unity-versie",
    "SPDX identifier — e.g. MIT": "SPDX-identifier, bijv. MIT",
    "Website / link": "Website / link",
    "optional — homepage, docs, or a showcase video": "optioneel: homepage, documentatie of een showcasevideo",
    "Includes Basis Server code": "Bevat Basis Server-code",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Wordt ook in de Basis Server gecompileerd: een basisServer-sectie in package.json, een .asmref naar een Basis-netwerkassembly of een Server~-map.",
    "Discord invite": "Discord-uitnodiging",
    "optional": "optioneel",
    "Donation link": "Donatielink",
    "from package.json — recorded automatically": "uit package.json, wordt automatisch vastgelegd",
    "Package image": "Pakketafbeelding",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Host een vierkant icoon <b>in je eigen repo</b> en verwijs ons ernaar: een pad binnen je repo (bijv. <code>icon.png</code>) of een volledige raw-URL. PNG of WebP, 256×256+; anders wordt de {icon}-emoji gebruikt.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   of   https://raw.githubusercontent.com/jij/repo/HEAD/icon.png",
    "← Back": "← Terug",
    "Submit package": "Pakket indienen",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Verwijs naar een PNG/WebP/JPG/GIF in je eigen repo.",
    "Package id and name are required": "Pakket-id en naam zijn verplicht",
    "A Git URL (GitHub or GitLab) is required": "Een Git-URL (GitHub of GitLab) is verplicht",
    "Opening a GitHub issue to submit…": "GitHub-issue openen om in te dienen…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Gebeurde er niets? Die knop geeft het door aan de Basis Package Manager-desktopapp, en die lijkt nog niet geïnstalleerd. Download hem hieronder en klik daarna opnieuw op Installeren.",
    "The desktop app clones Basis for you and installs these packages into your projects.": "De desktop-app clonet Basis voor je en installeert deze pakketten in je projecten.",
    "Download for {os} ({cpu})": "Downloaden voor {os} ({cpu})",
    "See all downloads": "Alle downloads bekijken",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "De Package Manager draait op Windows-, macOS- en Linux-computers. Kies hieronder de jouwe.",
    "After it downloads, run {cmd}, then open it.": "Voer na het downloaden {cmd} uit en open hem daarna.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Weet je niet welke Mac je hebt? Apple-menu, Over deze Mac: staat er Chip, dan is het Apple Silicon; staat er Processor, dan is het Intel.",
    "Get the Basis Package Manager": "Download de Basis Package Manager",
    "Other platforms": "Andere platforms",
    "Downloads": "Downloads",
    "All files on GitHub, including portable builds": "Alle bestanden op GitHub, inclusief portable builds",
    "Already installed it? Try opening again": "Al geïnstalleerd? Probeer opnieuw te openen",
    "{n} package": "{n} pakket",
    "{n} packages": "{n} pakketten",
    "{n} pkg": "{n} pkt",
    "{n} pkgs": "{n} pkt",
    "Preset": "Voorinstelling",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Een project met een bpm-manifest.json neemt deze lijst als voorinstelling en blijft hem volgen wanneer hij verandert",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Een project met een bpm-manifest.json neemt hem als voorinstelling en blijft hem volgen.",
    "{n} package list": "{n} pakketlijst",
    "{n} package lists": "{n} pakketlijsten",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Voegt daarna het {n} pakket toe aan de Basis die je net hebt gecloned. Kies die in de app.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Voegt daarna alle {n} pakketten toe aan de Basis die je net hebt gecloned. Kies die in de app.",
    "Adds all {n} package to a project you already have.": "Voegt het {n} pakket toe aan een bestaand project.",
    "Adds all {n} packages to a project you already have.": "Voegt alle {n} pakketten toe aan een bestaand project."
  },
  "zh-hans": {
    "Built-in": "内置",
    "Official": "官方",
    "Community": "社区",
    "Copied!": "已复制！",
    "Copy failed": "复制失败",
    "Search package lists, authors, packages…": "搜索扩展包列表、作者、扩展包…",
    "Search packages, authors, tags…": "搜索扩展包、作者、标签…",
    "All packages": "全部扩展包",
    "All categories": "全部分类",
    "Also installs into the Basis Server: its server code is compiled into the server build": "同时安装到 Basis Server：其服务器代码会编译进服务器构建",
    "Server": "服务器",
    "by {author}": "作者：{author}",
    "License": "许可证",
    "Install": "安装",
    "No packages found": "未找到扩展包",
    "Try a different search or filter.": "请尝试其他搜索词或筛选条件。",
    "In the Basis Package Manager": "在 Basis Package Manager 中",
    "Open {menu} and paste:": "打开 {menu} 并粘贴：",
    "Copy": "复制",
    "Or add to {file}": "或添加到 {file}",
    "{n} stars": "{n} 个星标",
    "{n} forks": "{n} 个 Fork",
    "License (SPDX)": "许可证（SPDX）",
    "License {v}": "许可证 {v}",
    "The Basis version this package was built and tested against": "构建和测试此扩展包时所用的 Basis 版本",
    "Built for Basis {v}": "适用于 Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "安装后还会将其服务器代码加入 Basis Server 构建",
    "Includes {name} code": "包含 {name} 代码",
    "Updated {v}": "更新于 {v}",
    "How to install": "安装方法",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "打开 Basis Package Manager 应用，并将此扩展包添加到当前项目。需要已安装该应用。",
    "Install in the Basis Package Manager": "在 Basis Package Manager 中安装",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "需要桌面应用。想手动操作？可使用以下任一方式：",
    "View on {host}": "在 {host} 上查看",
    "Repository": "仓库",
    "Website": "网站",
    "Donate": "捐助",
    "Dependencies": "依赖项",
    "Loading dependencies…": "正在加载依赖项…",
    "No package lists yet": "暂无扩展包列表",
    "Build one from the Basis Package Manager and submit it.": "在 Basis Package Manager 中创建一个并提交。",
    "unknown": "未知",
    "Install this package list": "安装此扩展包列表",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "开启：先克隆一份全新的 Basis。关闭：将这些扩展包添加到你已有的项目中。",
    "Clone a fresh Basis": "克隆全新的 Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "克隆全新的 Basis（{branch}）并在 Unity 中打开，然后安装：",
    "Clone a fresh Basis and open it in Unity, then install:": "克隆全新的 Basis 并在 Unity 中打开，然后安装：",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "打开 Basis Package Manager，并将所有扩展包添加到你选择的项目中。",
    "Install package list in the app": "在应用中安装扩展包列表",
    "No app yet? {link}.": "还没有应用？{link}。",
    "Get it": "立即获取",
    "Submit a package": "提交扩展包",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "第 1 步（共 2 步）：粘贴扩展包的 Git URL（UPM）或仓库 URL。接下来我们会读取它的 package.json。",
    "Git URL (UPM)": "Git URL（UPM）",
    "Repository URL": "仓库 URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  或  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "至少填写一项。我们会从中读取 <code>package.json</code>，并预先填好 ID、名称、版本等信息。",
    "Next →": "下一步 →",
    "Enter a Git URL or repository URL to continue.": "请输入 Git URL 或仓库 URL 以继续。",
    "Reading package.json…": "正在读取 package.json…",
    "Step 2 of 2 — check the details, then submit.": "第 2 步（共 2 步）：核对信息，然后提交。",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ 已根据 package.json 填写，如有不对请修改。",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "无法从该 URL 读取 package.json，请手动填写信息。",
    "Package id *": "扩展包 ID *",
    "Display name *": "显示名称 *",
    "My Package": "我的扩展包",
    "Description": "描述",
    "What does it do?": "它有什么用？",
    "Author": "作者",
    "Your name": "你的名字",
    "Category": "分类",
    "Source (auto)": "来源（自动）",
    "under github.com/BasisVR": "位于 github.com/BasisVR 下",
    "hosted elsewhere": "托管于其他位置",
    "Version": "版本",
    "Git URL (UPM) *": "Git URL（UPM）*",
    "Tags (comma-separated)": "标签（以逗号分隔）",
    "Built against Basis version": "适配的 Basis 版本",
    "main   or   1.2.0": "main   或   1.2.0",
    "Unity version": "Unity 版本",
    "SPDX identifier — e.g. MIT": "SPDX 标识符，例如 MIT",
    "Website / link": "网站 / 链接",
    "optional — homepage, docs, or a showcase video": "可选：主页、文档或展示视频",
    "Includes Basis Server code": "包含 Basis Server 代码",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "它还会编译进 Basis Server：package.json 中的 basisServer 部分、指向 Basis 网络程序集的 .asmref，或 Server~ 文件夹。",
    "Discord invite": "Discord 邀请链接",
    "optional": "可选",
    "Donation link": "捐助链接",
    "from package.json — recorded automatically": "来自 package.json，自动记录",
    "Package image": "扩展包图片",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "将一个方形图标托管<b>在你自己的仓库中</b>并告诉我们位置：可以是相对于仓库的路径（例如 <code>icon.png</code>），也可以是完整的 raw URL。PNG 或 WebP，256×256 以上；否则将使用 {icon} 表情符号。",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   或   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "← 返回",
    "Submit package": "提交扩展包",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "请指向托管在你自己仓库中的 PNG/WebP/JPG/GIF。",
    "Package id and name are required": "扩展包 ID 和名称为必填项",
    "A Git URL (GitHub or GitLab) is required": "必须提供 Git URL（GitHub 或 GitLab）",
    "Opening a GitHub issue to submit…": "正在打开 GitHub Issue 以提交…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "没有打开任何东西？该按钮会交由 Basis Package Manager 桌面应用处理，而你似乎还没有安装它。请在下方下载，然后再次点击“安装”。",
    "The desktop app clones Basis for you and installs these packages into your projects.": "桌面应用会为你克隆 Basis，并将这些扩展包安装到你的项目中。",
    "Download for {os} ({cpu})": "下载 {os} 版（{cpu}）",
    "See all downloads": "查看全部下载",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Package Manager 可在 Windows、macOS 和 Linux 电脑上运行。请在下方选择你的系统。",
    "After it downloads, run {cmd}, then open it.": "下载完成后，运行 {cmd}，然后打开它。",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "不确定你的 Mac 型号？打开苹果菜单 > 关于本机：显示“芯片”即为 Apple Silicon，显示“处理器”即为 Intel。",
    "Get the Basis Package Manager": "获取 Basis Package Manager",
    "Other platforms": "其他平台",
    "Downloads": "下载",
    "All files on GitHub, including portable builds": "GitHub 上的全部文件，包括便携版",
    "Already installed it? Try opening again": "已经安装了？再试着打开一次",
    "{n} package": "{n} 个扩展包",
    "{n} packages": "{n} 个扩展包",
    "{n} pkg": "{n} 个包",
    "{n} pkgs": "{n} 个包",
    "Preset": "预设",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "带有 bpm-manifest.json 的项目会把此列表作为预设，并随列表的变化持续跟进",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "带有 bpm-manifest.json 的项目会把它作为预设并持续跟进。",
    "{n} package list": "{n} 个扩展包列表",
    "{n} package lists": "{n} 个扩展包列表",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "随后将这 {n} 个扩展包添加到你刚克隆的 Basis 中，请在应用中选择它。",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "随后将全部 {n} 个扩展包添加到你刚克隆的 Basis 中，请在应用中选择它。",
    "Adds all {n} package to a project you already have.": "将这 {n} 个扩展包添加到你已有的项目中。",
    "Adds all {n} packages to a project you already have.": "将全部 {n} 个扩展包添加到你已有的项目中。"
  },
  "ru": {
    "Built-in": "Встроенный",
    "Official": "Официальный",
    "Community": "Сообщество",
    "Copied!": "Скопировано!",
    "Copy failed": "Не удалось скопировать",
    "Search package lists, authors, packages…": "Поиск наборов пакетов, авторов, пакетов…",
    "Search packages, authors, tags…": "Поиск пакетов, авторов, тегов…",
    "All packages": "Все пакеты",
    "All categories": "Все категории",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Также устанавливается в Basis Server: его серверный код компилируется в сборку сервера",
    "Server": "Сервер",
    "by {author}": "автор: {author}",
    "License": "Лицензия",
    "Install": "Установить",
    "No packages found": "Пакеты не найдены",
    "Try a different search or filter.": "Попробуйте другой запрос или фильтр.",
    "In the Basis Package Manager": "В Basis Package Manager",
    "Open {menu} and paste:": "Откройте {menu} и вставьте:",
    "Copy": "Копировать",
    "Or add to {file}": "Или добавьте в {file}",
    "{n} stars": "Звёзд: {n}",
    "{n} forks": "Форков: {n}",
    "License (SPDX)": "Лицензия (SPDX)",
    "License {v}": "Лицензия {v}",
    "The Basis version this package was built and tested against": "Версия Basis, с которой этот пакет собран и протестирован",
    "Built for Basis {v}": "Для Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "При установке его серверный код также добавляется в сборку Basis Server",
    "Includes {name} code": "Содержит код {name}",
    "Updated {v}": "Обновлено {v}",
    "How to install": "Как установить",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Открывает приложение Basis Package Manager и добавляет этот пакет в ваш активный проект. Приложение должно быть установлено.",
    "Install in the Basis Package Manager": "Установить в Basis Package Manager",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "Нужно настольное приложение. Хотите вручную? Используйте один из способов:",
    "View on {host}": "Открыть на {host}",
    "Repository": "Репозиторий",
    "Website": "Сайт",
    "Donate": "Пожертвовать",
    "Dependencies": "Зависимости",
    "Loading dependencies…": "Загрузка зависимостей…",
    "No package lists yet": "Наборов пакетов пока нет",
    "Build one from the Basis Package Manager and submit it.": "Соберите набор в Basis Package Manager и отправьте его.",
    "unknown": "неизвестно",
    "Install this package list": "Установить этот набор пакетов",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "Вкл.: сначала клонировать чистый Basis. Выкл.: добавить пакеты в уже существующий проект.",
    "Clone a fresh Basis": "Клонировать чистый Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Клонируйте чистый Basis ({branch}), откройте его в Unity, затем установите:",
    "Clone a fresh Basis and open it in Unity, then install:": "Клонируйте чистый Basis, откройте его в Unity, затем установите:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Открывает Basis Package Manager и добавляет все пакеты в выбранный вами проект.",
    "Install package list in the app": "Установить набор в приложении",
    "No app yet? {link}.": "Ещё нет приложения? {link}.",
    "Get it": "Скачайте его",
    "Submit a package": "Предложить пакет",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Шаг 1 из 2: вставьте Git URL пакета (UPM) или URL его репозитория. Затем мы прочитаем его package.json.",
    "Git URL (UPM)": "Git URL (UPM)",
    "Repository URL": "URL репозитория",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  или  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Укажите хотя бы один. Мы прочитаем из него <code>package.json</code> и заполним id, название, версию и другое.",
    "Next →": "Далее →",
    "Enter a Git URL or repository URL to continue.": "Чтобы продолжить, введите Git URL или URL репозитория.",
    "Reading package.json…": "Чтение package.json…",
    "Step 2 of 2 — check the details, then submit.": "Шаг 2 из 2: проверьте данные и отправьте.",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ Заполнено из package.json. Исправьте, если что-то не так.",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "Не удалось прочитать package.json по этому URL. Заполните данные вручную.",
    "Package id *": "Id пакета *",
    "Display name *": "Отображаемое название *",
    "My Package": "Мой пакет",
    "Description": "Описание",
    "What does it do?": "Что он делает?",
    "Author": "Автор",
    "Your name": "Ваше имя",
    "Category": "Категория",
    "Source (auto)": "Источник (авто)",
    "under github.com/BasisVR": "в github.com/BasisVR",
    "hosted elsewhere": "размещён в другом месте",
    "Version": "Версия",
    "Git URL (UPM) *": "Git URL (UPM) *",
    "Tags (comma-separated)": "Теги (через запятую)",
    "Built against Basis version": "Собран для версии Basis",
    "main   or   1.2.0": "main   или   1.2.0",
    "Unity version": "Версия Unity",
    "SPDX identifier — e.g. MIT": "Идентификатор SPDX, например MIT",
    "Website / link": "Сайт / ссылка",
    "optional — homepage, docs, or a showcase video": "необязательно: домашняя страница, документация или демо-видео",
    "Includes Basis Server code": "Содержит код Basis Server",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "Также компилируется в Basis Server: раздел basisServer в package.json, .asmref на сетевую сборку Basis или папка Server~.",
    "Discord invite": "Приглашение в Discord",
    "optional": "необязательно",
    "Donation link": "Ссылка для пожертвований",
    "from package.json — recorded automatically": "из package.json, записывается автоматически",
    "Package image": "Изображение пакета",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "Разместите квадратную иконку <b>в своём репозитории</b> и укажите её: путь относительно репозитория (например, <code>icon.png</code>) или полный raw URL. PNG или WebP, от 256×256; иначе используется эмодзи {icon}.",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   или   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "← Назад",
    "Submit package": "Отправить пакет",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Укажите PNG/WebP/JPG/GIF, размещённый в вашем репозитории.",
    "Package id and name are required": "Нужны id и название пакета",
    "A Git URL (GitHub or GitLab) is required": "Нужен Git URL (GitHub или GitLab)",
    "Opening a GitHub issue to submit…": "Открываем GitHub issue для отправки…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "Ничего не открылось? Эта кнопка передаёт управление настольному приложению Basis Package Manager, а оно, похоже, ещё не установлено. Скачайте его ниже и снова нажмите «Установить».",
    "The desktop app clones Basis for you and installs these packages into your projects.": "Настольное приложение само клонирует Basis и устанавливает эти пакеты в ваши проекты.",
    "Download for {os} ({cpu})": "Скачать для {os} ({cpu})",
    "See all downloads": "Все загрузки",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Package Manager работает на компьютерах с Windows, macOS и Linux. Выберите свою систему ниже.",
    "After it downloads, run {cmd}, then open it.": "После загрузки выполните {cmd}, затем откройте приложение.",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "Не знаете, какой у вас Mac? Меню Apple, «Об этом Mac»: «Чип» означает Apple Silicon, «Процессор» означает Intel.",
    "Get the Basis Package Manager": "Скачать Basis Package Manager",
    "Other platforms": "Другие платформы",
    "Downloads": "Загрузки",
    "All files on GitHub, including portable builds": "Все файлы на GitHub, включая портативные сборки",
    "Already installed it? Try opening again": "Уже установили? Попробуйте открыть снова",
    "{n} package": "Пакетов: {n}",
    "{n} packages": "Пакетов: {n}",
    "{n} pkg": "{n} пак.",
    "{n} pkgs": "{n} пак.",
    "Preset": "Пресет",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "Проект с bpm-manifest.json берёт этот список как пресет и продолжает следовать ему при изменениях",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "Проект с bpm-manifest.json берёт его как пресет и продолжает ему следовать.",
    "{n} package list": "Наборов: {n}",
    "{n} package lists": "Наборов: {n}",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Затем добавляет все пакеты ({n}) в только что клонированный Basis: выберите его в приложении.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Затем добавляет все пакеты ({n}) в только что клонированный Basis: выберите его в приложении.",
    "Adds all {n} package to a project you already have.": "Добавляет все пакеты ({n}) в уже существующий проект.",
    "Adds all {n} packages to a project you already have.": "Добавляет все пакеты ({n}) в уже существующий проект."
  },
  "zh-hant": {
    "Built-in": "內建",
    "Official": "官方",
    "Community": "社群",
    "Copied!": "已複製！",
    "Copy failed": "複製失敗",
    "Search package lists, authors, packages…": "搜尋套件清單、作者、套件…",
    "Search packages, authors, tags…": "搜尋套件、作者、標籤…",
    "All packages": "所有套件",
    "All categories": "所有類別",
    "Also installs into the Basis Server: its server code is compiled into the server build": "也會安裝到 Basis Server：其伺服器程式碼會編譯進伺服器組建",
    "Server": "伺服器",
    "by {author}": "作者：{author}",
    "License": "授權",
    "Install": "安裝",
    "No packages found": "找不到套件",
    "Try a different search or filter.": "請試試其他搜尋字詞或篩選條件。",
    "In the Basis Package Manager": "在 Basis Package Manager 中",
    "Open {menu} and paste:": "開啟 {menu} 並貼上：",
    "Copy": "複製",
    "Or add to {file}": "或加入 {file}",
    "{n} stars": "{n} 顆星",
    "{n} forks": "{n} 個分支",
    "License (SPDX)": "授權（SPDX）",
    "License {v}": "授權 {v}",
    "The Basis version this package was built and tested against": "此套件組建與測試時所用的 Basis 版本",
    "Built for Basis {v}": "適用 Basis {v}",
    "Installing it also adds its server code to the Basis Server build": "安裝後也會把其伺服器程式碼加入 Basis Server 組建",
    "Includes {name} code": "包含 {name} 程式碼",
    "Updated {v}": "更新於 {v}",
    "How to install": "安裝方式",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "開啟 Basis Package Manager 應用程式，並將此套件加入你目前的專案。需先安裝該應用程式。",
    "Install in the Basis Package Manager": "在 Basis Package Manager 中安裝",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "需要桌面應用程式。想手動安裝？請使用以下任一方式：",
    "View on {host}": "在 {host} 上檢視",
    "Repository": "儲存庫",
    "Website": "網站",
    "Donate": "贊助",
    "Dependencies": "相依套件",
    "Loading dependencies…": "正在載入相依套件…",
    "No package lists yet": "尚無套件清單",
    "Build one from the Basis Package Manager and submit it.": "在 Basis Package Manager 中建立一份並提交。",
    "unknown": "未知",
    "Install this package list": "安裝此套件清單",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "開啟：先複製一份全新的 Basis。關閉：將這些套件加入你現有的專案。",
    "Clone a fresh Basis": "複製全新的 Basis",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "複製全新的 Basis（{branch}）並在 Unity 中開啟，然後安裝：",
    "Clone a fresh Basis and open it in Unity, then install:": "複製全新的 Basis 並在 Unity 中開啟，然後安裝：",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "開啟 Basis Package Manager，並將所有套件加入你選擇的專案。",
    "Install package list in the app": "在應用程式中安裝套件清單",
    "No app yet? {link}.": "還沒有應用程式？{link}。",
    "Get it": "立即取得",
    "Submit a package": "提交套件",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "第 1 步（共 2 步）：貼上你套件的 Git URL（UPM）或儲存庫網址。接著我們會讀取它的 package.json。",
    "Git URL (UPM)": "Git URL（UPM）",
    "Repository URL": "儲存庫網址",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  或  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "請至少輸入一項。我們會從中讀取 <code>package.json</code>，並預先填入 ID、名稱、版本等資訊。",
    "Next →": "下一步 →",
    "Enter a Git URL or repository URL to continue.": "請輸入 Git URL 或儲存庫網址以繼續。",
    "Reading package.json…": "正在讀取 package.json…",
    "Step 2 of 2 — check the details, then submit.": "第 2 步（共 2 步）：確認詳細資料後提交。",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ 已從 package.json 填入，如有不對請自行修改。",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "無法從該網址讀取 package.json，請手動填寫詳細資料。",
    "Package id *": "套件 ID *",
    "Display name *": "顯示名稱 *",
    "My Package": "我的套件",
    "Description": "說明",
    "What does it do?": "它的用途是什麼？",
    "Author": "作者",
    "Your name": "你的名字",
    "Category": "類別",
    "Source (auto)": "來源（自動）",
    "under github.com/BasisVR": "位於 github.com/BasisVR 下",
    "hosted elsewhere": "託管於其他地方",
    "Version": "版本",
    "Git URL (UPM) *": "Git URL（UPM）*",
    "Tags (comma-separated)": "標籤（以逗號分隔）",
    "Built against Basis version": "組建所用的 Basis 版本",
    "main   or   1.2.0": "main   或   1.2.0",
    "Unity version": "Unity 版本",
    "SPDX identifier — e.g. MIT": "SPDX 識別碼，例如 MIT",
    "Website / link": "網站／連結",
    "optional — homepage, docs, or a showcase video": "選填：首頁、文件或展示影片",
    "Includes Basis Server code": "包含 Basis Server 程式碼",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "它也會編譯進 Basis Server：package.json 中的 basisServer 區段、指向 Basis 網路組件的 .asmref，或 Server~ 資料夾。",
    "Discord invite": "Discord 邀請連結",
    "optional": "選填",
    "Donation link": "贊助連結",
    "from package.json — recorded automatically": "來自 package.json，自動記錄",
    "Package image": "套件圖片",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "請將正方形圖示放在<b>你自己的儲存庫</b>中並告訴我們位置：可以是相對於儲存庫的路徑（例如 <code>icon.png</code>），或完整的 raw 網址。格式為 PNG 或 WebP，256×256 以上；否則會使用 {icon} 表情符號。",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   或   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "← 返回",
    "Submit package": "提交套件",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "請指向託管於你自己儲存庫中的 PNG/WebP/JPG/GIF。",
    "Package id and name are required": "套件 ID 與名稱為必填",
    "A Git URL (GitHub or GitLab) is required": "必須提供 Git URL（GitHub 或 GitLab）",
    "Opening a GitHub issue to submit…": "正在開啟 GitHub Issue 以提交…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "沒有任何反應？這個按鈕會交由 Basis Package Manager 桌面應用程式處理，而你似乎尚未安裝。請從下方下載，然後再按一次「安裝」。",
    "The desktop app clones Basis for you and installs these packages into your projects.": "桌面應用程式會幫你複製 Basis，並將這些套件安裝到你的專案中。",
    "Download for {os} ({cpu})": "下載 {os} 版（{cpu}）",
    "See all downloads": "查看所有下載",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "套件管理器可在 Windows、macOS 與 Linux 電腦上執行。請在下方選擇你的系統。",
    "After it downloads, run {cmd}, then open it.": "下載完成後，執行 {cmd}，然後開啟它。",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "不確定你的 Mac 是哪一種？請開啟 Apple 選單中的「關於這台 Mac」：顯示「晶片」代表 Apple Silicon，顯示「處理器」代表 Intel。",
    "Get the Basis Package Manager": "取得 Basis Package Manager",
    "Other platforms": "其他平台",
    "Downloads": "下載",
    "All files on GitHub, including portable builds": "GitHub 上的所有檔案，包含免安裝版",
    "Already installed it? Try opening again": "已經安裝了嗎？請再試著開啟一次",
    "{n} package": "{n} 個套件",
    "{n} packages": "{n} 個套件",
    "{n} pkg": "{n} 個套件",
    "{n} pkgs": "{n} 個套件",
    "Preset": "預設",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "含有 bpm-manifest.json 的專案會把此清單作為預設，並隨清單的變更持續跟進",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "含有 bpm-manifest.json 的專案會把它作為預設並持續跟進。",
    "{n} package list": "{n} 份套件清單",
    "{n} package lists": "{n} 份套件清單",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "接著把全部 {n} 個套件加入你剛複製的 Basis，請在應用程式中選擇它。",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "接著把全部 {n} 個套件加入你剛複製的 Basis，請在應用程式中選擇它。",
    "Adds all {n} package to a project you already have.": "把全部 {n} 個套件加入你現有的專案。",
    "Adds all {n} packages to a project you already have.": "把全部 {n} 個套件加入你現有的專案。"
  },
  "hi": {
    "Built-in": "बिल्ट-इन",
    "Official": "आधिकारिक",
    "Community": "कम्युनिटी",
    "Copied!": "कॉपी हो गया!",
    "Copy failed": "कॉपी नहीं हो सका",
    "Search package lists, authors, packages…": "पैकेज सूचियाँ, लेखक, पैकेज खोजें…",
    "Search packages, authors, tags…": "पैकेज, लेखक, टैग खोजें…",
    "All packages": "सभी पैकेज",
    "All categories": "सभी श्रेणियाँ",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Basis Server में भी इंस्टॉल होता है: इसका सर्वर कोड सर्वर बिल्ड में कंपाइल होता है",
    "Server": "सर्वर",
    "by {author}": "{author} द्वारा",
    "License": "लाइसेंस",
    "Install": "इंस्टॉल करें",
    "No packages found": "कोई पैकेज नहीं मिला",
    "Try a different search or filter.": "कोई दूसरी खोज या फ़िल्टर आज़माएँ।",
    "In the Basis Package Manager": "Basis Package Manager में",
    "Open {menu} and paste:": "{menu} खोलें और पेस्ट करें:",
    "Copy": "कॉपी करें",
    "Or add to {file}": "या {file} में जोड़ें",
    "{n} stars": "{n} स्टार",
    "{n} forks": "{n} फ़ोर्क",
    "License (SPDX)": "लाइसेंस (SPDX)",
    "License {v}": "लाइसेंस {v}",
    "The Basis version this package was built and tested against": "वह Basis वर्ज़न जिस पर यह पैकेज बनाया और टेस्ट किया गया था",
    "Built for Basis {v}": "Basis {v} के लिए बना",
    "Installing it also adds its server code to the Basis Server build": "इसे इंस्टॉल करने पर इसका सर्वर कोड Basis Server बिल्ड में भी जुड़ जाता है",
    "Includes {name} code": "{name} कोड शामिल है",
    "Updated {v}": "अपडेट: {v}",
    "How to install": "इंस्टॉल कैसे करें",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Basis Package Manager ऐप खोलता है और यह पैकेज आपके सक्रिय प्रोजेक्ट में जोड़ता है। ऐप इंस्टॉल होना ज़रूरी है।",
    "Install in the Basis Package Manager": "Basis Package Manager में इंस्टॉल करें",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "डेस्कटॉप ऐप ज़रूरी है। ख़ुद हाथ से करना चाहते हैं? इनमें से कोई एक तरीका अपनाएँ:",
    "View on {host}": "{host} पर देखें",
    "Repository": "रिपॉज़िटरी",
    "Website": "वेबसाइट",
    "Donate": "दान करें",
    "Dependencies": "डिपेंडेंसी",
    "Loading dependencies…": "डिपेंडेंसी लोड हो रही हैं…",
    "No package lists yet": "अभी कोई पैकेज सूची नहीं है",
    "Build one from the Basis Package Manager and submit it.": "Basis Package Manager में एक सूची बनाएँ और उसे सबमिट करें।",
    "unknown": "अज्ञात",
    "Install this package list": "यह पैकेज सूची इंस्टॉल करें",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "चालू: पहले एक नया Basis क्लोन करें। बंद: ये पैकेज अपने मौजूदा प्रोजेक्ट में जोड़ें।",
    "Clone a fresh Basis": "नया Basis क्लोन करें",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "नया Basis ({branch}) क्लोन करें और उसे Unity में खोलें, फिर इंस्टॉल करें:",
    "Clone a fresh Basis and open it in Unity, then install:": "नया Basis क्लोन करें और उसे Unity में खोलें, फिर इंस्टॉल करें:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Basis Package Manager खोलता है और हर पैकेज को आपके चुने हुए प्रोजेक्ट में जोड़ता है।",
    "Install package list in the app": "ऐप में पैकेज सूची इंस्टॉल करें",
    "No app yet? {link}.": "अभी ऐप नहीं है? {link}।",
    "Get it": "इसे पाएँ",
    "Submit a package": "पैकेज सबमिट करें",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "चरण 1/2: अपने पैकेज का Git URL (UPM) या उसकी रिपॉज़िटरी का URL पेस्ट करें। इसके बाद हम उसका package.json पढ़ेंगे।",
    "Git URL (UPM)": "Git URL (UPM)",
    "Repository URL": "रिपॉज़िटरी URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  या  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "कम से कम एक भरें। हम उससे <code>package.json</code> पढ़कर id, नाम, वर्ज़न और बाकी जानकारी पहले से भर देते हैं।",
    "Next →": "आगे →",
    "Enter a Git URL or repository URL to continue.": "आगे बढ़ने के लिए Git URL या रिपॉज़िटरी URL डालें।",
    "Reading package.json…": "package.json पढ़ा जा रहा है…",
    "Step 2 of 2 — check the details, then submit.": "चरण 2/2: जानकारी जाँचें, फिर सबमिट करें।",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ package.json से भरा गया। जो ठीक न लगे उसे बदल दें।",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "उस URL पर package.json नहीं पढ़ा जा सका। जानकारी हाथ से भरें।",
    "Package id *": "पैकेज id *",
    "Display name *": "डिस्प्ले नाम *",
    "My Package": "मेरा पैकेज",
    "Description": "विवरण",
    "What does it do?": "यह क्या करता है?",
    "Author": "लेखक",
    "Your name": "आपका नाम",
    "Category": "श्रेणी",
    "Source (auto)": "स्रोत (स्वचालित)",
    "under github.com/BasisVR": "github.com/BasisVR के अंतर्गत",
    "hosted elsewhere": "कहीं और होस्ट किया गया",
    "Version": "वर्ज़न",
    "Git URL (UPM) *": "Git URL (UPM) *",
    "Tags (comma-separated)": "टैग (कॉमा से अलग करें)",
    "Built against Basis version": "किस Basis वर्ज़न पर बना",
    "main   or   1.2.0": "main   या   1.2.0",
    "Unity version": "Unity वर्ज़न",
    "SPDX identifier — e.g. MIT": "SPDX पहचानकर्ता, जैसे MIT",
    "Website / link": "वेबसाइट / लिंक",
    "optional — homepage, docs, or a showcase video": "वैकल्पिक: होमपेज, दस्तावेज़ या कोई शोकेस वीडियो",
    "Includes Basis Server code": "Basis Server कोड शामिल है",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "यह Basis Server में भी कंपाइल होता है: package.json में basisServer सेक्शन, किसी Basis नेटवर्क असेंबली में .asmref, या Server~ फ़ोल्डर।",
    "Discord invite": "Discord इनवाइट",
    "optional": "वैकल्पिक",
    "Donation link": "दान लिंक",
    "from package.json — recorded automatically": "package.json से, अपने आप दर्ज",
    "Package image": "पैकेज इमेज",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "एक वर्गाकार आइकन <b>अपनी ही रिपॉज़िटरी में</b> होस्ट करें और उसका पता दें: आपकी रिपॉज़िटरी के सापेक्ष पाथ (जैसे <code>icon.png</code>) या पूरा raw URL। PNG या WebP, 256×256 या बड़ा; वरना {icon} इमोजी इस्तेमाल होगा।",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   या   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "← वापस",
    "Submit package": "पैकेज सबमिट करें",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "अपनी रिपॉज़िटरी में होस्ट की गई PNG/WebP/JPG/GIF का पता दें।",
    "Package id and name are required": "पैकेज id और नाम ज़रूरी हैं",
    "A Git URL (GitHub or GitLab) is required": "Git URL (GitHub या GitLab) ज़रूरी है",
    "Opening a GitHub issue to submit…": "सबमिट करने के लिए GitHub इश्यू खोला जा रहा है…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "कुछ नहीं खुला? वह बटन Basis Package Manager डेस्कटॉप ऐप को काम सौंपता है, और लगता है वह अभी इंस्टॉल नहीं है। नीचे से इसे डाउनलोड करें, फिर दोबारा इंस्टॉल करें पर क्लिक करें।",
    "The desktop app clones Basis for you and installs these packages into your projects.": "डेस्कटॉप ऐप आपके लिए Basis क्लोन करता है और ये पैकेज आपके प्रोजेक्ट्स में इंस्टॉल करता है।",
    "Download for {os} ({cpu})": "{os} ({cpu}) के लिए डाउनलोड करें",
    "See all downloads": "सभी डाउनलोड देखें",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Package Manager Windows, macOS और Linux कंप्यूटरों पर चलता है। नीचे अपना चुनें।",
    "After it downloads, run {cmd}, then open it.": "डाउनलोड होने के बाद {cmd} चलाएँ, फिर इसे खोलें।",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "पता नहीं आपका Mac कौन-सा है? Apple मेनू, About This Mac देखें: Chip लिखा हो तो Apple Silicon, Processor लिखा हो तो Intel।",
    "Get the Basis Package Manager": "Basis Package Manager पाएँ",
    "Other platforms": "अन्य प्लेटफ़ॉर्म",
    "Downloads": "डाउनलोड",
    "All files on GitHub, including portable builds": "GitHub पर सभी फ़ाइलें, पोर्टेबल बिल्ड सहित",
    "Already installed it? Try opening again": "पहले से इंस्टॉल है? दोबारा खोलकर देखें",
    "{n} package": "{n} पैकेज",
    "{n} packages": "{n} पैकेज",
    "{n} pkg": "{n} पैकेज",
    "{n} pkgs": "{n} पैकेज",
    "Preset": "प्रीसेट",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "bpm-manifest.json वाला प्रोजेक्ट इस सूची को प्रीसेट के रूप में लेता है और इसके बदलने पर भी इसका पालन करता रहता है",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "bpm-manifest.json वाला प्रोजेक्ट इसे प्रीसेट के रूप में लेता है और इसका पालन करता रहता है।",
    "{n} package list": "{n} पैकेज सूची",
    "{n} package lists": "{n} पैकेज सूचियाँ",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "फिर सभी {n} पैकेज को अभी क्लोन किए गए Basis में जोड़ता है। ऐप में उसे चुनें।",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "फिर सभी {n} पैकेजों को अभी क्लोन किए गए Basis में जोड़ता है। ऐप में उसे चुनें।",
    "Adds all {n} package to a project you already have.": "सभी {n} पैकेज को आपके मौजूदा प्रोजेक्ट में जोड़ता है।",
    "Adds all {n} packages to a project you already have.": "सभी {n} पैकेजों को आपके मौजूदा प्रोजेक्ट में जोड़ता है।"
  },
  "bn": {
    "Built-in": "বিল্ট-ইন",
    "Official": "অফিসিয়াল",
    "Community": "কমিউনিটি",
    "Copied!": "কপি হয়েছে!",
    "Copy failed": "কপি ব্যর্থ হয়েছে",
    "Search package lists, authors, packages…": "প্যাকেজ তালিকা, লেখক, প্যাকেজ খুঁজুন…",
    "Search packages, authors, tags…": "প্যাকেজ, লেখক, ট্যাগ খুঁজুন…",
    "All packages": "সব প্যাকেজ",
    "All categories": "সব বিভাগ",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Basis Server-এও ইনস্টল হয়: এর সার্ভার কোড সার্ভার বিল্ডে কম্পাইল করা হয়",
    "Server": "সার্ভার",
    "by {author}": "{author}-এর তৈরি",
    "License": "লাইসেন্স",
    "Install": "ইনস্টল",
    "No packages found": "কোনো প্যাকেজ পাওয়া যায়নি",
    "Try a different search or filter.": "অন্য কোনো সার্চ বা ফিল্টার চেষ্টা করুন।",
    "In the Basis Package Manager": "Basis Package Manager-এ",
    "Open {menu} and paste:": "{menu} খুলে পেস্ট করুন:",
    "Copy": "কপি",
    "Or add to {file}": "অথবা {file}-এ যোগ করুন",
    "{n} stars": "{n}টি স্টার",
    "{n} forks": "{n}টি ফর্ক",
    "License (SPDX)": "লাইসেন্স (SPDX)",
    "License {v}": "লাইসেন্স {v}",
    "The Basis version this package was built and tested against": "যে Basis সংস্করণের জন্য এই প্যাকেজটি তৈরি ও পরীক্ষা করা হয়েছে",
    "Built for Basis {v}": "Basis {v}-এর জন্য তৈরি",
    "Installing it also adds its server code to the Basis Server build": "এটি ইনস্টল করলে এর সার্ভার কোডও Basis Server বিল্ডে যুক্ত হয়",
    "Includes {name} code": "{name} কোড অন্তর্ভুক্ত",
    "Updated {v}": "আপডেট {v}",
    "How to install": "কীভাবে ইনস্টল করবেন",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Basis Package Manager অ্যাপ খুলে এই প্যাকেজটি আপনার সক্রিয় প্রজেক্টে যোগ করে। অ্যাপটি ইনস্টল থাকা দরকার।",
    "Install in the Basis Package Manager": "Basis Package Manager-এ ইনস্টল করুন",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "ডেস্কটপ অ্যাপ দরকার। হাতে করতে চান? এগুলোর একটি ব্যবহার করুন:",
    "View on {host}": "{host}-এ দেখুন",
    "Repository": "রিপোজিটরি",
    "Website": "ওয়েবসাইট",
    "Donate": "অনুদান দিন",
    "Dependencies": "ডিপেনডেন্সি",
    "Loading dependencies…": "ডিপেনডেন্সি লোড হচ্ছে…",
    "No package lists yet": "এখনো কোনো প্যাকেজ তালিকা নেই",
    "Build one from the Basis Package Manager and submit it.": "Basis Package Manager থেকে একটি বানিয়ে জমা দিন।",
    "unknown": "অজানা",
    "Install this package list": "এই প্যাকেজ তালিকা ইনস্টল করুন",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "চালু: আগে একটি নতুন Basis ক্লোন করুন। বন্ধ: আপনার বিদ্যমান প্রজেক্টে এই প্যাকেজগুলো যোগ করুন।",
    "Clone a fresh Basis": "নতুন Basis ক্লোন করুন",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "একটি নতুন Basis ({branch}) ক্লোন করে Unity-তে খুলুন, তারপর ইনস্টল করুন:",
    "Clone a fresh Basis and open it in Unity, then install:": "একটি নতুন Basis ক্লোন করে Unity-তে খুলুন, তারপর ইনস্টল করুন:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Basis Package Manager খুলে আপনার বেছে নেওয়া প্রজেক্টে সব প্যাকেজ যোগ করে।",
    "Install package list in the app": "অ্যাপে প্যাকেজ তালিকা ইনস্টল করুন",
    "No app yet? {link}.": "এখনো অ্যাপ নেই? {link}।",
    "Get it": "ডাউনলোড করুন",
    "Submit a package": "প্যাকেজ জমা দিন",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "ধাপ ১/২: আপনার প্যাকেজের Git URL (UPM) বা রিপোজিটরি URL পেস্ট করুন। এরপর আমরা এর package.json পড়ব।",
    "Git URL (UPM)": "Git URL (UPM)",
    "Repository URL": "রিপোজিটরি URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  অথবা  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "অন্তত একটি দিন। আমরা সেখান থেকে <code>package.json</code> পড়ে id, নাম, সংস্করণ ইত্যাদি আগে থেকেই পূরণ করে দিই।",
    "Next →": "পরবর্তী →",
    "Enter a Git URL or repository URL to continue.": "চালিয়ে যেতে একটি Git URL বা রিপোজিটরি URL দিন।",
    "Reading package.json…": "package.json পড়া হচ্ছে…",
    "Step 2 of 2 — check the details, then submit.": "ধাপ ২/২: বিবরণ যাচাই করে জমা দিন।",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ package.json থেকে পূরণ করা হয়েছে। কিছু ভুল মনে হলে সম্পাদনা করুন।",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "ওই URL-এ package.json পড়া যায়নি। বিবরণগুলো হাতে পূরণ করুন।",
    "Package id *": "প্যাকেজ id *",
    "Display name *": "প্রদর্শিত নাম *",
    "My Package": "আমার প্যাকেজ",
    "Description": "বিবরণ",
    "What does it do?": "এটি কী করে?",
    "Author": "লেখক",
    "Your name": "আপনার নাম",
    "Category": "বিভাগ",
    "Source (auto)": "উৎস (স্বয়ংক্রিয়)",
    "under github.com/BasisVR": "github.com/BasisVR-এর অধীনে",
    "hosted elsewhere": "অন্যত্র হোস্ট করা",
    "Version": "সংস্করণ",
    "Git URL (UPM) *": "Git URL (UPM) *",
    "Tags (comma-separated)": "ট্যাগ (কমা দিয়ে আলাদা)",
    "Built against Basis version": "যে Basis সংস্করণের জন্য তৈরি",
    "main   or   1.2.0": "main   অথবা   1.2.0",
    "Unity version": "Unity সংস্করণ",
    "SPDX identifier — e.g. MIT": "SPDX আইডেন্টিফায়ার, যেমন MIT",
    "Website / link": "ওয়েবসাইট / লিংক",
    "optional — homepage, docs, or a showcase video": "ঐচ্ছিক: হোমপেজ, ডকস বা একটি প্রদর্শনী ভিডিও",
    "Includes Basis Server code": "Basis Server কোড অন্তর্ভুক্ত",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "এটি Basis Server-এও কম্পাইল হয়: package.json-এ একটি basisServer সেকশন, একটি Basis নেটওয়ার্ক অ্যাসেম্বলিতে .asmref, অথবা একটি Server~ ফোল্ডার।",
    "Discord invite": "Discord আমন্ত্রণ",
    "optional": "ঐচ্ছিক",
    "Donation link": "অনুদানের লিংক",
    "from package.json — recorded automatically": "package.json থেকে, স্বয়ংক্রিয়ভাবে রেকর্ড করা হয়",
    "Package image": "প্যাকেজের ছবি",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "<b>আপনার নিজের রিপোতে</b> একটি বর্গাকার আইকন হোস্ট করে আমাদের তার ঠিকানা দিন: আপনার রিপোর সাপেক্ষে একটি পাথ (যেমন <code>icon.png</code>) অথবা পূর্ণ raw URL। PNG বা WebP, 256×256 বা তার বেশি; নইলে {icon} ইমোজি ব্যবহার করা হয়।",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   অথবা   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "← পেছনে",
    "Submit package": "প্যাকেজ জমা দিন",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "আপনার নিজের রিপোতে হোস্ট করা একটি PNG/WebP/JPG/GIF-এর ঠিকানা দিন।",
    "Package id and name are required": "প্যাকেজ id ও নাম আবশ্যক",
    "A Git URL (GitHub or GitLab) is required": "একটি Git URL (GitHub বা GitLab) আবশ্যক",
    "Opening a GitHub issue to submit…": "জমা দিতে একটি GitHub ইস্যু খোলা হচ্ছে…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "কিছু খোলেনি? ওই বোতামটি কাজটি Basis Package Manager ডেস্কটপ অ্যাপে পাঠায়, আর মনে হচ্ছে সেটি এখনো ইনস্টল করা নেই। নিচ থেকে ডাউনলোড করে আবার ইনস্টল-এ ক্লিক করুন।",
    "The desktop app clones Basis for you and installs these packages into your projects.": "ডেস্কটপ অ্যাপটি আপনার জন্য Basis ক্লোন করে এবং এই প্যাকেজগুলো আপনার প্রজেক্টে ইনস্টল করে।",
    "Download for {os} ({cpu})": "{os} ({cpu})-এর জন্য ডাউনলোড করুন",
    "See all downloads": "সব ডাউনলোড দেখুন",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Package Manager Windows, macOS ও Linux কম্পিউটারে চলে। নিচ থেকে আপনারটি বেছে নিন।",
    "After it downloads, run {cmd}, then open it.": "ডাউনলোড হলে {cmd} চালান, তারপর এটি খুলুন।",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "আপনার Mac কোনটি নিশ্চিত নন? Apple মেনু, About This Mac: Chip লেখা থাকলে Apple Silicon, Processor লেখা থাকলে Intel।",
    "Get the Basis Package Manager": "Basis Package Manager নিন",
    "Other platforms": "অন্যান্য প্ল্যাটফর্ম",
    "Downloads": "ডাউনলোড",
    "All files on GitHub, including portable builds": "GitHub-এ সব ফাইল, পোর্টেবল বিল্ডসহ",
    "Already installed it? Try opening again": "ইতিমধ্যে ইনস্টল করেছেন? আবার খোলার চেষ্টা করুন",
    "{n} package": "{n}টি প্যাকেজ",
    "{n} packages": "{n}টি প্যাকেজ",
    "{n} pkg": "{n}টি প্যাকেজ",
    "{n} pkgs": "{n}টি প্যাকেজ",
    "Preset": "প্রিসেট",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "bpm-manifest.json থাকা প্রজেক্ট এই তালিকাকে প্রিসেট হিসেবে নেয় এবং তালিকা বদলালেও তা অনুসরণ করে চলে",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "bpm-manifest.json থাকা প্রজেক্ট এটিকে প্রিসেট হিসেবে নেয় এবং অনুসরণ করে চলে।",
    "{n} package list": "{n}টি প্যাকেজ তালিকা",
    "{n} package lists": "{n}টি প্যাকেজ তালিকা",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "তারপর সদ্য ক্লোন করা Basis-এ {n}টি প্যাকেজই যোগ করে। অ্যাপে সেটি বেছে নিন।",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "তারপর সদ্য ক্লোন করা Basis-এ সব {n}টি প্যাকেজ যোগ করে। অ্যাপে সেটি বেছে নিন।",
    "Adds all {n} package to a project you already have.": "আপনার বিদ্যমান প্রজেক্টে {n}টি প্যাকেজই যোগ করে।",
    "Adds all {n} packages to a project you already have.": "আপনার বিদ্যমান প্রজেক্টে সব {n}টি প্যাকেজ যোগ করে।"
  },
  "ur": {
    "Built-in": "بلٹ اِن",
    "Official": "آفیشل",
    "Community": "کمیونٹی",
    "Copied!": "کاپی ہو گیا!",
    "Copy failed": "کاپی ناکام",
    "Search package lists, authors, packages…": "پیکج فہرستیں، مصنفین، پیکجز تلاش کریں…",
    "Search packages, authors, tags…": "پیکجز، مصنفین، ٹیگز تلاش کریں…",
    "All packages": "تمام پیکجز",
    "All categories": "تمام زمرے",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Basis Server میں بھی انسٹال ہوتا ہے: اس کا سرور کوڈ سرور بلڈ میں کمپائل کیا جاتا ہے",
    "Server": "سرور",
    "by {author}": "از {author}",
    "License": "لائسنس",
    "Install": "انسٹال کریں",
    "No packages found": "کوئی پیکج نہیں ملا",
    "Try a different search or filter.": "کوئی اور تلاش یا فلٹر آزمائیں۔",
    "In the Basis Package Manager": "Basis Package Manager میں",
    "Open {menu} and paste:": "{menu} کھولیں اور پیسٹ کریں:",
    "Copy": "کاپی",
    "Or add to {file}": "یا {file} میں شامل کریں",
    "{n} stars": "{n} ستارے",
    "{n} forks": "{n} فورکس",
    "License (SPDX)": "لائسنس (SPDX)",
    "License {v}": "لائسنس {v}",
    "The Basis version this package was built and tested against": "Basis کا وہ ورژن جس کے ساتھ یہ پیکج بنایا اور ٹیسٹ کیا گیا",
    "Built for Basis {v}": "Basis {v} کے لیے بنایا گیا",
    "Installing it also adds its server code to the Basis Server build": "اسے انسٹال کرنے سے اس کا سرور کوڈ بھی Basis Server بلڈ میں شامل ہو جاتا ہے",
    "Includes {name} code": "{name} کوڈ شامل ہے",
    "Updated {v}": "اپ ڈیٹ: {v}",
    "How to install": "انسٹال کرنے کا طریقہ",
    "Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.": "Basis Package Manager ایپ کھولتا ہے اور یہ پیکج آپ کے فعال پروجیکٹ میں شامل کرتا ہے۔ ایپ کا انسٹال ہونا ضروری ہے۔",
    "Install in the Basis Package Manager": "Basis Package Manager میں انسٹال کریں",
    "Requires the desktop app. Prefer to do it by hand? Use one of these:": "ڈیسک ٹاپ ایپ درکار ہے۔ خود ہاتھ سے کرنا چاہتے ہیں؟ ان میں سے کوئی ایک طریقہ استعمال کریں:",
    "View on {host}": "{host} پر دیکھیں",
    "Repository": "ریپوزٹری",
    "Website": "ویب سائٹ",
    "Donate": "عطیہ دیں",
    "Dependencies": "انحصارات",
    "Loading dependencies…": "انحصارات لوڈ ہو رہے ہیں…",
    "No package lists yet": "ابھی کوئی پیکج فہرست نہیں",
    "Build one from the Basis Package Manager and submit it.": "Basis Package Manager سے ایک فہرست بنائیں اور جمع کرائیں۔",
    "unknown": "نامعلوم",
    "Install this package list": "یہ پیکج فہرست انسٹال کریں",
    "On: clone a fresh Basis first. Off: add these packages to a project you already have.": "آن: پہلے Basis کی نئی کاپی کلون کریں۔ آف: یہ پیکجز اپنے موجودہ پروجیکٹ میں شامل کریں۔",
    "Clone a fresh Basis": "Basis کی نئی کاپی کلون کریں",
    "Clone a fresh Basis ({branch}) and open it in Unity, then install:": "Basis ({branch}) کی نئی کاپی کلون کریں اور اسے Unity میں کھولیں، پھر انسٹال کریں:",
    "Clone a fresh Basis and open it in Unity, then install:": "Basis کی نئی کاپی کلون کریں اور اسے Unity میں کھولیں، پھر انسٹال کریں:",
    "Opens the Basis Package Manager and adds every package to a project you pick.": "Basis Package Manager کھولتا ہے اور ہر پیکج کو آپ کے منتخب کردہ پروجیکٹ میں شامل کرتا ہے۔",
    "Install package list in the app": "ایپ میں پیکج فہرست انسٹال کریں",
    "No app yet? {link}.": "ابھی ایپ نہیں ہے؟ {link}۔",
    "Get it": "حاصل کریں",
    "Submit a package": "پیکج جمع کرائیں",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "مرحلہ 1 از 2: اپنے پیکج کا Git URL (UPM) یا اس کی ریپوزٹری کا URL پیسٹ کریں۔ اس کے بعد ہم اس کی package.json پڑھیں گے۔",
    "Git URL (UPM)": "Git URL (UPM)",
    "Repository URL": "ریپوزٹری URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  یا  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "کم از کم ایک درج کریں۔ ہم اس سے <code>package.json</code> پڑھ کر id، نام، ورژن اور دیگر تفصیلات پہلے سے بھر دیتے ہیں۔",
    "Next →": "اگلا ←",
    "Enter a Git URL or repository URL to continue.": "جاری رکھنے کے لیے Git URL یا ریپوزٹری URL درج کریں۔",
    "Reading package.json…": "package.json پڑھی جا رہی ہے…",
    "Step 2 of 2 — check the details, then submit.": "مرحلہ 2 از 2: تفصیلات چیک کریں، پھر جمع کرائیں۔",
    "✓ Filled in from package.json — edit anything that looks off.": "✓ package.json سے بھرا گیا۔ جو کچھ غلط لگے اسے درست کر لیں۔",
    "Couldn't read a package.json at that URL — fill the details in by hand.": "اس URL پر package.json نہیں پڑھی جا سکی۔ تفصیلات خود بھریں۔",
    "Package id *": "پیکج id *",
    "Display name *": "ظاہری نام *",
    "My Package": "میرا پیکج",
    "Description": "تفصیل",
    "What does it do?": "یہ کیا کرتا ہے؟",
    "Author": "مصنف",
    "Your name": "آپ کا نام",
    "Category": "زمرہ",
    "Source (auto)": "ماخذ (خودکار)",
    "under github.com/BasisVR": "github.com/BasisVR کے تحت",
    "hosted elsewhere": "کہیں اور ہوسٹ شدہ",
    "Version": "ورژن",
    "Git URL (UPM) *": "Git URL (UPM) *",
    "Tags (comma-separated)": "ٹیگز (کوما سے الگ)",
    "Built against Basis version": "Basis کا ورژن جس کے لیے بنایا گیا",
    "main   or   1.2.0": "main   یا   1.2.0",
    "Unity version": "Unity ورژن",
    "SPDX identifier — e.g. MIT": "SPDX شناخت کنندہ، مثلاً MIT",
    "Website / link": "ویب سائٹ / لنک",
    "optional — homepage, docs, or a showcase video": "اختیاری: ہوم پیج، دستاویزات، یا نمائشی ویڈیو",
    "Includes Basis Server code": "Basis Server کوڈ شامل ہے",
    "It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.": "یہ Basis Server میں بھی کمپائل ہوتا ہے: package.json میں basisServer سیکشن، کسی Basis نیٹ ورک اسمبلی میں .asmref، یا Server~ فولڈر۔",
    "Discord invite": "Discord دعوت نامہ",
    "optional": "اختیاری",
    "Donation link": "عطیہ لنک",
    "from package.json — recorded automatically": "package.json سے، خودکار طور پر درج",
    "Package image": "پیکج تصویر",
    "Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.": "ایک مربع آئیکن <b>اپنی ریپو میں</b> ہوسٹ کریں اور ہمیں اس کا پتا دیں: آپ کی ریپو کے لحاظ سے راستہ (مثلاً <code>icon.png</code>) یا مکمل raw URL۔ PNG یا WebP، 256×256 یا زیادہ؛ ورنہ {icon} ایموجی استعمال ہوگا۔",
    "icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png": "icon.png   یا   https://raw.githubusercontent.com/you/repo/HEAD/icon.png",
    "← Back": "→ واپس",
    "Submit package": "پیکج جمع کرائیں",
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "اپنی ریپو میں ہوسٹ کی گئی PNG/WebP/JPG/GIF کا پتا دیں۔",
    "Package id and name are required": "پیکج id اور نام لازمی ہیں",
    "A Git URL (GitHub or GitLab) is required": "Git URL (GitHub یا GitLab) لازمی ہے",
    "Opening a GitHub issue to submit…": "جمع کرانے کے لیے GitHub ایشو کھولا جا رہا ہے…",
    "Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.": "کچھ نہیں کھلا؟ یہ بٹن Basis Package Manager ڈیسک ٹاپ ایپ کو کام سونپتا ہے، اور لگتا ہے وہ ابھی انسٹال نہیں ہے۔ نیچے سے حاصل کریں، پھر دوبارہ انسٹال پر کلک کریں۔",
    "The desktop app clones Basis for you and installs these packages into your projects.": "ڈیسک ٹاپ ایپ آپ کے لیے Basis کلون کرتی ہے اور یہ پیکجز آپ کے پروجیکٹس میں انسٹال کرتی ہے۔",
    "Download for {os} ({cpu})": "{os} ({cpu}) کے لیے ڈاؤن لوڈ کریں",
    "See all downloads": "تمام ڈاؤن لوڈز دیکھیں",
    "The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.": "Package Manager، Windows، macOS اور Linux کمپیوٹرز پر چلتا ہے۔ نیچے سے اپنا منتخب کریں۔",
    "After it downloads, run {cmd}, then open it.": "ڈاؤن لوڈ ہونے کے بعد {cmd} چلائیں، پھر اسے کھولیں۔",
    "Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.": "معلوم نہیں آپ کا Mac کون سا ہے؟ Apple مینیو میں About This Mac دیکھیں: Chip کا مطلب Apple Silicon ہے، Processor کا مطلب Intel۔",
    "Get the Basis Package Manager": "Basis Package Manager حاصل کریں",
    "Other platforms": "دیگر پلیٹ فارمز",
    "Downloads": "ڈاؤن لوڈز",
    "All files on GitHub, including portable builds": "GitHub پر تمام فائلیں، بشمول پورٹیبل بلڈز",
    "Already installed it? Try opening again": "پہلے ہی انسٹال کر لیا؟ دوبارہ کھولنے کی کوشش کریں",
    "{n} package": "{n} پیکج",
    "{n} packages": "{n} پیکجز",
    "{n} pkg": "{n} پیکج",
    "{n} pkgs": "{n} پیکجز",
    "Preset": "پری سیٹ",
    "A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes": "جس پروجیکٹ میں bpm-manifest.json ہو وہ اس فہرست کو پری سیٹ کے طور پر لیتا ہے اور اس کے بدلنے پر بھی اس کی پیروی کرتا رہتا ہے",
    "A project with a bpm-manifest.json takes it as a preset and keeps following it.": "جس پروجیکٹ میں bpm-manifest.json ہو وہ اسے پری سیٹ کے طور پر لیتا ہے اور اس کی پیروی کرتا رہتا ہے۔",
    "{n} package list": "{n} پیکج فہرست",
    "{n} package lists": "{n} پیکج فہرستیں",
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "پھر تمام {n} پیکج ابھی کلون کیے گئے Basis میں شامل کرتا ہے۔ ایپ میں اسے منتخب کریں۔",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "پھر تمام {n} پیکجز ابھی کلون کیے گئے Basis میں شامل کرتا ہے۔ ایپ میں اسے منتخب کریں۔",
    "Adds all {n} package to a project you already have.": "تمام {n} پیکج آپ کے موجودہ پروجیکٹ میں شامل کرتا ہے۔",
    "Adds all {n} packages to a project you already have.": "تمام {n} پیکجز آپ کے موجودہ پروجیکٹ میں شامل کرتا ہے۔"
  }
};
const t = (s, v) => { const tb = I18N[LANG_TAG] || I18N[LANG]; const r = (tb && tb[s]) || s; return v ? r.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m) : r; };
const tn = (one, many, n, v) => t(n === 1 ? one : many, v);

const state = { search:"", source:"all", category:"all", sort:"popular", view:"packages", layout:"grid" };
const REPO = "BasisVR/BasisPackageManager";
const BASIS_REPO = "https://github.com/BasisVR/Basis";   // the core project a package list clones a fresh copy of
let RAW = [], ALL = [], RAWPL = [], packageListsLoaded = false;

const esc = s => (s??"").toString().replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Only ever put http/https links in an href — an escaped "javascript:…" is still a clickable script.
const safeUrl = u => { try { const x = new URL(u, location.href); return (x.protocol==='http:'||x.protocol==='https:') ? x.href : '#'; } catch { return '#'; } };
const hostOf = p => { const u=(p.repoUrl||p.gitUrl||'').toLowerCase(); return u.includes('gitlab')?'GitLab':u.includes('github')?'GitHub':''; };
// official = hosted under the Basis org (github.com/BasisVR/…); anything else is community.
const deriveSource = (repoUrl, gitUrl) => { const m=(repoUrl||gitUrl||'').toLowerCase().match(/github\.com[/:]+([^/?#]+)/); return (m && m[1]==='basisvr') ? 'official' : 'community'; };
// The Unity UPM revision from a git URL (#tag / #commit / #branch); HEAD when none.
const refOf = u => { const m=(u||'').match(/#(.+)$/); return m ? m[1].trim() : 'HEAD'; };
// A repo-relative sub-path from ?path= (Unity allows a leading slash), normalised with a trailing /.
const subOf = u => { const m=(u||'').match(/[?&]path=([^&#]+)/); return m ? decodeURIComponent(m[1]).replace(/^\/+|\/+$/g,'') + '/' : ''; };
// Fetches a package's package.json from GitHub or GitLab, honouring ?path=Sub/Folder and #revision.
async function fetchPackageJson(repoUrl, gitUrl){
  const src = (gitUrl || repoUrl || '').trim();
  if(!src) return null;
  const base = src.split(/[?#]/)[0].replace(/\.git$/i,'').replace(/\/+$/,'');
  const sub = subOf(src), ref = refOf(src);
  let url = null, m;
  if((m = base.match(/github\.com[/:]+([^/]+)\/([^/]+)/i)))
    url = `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${ref}/${sub}package.json`;
  else if((m = base.match(/gitlab\.com[/:]+(.+)$/i)))
    url = `https://gitlab.com/${m[1]}/-/raw/${ref}/${sub}package.json`;
  if(!url) return null;
  try{ const res = await fetch(url); return res.ok ? await res.json() : null; }
  catch{ return null; }
}
// A package.json's dependencies, folding in vpmDependencies (Poiyomi lists ThryEditor only there).
// A range such as ">=2.74.4" becomes its lowest version; a plain dependencies entry wins.
function pkgDeps(pj){
  if(!pj) return null;
  const out = {};
  for(const [k,v] of Object.entries(pj.vpmDependencies || {}))
  {
    const m = String(v).match(/\d+(?:\.\d+){0,2}(?:-[0-9A-Za-z.-]+)?/);
    if(m)
    {
      out[k] = m[0];
    }
  }
  Object.assign(out, pj.dependencies || {});
  return Object.keys(out).length ? out : null;
}
const IMG_EXT = /\.(png|webp|jpe?g|gif)(?:$|\?|#)/i;
// Repo the submitter gave us, as "github|owner|repo" or "gitlab|group/.../repo".
function repoSlug(u){
  u=(u||'').split(/[?#]/)[0].replace(/\.git$/i,'').replace(/\/+$/,''); let m;
  if((m=u.match(/github\.com[/:]+([^/]+)\/([^/]+)/i))) return `github|${m[1]}|${m[2]}`.toLowerCase();
  if((m=u.match(/gitlab\.com[/:]+(.+)$/i))) return `gitlab|${m[1]}`.toLowerCase();
  return null;
}
// Same slug from a strict raw image URL (one of the two hosts the CSP allows), else null.
function imgRepoSlug(u){
  let m;
  if((m=u.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//i))) return `github|${m[1]}|${m[2]}`.toLowerCase();
  if((m=u.match(/^https:\/\/gitlab\.com\/(.+?)\/-\/raw\//i))) return `gitlab|${m[1]}`.toLowerCase();
  return null;
}
// Original-case "owner/repo" (GitHub) or "group/.../repo" (GitLab) for BUILDING raw URLs — repoSlug
// lower-cases for comparison only; GitLab paths are case-sensitive, so building must keep the case.
function repoParts(u){
  u=(u||'').split(/[?#]/)[0].replace(/\.git$/i,'').replace(/\/+$/,''); let m;
  if((m=u.match(/github\.com[/:]+([^/]+)\/([^/]+)/i))) return {host:'github', path:`${m[1]}/${m[2]}`};
  if((m=u.match(/gitlab\.com[/:]+(.+)$/i))) return {host:'gitlab', path:m[1]};
  return null;
}
// Resolve to a raw URL only when it's an image file in the submitter's OWN repo; else '' (rejected).
// A full URL must already be a raw file in that same repo; a path is built against it, honouring #ref.
function resolveImageUrl(val, repoUrl, gitUrl){
  val=(val||'').trim(); if(!val) return '';
  const src = gitUrl || repoUrl;
  const slug = repoSlug(src);
  if(!slug) return '';
  if(/^https?:\/\//i.test(val)) return (imgRepoSlug(val)===slug && IMG_EXT.test(val)) ? val : '';
  const path = val.replace(/^\/+/,'');
  if(!IMG_EXT.test(path)) return '';
  const rp = repoParts(src), ref = refOf(src);
  return rp.host==='github'
    ? `https://raw.githubusercontent.com/${rp.path}/${ref}/${path}`
    : `https://gitlab.com/${rp.path}/-/raw/${ref}/${path}`;
}
const fmtNum = n => n>=1e9?(n/1e9).toFixed(1).replace(/\.0$/,'')+'B':n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'M':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'K':''+n;
const badgeCls = s => s==='built-in'||s==='basis-labs' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30'
  : s==='official' ? 'bg-brand/15 text-brand ring-1 ring-brand/30'
  : s==='community' ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/30'
  : 'bg-gray-500/15 text-gray-500 ring-1 ring-gray-500/20';
const srcLabel = s => s==='basis-labs'?'Basis Labs':s==='built-in'?t('Built-in'):s==='official'?t('Official'):s==='community'?t('Community'):s;
const dotCls = k => k==='built-in'||k==='basis-labs'?'bg-emerald-500':k==='official'?'bg-brand':k==='community'?'bg-purple-500':'bg-gray-400';
// Package image is a self-hosted path (icons/<id>.png) or null → fall back to the emoji icon.
const imgSrc = u => /^([a-z][a-z0-9+.-]*:|\/)/i.test(u) ? u : '/packages/' + u.replace(/^\.\//,'');
const imgOrIcon = p => p.image
  ? `<img src="${esc(imgSrc(p.image))}" alt="" loading="lazy" referrerpolicy="no-referrer" class="h-full w-full object-cover" onerror="this.replaceWith(document.createTextNode('📦'))">`
  : esc(p.icon||'📦');

function toast(msg, kind){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.className='pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border px-5 py-3 text-sm shadow-lg transition dark:bg-basisbg bg-white opacity-100 '
    + (kind==='ok'?'border-emerald-400/60':kind==='err'?'border-brand/60':'border-gray-200 dark:border-white/10');
  setTimeout(()=>{ t.className='pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm opacity-0 shadow-lg transition dark:border-white/10 dark:bg-basisbg'; }, 2600);
}
async function copy(text, btn){
  try{ await navigator.clipboard.writeText(text); if(btn){const o=btn.textContent;btn.textContent=t('Copied!');setTimeout(()=>btn.textContent=o,1400);} }
  catch{ toast(t('Copy failed'),'err'); }
}

async function fetchAll(){
  const res = await fetch('/packages/packages.json', { cache:'no-cache' });
  RAW = await res.json();
}

async function fetchPackageLists(){
  if(packageListsLoaded) return;
  try{
    let res = await fetch('/packages/packagelists.json', { cache:'no-cache' });
    if(!res.ok) res = await fetch('/packages/bundles.json', { cache:'no-cache' }); // legacy fallback
    RAWPL = res.ok ? await res.json() : [];
  }
  catch{ RAWPL = []; }
  packageListsLoaded = true;
}

function tabStyle(){
  const on  = 'rounded-xl px-4 py-2 text-sm font-semibold bg-gradient-to-r from-brand to-purple-600 text-white shadow';
  const off = 'rounded-xl px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-brand';
  document.getElementById('tabPackages').className = state.view==='packages' ? on : off;
  document.getElementById('tabPackageLists').className  = state.view==='packagelists'  ? on : off;
}

// Grid vs list layout — the container class and each button's active state follow state.layout.
const gridClass = () => state.layout==='list'
  ? 'flex flex-col gap-3'
  : 'grid gap-4 grid-cols-[repeat(auto-fill,minmax(18rem,1fr))]';
function viewStyle(){
  const on  = 'rounded-lg px-2.5 py-1.5 bg-gradient-to-r from-brand to-purple-600 text-white shadow';
  const off = 'rounded-lg px-2.5 py-1.5 text-gray-500 hover:text-brand dark:text-gray-400 dark:hover:text-brand';
  document.getElementById('viewGrid').className = state.layout==='grid' ? on : off;
  document.getElementById('viewList').className = state.layout==='list' ? on : off;
  document.getElementById('viewGrid').setAttribute('aria-pressed', state.layout==='grid');
  document.getElementById('viewList').setAttribute('aria-pressed', state.layout==='list');
}
function setLayout(layout){
  if(state.layout===layout) return;
  state.layout = layout;
  try{ localStorage.setItem('basis:pkgLayout', layout); }catch{}
  viewStyle();
  renderGrid();
}

async function switchView(view){
  if(state.view===view) return;
  state.view = view;
  const isB = view==='packagelists';
  document.getElementById('pkgFilters').classList.toggle('hidden', isB);
  document.getElementById('packageListInfo').classList.toggle('hidden', !isB);
  document.getElementById('sort').classList.toggle('hidden', isB);
  document.getElementById('search').placeholder = isB ? t('Search package lists, authors, packages…') : t('Search packages, authors, tags…');
  tabStyle();
  if(isB) await fetchPackageLists();
  load();
}

function load(){
  if(state.view==='packagelists') return loadPackageLists();
  let q = RAW.slice();
  const s = state.search.trim().toLowerCase();
  if(s) q = q.filter(p =>
    p.name.toLowerCase().includes(s) || p.id.toLowerCase().includes(s) ||
    (p.description||'').toLowerCase().includes(s) || (p.author||'').toLowerCase().includes(s) ||
    (p.tags||[]).some(t=>t.toLowerCase().includes(s)));
  if(state.source!=='all') q = q.filter(p=>p.source===state.source);
  if(state.category!=='all') q = q.filter(p=>p.category.toLowerCase()===state.category.toLowerCase());
  const by = {
    forks:(a,b)=>b.forks-a.forks, stars:(a,b)=>b.stars-a.stars,
    updated:(a,b)=>(b.updated||'').localeCompare(a.updated||''),
    name:(a,b)=>a.name.localeCompare(b.name),
    popular:(a,b)=>(b.stars-a.stars)||(b.forks-a.forks),
  };
  q.sort(by[state.sort]||by.popular);
  ALL = q;
  renderGrid();
}

function loadPackageLists(){
  let q = RAWPL.slice();
  const s = state.search.trim().toLowerCase();
  if(s) q = q.filter(b =>
    (b.name||'').toLowerCase().includes(s) || (b.id||'').toLowerCase().includes(s) ||
    (b.description||'').toLowerCase().includes(s) || (b.author||'').toLowerCase().includes(s) ||
    (b.tags||[]).some(t=>t.toLowerCase().includes(s)) ||
    (b.packages||[]).some(p=>(p.id||'').toLowerCase().includes(s)));
  q.sort((a,b)=>(b.preset?1:0)-(a.preset?1:0) || (a.name||'').localeCompare(b.name||''));
  ALL = q;
  renderGrid();
}

function buildFilters(){
  const all = RAW;
  const bySource = s => all.filter(p=>p.source===s).length;
  const sources = [
    {key:'all',label:t('All packages'),count:all.length},
    {key:'basis-labs',label:'Basis Labs',count:bySource('basis-labs')},
    {key:'official',label:t('Official'),count:bySource('official')},
    {key:'community',label:t('Community'),count:bySource('community')},
  ];
  const chip = (active) => 'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition '
    + (active ? 'bg-brand/15 text-brand ring-1 ring-brand/30 font-semibold dark:bg-white/10 dark:text-gray-100 dark:ring-0' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5');
  const pill = 'rounded-full bg-gray-100 px-2 text-xs text-gray-500 dark:bg-white/5 dark:text-gray-400';

  document.getElementById('sourceChips').innerHTML = sources.map(s=>
    `<button data-source="${s.key}" class="${chip(s.key===state.source)}">
       <span class="flex items-center gap-2"><span class="h-2 w-2 rounded-full ${dotCls(s.key)}"></span>${esc(s.label)}</span>
       <span class="${pill}">${s.count}</span></button>`).join('');

  const cats = ['all', ...[...new Set(all.map(p=>p.category))].sort((a,b)=>a.localeCompare(b))];
  document.getElementById('categoryChips').innerHTML = cats.map(c=>{
    const n = c==='all' ? all.length : all.filter(p=>p.category.toLowerCase()===c.toLowerCase()).length;
    const active = c.toLowerCase()===state.category.toLowerCase();
    return `<button data-category="${esc(c)}" class="${chip(active)}"><span>${c==='all'?t('All categories'):esc(c)}</span><span class="${pill}">${n}</span></button>`;
  }).join('');

  document.querySelectorAll('[data-source]').forEach(el=>el.onclick=()=>{state.source=el.dataset.source;buildFilters();load();});
  document.querySelectorAll('[data-category]').forEach(el=>el.onclick=()=>{state.category=el.dataset.category;buildFilters();load();});
}

function pkgCard(p){
  return `
    <div data-id="${esc(p.id)}" class="group flex cursor-pointer flex-col rounded-2xl border border-gray-200 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20 dark:border-white/10 dark:bg-white/5">
      <div class="flex items-start gap-3">
        <div class="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon(p)}</div>
        <div class="min-w-0">
          <h3 class="flex flex-wrap items-center gap-2 font-semibold">${esc(p.name)}
            <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeCls(p.source)}">${esc(srcLabel(p.source))}</span>${p.server?`<span title="${esc(t('Also installs into the Basis Server: its server code is compiled into the server build'))}" class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-1 ring-sky-500/30">${t('Server')}</span>`:''}</h3>
          <p class="text-xs text-gray-500 dark:text-gray-400">${t('by {author}',{author:esc(p.author)})}${hostOf(p)?' · '+hostOf(p):''}${p.basisVersion?' · Basis '+esc(p.basisVersion):''}</p>
        </div>
      </div>
      <p class="mt-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">${esc(p.description)}</p>
      <div class="mt-3 flex flex-wrap gap-1.5">${(p.tags||[]).slice(0,4).map(t=>`<span class="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600 dark:bg-white/5 dark:text-gray-300">${esc(t)}</span>`).join('')}</div>
      <div class="mt-4 flex items-center gap-3 border-t border-gray-200 pt-3 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
        <span>⭐ ${fmtNum(p.stars)}</span>
        <span>⑂ ${fmtNum(p.forks)}</span>
        <span>v${esc(p.version)}</span>
        ${p.license?`<span title="${esc(t('License'))}">⚖ ${esc(p.license)}</span>`:''}
        <button class="ml-auto rounded-xl bg-gradient-to-r from-brand to-purple-600 px-3 py-1.5 text-xs font-semibold text-white">${t('Install')}</button>
      </div>
    </div>`;
}
function pkgRow(p){
  return `
    <div data-id="${esc(p.id)}" class="group flex cursor-pointer items-center gap-4 rounded-2xl border border-gray-200 bg-white/70 p-4 shadow-sm transition hover:shadow-lg hover:shadow-brand/20 dark:border-white/10 dark:bg-white/5">
      <div class="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon(p)}</div>
      <div class="min-w-0 flex-1">
        <h3 class="flex flex-wrap items-center gap-2 font-semibold">
          <span class="truncate">${esc(p.name)}</span>
          <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeCls(p.source)}">${esc(srcLabel(p.source))}</span>${p.server?`<span title="${esc(t('Also installs into the Basis Server: its server code is compiled into the server build'))}" class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-1 ring-sky-500/30">${t('Server')}</span>`:''}
          <span class="text-xs font-normal text-gray-500 dark:text-gray-400">${t('by {author}',{author:esc(p.author)})}${hostOf(p)?' · '+hostOf(p):''}${p.basisVersion?' · Basis '+esc(p.basisVersion):''}</span>
        </h3>
        <p class="mt-0.5 truncate text-sm text-gray-600 dark:text-gray-300">${esc(p.description)}</p>
      </div>
      <div class="hidden shrink-0 items-center gap-3 text-xs text-gray-500 md:flex dark:text-gray-400">
        <span>⭐ ${fmtNum(p.stars)}</span>
        <span>⑂ ${fmtNum(p.forks)}</span>
        <span>v${esc(p.version)}</span>
      </div>
      <button class="shrink-0 rounded-xl bg-gradient-to-r from-brand to-purple-600 px-3 py-1.5 text-xs font-semibold text-white">${t('Install')}</button>
    </div>`;
}

function renderGrid(){
  if(state.view==='packagelists') return renderPackageLists();
  const grid = document.getElementById('grid');
  grid.className = gridClass();
  document.getElementById('count').innerHTML = tn('{n} package','{n} packages',ALL.length,{n:`<b class="text-gray-900 dark:text-white">${ALL.length}</b>`});
  if(!ALL.length){ grid.innerHTML = `<div class="col-span-full py-20 text-center text-gray-500 dark:text-gray-400"><p class="text-lg font-semibold text-gray-900 dark:text-white">${t('No packages found')}</p><p class="mt-1">${t('Try a different search or filter.')}</p></div>`; return; }
  grid.innerHTML = ALL.map(state.layout==='list' ? pkgRow : pkgCard).join('');
  grid.querySelectorAll('[data-id]').forEach(c=>c.onclick=()=>openDetail(c.dataset.id));
}

function installMethods(p){
  const dep = `"${esc(p.id)}": "${esc(p.gitUrl||'')}"`;
  const method = 'rounded-2xl border border-gray-200 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5';
  const num = 'inline-grid h-5 w-5 place-items-center rounded-md bg-gradient-to-r from-brand to-purple-600 text-[11px] font-bold text-white';
  const code = 'relative';
  const pre = 'whitespace-pre-wrap break-all rounded-xl border border-gray-200 bg-gray-50 p-3 pr-16 font-mono text-xs text-gray-800 dark:border-white/10 dark:bg-black/30 dark:text-gray-200';
  const cbtn = 'absolute right-2 top-2 rounded-lg border border-gray-200 px-2 py-1 text-xs hover:border-brand hover:text-brand dark:border-white/10';
  return `
    <div class="${method}">
      <h5 class="mb-2 flex items-center gap-2 font-semibold"><span class="${num}">1</span> ${t('In the Basis Package Manager')}</h5>
      <p class="mb-2 text-sm text-gray-600 dark:text-gray-300">${t('Open {menu} and paste:',{menu:'<b>Packages → Add from Git URL</b>'})}</p>
      <div class="${code}"><pre class="${pre}">${esc(p.repoUrl||p.gitUrl||'')}</pre><button class="${cbtn} copy" data-copy="${esc(p.repoUrl||p.gitUrl||'')}">${t('Copy')}</button></div>
    </div>
    <div class="${method}">
      <h5 class="mb-2 flex items-center gap-2 font-semibold"><span class="${num}">2</span> ${t('Or add to {file}',{file:'Packages/manifest.json'})}</h5>
      <div class="${code}"><pre class="${pre}">${esc(dep)}</pre><button class="${cbtn} copy" data-copy='${esc(dep)}'>${t('Copy')}</button></div>
    </div>`;
}

function openDetail(id){
  const p = ALL.find(x=>x.id===id) || RAW.find(x=>x.id===id);
  if(!p) return;
  const m = document.getElementById('modal');
  const stat = 'text-gray-600 dark:text-gray-300';
  m.innerHTML = `<div class="w-full max-w-2xl max-h-[85vh] overflow-auto rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-basisbg" onclick="event.stopPropagation()">
    <div class="flex items-start gap-4 border-b border-gray-200 p-6 dark:border-white/10">
      <div class="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-100 text-3xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon(p)}</div>
      <div class="min-w-0 flex-1">
        <h2 class="flex flex-wrap items-center gap-2 text-xl font-bold">${esc(p.name)} <span class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeCls(p.source)}">${esc(srcLabel(p.source))}</span>${p.server?`<span title="${esc(t('Also installs into the Basis Server: its server code is compiled into the server build'))}" class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-1 ring-sky-500/30">${t('Server')}</span>`:''}</h2>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">${t('by {author}',{author:p.authorUrl?`<a href="${esc(safeUrl(p.authorUrl))}" target="_blank" rel="noopener noreferrer" class="underline hover:text-brand">${esc(p.author)}</a>`:esc(p.author)})} · ${esc(p.category)}${hostOf(p)?' · '+hostOf(p):''}</p>
      </div>
      <button onclick="closeModals()" class="text-2xl leading-none text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">&times;</button>
    </div>
    <div class="space-y-5 p-6">
      <p class="text-gray-600 dark:text-gray-300">${esc(p.description)}</p>
      <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm ${stat}">
        <span>⭐ ${t('{n} stars',{n:`<b class="text-gray-900 dark:text-white">${fmtNum(p.stars)}</b>`})}</span>
        <span>⑂ ${t('{n} forks',{n:`<b class="text-gray-900 dark:text-white">${fmtNum(p.forks)}</b>`})}</span>
        <span><b class="text-gray-900 dark:text-white">v${esc(p.version)}</b></span>
        ${p.license?`<span title="${esc(t('License (SPDX)'))}">${t('License {v}',{v:`<b class="text-gray-900 dark:text-white">${esc(p.license)}</b>`})}</span>`:''}
        ${p.basisVersion?`<span title="${esc(t('The Basis version this package was built and tested against'))}">${t('Built for Basis {v}',{v:`<b class="text-gray-900 dark:text-white">${esc(p.basisVersion)}</b>`})}</span>`:''}
        ${p.unity?`<span>Unity <b class="text-gray-900 dark:text-white">${esc(p.unity)}</b></span>`:''}
        ${p.server?`<span title="${esc(t('Installing it also adds its server code to the Basis Server build'))}">${t('Includes {name} code',{name:`<b class="text-gray-900 dark:text-white">Basis Server</b>`})}</span>`:''}
        ${p.updated?`<span>${t('Updated {v}',{v:`<b class="text-gray-900 dark:text-white">${esc(p.updated)}</b>`})}</span>`:''}
      </div>
      <div id="depSlot" data-for="${esc(p.id)}"></div>
      <div>
        <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">${t('How to install')}</p>
        <a href="basispm://install?id=${encodeURIComponent(p.id)}&name=${encodeURIComponent(p.name)}&git=${encodeURIComponent(p.gitUrl||'')}&repo=${encodeURIComponent(p.repoUrl||'')}"
           class="deeplink mb-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand to-purple-600 px-5 py-4 text-base font-semibold text-white shadow hover:shadow-lg"
           title="${esc(t('Opens the Basis Package Manager app and adds this package to your active project. Requires the app installed.'))}">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
          ${t('Install in the Basis Package Manager')}
        </a>
        <p class="mb-3 text-center text-xs text-gray-400">${t('Requires the desktop app. Prefer to do it by hand? Use one of these:')}</p>
        <div class="space-y-3">${installMethods(p)}</div>
      </div>
      <div class="flex flex-wrap gap-2">
        ${p.repoUrl?`<a href="${esc(safeUrl(p.repoUrl))}" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-gray-200 px-3 py-1.5 text-sm hover:border-brand hover:text-brand dark:border-white/10">${hostOf(p)?t('View on {host}',{host:hostOf(p)}):t('Repository')} ↗</a>`:''}
        ${p.discord?`<a href="${esc(safeUrl(p.discord))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-1.5 text-sm hover:border-brand hover:text-brand dark:border-white/10"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37A19.8 19.8 0 0 0 15.45 3c-.2.36-.43.83-.6 1.22a18.3 18.3 0 0 0-5.7 0A12.6 12.6 0 0 0 8.54 3a19.7 19.7 0 0 0-4.89 1.37C.53 9.05-.32 13.58.1 18.06a19.9 19.9 0 0 0 6.02 3.04c.49-.66.92-1.36 1.29-2.1-.71-.27-1.38-.6-2.01-.99.17-.12.34-.25.5-.38a14.2 14.2 0 0 0 12.2 0c.16.13.33.26.5.38-.63.39-1.31.72-2.02.99.37.74.8 1.44 1.29 2.1a19.8 19.8 0 0 0 6.02-3.04c.5-5.18-.85-9.67-3.56-13.69ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.95-2.42 2.16-2.42 1.21 0 2.18 1.09 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.09 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg>Discord ↗</a>`:''}
        ${p.link?`<a href="${esc(safeUrl(p.link))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-1.5 text-sm hover:border-brand hover:text-brand dark:border-white/10">🔗 ${t('Website')} ↗</a>`:''}
        ${p.donate?`<a href="${esc(safeUrl(p.donate))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-xl border border-brand/30 bg-brand/5 px-3 py-1.5 text-sm text-brand hover:bg-brand/10 dark:border-brand/40">♥ ${t('Donate')} ↗</a>`:''}
      </div>
    </div>
  </div>`;
  m.classList.remove('hidden');
  m.querySelectorAll('.copy').forEach(b=>b.onclick=e=>{e.stopPropagation();copy(b.dataset.copy,b);});
  m.querySelectorAll('.deeplink').forEach(a=>a.addEventListener('click', onDeepLinkClick));
  renderDeps(p);
}

// Dependencies aren't in the catalog — they live in each package's package.json. Fetch it once
// the modal is open and fill in the slot. The isConnected guard means a slow fetch from a package
// you've since closed (or swapped for another) can't paint into the wrong modal.
async function renderDeps(p){
  const slot = document.getElementById('depSlot');
  if(!slot) return;
  const paint = deps => {
    if(!slot.isConnected) return;
    const entries = deps ? Object.entries(deps) : [];
    slot.innerHTML = entries.length
      ? `<div><p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">${t('Dependencies')}</p><div class="flex flex-wrap gap-1.5">${entries.map(([k,v])=>`<span class="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600 dark:bg-white/5 dark:text-gray-300">${esc(k)} ${esc(v)}</span>`).join('')}</div></div>`
      : '';
  };
  // Already recorded in the catalog? Use that and skip the network.
  if(p.dependencies && Object.keys(p.dependencies).length){ paint(p.dependencies); return; }
  slot.innerHTML = `<p class="text-xs text-gray-400">${t('Loading dependencies…')}</p>`;
  let pj = null;
  try{ pj = await fetchPackageJson(p.repoUrl, p.gitUrl); }catch{}
  paint(pkgDeps(pj));
}

// A preset is a list a project keeps in its bpm-manifest.json, so it follows the list as it changes.
const presetBadge = b => b.preset ? `<span title="${esc(t('A project with a bpm-manifest.json takes this list as a preset and keeps following it as it changes'))}" class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30">${t('Preset')}</span>` : '';
function packageListCard(b){
  const n = (b.packages||[]).length;
  const basis = b.basisBranch ? `${esc(b.basisBranch)}${b.basisCommit?'@'+esc(b.basisCommit):''}` : '';
  return `
    <div data-packagelist="${esc(b.id)}" class="group flex cursor-pointer flex-col rounded-2xl border border-gray-200 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20 dark:border-white/10 dark:bg-white/5">
      <div class="flex items-start gap-3">
        <div class="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon({image:b.image,icon:b.icon||'🧩'})}</div>
        <div class="min-w-0">
          <h3 class="flex flex-wrap items-center gap-2 font-semibold">${esc(b.name)}
            <span class="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand ring-1 ring-brand/30">${tn('{n} pkg','{n} pkgs',n,{n})}</span>${presetBadge(b)}</h3>
          <p class="text-xs text-gray-500 dark:text-gray-400">${t('by {author}',{author:esc(b.author||'—')})}${basis?' · Basis '+basis:''}</p>
        </div>
      </div>
      <p class="mt-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">${esc(b.description||'')}</p>
      <div class="mt-3 flex flex-wrap gap-1.5">${(b.tags||[]).slice(0,4).map(t=>`<span class="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600 dark:bg-white/5 dark:text-gray-300">${esc(t)}</span>`).join('')}</div>
    </div>`;
}
function packageListRow(b){
  const n = (b.packages||[]).length;
  const basis = b.basisBranch ? `${esc(b.basisBranch)}${b.basisCommit?'@'+esc(b.basisCommit):''}` : '';
  return `
    <div data-packagelist="${esc(b.id)}" class="group flex cursor-pointer items-center gap-4 rounded-2xl border border-gray-200 bg-white/70 p-4 shadow-sm transition hover:shadow-lg hover:shadow-brand/20 dark:border-white/10 dark:bg-white/5">
      <div class="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon({image:b.image,icon:b.icon||'🧩'})}</div>
      <div class="min-w-0 flex-1">
        <h3 class="flex flex-wrap items-center gap-2 font-semibold">
          <span class="truncate">${esc(b.name)}</span>
          <span class="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand ring-1 ring-brand/30">${tn('{n} pkg','{n} pkgs',n,{n})}</span>${presetBadge(b)}
          <span class="text-xs font-normal text-gray-500 dark:text-gray-400">${t('by {author}',{author:esc(b.author||'—')})}${basis?' · Basis '+basis:''}</span>
        </h3>
        <p class="mt-0.5 truncate text-sm text-gray-600 dark:text-gray-300">${esc(b.description||'')}</p>
      </div>
    </div>`;
}

function renderPackageLists(){
  const grid = document.getElementById('grid');
  grid.className = gridClass();
  document.getElementById('count').innerHTML = tn('{n} package list','{n} package lists',ALL.length,{n:`<b class="text-gray-900 dark:text-white">${ALL.length}</b>`});
  if(!ALL.length){ grid.innerHTML = `<div class="col-span-full py-20 text-center text-gray-500 dark:text-gray-400"><p class="text-lg font-semibold text-gray-900 dark:text-white">${t('No package lists yet')}</p><p class="mt-1">${t('Build one from the Basis Package Manager and submit it.')}</p></div>`; return; }
  grid.innerHTML = ALL.map(state.layout==='list' ? packageListRow : packageListCard).join('');
  grid.querySelectorAll('[data-packagelist]').forEach(c=>c.onclick=()=>openPackageList(c.dataset.packagelist));
}

function openPackageList(id){
  const b = RAWPL.find(x=>x.id===id); if(!b) return;
  const m = document.getElementById('modal');
  const n = (b.packages||[]).length;
  const deep = `basispm://packagelist?id=${encodeURIComponent(b.id)}`;
  const manifest = JSON.stringify(Object.fromEntries((b.packages||[]).filter(p=>p.gitUrl||p.version).map(p=>[p.id, p.gitUrl||p.version])), null, 2);
  const basis = b.basisBranch ? `${esc(b.basisBranch)}${b.basisCommit?'@'+esc(b.basisCommit):''}` : t('unknown');
  // "Clone a fresh Basis" step (shown when the toggle is on): clone the branch this package list was built
  // against, and pin the exact commit when the package list records one. Clones into a folder named "Basis".
  const branch = b.basisBranch ? esc(b.basisBranch) : '';
  const cloneCmd = (b.basisBranch ? `git clone --branch ${b.basisBranch} ${BASIS_REPO}` : `git clone ${BASIS_REPO}`)
    + (b.basisCommit ? `\ngit -C Basis checkout ${b.basisCommit}` : '');
  m.innerHTML = `<div class="w-full max-w-2xl max-h-[85vh] overflow-auto rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-basisbg" onclick="event.stopPropagation()">
    <div class="flex items-start gap-4 border-b border-gray-200 p-6 dark:border-white/10">
      <div class="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-100 text-3xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon({image:b.image,icon:b.icon||'🧩'})}</div>
      <div class="min-w-0 flex-1">
        <h2 class="flex flex-wrap items-center gap-2 text-xl font-bold">${esc(b.name)}${presetBadge(b)}</h2>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">${t('by {author}',{author:b.authorUrl?`<a href="${esc(safeUrl(b.authorUrl))}" target="_blank" rel="noopener noreferrer" class="underline hover:text-brand">${esc(b.author||'—')}</a>`:esc(b.author||'—')})} · Basis ${basis}${b.unity?' · Unity '+esc(b.unity):''}</p>
      </div>
      <button onclick="closeModals()" class="text-2xl leading-none text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">&times;</button>
    </div>
    <div class="space-y-5 p-6">
      <p class="text-gray-600 dark:text-gray-300">${esc(b.description||'')}</p>
      <div>
        <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">${tn('{n} package','{n} packages',n,{n})}</p>
        <div class="space-y-1.5">${(b.packages||[]).map(p=>`<div class="flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-3 py-2 text-sm dark:border-white/10"><span class="font-medium">${esc(p.name||p.id)}</span><span class="truncate text-xs text-gray-400">${esc(p.id)}</span></div>`).join('')}</div>
      </div>
      <div>
        <div class="mb-3 flex items-center justify-between gap-3">
          <p class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">${t('Install this package list')}</p>
          <button id="cloneToggle" type="button" role="switch" aria-checked="true"
            title="${esc(t('On: clone a fresh Basis first. Off: add these packages to a project you already have.'))}"
            class="inline-flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300">
            <span>${t('Clone a fresh Basis')}</span>
            <span data-track class="relative inline-flex h-5 w-9 shrink-0 rounded-full bg-brand transition">
              <span data-thumb class="absolute left-0 top-0.5 h-4 w-4 translate-x-4 rounded-full bg-white shadow transition"></span>
            </span>
          </button>
        </div>
        <div id="cloneStep" class="mb-3">
          <p class="mb-2 text-sm text-gray-600 dark:text-gray-300">${branch?t('Clone a fresh Basis ({branch}) and open it in Unity, then install:',{branch:`<b class="text-gray-900 dark:text-white">${branch}</b>`}):t('Clone a fresh Basis and open it in Unity, then install:')}</p>
          <div class="relative"><pre class="whitespace-pre-wrap break-all rounded-xl border border-gray-200 bg-gray-50 p-3 pr-16 font-mono text-xs text-gray-800 dark:border-white/10 dark:bg-black/30 dark:text-gray-200">${esc(cloneCmd)}</pre><button class="copy absolute right-2 top-2 rounded-lg border border-gray-200 px-2 py-1 text-xs hover:border-brand hover:text-brand dark:border-white/10" data-copy="${esc(cloneCmd)}">${t('Copy')}</button></div>
        </div>
        <a href="${esc(deep)}" class="deeplink mb-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand to-purple-600 px-5 py-4 text-base font-semibold text-white shadow hover:shadow-lg"
           title="${esc(t('Opens the Basis Package Manager and adds every package to a project you pick.'))}">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
          ${t('Install package list in the app')}
        </a>
        <p id="bundleHint" class="text-center text-xs text-gray-400"></p>
      </div>
      <div>
        <div class="mb-2 flex items-center justify-between"><span class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">${t('Or add to {file}',{file:'Packages/manifest.json'})}</span><button class="copy rounded-lg border border-gray-200 px-2 py-1 text-xs hover:border-brand hover:text-brand dark:border-white/10" data-copy="${esc(manifest)}">${t('Copy')}</button></div>
        <pre class="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-gray-200 bg-gray-50 p-3 font-mono text-xs text-gray-800 dark:border-white/10 dark:bg-black/30 dark:text-gray-200">${esc(manifest)}</pre>
      </div>
    </div>
  </div>`;
  m.classList.remove('hidden');
  m.querySelectorAll('.copy').forEach(btn=>btn.onclick=e=>{e.stopPropagation();copy(btn.dataset.copy,btn);});
  m.querySelectorAll('.deeplink').forEach(a=>a.addEventListener('click', onDeepLinkClick));

  // Clone-a-fresh-Basis toggle. On → show the git-clone step and frame the button as the "then install"
  // second step; off → hide it and just add the packages to a project you already have. The deep link is
  // identical either way (the app always asks which project), so this only changes what the page tells you
  // to do first. The choice is remembered across package lists via localStorage.
  const tgl = document.getElementById('cloneToggle');
  const step = document.getElementById('cloneStep');
  const hint = document.getElementById('bundleHint');
  const track = tgl.querySelector('[data-track]');
  const thumb = tgl.querySelector('[data-thumb]');
  const getApp = t('No app yet? {link}.',{link:`<a href="https://github.com/${REPO}/releases/latest" target="_blank" onclick="return onGetAppClick(event)" class="text-brand hover:underline">${t('Get it')}</a>`});
  const applyClone = on => {
    tgl.setAttribute('aria-checked', on);
    track.className = `relative inline-flex h-5 w-9 shrink-0 rounded-full transition ${on?'bg-brand':'bg-gray-300 dark:bg-white/20'}`;
    thumb.className = `absolute left-0 top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${on?'translate-x-4':'translate-x-0.5'}`;
    step.classList.toggle('hidden', !on);
    const keeps = b.preset ? ' ' + t('A project with a bpm-manifest.json takes it as a preset and keeps following it.') : '';
    hint.innerHTML = on
      ? `${tn('Then adds all {n} package to the Basis you just cloned — pick it in the app.','Then adds all {n} packages to the Basis you just cloned — pick it in the app.',n,{n})}${keeps} ${getApp}`
      : `${tn('Adds all {n} package to a project you already have.','Adds all {n} packages to a project you already have.',n,{n})}${keeps} ${getApp}`;
  };
  let cloneOn = true;
  try{ cloneOn = localStorage.getItem('basis:bundleClone') !== '0'; }catch{}
  applyClone(cloneOn);
  tgl.onclick = () => { cloneOn = tgl.getAttribute('aria-checked') !== 'true'; try{ localStorage.setItem('basis:bundleClone', cloneOn?'1':'0'); }catch{} applyClone(cloneOn); };
}

const SUB_field = 'block text-sm text-gray-600 dark:text-gray-300 mb-3';
const SUB_label = 'mb-1 block text-gray-500 dark:text-gray-400';
const SUB_input = 'w-full rounded-xl border border-gray-200 bg-white/70 px-3 py-2 text-sm outline-none focus:border-brand dark:border-white/10 dark:bg-white/5';
const submitState = { git:'', repo:'', pkg:null };

function openSubmit(){
  const m = document.getElementById('submitModal');
  submitState.git=''; submitState.repo=''; submitState.pkg=null;
  m.innerHTML = `<div class="w-full max-w-2xl max-h-[85vh] overflow-auto rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-basisbg" onclick="event.stopPropagation()">
    <div class="flex items-start gap-4 border-b border-gray-200 p-6 dark:border-white/10">
      <div class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-3xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">➕</div>
      <div class="flex-1"><h2 class="text-xl font-bold">${t('Submit a package')}</h2><p id="submitSub" class="mt-1 text-sm text-gray-500 dark:text-gray-400"></p></div>
      <button onclick="closeModals()" class="text-2xl leading-none text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">&times;</button>
    </div>
    <div id="submitBody"></div>
  </div>`;
  m.classList.remove('hidden');
  submitStep1();
}

// Step 1 — just the URL: we read package.json from it and pre-fill the rest.
function submitStep1(){
  document.getElementById('submitSub').textContent =
    t("Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.");
  document.getElementById('submitBody').innerHTML = `<div class="p-6 space-y-4">
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Git URL (UPM)')}</span>
      <input id="s_git" class="${SUB_input}" placeholder="https://github.com/you/repo.git?path=Packages/com.you.x"></label>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Repository URL')}</span>
      <input id="s_repo" class="${SUB_input}" placeholder="${esc(t('https://github.com/you/repo  or  https://gitlab.com/you/repo'))}"></label>
    <p class="text-xs text-gray-400">${t('Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.')}</p>
    <div id="s_status" class="min-h-[1.25rem] text-sm text-gray-500 dark:text-gray-400"></div>
    <button id="s_next" class="w-full rounded-2xl bg-gradient-to-r from-brand to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:shadow-lg">${t('Next →')}</button>
  </div>`;
  const git = document.getElementById('s_git'), repo = document.getElementById('s_repo'), next = document.getElementById('s_next');
  git.value = submitState.git; repo.value = submitState.repo;
  const go = async () => {
    submitState.git = git.value.trim(); submitState.repo = repo.value.trim();
    if(!submitState.git && !submitState.repo){
      document.getElementById('s_status').innerHTML = `<span class="text-brand">${t('Enter a Git URL or repository URL to continue.')}</span>`; return;
    }
    document.getElementById('s_status').textContent = t('Reading package.json…');
    next.disabled = true; next.classList.add('opacity-60');
    submitState.pkg = await fetchPackageJson(submitState.repo, submitState.git);
    submitStep2();
  };
  next.onclick = go;
  [git,repo].forEach(el => el.onkeydown = e => { if(e.key==='Enter'){ e.preventDefault(); go(); } });
  git.focus();
}

// Step 2 — review the details we read, plus how to add a self-hosted image.
function submitStep2(){
  const p = submitState.pkg || {};
  const found = !!submitState.pkg;
  const author = typeof p.author === 'string' ? p.author : (p.author && p.author.name) || '';
  const tags = Array.isArray(p.keywords) ? p.keywords.join(', ') : '';
  const id = p.name || '';
  const src = deriveSource(submitState.repo, submitState.git);
  document.getElementById('submitSub').textContent = t('Step 2 of 2 — check the details, then submit.');
  document.getElementById('submitBody').innerHTML = `<form id="submitForm" class="p-6">
    <div class="mb-4 rounded-xl border px-3 py-2 text-xs ${found ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300' : 'border-amber-400/40 bg-amber-400/10 text-amber-700 dark:text-amber-300'}">${found ? t('✓ Filled in from package.json — edit anything that looks off.') : t("Couldn't read a package.json at that URL — fill the details in by hand.")}</div>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Package id *')}</span><input name="id" required class="${SUB_input}" value="${esc(id)}" placeholder="com.you.mypackage"></label>
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Display name *')}</span><input name="name" required class="${SUB_input}" value="${esc(p.displayName||'')}" placeholder="${esc(t('My Package'))}"></label>
    </div>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Description')}</span><textarea name="description" rows="2" class="${SUB_input}" placeholder="${esc(t('What does it do?'))}">${esc(p.description||'')}</textarea></label>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Author')}</span><input name="author" class="${SUB_input}" value="${esc(author)}" placeholder="${esc(t('Your name'))}"></label>
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Category')}</span><input name="category" class="${SUB_input}" placeholder="Tools"></label>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Source (auto)')}</span>
        <div class="${SUB_input} flex items-center justify-between"><span id="srcAuto" class="font-semibold">${esc(srcLabel(src))}</span><span id="srcHint" class="text-xs text-gray-400">${src==='official'?t('under github.com/BasisVR'):t('hosted elsewhere')}</span></div></label>
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Version')}</span><input name="version" class="${SUB_input}" value="${esc(p.version||'')}" placeholder="1.0.0"></label>
    </div>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Git URL (UPM) *')}</span><input name="gitUrl" required class="${SUB_input}" value="${esc(submitState.git)}"></label>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Repository URL')}</span><input name="repoUrl" class="${SUB_input}" value="${esc(submitState.repo)}"></label>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Tags (comma-separated)')}</span><input name="tags" class="${SUB_input}" value="${esc(tags)}" placeholder="tools, editor"></label>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Built against Basis version')}</span><input name="basisVersion" class="${SUB_input}" placeholder="${esc(t('main   or   1.2.0'))}"></label>
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Unity version')}</span><input name="unity" class="${SUB_input}" value="${esc(p.unity||'')}" placeholder="6000.0"></label>
    </div>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('License')} <span class="text-xs text-gray-400">${t('SPDX identifier — e.g. MIT')}</span></span><input name="license" class="${SUB_input}" value="${esc(p.license||'')}" placeholder="MIT"></label>
    <label class="${SUB_field}"><span class="${SUB_label}">${t('Website / link')} <span class="text-xs text-gray-400">${t('optional — homepage, docs, or a showcase video')}</span></span><input name="link" class="${SUB_input}" placeholder="https://…"></label>
    <label class="mb-4 flex items-start gap-3 text-sm"><input type="checkbox" name="server" class="mt-1"${p.basisServer?' checked':''}><span><b>${t('Includes Basis Server code')}</b><span class="block text-xs text-gray-500 dark:text-gray-400">${t('It also compiles into the Basis Server: a basisServer section in package.json, an .asmref into a Basis network assembly, or a Server~ folder.')}</span></span></label>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Discord invite')} <span class="text-xs text-gray-400">${t('optional')}</span></span><input name="discord" class="${SUB_input}" placeholder="https://discord.gg/…"></label>
      <label class="${SUB_field}"><span class="${SUB_label}">${t('Donation link')} <span class="text-xs text-gray-400">${t('optional')}</span></span><input name="donate" class="${SUB_input}" placeholder="https://ko-fi.com/…"></label>
    </div>
    ${pkgDeps(p) ? `<div class="${SUB_field}"><span class="${SUB_label}">${t('Dependencies')} <span class="text-xs text-gray-400">${t('from package.json — recorded automatically')}</span></span><div class="flex flex-wrap gap-1.5">${Object.entries(pkgDeps(p)).map(([k,v])=>`<span class="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600 dark:bg-white/5 dark:text-gray-300">${esc(k)} ${esc(v)}</span>`).join('')}</div></div>` : ''}

    <div class="mb-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
      <div class="flex items-center gap-2 text-sm font-semibold">🖼️ ${t('Package image')} <span class="text-xs font-normal text-gray-400">${t('optional')}</span></div>
      <p class="mt-1 mb-3 text-xs text-gray-500 dark:text-gray-400">${t('Host a square icon <b>in your own repo</b> and point us at it — a path resolved against your repo (e.g. <code>icon.png</code>) or a full raw URL. PNG or WebP, 256×256+; the {icon} emoji is used otherwise.',{icon:esc(p.icon||'📦')})}</p>
      <div class="flex items-center gap-3">
        <div id="imgPreview" class="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-gray-200 text-2xl dark:bg-white/10">${esc(p.icon||'📦')}</div>
        <input name="image" class="${SUB_input}" placeholder="${esc(t('icon.png   or   https://raw.githubusercontent.com/you/repo/HEAD/icon.png'))}">
      </div>
      <p id="imgHint" class="mt-1 min-h-[1rem] break-all text-xs text-gray-400"></p>
    </div>

    <div class="flex items-center gap-3">
      <button type="button" id="s_back" class="rounded-2xl border border-gray-200 px-4 py-2.5 text-sm font-semibold hover:border-brand hover:text-brand dark:border-white/10 dark:text-gray-200">${t('← Back')}</button>
      <button type="submit" class="flex-1 rounded-2xl bg-gradient-to-r from-brand to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:shadow-lg">${t('Submit package')}</button>
    </div>
  </form>`;
  const f = document.getElementById('submitForm');
  f.onsubmit = submitPackage;
  document.getElementById('s_back').onclick = submitStep1;
  const imgPrev = document.getElementById('imgPreview'), imgHint = document.getElementById('imgHint');
  const updImg = () => {
    const raw = f.elements.image.value.trim();
    const url = resolveImageUrl(raw, f.elements.repoUrl.value, f.elements.gitUrl.value);
    if(raw && !url){ imgHint.innerHTML = `<span class="text-brand">${t('Point to a PNG/WebP/JPG/GIF hosted in your own repo.')}</span>`; imgPrev.textContent = p.icon||'📦'; return; }
    imgHint.textContent = url || '';
    imgPrev.innerHTML = url ? `<img src="${esc(url)}" alt="" referrerpolicy="no-referrer" class="h-full w-full object-cover" onerror="this.parentElement.textContent='⚠️'">` : (p.icon||'📦');
  };
  const upd = () => {
    const s = deriveSource(f.elements.repoUrl.value, f.elements.gitUrl.value);
    document.getElementById('srcAuto').textContent = srcLabel(s);
    document.getElementById('srcHint').textContent = s==='official' ? t('under github.com/BasisVR') : t('hosted elsewhere');
    updImg();
  };
  f.elements.gitUrl.oninput = upd; f.elements.repoUrl.oninput = upd; f.elements.image.oninput = updImg;
}

function submitPackage(e){
  e.preventDefault();
  const f = e.target; const g = n => (f.elements[n]?.value||'').trim();
  const pkg = {
    id:g('id'), name:g('name'), description:g('description'),
    author:g('author')||'Community', category:g('category')||'Misc',
    tags: g('tags') ? g('tags').split(',').map(t=>t.trim()).filter(Boolean) : [],
    source:deriveSource(g('repoUrl'), g('gitUrl')), gitUrl:g('gitUrl')||null, repoUrl:g('repoUrl')||null,
    image:resolveImageUrl(g('image'), g('repoUrl'), g('gitUrl'))||null,
    unity:g('unity')||null, version:g('version')||'1.0.0',
    basisVersion:g('basisVersion')||null, license:g('license')||null, discord:g('discord')||null, donate:g('donate')||null, link:g('link')||null,
    server:f.elements.server?.checked||undefined
  };
  const deps = pkgDeps(submitState.pkg);
  if(deps && Object.keys(deps).length) pkg.dependencies = deps;
  if(!pkg.id||!pkg.name){ toast(t('Package id and name are required'),'err'); return; }
  if(!pkg.gitUrl){ toast(t('A Git URL (GitHub or GitLab) is required'),'err'); return; }
  const body = "### Package submission\n\nAdd this entry to `src/BasisPM.Server/seed/packages.json`:\n\n```json\n" + JSON.stringify(pkg,null,2) + "\n```\n";
  const url = `https://github.com/${REPO}/issues/new?labels=package-submission&title=` + encodeURIComponent(`Add package: ${pkg.name}`) + `&body=` + encodeURIComponent(body);
  window.open(url,'_blank','noopener');
  closeModals();
  toast(t('Opening a GitHub issue to submit…'),'ok');
}

// ---- basispm:// deep links, with a "you don't have the app yet" fallback ----
// The Install buttons hand off to the Basis Package Manager desktop app. If it
// isn't installed the click just does nothing, which reads as broken. So we fire
// the deep link, then watch for the tab losing focus/visibility — that only
// happens when the app actually takes over. If it never does within ~1.5s, we
// assume the app is missing and surface the download page instead.
const APP_DOWNLOAD_URL = `https://github.com/${REPO}/releases/latest`;
const DOWNLOAD_BASE = `https://github.com/${REPO}/releases/latest/download/`;
const DOWNLOADS = [
  { id:'win-x64',     os:'Windows', cpu:'x64',           file:'BasisPackageManager-win-Setup.exe' },
  { id:'win-arm64',   os:'Windows', cpu:'ARM64',         file:'BasisPackageManager-win-arm64-Setup.exe' },
  { id:'osx-arm64',   os:'macOS',   cpu:'Apple Silicon', file:'BasisPackageManager-osx-Setup.pkg' },
  { id:'osx-x64',     os:'macOS',   cpu:'Intel',         file:'BasisPackageManager-osx-x64-Setup.pkg' },
  { id:'linux-x64',   os:'Linux',   cpu:'x64',           file:'BasisPackageManager.AppImage' },
  { id:'linux-arm64', os:'Linux',   cpu:'ARM64',         file:'BasisPackageManager-linux-arm64.AppImage' },
];
let lastDeepLink = null;

function detectOs(){
  const ua = navigator.userAgent || '';
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  if(/Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(platform) && navigator.maxTouchPoints > 1)) return null;
  if(/Win/i.test(platform) || /Windows/i.test(ua)) return 'win';
  if(/Mac/i.test(platform) || /Macintosh/i.test(ua)) return 'osx';
  if(/Linux|X11|CrOS/i.test(`${platform} ${ua}`)) return 'linux';
  return null;
}

function macCpuFromGpu(){
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    const info = gl && gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    if(/Intel|AMD|Radeon|NVIDIA/i.test(renderer)) return 'x64';
    if(/Apple M\d/i.test(renderer)) return 'arm64';
  } catch {}
  return null;
}

async function detectCpu(os){
  const hints = navigator.userAgentData;
  if(hints && hints.getHighEntropyValues){
    try {
      const { architecture } = await hints.getHighEntropyValues(['architecture']);
      if(architecture === 'arm') return { cpu:'arm64', sure:true };
      if(architecture === 'x86') return { cpu:'x64', sure:true };
    } catch {}
  }
  if(/aarch64|arm64/i.test(navigator.userAgent || '')) return { cpu:'arm64', sure:true };
  if(os === 'osx'){ const gpu = macCpuFromGpu(); return { cpu: gpu || 'arm64', sure: !!gpu }; }
  return { cpu:'x64', sure:false };
}

async function detectDownload(){
  const os = detectOs();
  if(!os) return null;
  const { cpu, sure } = await detectCpu(os);
  const download = DOWNLOADS.find(d => d.id === `${os}-${cpu}`);
  return download ? { download, sure } : null;
}
const downloadReady = detectDownload().catch(() => null);

function onGetAppClick(e){
  if(e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return true;
  e.preventDefault();
  openGetApp(false);
  return false;
}

function onDeepLinkClick(e){
  // Leave modified/middle clicks to the browser; only hijack a plain left click.
  if(e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  launchApp(e.currentTarget.getAttribute('href'));
}

function launchApp(deep){
  lastDeepLink = deep;
  let settled = false;
  const detach = () => {
    window.removeEventListener('blur', onLeave);
    window.removeEventListener('pagehide', onLeave);
    document.removeEventListener('visibilitychange', onVis);
    clearTimeout(timer);
  };
  // Tab lost focus / went to the background → the app opened. Nothing more to do.
  const onLeave = () => { if(settled) return; settled = true; detach(); };
  const onVis = () => { if(document.hidden) onLeave(); };
  window.addEventListener('blur', onLeave);
  window.addEventListener('pagehide', onLeave);
  document.addEventListener('visibilitychange', onVis);

  window.location.href = deep;   // hand off to the protocol handler

  const timer = setTimeout(() => {
    if(settled) return; settled = true; detach();
    // Still here, focused and visible: the handler almost certainly isn't installed.
    if(!document.hidden && document.hasFocus()) openGetApp();
  }, 1500);
}

async function openGetApp(afterDeepLink = true){
  const found = await downloadReady;
  const d = found && found.download;
  const m = document.getElementById('getAppModal');
  const intro = afterDeepLink
    ? t("Nothing opened? That button hands off to the Basis Package Manager desktop app — and it doesn't look installed yet. Grab it below, then click Install again.")
    : t('The desktop app clones Basis for you and installs these packages into your projects.');
  const arrow = '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';
  const bigButton = 'flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand to-purple-600 px-5 py-4 text-base font-semibold text-white shadow hover:shadow-lg';
  const primary = d
    ? `<a href="${esc(DOWNLOAD_BASE + d.file)}" class="${bigButton}">${arrow}${t('Download for {os} ({cpu})',{os:esc(d.os),cpu:esc(d.cpu)})}</a>`
    : `<a href="${esc(APP_DOWNLOAD_URL)}" target="_blank" rel="noopener noreferrer" class="${bigButton}">${arrow}${t('See all downloads')}</a>`;
  const note = !d
    ? t('The Package Manager runs on Windows, macOS and Linux computers. Pick yours below.')
    : d.os === 'Linux' ? t('After it downloads, run {cmd}, then open it.',{cmd:`<code class="rounded bg-gray-100 px-1 dark:bg-white/10">chmod +x ${esc(d.file)}</code>`})
    : d.os === 'macOS' && !found.sure ? t('Not sure which Mac you have? Apple menu, About This Mac: a Chip means Apple Silicon, a Processor means Intel.')
    : '';
  const others = DOWNLOADS.filter(x => x !== d).map(x =>
    `<a href="${esc(DOWNLOAD_BASE + x.file)}" class="flex items-center justify-between gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm hover:border-brand hover:text-brand dark:border-white/10">
      <span class="font-semibold">${esc(x.os)}</span><span class="text-xs text-gray-500 dark:text-gray-400">${esc(x.cpu)}</span>
    </a>`).join('');
  m.innerHTML = `<div class="w-full max-w-md rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-basisbg" onclick="event.stopPropagation()">
    <div class="flex items-start gap-4 border-b border-gray-200 p-6 dark:border-white/10">
      <div class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-2xl">📦</div>
      <div class="min-w-0 flex-1">
        <h2 class="text-lg font-bold">${t('Get the Basis Package Manager')}</h2>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">${intro}</p>
      </div>
      <button onclick="closeGetApp()" class="text-2xl leading-none text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">&times;</button>
    </div>
    <div class="space-y-4 p-6">
      ${primary}
      ${note ? `<p class="text-sm text-gray-500 dark:text-gray-400">${note}</p>` : ''}
      <div>
        <p class="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">${d ? t('Other platforms') : t('Downloads')}</p>
        <div class="grid grid-cols-2 gap-2">${others}</div>
        <a href="${esc(APP_DOWNLOAD_URL)}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-xs text-brand hover:underline">${t('All files on GitHub, including portable builds')}</a>
      </div>
      ${afterDeepLink ? `<button onclick="retryDeepLink()" class="w-full rounded-2xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:border-brand hover:text-brand dark:border-white/10 dark:text-gray-300">
        ${t('Already installed it? Try opening again')}
      </button>` : ''}
    </div>
  </div>`;
  m.classList.remove('hidden');
}
function closeGetApp(){ document.getElementById('getAppModal').classList.add('hidden'); }
function retryDeepLink(){ closeGetApp(); if(lastDeepLink) launchApp(lastDeepLink); }

function closeModals(){ document.getElementById('modal').classList.add('hidden'); document.getElementById('submitModal').classList.add('hidden'); closeGetApp(); }
document.getElementById('modal').onclick = closeModals;
document.getElementById('submitModal').onclick = closeModals;
document.getElementById('getAppModal').onclick = closeGetApp;
document.getElementById('getAppBtn').addEventListener('click', onGetAppClick);
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModals(); });
document.getElementById('submitBtn').onclick = openSubmit;
document.getElementById('tabPackages').onclick = ()=>switchView('packages');
document.getElementById('tabPackageLists').onclick = ()=>switchView('packagelists');
document.getElementById('viewGrid').onclick = ()=>setLayout('grid');
document.getElementById('viewList').onclick = ()=>setLayout('list');

let searchTimer;
document.getElementById('search').oninput = e=>{ clearTimeout(searchTimer); state.search=e.target.value; searchTimer=setTimeout(load,160); };
document.getElementById('sort').onchange = e=>{ state.sort=e.target.value; load(); };

(async function init(){ try{ if(localStorage.getItem('basis:pkgLayout')==='list') state.layout='list'; }catch{} tabStyle(); viewStyle(); await fetchAll(); buildFilters(); load(); if(location.hash==='#packagelists'||location.hash==='#bundles') switchView('packagelists'); })();
window.addEventListener('hashchange', ()=>switchView((location.hash==='#packagelists'||location.hash==='#bundles')?'packagelists':'packages'));
