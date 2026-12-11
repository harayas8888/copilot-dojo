const chapters = [
  {
    title: "開発環境を準備しよう", summary: "道具をそろえて、Webアプリを作る準備をします。", icon: "🧰",
    goal: "VS CodeとGitHub Copilotの役割を知り、学習用のフォルダとファイルを用意します。",
    explain: "VS Code（ブイエスコード）は、コードを書くための無料の編集アプリです。GitHub Copilot（ギットハブ・コパイロット）は、書きたいことを伝えるとコード作りを手伝ってくれるAIアシスタントです。GitHub（ギットハブ）は、コードをインターネット上に保存・共有する場所です。",
    example: "工作をするときに、VS Codeは作業机、Copilotは相談できるアシスタント、GitHubは作品を保管して見せる棚のようなものです。",
    steps: ["公式サイトからVS Codeをインストールします。", "VS Codeの拡張機能で「GitHub Copilot」を検索して追加します。利用にはGitHubアカウントとプランの確認が必要です。", "GitHubのアカウントを用意し、VS Codeからサインインします。", "パソコンに「copilot-dojo」というフォルダを作り、VS Codeでそのフォルダを開きます。", "新しいファイルを作り、名前を「index.html」にして保存します。"],
    task: "VS Codeで学習用フォルダを開き、その中にindex.htmlを作って保存しましょう。",
    prompt: "私はプログラミング初心者です。WindowsのVS Codeで学習用フォルダを開き、index.htmlを新しく作って保存する手順を、画面の配置に頼りすぎず番号付きで説明してください。",
    criteria: ["VS Codeで学習用フォルダを開けた", "index.htmlを作成して保存できた", "CopilotとGitHubの違いを一言で説明できる"],
    mistakes: "ファイルが見つからないときは、開いているフォルダ名を確認します。拡張機能が使えないときは、GitHubへのサインイン状態と利用プランを確認してください。"
  },
  {
    title: "Webサイトの仕組みを知ろう", summary: "HTML・CSS・JavaScriptの役割をつかみ、自己紹介ページを作ります。", icon: "🧱",
    goal: "Webページを作る3つの基本技術の違いを知り、ブラウザで表示する体験をします。",
    explain: "HTML（エイチティーエムエル）はページの骨組みと文章、CSS（シーエスエス）は色や形、JavaScript（ジャバスクリプト）はボタンなどの動きを担当します。ブラウザは、これらのファイルを読み込んでWebページとして表示するアプリです。",
    example: "家にたとえると、HTMLは柱や部屋、CSSは壁紙や家具、JavaScriptは照明やドアの仕組みです。",
    steps: ["VS Codeでindex.htmlを開きます。", "Copilotに自己紹介ページの作成を依頼します。", "HTML・CSS・JavaScriptの役割を分けて、どこに書くか確認します。", "ファイルを保存し、ブラウザでindex.htmlを開きます。", "名前や好きなことを自分の内容に変えて、もう一度表示します。"],
    task: "名前、好きなこと、ひとことを載せた自己紹介ページを作り、ブラウザで表示しましょう。",
    prompt: "HTML・CSS・JavaScriptを使って、中学生にも読みやすい自己紹介ページを作ってください。名前、好きなこと、ひとことを表示し、HTMLはindex.html、CSSはstyle.css、JavaScriptはscript.jsに分けてください。各ファイルの内容と、ブラウザで確認する手順も説明してください。",
    criteria: ["名前と好きなことが表示される", "見出しや文字色などのデザインがある", "ブラウザでページを開けた"],
    mistakes: "変更が見えないときは、保存したか確認してブラウザを再読み込みします。CSSが効かないときは、HTMLのファイル名の指定とCSSファイル名を見比べます。"
  },
  {
    title: "Copilotに指示を出そう", summary: "Copilotチャットで質問し、説明や修正を頼む方法を学びます。", icon: "💬",
    goal: "目的・条件・完成の形を伝えるプロンプトを書き、AIの答えを確かめます。",
    explain: "プロンプトとは、AIにお願いするときの文章です。「いい感じにして」だけでなく、誰向けか、何をしてほしいか、どんな条件があるかを書くと、ほしい答えに近づきます。AIの提案は必ず自分で読み、実際に動かして確かめましょう。",
    example: "「ページを作って」より「中学生向けに、好きな本を3冊カードで紹介するページを作って。スマホでも読みやすく」の方が、ゴールがはっきりします。",
    steps: ["VS CodeでCopilot Chatを開きます。表示場所はバージョンにより異なるため、Copilotのアイコンやコマンド検索を使います。", "まず「初心者向けに、このコードの役割を説明して」と質問します。", "次に、目的・条件・完成条件を含むプロンプトを送ります。", "提案されたコードを読み、どのファイルが変わるか確認します。", "変更後に保存してブラウザで試し、違いを伝えて修正を頼みます。"],
    task: "自己紹介ページの見出しを「好きなこと紹介」に変えるようCopilotに依頼し、変更後の表示を確かめましょう。",
    prompt: "私は初心者です。いま開いている自己紹介ページの見出しを「好きなこと紹介」に変更してください。ほかの内容やデザインは変えず、どのファイルのどこを変更したか、変更後に確認する方法も説明してください。",
    criteria: ["お願いした内容が具体的", "Copilotの提案を確認してから使った", "変更後にブラウザで動作を確かめた"],
    mistakes: "意図と違う変更があったら、元に戻して条件を足して頼み直せます。「ほかは変えないで」と書くと余計な変更を減らせます。"
  },
  {
    title: "実際にアプリを作ろう", summary: "予定を登録・編集・削除できるアプリの土台を作ります。", icon: "🛠️",
    goal: "画面・データ・操作の流れを整理し、家族のおでかけ予定を扱うアプリを作り始めます。",
    explain: "Webアプリは、画面に入力した情報を使って作業できるWebページです。LocalStorage（ローカルストレージ）は、ブラウザの中にデータを保存する仕組みです。今回は予定を「日付・場所・内容」のまとまりで扱います。",
    example: "予定は小さなカードにして、カードごとに日付、場所、内容と編集・削除ボタンを置くと、見返しやすくなります。",
    steps: ["アプリの名前と必要な項目（日時・場所・内容）を紙に書き出します。", "HTMLで入力欄、登録ボタン、一覧表示の場所を作ります。", "CSSでカードとボタンを整え、スマートフォン幅でも見やすくします。", "JavaScriptで入力値を読み、予定一覧へ追加する処理を作ります。", "編集・削除を順に追加し、最後にLocalStorageへ保存する処理を加えます。", "ページを再読み込みしても予定が残るか確認します。"],
    task: "まず日付・場所・内容を入力して登録できるところまで作り、登録した予定が一覧に出ることを確認しましょう。",
    prompt: "初心者向けの「家族のおでかけ管理アプリ」を作ります。HTML・CSS・JavaScriptだけで、日付・場所・内容を入力して予定を登録し、カード一覧に表示してください。スマートフォンでも使いやすくしてください。まず必要なファイルと役割を説明し、機能を小さな段階に分けて実装してください。既存のコードがあれば、変更前に内容を確認してください。",
    criteria: ["日付・場所・内容を入力できる", "登録した予定が一覧に出る", "スマートフォン幅でも操作しやすい"],
    mistakes: "登録できないときは、入力欄のidとJavaScriptで探す名前が一致しているか確認します。最初から全機能を頼まず、登録、編集、削除の順に分けると原因を見つけやすいです。"
  },
  {
    title: "エラーを解決しよう", summary: "エラーの場所を見つけ、小さく直して動作を確かめます。", icon: "🧩",
    goal: "エラーメッセージを手がかりに、原因を調べて安全に修正する流れを身につけます。",
    explain: "エラーは、プログラムが予想どおりに動けないときのお知らせです。ブラウザの開発者ツールやVS Codeの問題表示には、ファイル名や行番号が出ることがあります。エラー文と、直前にした操作をCopilotに伝えると調査しやすくなります。",
    example: "「ボタンが動きません」より「登録ボタンを押すと何も起きません。コンソールに出たメッセージはこれです」と伝える方が、原因を絞り込めます。",
    steps: ["問題が起きたときの操作をもう一度試し、何が起きるか記録します。", "VS Codeの問題表示やブラウザのコンソールで、メッセージとファイル名・行番号を確認します。", "エラー文、期待した動き、実際の動きをCopilotに伝え、原因候補を質問します。", "提案された修正の意味を確認し、関係する箇所だけ変更します。", "同じ操作をもう一度行い、直ったことと別の機能への影響を確認します。"],
    task: "登録ボタンを一時的に動かなくした状態を想定し、エラー文と再現手順をCopilotへ伝える文章を作りましょう。",
    prompt: "次の不具合を初心者向けに調べてください。期待した動き：[ここに書く]。実際の動き：[ここに書く]。再現手順：[番号で書く]。エラーメッセージ：[全文を貼る]。原因を候補ごとに説明し、関係するファイルだけを直す方法と、修正後の確認手順を教えてください。まだコードは変更しないでください。",
    criteria: ["再現する操作を説明できる", "エラー文とファイル・行番号を確認した", "修正後に同じ操作で確認した"],
    mistakes: "エラー文を途中で省くと原因が分かりにくくなります。修正を一度にたくさん入れず、1つずつ試して変化を確認しましょう。"
  },
  {
    title: "GitとGitHubを覚えよう", summary: "変更を記録し、GitHubに作品を保存する流れを知ります。", icon: "🌐",
    goal: "Git、リポジトリ、コミット、プッシュの意味を知り、変更をGitHubへ送ります。",
    explain: "Git（ギット）は、ファイルの変更を記録する道具です。リポジトリはプロジェクトの保管場所、コミットは変更内容の記録、プッシュは記録をGitHubへ送る操作です。パスワードや秘密のキーなどを公開リポジトリへ入れないようにしましょう。",
    example: "Gitはゲームのセーブポイントのようなものです。コミットで今の状態を記録し、プッシュするとGitHub上にも保存されます。",
    steps: ["GitHubで新しいリポジトリを作ります。公開・非公開は目的に合わせて選びます。", "VS Codeでプロジェクトのファイル一覧と変更内容を確認します。", "ソース管理から登録するファイルを選び、変更の説明（コミットメッセージ）を書きます。", "コミットして変更を記録します。", "GitHubへ発行またはプッシュし、リポジトリ上にファイルがあるか確認します。"],
    task: "index.html、CSS、JavaScriptをGitHubのリポジトリに登録し、ブラウザでリポジトリ内のファイルを確認しましょう。",
    prompt: "VS Code初心者向けに、いま開いているWebアプリのフォルダをGitHubへ登録する手順を説明してください。変更ファイルの確認、コミットメッセージ、コミット、GitHubへのプッシュの順に、用語の意味もやさしく説明してください。認証情報や秘密のファイルを公開しないための確認も入れてください。",
    criteria: ["リポジトリを作れた", "変更をコミットできた", "GitHub上で登録したファイルを確認できた"],
    mistakes: "プッシュできないときは、VS CodeとGitHubのサインイン状態、接続先リポジトリを確認します。意図しないファイルが含まれていないか、送信前に一覧を確認してください。"
  },
  {
    title: "Webアプリを公開しよう", summary: "GitHub Pagesを使って、作ったページをインターネットに公開します。", icon: "🚀",
    goal: "GitHub Pagesの設定を行い、公開URLをスマートフォンでも確認します。",
    explain: "GitHub Pages（ギットハブ・ページズ）は、GitHubのリポジトリにあるHTMLなどをWebページとして公開できる機能です。公開設定や反映までの時間は画面やサービスの変更で異なる場合があります。公開URLを知っている人が見られるため、個人情報を載せないようにしましょう。",
    example: "GitHub Pagesは、リポジトリに保存した作品を、みんながブラウザで見られる展示スペースにする機能です。",
    steps: ["GitHubのリポジトリを開き、index.htmlがトップ階層にあるか確認します。", "リポジトリの設定でPagesの公開元を選びます。ブランチから公開する場合は、通常mainブランチとルートフォルダを選びます。", "設定を保存し、公開完了の表示を待ちます。", "表示されたURLを開き、ページが見えるか確認します。", "スマートフォンでもURLを開き、文字やボタンが画面からはみ出さないか試します。", "修正後は変更をコミット・プッシュし、公開ページにも反映されたか確認します。"],
    task: "家族のおでかけアプリをGitHub Pagesで公開し、スマートフォンから公開URLを開いてみましょう。",
    prompt: "GitHub Pagesで、いまの静的Webアプリを公開したいです。GitHubの画面表示が変わる可能性を考えて、リポジトリ設定の探し方から公開URLの確認までを初心者向けに番号付きで案内してください。公開に時間がかかる場合の確認方法と、個人情報を公開しない注意も説明してください。",
    criteria: ["GitHub Pagesの公開設定を保存した", "公開URLでアプリを開けた", "スマートフォンでもレイアウトと操作を確認した"],
    mistakes: "ページが表示されないときは、index.htmlの場所、公開元のブランチとフォルダ、公開処理の状態を確認します。反映には少し時間がかかることもあります。"
  },
  {
    title: "もっと高度な開発に挑戦", summary: "複数ファイルの編集やAPIの入り口を知り、次の一歩を考えます。", icon: "✨",
    goal: "AgentモードやJSON、APIの基本を知り、作業を安全に小さく進める方法を学びます。",
    explain: "Agentモードは、AIが複数の作業を計画してファイル変更などを提案する機能です。JSON（ジェイソン）は、情報を決まった形で書く形式です。API（エーピーアイ）は、別のサービスからデータや機能を使うための窓口です。機能や利用条件はサービスのバージョンで異なるので、使う前に確認しましょう。",
    example: "天気サービスのAPIを使うと、天気情報を自分のアプリに表示できます。鍵（APIキー）が必要な場合、ブラウザだけのアプリに書くと他人に見られることがあります。",
    steps: ["変更したいことを小さな作業に分け、完成条件を書きます。", "Agentモードが利用できる場合は、最初に変更計画だけを出してもらいます。", "対象ファイルと変更内容を確認し、必要な範囲だけ実行を許可します。", "JSONの例を作り、項目名と値の対応を確認します。", "APIを使う場合は利用規約・キーの管理・個人情報の扱いを先に調べます。", "動作確認を行い、変更をGitHubへ記録します。"],
    task: "アプリの予定データをJSONの形で表し、各項目が何を意味するかをCopilotに説明してもらいましょう。",
    prompt: "家族のおでかけ管理アプリの予定1件をJSONで表してください。日付・場所・内容を含め、初心者にも各項目の意味を説明してください。続けて、このJSONを画面に表示する最小の例を提案してください。既存ファイルを変更する前に、変更計画と対象ファイルを提示してください。",
    criteria: ["Agentモードが何をするか説明できる", "JSONの項目名と値を区別できる", "APIキーや個人情報を安全に扱う必要があると分かった"],
    mistakes: "複数ファイルを一度に大きく変えると、問題の場所が分かりにくくなります。計画を先に確認し、変更を小分けにしてテストしましょう。APIキーを公開コードに書かないでください。"
  }
];

