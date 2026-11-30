const LANG = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
const I18N = {
  ja: {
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
  af: {
    "Copied!": "Gekopieer!",
    "Copy failed": "Kopieer het misluk",
    "Copy": "Kopieer",
    "Search package lists, authors, packages…": "Soek pakketlyste, outeurs, pakkette…",
    "Search packages, authors, tags…": "Soek pakkette, outeurs, etikette…",
    "All packages": "Alle pakkette",
    "Built-in": "Ingebou",
    "Official": "Amptelik",
    "Community": "Gemeenskap",
    "All categories": "Alle kategorieë",
    "Server": "Bediener",
    "Also installs into the Basis Server: its server code is compiled into the server build": "Installeer ook in die Basis Server: sy bedienerkode word in die bedienerbou saamgestel",
    "by {author}": "deur {author}",
    "License": "Lisensie",
    "Install": "Installeer",
    "{n} package": "{n} pakket",
    "{n} packages": "{n} pakkette",
    "No packages found": "Geen pakkette gevind nie",
    "Try a different search or filter.": "Probeer 'n ander soektog of filter.",
    "In the Basis Package Manager": "In die Basis Package Manager",
    "Open {menu} and paste:": "Maak {menu} oop en plak:",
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
    "{n} pkg": "{n} pakket",
    "{n} pkgs": "{n} pakkette",
    "{n} package list": "{n} pakketlys",
    "{n} package lists": "{n} pakketlyste",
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
    "Then adds all {n} package to the Basis you just cloned — pick it in the app.": "Voeg dan die {n} pakket by die Basis wat jy pas gekloon het. Kies dit in die toep.",
    "Then adds all {n} packages to the Basis you just cloned — pick it in the app.": "Voeg dan al {n} pakkette by die Basis wat jy pas gekloon het. Kies dit in die toep.",
    "Adds all {n} package to a project you already have.": "Voeg die {n} pakket by 'n projek wat jy reeds het.",
    "Adds all {n} packages to a project you already have.": "Voeg al {n} pakkette by 'n projek wat jy reeds het.",
    "Submit a package": "Dien 'n pakket in",
    "Step 1 of 2 — paste your package's Git URL (UPM), or its repository URL. We'll read its package.json next.": "Stap 1 van 2: plak jou pakket se Git-URL (UPM) of sy bewaarplek-URL. Ons lees daarna sy package.json.",
    "Git URL (UPM)": "Git-URL (UPM)",
    "Repository URL": "Bewaarplek-URL",
    "https://github.com/you/repo  or  https://gitlab.com/you/repo": "https://github.com/you/repo  of  https://gitlab.com/you/repo",
    "Enter at least one. We read <code>package.json</code> from it and pre-fill the id, name, version and more.": "Vul ten minste een in. Ons lees <code>package.json</code> daaruit en vul die id, naam, weergawe en meer vooraf in.",
    "Enter a Git URL or repository URL to continue.": "Vul 'n Git-URL of bewaarplek-URL in om voort te gaan.",
    "Reading package.json…": "Lees package.json…",
    "Next →": "Volgende →",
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
    "Point to a PNG/WebP/JPG/GIF hosted in your own repo.": "Wys na 'n PNG/WebP/JPG/GIF in jou eie bewaarplek.",
    "← Back": "← Terug",
    "Submit package": "Dien pakket in",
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
    "Already installed it? Try opening again": "Reeds geïnstalleer? Probeer weer oopmaak"
  }
};
const t = (s, v) => { const r = (I18N[LANG] && I18N[LANG][s]) || s; return v ? r.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m) : r; };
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
const badgeCls = s => s==='built-in' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/30'
  : s==='official' ? 'bg-brand/15 text-brand ring-1 ring-brand/30'
  : s==='community' ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/30'
  : 'bg-gray-500/15 text-gray-500 ring-1 ring-gray-500/20';
const srcLabel = s => s==='built-in'?t('Built-in'):s==='official'?t('Official'):s==='community'?t('Community'):s;
const dotCls = k => k==='built-in'?'bg-emerald-500':k==='official'?'bg-brand':k==='community'?'bg-purple-500':'bg-gray-400';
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
  q.sort((a,b)=>(a.name||'').localeCompare(b.name||''));
  ALL = q;
  renderGrid();
}

function buildFilters(){
  const all = RAW;
  const bySource = s => all.filter(p=>p.source===s).length;
  const sources = [
    {key:'all',label:t('All packages'),count:all.length},
    {key:'built-in',label:t('Built-in'),count:bySource('built-in')},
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

function packageListCard(b){
  const n = (b.packages||[]).length;
  const basis = b.basisBranch ? `${esc(b.basisBranch)}${b.basisCommit?'@'+esc(b.basisCommit):''}` : '';
  return `
    <div data-packagelist="${esc(b.id)}" class="group flex cursor-pointer flex-col rounded-2xl border border-gray-200 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20 dark:border-white/10 dark:bg-white/5">
      <div class="flex items-start gap-3">
        <div class="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-xl ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10">${imgOrIcon({image:b.image,icon:b.icon||'🧩'})}</div>
        <div class="min-w-0">
          <h3 class="flex flex-wrap items-center gap-2 font-semibold">${esc(b.name)}
            <span class="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand ring-1 ring-brand/30">${tn('{n} pkg','{n} pkgs',n,{n})}</span></h3>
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
          <span class="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand ring-1 ring-brand/30">${tn('{n} pkg','{n} pkgs',n,{n})}</span>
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
        <h2 class="text-xl font-bold">${esc(b.name)}</h2>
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
    hint.innerHTML = on
      ? `${tn('Then adds all {n} package to the Basis you just cloned — pick it in the app.','Then adds all {n} packages to the Basis you just cloned — pick it in the app.',n,{n})} ${getApp}`
      : `${tn('Adds all {n} package to a project you already have.','Adds all {n} packages to a project you already have.',n,{n})} ${getApp}`;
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