const quizData = [
  [
    ["VS Codeの主な役割はどれ？", ["Webページを公開する場所", "コードを書くための編集アプリ", "画像を作る専用アプリ", "インターネット回線"], 1, "VS Codeはコードを作成・編集するためのアプリです。", "「コードを書く場所」と「公開する場所」を分けて考えましょう。"],
    ["GitHub Copilotは何を手伝う？", ["コード作りや説明をAIで手伝う", "パソコンを修理する", "Wi-Fiを契約する", "ブラウザを作る"], 0, "Copilotはコード作成や説明を助けるAIアシスタントです。", "名前に「Copilot」とある、開発を手伝うアシスタントです。"],
    ["GitHubの説明として近いものは？", ["コードを保存・共有できる場所", "キーボードの種類", "画像編集ソフト", "プログラミング言語"], 0, "GitHubにはプロジェクトのコードを保存し、共有できます。", "作品をインターネット上に保管する場所を考えてみましょう。"],
    ["HTMLファイルの名前としてよく使うものは？", ["index.html", "main.png", "music.mp3", "folder.zip"], 0, "index.htmlはWebページの入口によく使われるファイル名です。", "Webページの骨組みを書くファイルの拡張子を思い出して。"],
    ["拡張機能が使えないとき、まず確認するのは？", ["GitHubへのサインインや利用条件", "画面の壁紙", "スピーカーの音量", "キーボードの色"], 0, "サインイン状態や利用プランなど、Copilotを使う条件を確認します。", "Copilotを利用できる状態か確認しましょう。"]
  ],
  [
    ["HTMLの役割は？", ["ページの骨組みや文章", "ページの色だけ", "データ通信だけ", "画像の撮影"], 0, "HTMLは見出しや文章など、ページの内容と骨組みを作ります。", "家にたとえたとき、柱や部屋にあたるものは？"],
    ["CSSでできることは？", ["色や配置を整える", "GitHubにログインする", "予定を保存するだけ", "ブラウザを起動する"], 0, "CSSは色、文字、配置など見た目を整えるために使います。", "ページの見た目を整える技術です。"],
    ["JavaScriptの主な役割は？", ["ページに動きをつける", "ファイル名を決める", "パソコンを組み立てる", "文章を印刷する"], 0, "JavaScriptを使うと、ボタン操作などページの動きを作れます。", "ボタンを押したときの反応を担当するものは？"],
    ["ブラウザの役割は？", ["Webページを読み込んで表示する", "コードの記録をGitHubへ送る", "ファイルを圧縮する", "画像を描く"], 0, "ブラウザはHTMLなどを読み込み、Webページとして表示します。", "普段Webサイトを見るために使うアプリです。"],
    ["CSSが反映されない時の確認としてよいのは？", ["CSSファイル名の指定と保存", "パソコンの音量", "GitHubのプロフィール画像", "画面の明るさ"], 0, "HTMLのCSSファイル指定と、保存状態を確認します。", "HTMLとCSSのファイルが正しくつながっているか見ましょう。"]
  ],
  [
    ["プロンプトとは？", ["AIへのお願いや指示の文章", "Webページの背景色", "GitHubのアカウント名", "画像ファイル"], 0, "プロンプトはAIに作業を依頼するときの文章です。", "Copilotに送る「お願い文」のことです。"],
    ["よい指示に含めると役立つものは？", ["目的・条件・完成の形", "関係ない雑談だけ", "パスワード", "何も書かない"], 0, "目的や条件、完成イメージを伝えると答えが具体的になります。", "Copilotに何を、どうしてほしいかを伝えます。"],
    ["Copilotの提案を受け取ったら？", ["内容を確認して動作を試す", "必ず無条件で公開する", "内容を読まず削除する", "PCを再起動する"], 0, "提案は自分で読み、保存して動作を確認してから使います。", "AIの回答は間違う場合もあります。"],
    ["余計な変更を避ける指示は？", ["ほかの内容は変えないでください", "全部作り直してください", "何でもしてください", "指示を省略します"], 0, "変更範囲を明確にすると、意図しない変更を減らせます。", "変えたくない範囲も伝えましょう。"],
    ["画面の配置が変わっているときの対応は？", ["Copilotアイコンやコマンド検索から探す", "必ず同じ場所にあると思い込む", "作業をあきらめる", "コードを全部消す"], 0, "画面はバージョンで変わるため、アイコンや検索で機能を探します。", "特定の位置だけに頼らない探し方を選びます。"]
  ],
  [
    ["おでかけ予定に必要な項目は？", ["日付・場所・内容", "靴のサイズだけ", "PCの製造番号", "壁紙の色"], 0, "予定を整理するため、日付・場所・内容を記録します。", "いつ、どこで、何をするかを考えてみましょう。"],
    ["LocalStorageは何をする？", ["ブラウザ内にデータを保存する", "GitHubに自動ログインする", "画像を印刷する", "CSSを書く"], 0, "LocalStorageはブラウザ内にデータを保存する仕組みです。", "ページを閉じてもブラウザ内に残せる仕組みです。"],
    ["アプリ制作を進める方法としてよいのは？", ["登録・編集・削除のように小分けにする", "全部を一度に作る", "テストをしない", "画面を確認しない"], 0, "機能を小分けにすると、問題の場所が見つけやすいです。", "一度に変更する範囲を小さくしましょう。"],
    ["予定一覧のカードにあると便利なものは？", ["予定の内容と編集・削除操作", "関係ない広告", "パスワード", "エラー文だけ"], 0, "予定の内容と操作がまとまっていると管理しやすいです。", "予定を見て変更・削除するための操作を考えましょう。"],
    ["スマートフォン対応で大切なのは？", ["小さな画面でも読みやすく操作しやすい", "文字を極端に小さくする", "横幅を固定してはみ出させる", "ボタンをなくす"], 0, "画面幅が小さくても読みやすく、タップしやすい配置にします。", "実際にスマートフォン幅で表示を確かめましょう。"]
  ],
  [
    ["エラーとは？", ["プログラムが予想どおり動けない知らせ", "完成したサイン", "ブラウザの種類", "Webページの色"], 0, "エラーは動作に問題があるときの手がかりです。", "プログラムからの「困っています」という知らせです。"],
    ["Copilotに調査を頼むとき役立つものは？", ["エラー文と再現手順", "関係のない写真", "パスワード", "何も伝えない"], 0, "エラー文、期待した動き、再現手順が原因調査に役立ちます。", "何をしたら、何が起きたか伝えましょう。"],
    ["修正するときの安全な進め方は？", ["関係する箇所を小さく直して試す", "関係ないファイルも全部消す", "確認せず公開する", "同時に何十か所も変更する"], 0, "小さな修正と確認を繰り返すと原因を追いやすくなります。", "修正の前後で何が変わったか比べられる方法です。"],
    ["エラーが出たら次に何をする？", ["同じ操作で再現し、メッセージを確認する", "すぐ全ファイルを作り直す", "学習データを消す", "PCの壁紙を変える"], 0, "再現方法とエラーメッセージを調べることから始めます。", "問題がいつ起きるかを確かめるのが第一歩です。"],
    ["修正後に必要なことは？", ["同じ操作で直ったか確かめる", "何もせず完了とする", "変更を隠す", "ファイルを閉じるだけ"], 0, "修正後に同じ操作で確認し、別機能への影響も見ます。", "本当に直ったかを実際に試しましょう。"]
  ],
  [
    ["Gitの役割は？", ["変更を記録する", "Webページをデザインする", "スマホを充電する", "画像を撮る"], 0, "Gitはファイルの変更履歴を記録する道具です。", "作業のセーブポイントのようなものです。"],
    ["リポジトリとは？", ["プロジェクトを保管する場所", "ボタンの形", "HTMLのタグ", "ネットワークケーブル"], 0, "リポジトリはプロジェクトのファイルや履歴を保管する場所です。", "GitHubでプロジェクトを置く場所を考えましょう。"],
    ["コミットとは？", ["変更内容を記録すること", "公開URLを開くこと", "CSSの色を選ぶこと", "アカウントを作ること"], 0, "コミットは変更のまとまりを記録する操作です。", "Gitのセーブポイントを作る操作です。"],
    ["プッシュとは？", ["変更記録をGitHubへ送る", "コードを削除する", "ページの色を変える", "画像を印刷する"], 0, "プッシュでローカルの変更記録をGitHubに送ります。", "自分のPCからGitHubへ送る操作です。"],
    ["公開前に確認すべきものは？", ["意図しないファイルや秘密情報がないか", "画面の壁紙", "キーボードの色", "スピーカーの音"], 0, "パスワードなどの秘密情報が公開されないよう確認します。", "誰かに見られて困る情報がファイルに含まれていないか見ましょう。"]
  ],
  [
    ["GitHub Pagesは何に使う？", ["GitHubのファイルをWebページとして公開", "コードを自動で書き換える", "アカウントを削除する", "パソコンを更新する"], 0, "GitHub Pagesはリポジトリの静的なWebページを公開できます。", "作品をインターネット上で見られるようにする機能です。"],
    ["公開ページが見つからないときの確認は？", ["index.htmlの場所と公開元設定", "スピーカーの音量", "PCの壁紙", "プロフィールの色"], 0, "入口のindex.htmlや公開元ブランチ・フォルダを確認します。", "公開するファイルが設定した場所にあるか調べましょう。"],
    ["公開後に必要な確認は？", ["公開URLとスマートフォン表示", "パソコンの製造番号", "キーボードの配列", "音楽プレイヤー"], 0, "URLを開き、PCとスマートフォンの両方で表示・操作を確かめます。", "完成したサイトを実際の画面で確認します。"],
    ["修正を公開ページに反映するには？", ["変更をコミット・プッシュして反映を確認", "何もしない", "ブラウザを閉じる", "URLを変える"], 0, "修正をGitHubへ送ると、Pagesの公開内容が更新されます。", "GitHub側に新しいファイルを送る必要があります。"],
    ["公開ページに載せない方がよいのは？", ["住所などの個人情報", "一般的な見出し", "公開してよい説明文", "アプリの使い方"], 0, "公開ページは他の人から見られるため、個人情報を載せません。", "誰に見られても困らない内容か考えましょう。"]
  ],
  [
    ["Agentモードの説明として近いものは？", ["AIが複数作業を計画・提案する機能", "画像の保存形式", "CSSの書き方", "GitHubのURL"], 0, "Agentモードは複数の作業を進めるためのAI機能です。", "複数の変更を計画するCopilotの機能です。"],
    ["JSONとは？", ["情報を決まった形で書く形式", "Webブラウザ", "画像編集ツール", "Gitの操作名"], 0, "JSONはデータを決まった形で表現する形式です。", "データを名前と値の組み合わせで書く形式を思い出して。"],
    ["APIとは？", ["別サービスのデータや機能を使う窓口", "HTMLの見出し", "キーボードの種類", "パソコンの机"], 0, "APIはサービス同士がデータや機能をやりとりする窓口です。", "別のサービスへお願いする入口のようなものです。"],
    ["複数ファイルの変更を安全に進めるには？", ["先に計画と対象ファイルを確認する", "確認せず全部実行する", "バックアップを消す", "テストを省略する"], 0, "変更計画とファイルを確認し、小さく実行・テストします。", "変更前に、どこをどう変えるか把握しましょう。"],
    ["APIキーをブラウザ用コードに書くと？", ["他の人に見られる可能性がある", "必ず暗号化される", "ページが軽くなる", "何も起きない"], 0, "ブラウザへ配信するコードは見られるので、秘密のキーを置かないようにします。", "公開ページに書いた内容を訪問者が読めるか考えましょう。"]
  ]
];

const promptLibrary = [
  ["新しい機能を追加する", "既存のアプリに[追加したい機能]を加えてください。初心者向けに、変更するファイルと理由を先に説明し、既存機能を壊さない小さな変更にしてください。完成条件は[具体的な条件]です。変更後の確認手順も教えてください。"],
  ["デザインを変更する", "アプリのデザインを[希望する雰囲気や色]に変更してください。文字の読みやすさとスマートフォンでの操作しやすさを保ち、機能や文章は変えないでください。変更するCSSと確認方法を説明してください。"],
  ["既存コードを修正する", "次のコードの[困っていること]を直してください。期待する動き：[内容]。実際の動き：[内容]。既存の機能は保ち、関係する箇所だけを変更してください。変更理由と確認手順も初心者向けに説明してください。"],
  ["エラーの原因を調べる", "このエラーの原因を調べてください。メッセージ：[全文]。再現手順：[番号付き]。期待する動き：[内容]。まず原因候補を説明し、コードを変更する前に確認方法を教えてください。"],
  ["複数ファイルをまとめて修正する", "次の変更を関連ファイルに反映してください：[変更内容]。コードを変更する前に、作業計画と対象ファイルを提示してください。内容を確認してから実行し、変更後に必要なテストを説明してください。"],
  ["コードの意味を説明してもらう", "次のコードが何をしているか、プログラミング初心者にも分かる言葉で説明してください。難しい言葉には短い説明を付け、処理の順番を番号で示してください。コードはまだ変更しないでください。"],
  ["アプリの動作確認を依頼する", "このアプリで[確認したい機能]が正しく動くか確認する手順を作ってください。操作、期待する結果、失敗したときの確認場所を表にしてください。データが消える操作をする場合は事前に注意してください。"],
  ["GitHubへの登録方法を確認する", "VS Code初心者向けに、このフォルダをGitHubへ登録する手順を教えてください。ファイル確認、リポジトリ作成、コミット、プッシュの順に説明し、公開してはいけないパスワードや秘密情報の確認も含めてください。"],
  ["Webアプリを公開する", "このHTML・CSS・JavaScriptのアプリをGitHub Pagesで公開する方法を初心者向けに案内してください。設定の探し方、公開元の確認、公開URLのテスト、スマートフォンでの確認、更新の方法を番号付きで説明してください。画面表示が異なる場合の探し方も教えてください。"]
];

const STORAGE_KEY = "copilot-dojo-progress-v1";
const defaultProgress = { completed: [], quizzes: {}, lastChapter: 0, points: 0, badges: [] };
let progress = loadProgress();
let activePage = "home";
let quizAnswers = {};
let toastTimer;

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!stored || typeof stored !== "object") return { ...defaultProgress };
    return {
      completed: Array.isArray(stored.completed) ? stored.completed.filter(n => Number.isInteger(n) && n >= 0 && n < chapters.length) : [],
      quizzes: stored.quizzes && typeof stored.quizzes === "object" ? stored.quizzes : {},
      lastChapter: Number.isInteger(stored.lastChapter) && stored.lastChapter >= 0 && stored.lastChapter < chapters.length ? stored.lastChapter : 0,
      points: Number.isFinite(stored.points) && stored.points >= 0 ? stored.points : 0,
      badges: Array.isArray(stored.badges) ? stored.badges : []
    };
  } catch (error) {
    console.error("学習データを読み込めませんでした。", error);
    return { ...defaultProgress };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("学習データを保存できませんでした。", error);
    showToast("保存できませんでした。ブラウザの保存容量を確認してください。");
  }
  updateProgressChrome();
}

function updateProgressChrome() {
  const completed = progress.completed.length;
  const percent = Math.round(completed / chapters.length * 100);
  document.getElementById("side-progress").textContent = `${percent}%`;
  document.getElementById("side-progress-bar").style.width = `${percent}%`;
  document.getElementById("side-completed").textContent = `8章中 ${completed}章 完了`;
  document.getElementById("points-display").textContent = progress.points;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function setPageTitle(title) {
  document.getElementById("page-title").textContent = title;
}

function setActiveNav(page) {
  document.querySelectorAll(".nav-link[data-page]").forEach(button => button.classList.toggle("active", button.dataset.page === page));
}

function navigate(page, chapterIndex) {
  closeMobileMenu();
  activePage = page;
  setActiveNav(page === "lesson" ? "curriculum" : page);
  const main = document.getElementById("main-content");
  if (page === "home") {
    setPageTitle("ホーム");
    main.innerHTML = renderHome();
  } else if (page === "curriculum") {
    setPageTitle("学習カリキュラム");
    main.innerHTML = renderCurriculum();
  } else if (page === "lesson") {
    const index = Number.isInteger(chapterIndex) ? chapterIndex : progress.lastChapter;
    progress.lastChapter = index;
    saveProgress();
    setPageTitle(`第${index + 1}章`);
    main.innerHTML = renderLesson(index);
  } else if (page === "project") {
    setPageTitle("実践プロジェクト");
    main.innerHTML = renderProject();
  } else if (page === "quiz") {
    setPageTitle("理解度テスト");
    main.innerHTML = renderQuiz();
  } else if (page === "prompts") {
    setPageTitle("プロンプト集");
    main.innerHTML = renderPrompts();
  }
  main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  const done = progress.completed.length;
  const percent = Math.round(done / chapters.length * 100);
  const nextIndex = chapters.findIndex((_, index) => !progress.completed.includes(index));
  const next = nextIndex < 0 ? 7 : nextIndex;
  const currentLabel = done === 0 ? "これからスタート" : done === 8 ? "全章クリア！" : `第${Math.min(progress.lastChapter + 1, 8)}章を学習中`;
  const badges = getBadgeNames().map(([id, name]) => `<span class="badge-chip ${progress.badges.includes(id) ? "earned" : ""}">${progress.badges.includes(id) ? "🏅 " : "○ "}${name}</span>`).join("");
  return `
  <div class="home-dashboard">
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow">LEARN BY BUILDING</p>
        <h1>知識ゼロから、自分だけのWebアプリを公開しよう</h1>
        <p>Copilotと一緒に、小さな一歩からはじめよう。作って、試して、家族や友だちに見せてみよう。</p>
        <button class="button button-primary" data-action="start-learning">学習をはじめる <span>→</span></button>
      </div>
    </section>
    <section class="stats-grid" aria-label="学習状況">
      <div class="stat-card"><span class="stat-icon">◷</span><div><strong>${percent}%</strong><small>学習全体の進捗</small></div></div>
      <div class="stat-card"><span class="stat-icon mint">✓</span><div><strong>${done} / 8</strong><small>完了した章</small></div></div>
      <div class="stat-card"><span class="stat-icon purple">✦</span><div><strong>${progress.points} pt</strong><small>獲得ポイント</small></div></div>
    </section>
    <div class="layout-two">
      <section>
        <div class="section-heading"><div><h2>次の一歩</h2><p>あなたのペースで進めましょう</p></div></div>
        <div class="panel next-learning-panel">
          <div class="panel-title"><h3>次に学ぶ章</h3><small>${escapeHtml(currentLabel)}</small></div>
          <div class="next-card">
            <span class="chapter-number">${String(next + 1).padStart(2, "0")}</span>
            <div><h3>${escapeHtml(chapters[next].title)}</h3><p>${escapeHtml(chapters[next].summary)}</p></div>
            <button class="button button-blue" data-chapter="${next}">この章を学ぶ →</button>
          </div>
        </div>
      </section>
      <section>
        <div class="section-heading"><div><h2>達成バッジ</h2><p>学習の記録を集めよう</p></div></div>
        <div class="panel"><div class="badge-row">${badges}</div></div>
      </section>
    </div>
    <div class="section-heading"><div><h2>学習をもっと活用</h2><p>プロジェクトを作りながら、学んだことを使ってみよう</p></div></div>
    <div class="quick-grid">
      <button class="quick-card" data-page="project"><span class="quick-icon">🧺</span><span><strong>実践プロジェクト</strong><small>家族のおでかけ管理アプリを作ろう</small></span></button>
      <button class="quick-card" data-page="quiz"><span class="quick-icon">🧠</span><span><strong>理解度テスト</strong><small>章ごとのクイズでおさらいしよう</small></span></button>
      <button class="quick-card" data-page="prompts"><span class="quick-icon">💡</span><span><strong>プロンプト集</strong><small>すぐ使えるお願い文をコピー</small></span></button>
    </div>
    <div class="section-heading"><div><h2>8章のカリキュラム</h2><p>学習の順番に進めると、公開まで体験できます</p></div><button class="text-button" data-page="curriculum">すべて見る →</button></div>
    ${renderChapterCards(true)}
  </div>
  `;
}

function renderChapterCards(compact) {
  return `<div class="curriculum-grid">${chapters.map((chapter, index) => {
    const complete = progress.completed.includes(index);
    const status = complete ? "完了" : index === progress.lastChapter ? "学習中" : "未学習";
    return `<button class="lesson-card" data-chapter="${index}">
      <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-card-body">
        <span class="lesson-card-top"><h3>${escapeHtml(chapter.title)}</h3><span class="status-tag ${complete ? "done" : index === progress.lastChapter ? "current" : ""}">${status}</span></span>
        <p>${escapeHtml(chapter.summary)}</p>
        ${compact ? `<span class="chapter-progress"><span style="width:${complete ? "100" : "0"}%"></span></span>` : ""}
      </span>
    </button>`;
  }).join("")}</div>`;
}

function renderCurriculum() {
  return `<div class="page-intro"><p class="eyebrow">YOUR LEARNING PATH</p><h1>学習カリキュラム</h1><p>1章ずつ、自分のペースで進めましょう。学んだことを実際のアプリ作りに使っていきます。</p></div>
  <div class="panel" style="margin-bottom:18px"><div class="panel-title"><h3>学習の進み具合</h3><small>${progress.completed.length} / 8章 完了</small></div><div class="progress-track" style="height:8px;background:#edf0f7"><span style="width:${progress.completed.length / 8 * 100}%;background:linear-gradient(90deg,#4f7cff,#8a69f2)"></span></div></div>
  ${renderChapterCards(false)}`;
}

function renderLesson(index) {
  const chapter = chapters[index];
  const complete = progress.completed.includes(index);
  const nextIndex = Math.min(index + 1, chapters.length - 1);
  const questions = quizData[index];
  const checks = chapter.criteria.map(text => `<li>${escapeHtml(text)}</li>`).join("");
  const steps = chapter.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("");
  const quiz = questions.map((question, qi) => `<article class="quiz-card" data-quiz-card="${qi}">
    <p class="quiz-question">${qi + 1}. ${escapeHtml(question[0])}</p>
    <div class="quiz-options">${question[1].map((option, oi) => `<button class="quiz-option" data-answer="${qi}" data-option="${oi}"><span class="option-letter">${String.fromCharCode(65 + oi)}</span><span>${escapeHtml(option)}</span></button>`).join("")}</div>
    <div class="quiz-feedback" id="feedback-${qi}" aria-live="polite"></div>
  </article>`).join("");
  return `<div class="lesson-header"><span class="chapter-number">${String(index + 1).padStart(2, "0")}</span><div><p class="eyebrow">CHAPTER ${String(index + 1).padStart(2, "0")} / 08</p><h1>${escapeHtml(chapter.title)}</h1><p>${escapeHtml(chapter.summary)}</p></div></div>
  <div class="lesson-layout">
    <div class="lesson-content">
      <section class="panel"><h2><span>◎</span> 今回の学習目標</h2><p>${escapeHtml(chapter.goal)}</p></section>
      <section class="panel"><h2><span>▤</span> 学習内容</h2><p>${escapeHtml(chapter.explain)}</p><div class="tip-box">${escapeHtml(chapter.example)}</div></section>
      <section class="panel"><h2><span>➜</span> 操作手順</h2><ol>${steps}</ol></section>
      <section class="panel"><h2><span>⚒</span> 実践課題</h2><p>${escapeHtml(chapter.task)}</p><div class="tip-box"><strong>完成イメージと完成条件：</strong> ${escapeHtml(chapter.criteria.join(" ／ "))}</div></section>
      <section class="panel"><h2><span>❝</span> Copilotに貼り付けるプロンプト</h2><div class="prompt-block">${escapeHtml(chapter.prompt)}<button class="copy-prompt" data-copy="${encodeURIComponent(chapter.prompt)}">コピー</button></div></section>
      <section class="panel"><h2><span>⚠</span> よくある失敗と対処法</h2><p>${escapeHtml(chapter.mistakes)}</p></section>
      <section class="panel"><h2><span>✓</span> 理解度チェック</h2><p>5問に答えて、学んだ内容を確認してみましょう。間違えても何度でも挑戦できます。</p><div class="quiz-list">${quiz}</div><div class="quiz-summary" id="lesson-quiz-summary" style="display:none;margin-top:14px"></div><button class="button button-outline" style="margin-top:12px" data-action="retry-quiz">もう一度挑戦</button></section>
      <div class="chapter-actions" style="display:flex;justify-content:space-between;flex-wrap:wrap">
        <button class="button button-outline" data-page="curriculum">カリキュラムに戻る</button>
        <div style="display:flex;gap:8px"><button class="button ${complete ? "button-soft" : "button-blue"}" data-complete="${index}">${complete ? "✓ 完了済み" : "この章を完了する"}</button>${index < 7 ? `<button class="button button-outline" data-chapter="${nextIndex}">次の章へ →</button>` : ""}</div>
      </div>
    </div>
    <aside class="lesson-aside">
      <div class="aside-card"><h3>この章のチェック</h3><ul class="check-list">${checks}</ul><div class="chapter-actions"><button class="button ${complete ? "button-soft" : "button-blue"}" data-complete="${index}">${complete ? "✓ この章は完了済み" : "この章を完了する"}</button>${index < 7 ? `<button class="button button-outline" data-chapter="${nextIndex}">次の章へ →</button>` : ""}</div></div>
      <div class="aside-card"><h3>章ごとのテスト</h3><p class="muted" style="font-size:10px;line-height:1.7">全5問の4択クイズに挑戦できます。章を完了する前に、実践課題の完成条件も確認しましょう。</p><button class="button button-soft" style="width:100%" data-quiz-chapter="${index}">テストページを開く</button></div>
    </aside>
  </div>`;
}

function renderQuiz() {
  const chosen = Number.isInteger(window.selectedQuizChapter) ? window.selectedQuizChapter : progress.lastChapter;
  const options = chapters.map((chapter, index) => `<option value="${index}" ${chosen === index ? "selected" : ""}>第${index + 1}章：${escapeHtml(chapter.title)}</option>`).join("");
  const questions = quizData[chosen];
  const saved = progress.quizzes[chosen];
  return `<div class="page-intro"><p class="eyebrow">QUICK REVIEW</p><h1>理解度テスト</h1><p>章を選んで5問のクイズに挑戦。答えと理由はその場で確認できます。間違えた問題も、何度でもやり直せます。</p></div>
  <section class="panel" style="margin-bottom:16px"><div class="panel-title"><h3>挑戦する章</h3>${saved ? `<small>前回の正解率 ${saved.score}%</small>` : ""}</div><select class="quiz-select" id="quiz-chapter-select">${options}</select></section>
  <div class="quiz-list">${questions.map((question, qi) => `<article class="quiz-card" data-quiz-card="${qi}">
    <p class="quiz-question">${qi + 1}. ${escapeHtml(question[0])}</p>
    <div class="quiz-options">${question[1].map((option, oi) => `<button class="quiz-option" data-answer="${qi}" data-option="${oi}"><span class="option-letter">${String.fromCharCode(65 + oi)}</span><span>${escapeHtml(option)}</span></button>`).join("")}</div>
    <div class="quiz-feedback" id="feedback-${qi}" aria-live="polite"></div>
  </article>`).join("")}</div>
  <div class="quiz-summary" id="quiz-summary" style="display:none;margin-top:16px"></div>
  <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px"><button class="button button-outline" data-action="retry-quiz">もう一度挑戦</button><button class="button button-blue" data-page="curriculum">章を学習する →</button></div>`;
}

function renderProject() {
  const steps = [
    ["第1〜2章：準備と画面", "プロジェクト用フォルダを用意し、HTML・CSS・JavaScriptでアプリの見た目を作ります。日付・場所・内容の入力欄と、予定一覧の場所を用意しましょう。", 0],
    ["第3章：Copilotと相談", "画面のたたき台や、必要な機能を小さく作る相談をします。AIの提案を読んでから取り入れましょう。", 2],
    ["第4章：予定を管理", "予定の登録、一覧表示、編集、削除を順番に実装します。最後にLocalStorageへ保存して、再読み込み後もデータが残るか確かめます。", 3],
    ["第5章：エラーを解決", "入力が空のとき、削除したときなどを試します。問題が出たらエラー文と再現手順をCopilotに伝え、小さく修正します。", 4],
    ["第6〜7章：GitHubと公開", "変更をGitHubへ登録し、GitHub Pagesで公開します。URLをスマートフォンでも開いて確認しましょう。", 5],
    ["第8章：次の機能を考える", "予定の並べ替えやカテゴリーなど、追加機能を考えます。変更計画と対象ファイルを先に確認し、小さく実装します。", 7]
  ];
  return `<section class="project-hero"><p class="eyebrow" style="color:#c3d1ff">BUILD A REAL APP</p><h1>家族のおでかけ管理アプリ</h1><p>8章の学びを使って、家族の予定を登録・編集できるアプリを完成させます。ひとつずつ機能を足していきましょう。</p></section>
  <div class="section-heading"><div><h2>完成するアプリの機能</h2><p>まずは予定の登録から、少しずつ完成させよう</p></div></div>
  <div class="quick-grid">
    <div class="quick-card"><span class="quick-icon">🗓️</span><span><strong>予定を登録</strong><small>日付・場所・内容を入力</small></span></div>
    <div class="quick-card"><span class="quick-icon">📝</span><span><strong>一覧・編集・削除</strong><small>登録した予定をかんたん管理</small></span></div>
    <div class="quick-card"><span class="quick-icon">💾</span><span><strong>保存・スマホ対応</strong><small>再読み込み後も残り、外でも見やすい</small></span></div>
  </div>
  <div class="section-heading"><div><h2>開発ステップ</h2><p>各章の学習といっしょに進めてみよう</p></div></div>
  ${steps.map(([title, detail, chapter]) => `<article class="project-step"><span class="step-dot">${chapter + 1}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(detail)}</p><button class="text-button" data-chapter="${chapter}">関連する章を学ぶ →</button></div></article>`).join("")}
  <section class="panel" style="margin-top:17px"><h3>開発を始めるときのCopilotへの指示</h3><p class="muted" style="font-size:10px;line-height:1.8">最初に全機能を一度に作るのではなく、「画面を作る」「登録する」「保存する」の順に頼んでみましょう。</p><div class="prompt-block">${escapeHtml("家族のおでかけ管理アプリを作ります。まずHTML・CSS・JavaScriptの役割と、必要なファイルを説明してください。画面には日付・場所・内容の入力欄と、予定一覧を置きます。スマートフォンでも使いやすくしてください。最初は画面だけを作り、変更するファイルと確認方法を教えてください。")}<button class="copy-prompt" data-copy="${encodeURIComponent("家族のおでかけ管理アプリを作ります。まずHTML・CSS・JavaScriptの役割と、必要なファイルを説明してください。画面には日付・場所・内容の入力欄と、予定一覧を置きます。スマートフォンでも使いやすくしてください。最初は画面だけを作り、変更するファイルと確認方法を教えてください。")}">コピー</button></div></section>`;
}

function renderPrompts() {
  return `<div class="page-intro"><p class="eyebrow">PROMPT LIBRARY</p><h1>プロンプト集</h1><p>Copilotにそのまま貼り付けて使えるお願い文です。[ ]の部分を自分の内容に変えてください。</p></div>
  <div class="prompt-grid">${promptLibrary.map(([title, text]) => `<article class="prompt-card"><h3>${escapeHtml(title)}</h3><p>目的や条件を具体的に伝えるためのテンプレート</p><div class="prompt-block">${escapeHtml(text)}</div><button class="copy-prompt" data-copy="${encodeURIComponent(text)}">⧉ コピーする</button></article>`).join("")}</div>`;
}

function getBadgeNames() {
  return [["first", "はじめの一歩"], ["builder", "アプリづくり名人"], ["quiz", "クイズチャレンジャー"], ["publisher", "公開デビュー"]];
}

function addBadge(id) {
  if (!progress.badges.includes(id)) {
    progress.badges.push(id);
    const badge = getBadgeNames().find(item => item[0] === id);
    if (badge) showToast(`バッジ獲得：${badge[1]}！`);
  }
}

function handleComplete(index) {
  if (!progress.completed.includes(index)) {
    progress.completed.push(index);
    progress.points += 100;
    if (progress.completed.length >= 1) addBadge("first");
    if (progress.completed.length >= 4) addBadge("builder");
    if (progress.completed.length === 8) addBadge("publisher");
    saveProgress();
    showToast("章を完了しました！ +100 pt");
  } else {
    showToast("この章はすでに完了しています。");
  }
  navigate("lesson", index);
}

async function copyText(encoded) {
  const text = decodeURIComponent(encoded);
  try {
    await navigator.clipboard.writeText(text);
    showToast("プロンプトをコピーしました！");
  } catch (error) {
    const field = document.createElement("textarea");
    field.value = text;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (copied) showToast("プロンプトをコピーしました！");
    else {
      console.error("クリップボードへコピーできませんでした。", error);
      showToast("コピーできませんでした。文章を選択してコピーしてください。");
    }
  }
}

function handleAnswer(questionIndex, optionIndex) {
  if (Object.prototype.hasOwnProperty.call(quizAnswers, questionIndex)) return;
  const chapterIndex = activePage === "lesson" ? progress.lastChapter : Number(window.selectedQuizChapter ?? progress.lastChapter);
  const question = quizData[chapterIndex][questionIndex];
  const correct = optionIndex === question[2];
  quizAnswers[questionIndex] = correct;
  const card = document.querySelector(`[data-quiz-card="${questionIndex}"]`);
  card.querySelectorAll(".quiz-option").forEach(button => {
    button.disabled = true;
    const selectedOption = Number(button.dataset.option);
    if (selectedOption === question[2]) button.classList.add("correct");
    if (selectedOption === optionIndex && !correct) button.classList.add("wrong");
  });
  const feedback = document.getElementById(`feedback-${questionIndex}`);
  feedback.classList.add("show");
  if (!correct) feedback.classList.add("wrong-feedback");
  feedback.innerHTML = `<strong>${correct ? "正解！" : "おしい！"}</strong> ${escapeHtml(question[3])}${correct ? "" : `<br><strong>ヒント：</strong> ${escapeHtml(question[4])}`}`;
  if (Object.keys(quizAnswers).length === quizData[chapterIndex].length) finishQuiz(chapterIndex);
}

function finishQuiz(chapterIndex) {
  const correctCount = Object.values(quizAnswers).filter(Boolean).length;
  const score = Math.round(correctCount / quizData[chapterIndex].length * 100);
  const previous = progress.quizzes[chapterIndex];
  progress.quizzes[chapterIndex] = { score, correct: correctCount, total: quizData[chapterIndex].length, date: new Date().toISOString() };
  if (!previous) progress.points += correctCount * 10;
  else if (score > previous.score) progress.points += (correctCount - Math.round(previous.score / 100 * quizData[chapterIndex].length)) * 10;
  if (Object.keys(progress.quizzes).length >= 1) addBadge("quiz");
  saveProgress();
  const summary = document.getElementById(activePage === "lesson" ? "lesson-quiz-summary" : "quiz-summary");
  if (summary) {
    summary.style.display = "block";
    summary.innerHTML = `<h3>今回の結果：${correctCount} / ${quizData[chapterIndex].length}問正解（${score}%）</h3><p>${score === 100 ? "すばらしい！全問正解です。" : "解説を読み返して、もう一度挑戦してみましょう。"} ${previous ? `前回の正解率：${previous.score}%` : ""}</p>`;
  }
  if (activePage === "home") return;
  showToast(`テスト完了！ ${score}% 正解`);
}

function resetQuiz() {
  quizAnswers = {};
  const chapterIndex = activePage === "lesson" ? progress.lastChapter : Number(window.selectedQuizChapter ?? progress.lastChapter);
  if (activePage === "lesson") navigate("lesson", chapterIndex);
  else navigate("quiz");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function openMobileMenu() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("scrim").classList.add("show");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "true");
}

function closeMobileMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("scrim").classList.remove("show");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  const chapterButton = event.target.closest("[data-chapter]");
  const copyButton = event.target.closest("[data-copy]");
  const completeButton = event.target.closest("[data-complete]");
  const answerButton = event.target.closest("[data-answer]");
  const quizChapterButton = event.target.closest("[data-quiz-chapter]");
  const actionButton = event.target.closest("[data-action]");
  if (pageButton) navigate(pageButton.dataset.page);
  if (chapterButton) navigate("lesson", Number(chapterButton.dataset.chapter));
  if (copyButton) copyText(copyButton.dataset.copy);
  if (completeButton) handleComplete(Number(completeButton.dataset.complete));
  if (answerButton) handleAnswer(Number(answerButton.dataset.answer), Number(answerButton.dataset.option));
  if (quizChapterButton) {
    window.selectedQuizChapter = Number(quizChapterButton.dataset.quizChapter);
    navigate("quiz");
  }
  if (actionButton?.dataset.action === "start-learning") navigate("lesson", progress.lastChapter);
  if (actionButton?.dataset.action === "retry-quiz") resetQuiz();
});

document.getElementById("menu-toggle").addEventListener("click", () => {
  if (document.getElementById("sidebar").classList.contains("open")) closeMobileMenu();
  else openMobileMenu();
});
document.getElementById("scrim").addEventListener("click", closeMobileMenu);
document.getElementById("reset-progress").addEventListener("click", () => {
  if (!window.confirm("学習の進捗・テスト結果・ポイント・バッジをすべて消します。この操作は元に戻せません。リセットしますか？")) return;
  progress = { ...defaultProgress, completed: [], quizzes: {}, badges: [] };
  window.selectedQuizChapter = 0;
  saveProgress();
  navigate("home");
  showToast("学習データをリセットしました。");
});
document.addEventListener("change", event => {
  if (event.target.id === "quiz-chapter-select") {
    window.selectedQuizChapter = Number(event.target.value);
    quizAnswers = {};
    navigate("quiz");
  }
});

updateProgressChrome();
navigate("home");
