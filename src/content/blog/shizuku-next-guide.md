---
title: "Shizuku-Nextの使い方｜公式Shizukuの後継フォークを初心者向けに徹底解説"
description: "rootなしでアプリに強い権限を与えられる「Shizuku」。その公式版の開発が止まった今、後継フォーク「Shizuku-Next」の入れ方・初期設定・便利機能・中国版スマホでの注意点まで、スクショ付きでゼロから解説します。"
date: 2026-11-29
category: guide
type: guide
tags: ["Shizuku", "Shizuku-Next", "Android", "中国版スマホ", "OriginOS", "ColorOS", "HyperOS", "MagicOS", "OneUI"]
likes: 0
draft: false
ogImage: "/images/shizuku-next/hero-install.jpg"
---

「Shizuku（しずく）」という名前、Androidをいじっていると一度は聞いたことがあると思います。

ざっくり言うと、**rootを取らなくても、アプリに「本来rootやPCからのコマンド（ADB）が必要な強い権限」を渡せるようにする橋渡しアプリ**です。これがあると、プリインアプリの削除、細かい権限管理、アプリの凍結など、普通のアプリではできないことがいろいろできるようになります。

そしてこの記事で紹介するのは、そのShizukuの**後継フォーク「Shizuku-Next」**です。

- 公式Shizukuは1年以上更新が止まっていて、Android 17では正常に動かないと報告されています
- Shizuku-Nextは、その流れを汲む有志フォーク（thedjchi氏のフォークの後継）で、開発が活発に続いています
- パッケージ名とAPIは公式Shizukuと同じなので、**今までのShizuku対応アプリがそのまま使えます**
- おまけに自動ペアリング、起動時スタート、ファイアウォール、内蔵シェルなど、本家にはない便利機能が盛りだくさん

今回は、vivo S50 Pro mini（中国版・OriginOS）での実際のセットアップ画面を使いながら、**何も知らない初心者の人でも迷わないように**、インストールから初期設定、中国版スマホ特有の注意点まで全部解説します。

※この記事のスクリーンショットはバージョン 14.0.41-next のものです。バージョンによって画面の文言が少し変わる場合があります。

## そもそもShizukuって何ができるの？

仕組みを一言でいうと、こうです。

Androidには「ADB」という、PCからスマホを操作するための仕組みがあります。ADBでつなぐと、普通のアプリには許されていない操作（設定値の変更、権限の付与・剥奪、アプリの無効化など）ができます。

Shizukuは、この**ADBの権限で動く小さなサービスをスマホの中に常駐**させて、他のアプリがそのサービス経由で強い操作をできるようにします。

- root化は不要。スマホの保証やブートローダーには触りません
- サービスの起動だけ、最初にワイヤレスデバッグ（またはPC）で手伝ってあげる必要があります
- 対応アプリ側は「Shizukuが使えます」と表示され、許可するかどうかは自分で選べます

「rootほど大げさじゃないけど、普通のアプリより一歩踏み込んだことがしたい」という人にちょうどいい仕組みです。

## Shizuku-Nextと公式Shizukuの違い

| 項目 | 公式Shizuku | Shizuku-Next |
|---|---|---|
| 開発状況 | 1年以上更新なし | 活発に更新中 |
| Android 17 | 動作不良の報告あり | 対応が進んでいる |
| ペアリング | コードを手入力 | 対応機種では自動読み取りも |
| 起動時スタート | なし（再起動のたび手動） | あり（＋Watchdogで自動復帰） |
| 追加機能 | なし | ファイアウォール、内蔵シェル、電源メニュー、ADBモジュール等 |
| 対応アプリ | Shizuku対応アプリ | 同じ（パッケージ名・API互換） |

**注意：署名キーが公式と違うため、公式Shizuku（または他のフォーク）が入っている場合は、先にアンインストールしてからShizuku-Nextを入れてください。** 上書きインストールはできません。

## 準備するもの・対応環境

- Android 7.0以上のスマホ（ワイヤレスデバッグで起動するならAndroid 11以上）
- Wi-Fi環境（ワイヤレスデバッグ起動の場合）
- root化した端末の場合は「Root」で起動することもできます（その場合はWi-Fi不要）

この記事では、**rootなし＋ワイヤレスデバッグ**という一番一般的な方法で進めます。

## 手順1：Shizuku-Nextをインストールする

Shizuku-NextはGoogle Playにはありません。GitHubの公式リポジトリからAPKをダウンロードします。

<div class="linkcard">
<a href="https://github.com/rushiranpise/Shizuku-Next">
<span class="lc-text"><strong>rushiranpise/Shizuku-Next</strong><span class="lc-desc">GitHub — Shizuku-Next 公式リポジトリ</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/shizuku-next.jpg" alt="">
</a>
</div>

<div class="linkcard">
<a href="https://github.com/rushiranpise/Shizuku-Next/releases">
<span class="lc-text"><strong>Releases · rushiranpise/Shizuku-Next</strong><span class="lc-desc">GitHub — 最新版APKのダウンロードはこちら</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/shizuku-next-releases.jpg" alt="">
</a>
</div>

Releasesページで最新の「shizuku-v◯◯-next.apk」をダウンロードして開くと、インストールが始まります。中国版スマホの場合は、ファイルマネージャーからAPKを開く形になることが多いです。その際、セキュリティ確認のダイアログ（「リスクを承知でインストール」系）が出ることがありますが、公式リポジトリから落としたものなら進めてOKです。

<img class="shot" src="/images/shizuku-next/install-done.jpg" alt="Shizuku-Nextのインストール完了画面">

インストールが完了したら「開く」をタップします。

## 手順2：初期設定ウィザード（3ステップ）

初回起動時は、3ステップのセットアップウィザードが始まります。

### ステップ1：ようこそ画面

<img class="shot" src="/images/shizuku-next/step1-welcome.jpg" alt="Shizuku-Nextへようこそ画面。続行ボタンに矢印">

説明を読んで「続行」をタップ。ここでの設定は後から「設定」画面でいつでも変えられるので、気軽に進めて大丈夫です。

### ステップ2：開始方法を選ぶ

<img class="shot" src="/images/shizuku-next/step2-method.jpg" alt="開始方法の選択画面。ワイヤレスデバッグを枠で強調">

- **Root**：root化済みの端末向け。ワンタップで起動できて一番楽ですが、rootマネージャーが必要です
- **ワイヤレスデバッグ**：rootなしの人向け。最初に1回だけペアリング作業が必要です

ふつうは**ワイヤレスデバッグ**を選びます（最初からチェックが入っているはずです）。

### ステップ3：バックグラウンド実行の許可

<img class="shot" src="/images/shizuku-next/step3-background.jpg" alt="バックグラウンド実行の許可ダイアログ。許可ボタンに矢印">

「アプリをバックグラウンドで常に実行することを許可しますか？」というダイアログが出ます。これは**Shizukuを裏側で生かし続けるための大事な許可**なので、「許可」を押してください。中国版スマホは特にバックグラウンド制限が厳しいので、ここを飛ばすと後で「気づいたらShizukuが止まっている」が頻発します（詳しくは後半の中国版スマホ編で）。

## 手順3：「一部の機能が制限されています」が出たら

APKを直接インストールした場合、ユーザー補助などの設定を開こうとすると、こんなダイアログが出ることがあります。

<img class="shot" src="/images/shizuku-next/step4-restricted.jpg" alt="Shizuku-Nextの一部の機能が制限されていますというダイアログ">

これはAndroidの「制限付き設定」という仕組みで、**Playストア以外から入れたアプリに強い設定を触らせないための保護機能**です。怖い文面ですが、解除手順は決まっています。

1. 設定アプリ → アプリ → Shizuku-Next の「アプリ情報」を開く
2. 右上の「︙」（その他）メニューをタップ
3. 「制限を解除する」（機種により文言は少し違います）を選ぶ
4. 「関連する設定の制限が解除されました」と表示されればOK

<img class="shot" src="/images/shizuku-next/step5-appinfo.jpg" alt="アプリ情報画面。右上メニューと制限解除のトーストを強調">

これ、中国版スマホだとほぼ全員が通る道なので、覚えておくと慌てません。

### もう1ステップ：ユーザー補助でShizuku-NextをONにする

制限を解除したら、それで終わりではありません。**自分で設定アプリに行って、ユーザー補助（アクセシビリティ）からShizuku-NextをONにする**必要があります。

1. 設定 → ユーザー補助 → インストール済みアプリ → Shizuku-Next を開く
2. スイッチをONにする
3. 「設備の監視と制御を要求しています」という確認が出たら、許可する

このユーザー補助サービスは、次の手順で紹介する**ペアリングコードの自動読み取り（自動ペアリング）の要**です。ここがOFFだと自動ペアリングが効かないので、必ずONにしておいてください。

<img class="shot" src="/images/shizuku-next/accessibility-on.jpg" alt="ユーザー補助のShizuku-Next画面がONになっている様子">

画面の下に書いてある通り、このサービスがペアリング画面からコードを読み取ってくれます。読み取りが終わるとサービスは自動で無効に戻る仕様なので、「ONにしたのにいつの間にか切れている」ように見えても、それは正常な動作です。

## 手順4：開発者向けオプションとワイヤレスデバッグをONにする

ここからはShizuku本体を「起動」する作業です。初めての人はここが一番の山場ですが、手順通りやれば大丈夫です。

1. 設定アプリで「デバイス情報」（機種により「端末情報」）を開く
2. 「ビルド番号」（ColorOSなら「バージョン」内のビルド番号、OriginOSなら「ソフトウェアバージョン」など）を**7回連続タップ**する
3. 「開発者になりました」と表示されれば、開発者向けオプションが出現します
4. 設定に戻り「開発者向けオプション」を開く（場所は機種で違います。設定の検索で「開発者」と打つのが早いです）
5. 「ワイヤレスデバッグ」をONにする

## 手順5：ペアリングして起動する

### まず試してほしい：自動ペアリング（激推し）

Shizuku-Nextのいちばんの推し機能がこれです。手順3でユーザー補助をONにしておけば、**ペアリングコードを自動で読み取って、そのままペアリングまで済ませてくれます**。

やり方は、ホーム画面で「開始」を押して画面の案内に従うだけ。コードの表示画面を開いたら自動で読み取りが走って、気づいたらペアリング完了しています。

公式Shizukuで一番面倒だった「画面分割してコードを見ながら、通知欄に6桁を手入力する」作業が丸ごとなくなるので、正直これだけでもShizuku-Nextに乗り換える価値があります。実際、この記事のスクリーンショットにペアリング画面が1枚も含まれていないのは、自動ペアリングで一瞬で終わってしまったからです。

### 自動でうまくいかない場合（手動ペアリング）

機種によっては自動読み取りが効かないこともあります。その場合は従来通りの手動ペアリングで大丈夫です。

1. 開発者向けオプション → ワイヤレスデバッグ → 「ペアリングコードでデバイスをペアリング」を開き、6桁のコードを表示する
2. 画面分割（マルチウィンドウ）でコードを表示したまま、通知シェードに出ているShizuku-Nextの通知からコードを入力する
3. ペアリングできたら、アプリに戻って「開始」をタップ

機種やOSによっては、途中で「USBデバッグを許可しますか？」というダイアログが出ることがあります（下の画面）。これはワイヤレスデバッグの接続を許可する確認なので、「このパソコンからのUSBデバッグを常に許可する」にチェックを入れて「許可」を押してください。

<img class="shot" src="/images/shizuku-next/step6-usb-allow.jpg" alt="USBデバッグを許可しますかダイアログ。フィンガープリント部分はモザイク済み、許可ボタンに矢印">

※画像のRSAフィンガープリントは念のためモザイクをかけています。自分の画面で見る分には問題ありませんが、スクショをネットに上げるときは隠すのがおすすめです。

起動に成功すると、ホーム画面が「動作中」になり、UID 2000（シェル）と表示されます。

<img class="shot" src="/images/shizuku-next/step7-running.jpg" alt="Shizuku-Nextのホーム画面。動作中ステータスとUID 2000を枠で強調">

**この画面になればセットアップ完了です。** お疲れさまでした。

## 最初にやっておきたい設定

起動できたら、設定の「起動」ページでこの2つをONにしておくのがおすすめです。

<img class="shot" src="/images/shizuku-next/settings-start.jpg" alt="起動設定画面。起動時にスタートとWatchdogのトグルに矢印">

- **起動時にスタート**：端末を再起動したあと、自動でShizukuを立ち上げてくれます。これがないと再起動のたびに手動で開始が必要です
- **Watchdog**：Shizukuがクラッシュしたときに自動で再起動してくれます

<img class="shot" src="/images/shizuku-next/settings-start2.jpg" alt="起動設定画面の下部。Wi-Fiを待つトグルに矢印">

- **Wi-Fiを待つ**：起動時スタートのとき、Wi-Fi接続が整うまで待ってから起動する設定。ワイヤレスデバッグ方式ではONのままが安定します
- **Wi-Fiなしで開始（実験的）**：Wi-Fiなしでも起動を試みる実験機能（Android 11〜16）。うまくいく機種では再起動後の手間がゼロになりますが、実験的なので過信は禁物

## Shizuku-Nextの便利機能ツアー

本家のShizukuは「起動して終わり」のアプリでしたが、Shizuku-Nextは管理アプリとしてもかなり多機能です。下の5つのタブ（ホーム／アプリ／モジュール／Labs／設定）を軸に、便利機能を詳しく見ていきます。

### ホーム：状態が一目で分かる

ホーム画面には、現在の状態がまとまって表示されます。

- **現在／デフォルト**：今の開始方法と、既定の開始方法（ワイヤレス／USB／Root）
- **交通（トランスポート）**：adbなど、接続の種別
- **UID**：ワイヤレスデバッグやUSBなら「2000（シェル）」、rootなら「0」
- **開始／停止／再起動ボタン**：サービスの操作はここから。調子が悪いときは「再起動」が効きます
- **その他の開始方法**：普段と違う方法で起動したいときはこちら
- マネージャーのバージョンやカーネルバージョンもここで確認できます

### アプリ：権限とApp Opsのまとめて管理

Appsタブでは、Shizukuにアクセスしているアプリの一覧と、各アプリの詳細な管理ができます。

<img class="shot" src="/images/shizuku-next/apps-list.jpg" alt="Appsタブのアプリ一覧画面">

- **Shizukuアクセスの許可／取り消し**：どのアプリにShizukuを使わせるかをここで一元管理
- **権限（パーミッション）の付与・剥奪**：普通はアプリ側からは触れない開発者向け権限も切り替えられます
- **App Opsの管理**：権限の裏側にある細かい操作単位まで見られます
- **電池・ネットワークの設定**：アプリごとの電池の扱いや通信可否もここから
- **アプリごとの強制ダークモード**：ダークモード非対応のアプリを強制的に暗くできます

下の画面はKey Mapperの権限を見ているところです。WRITE_SECURE_SETTINGS（安全な設定の書き換え権限）がADB経由で付与されているのが分かります。「このアプリ、Shizukuで何ができるようになってるの？」を確認する場所として地味に優秀です。

<img class="shot" src="/images/shizuku-next/keymapper-perms.jpg" alt="Appsタブの権限管理画面。WRITE_SECURE_SETTINGSの行を枠で強調">

※以前は権限管理といえば別アプリ「App Ops」の出番でしたが、このあたりはShizuku-Next本体でかなり代用できます。

### 内蔵シェル：PCなしでコマンド実行

Shizuku-Nextにはシェル（コマンド実行画面）が内蔵されています。Shizukuの権限（uid 2000）のままコマンドを打てるので、「PCにつないでadb shellするほどじゃないけど、ちょっと確認したい」というときに便利です。

- コマンドの履歴（沿革）、よく使うコマンドの保存、コマンドライブラリ機能あり
- root化端末では「Root」タブからuid 0でも実行可能
- /sdcardや/systemなど、そのUIDでアクセスできる範囲にそのまま入れる

<img class="shot" src="/images/shizuku-next/shell.jpg" alt="内蔵シェル画面">

単機能のシェルアプリ（aShell Youなど）を別に入れなくても、本体のこれで足りる場面が多いです。

### ファイアウォール（Labs）：VPN枠を使わない通信ブロック

Labsタブにあるファイアウォールは、アプリごとに通信をブロックできる機能です。

- **VPNを使わない方式**なので、広告ブロック等でVPN枠を使っていても競合しません
- アプリごとにWi-Fi／モバイルデータの可否を切り替え可能（Android 13以降ではモバイルデータのみをブロックする操作も）
- システムアプリも含めて一覧・検索でき、「許可済み／ブロック」で絞り込み表示もできます

ただし、これはROM側の仕組み（ファイアウォールのチェーン）を利用するため、**対応していないROMでは項目自体が表示されません**。出ていればラッキー、くらいの機能です。

<img class="shot" src="/images/shizuku-next/firewall.jpg" alt="ファイアウォール画面。メインスイッチに矢印">

### 電源メニュー（Labs）：ボタンなしで再起動系いろいろ

Labsの電源メニューからは、端末のボタンを使わずに再起動系の操作ができます。

- 再起動
- リカバリーへ再起動
- ブートローダーへ再起動（fastboot）
- 電源を切る
- 画面をオフにする

カバーを付けていてボタンが押しにくい、卓上固定で使っている、といった場合に意外と重宝します。

<img class="shot" src="/images/shizuku-next/power-menu.jpg" alt="電源メニュー画面">

### 自動スタート管理（Labs）：全アプリの自動起動をまとめて制御

Labsには「自動スタート」という管理画面もあり、端末内の全アプリ（この画面では577個）について、自動起動を許可するかブロックするかを切り替えられます。

中国版ROMではアプリごとの自動起動設定が奥深くに散らばっていて面倒ですが、Shizukuの権限でここからまとめて触れるのはかなり便利です。勝手に起動して電池を食うアプリをブロックしたり、逆に常駐させたいアプリを許可したり、といった調整がこの1画面で完結します。

<img class="shot" src="/images/shizuku-next/autostart-manager.jpg" alt="自動スタート管理画面">

### モジュール（Modules）：Shizukuの権限で動く拡張機能

Shizuku-Next独自の目玉が、ADBモジュールへの対応（実験的）です。module.prop形式のモジュールを追加でき、モジュールごとに有効／無効の切り替え、アクションの実行、常駐サービス、WebUIの表示ができます。

画面の例は、OriginOS（vivo）向けにプッシュ通知（FCM）を守るモジュール「Berry-FCM」。root化しなくても「モジュールを足して機能を増やす」という遊び方ができるのは、Shizuku-Nextならではです。

<img class="shot" src="/images/shizuku-next/module.jpg" alt="モジュール画面。Berry-FCMのカード">

FCMを守るモジュールはOSごとに用意されていて、OriginOS向けとColorOS向けはそれぞれこちらです。

<div class="linkcard">
<a href="https://github.com/miuiadmin/Berry-FCM">
<span class="lc-text"><strong>Berry-FCM（OriginOS／vivo向け）</strong><span class="lc-desc">GitHub miuiadmin — OriginOSのFCMプッシュを守るShizukuモジュール</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/berry-fcm.jpg" alt="">
</a>
</div>

<div class="linkcard">
<a href="https://github.com/kabukabu-a11y/coloros-fcm">
<span class="lc-text"><strong>ColorOS-FCM（ColorOS向け）</strong><span class="lc-desc">GitHub kabukabu-a11y — ColorOS版のFCM守護モジュール（自作）</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/coloros-fcm.jpg" alt="">
</a>
</div>

※モジュールは強い権限で動くので、信頼できる配布元のものだけ入れてください。

### 設定：TCPモードやインテント連携など

設定タブも項目が多く、代表的なものはこのあたりです。

<img class="shot" src="/images/shizuku-next/app-settings.jpg" alt="Shizuku-Nextの設定画面">

- **ワイヤレスデバッグ設定**：TCPモードやADBポートの指定。PCからつなぐ上級者向け
- **ツール**：権限まわり、セットアップ、設定のバックアップ、ターミナル、インテント（Taskerなど外部アプリからの自動操作に対応）
- **外観**：テーマ・色・言語・ナビゲーションバーのカスタマイズ。UIはMaterial 3ベースで、日本語表示も自然です
- **アップデートを確認**：アプリ内から新バージョンを確認できます
- **パッケージID**：moe.shizuku.privileged.api と、公式Shizukuと同一。これが対応アプリ互換の証拠です

### その他の細かい便利機能

- **ファイルブラウザ**：Shizukuの権限でファイルを見られる簡易ブラウザ内蔵
- **ログビューア**：Shizuku側の動作ログをアプリ内で確認でき、トラブル時に役立ちます
- **保存済みWi-Fiネットワークの管理**：接続したことのあるWi-Fiの一覧管理やエクスポート
- **ステルスモード**：Shizukuの存在を目立たなくする方向の機能
- **Android TV／VR向けUI**：テレビやVR環境でも操作しやすい画面が用意されています

## 中国版スマホで使うときの注意と便利機能

ここからは、このブログの読者には一番大事かもしれない、中国版スマホ（ColorOS／OriginOS／HyperOSなど）特有の話です。

### 注意1：電池管理が厳しすぎる問題

中国版ROMは省電力が非常に aggressive で、**何もしないとShizukuが裏で殺されます**。対策は2点セットです。

- アプリ情報 → 電池 → 「バックグラウンドでの電力使用を許可する」（制限なし）を選ぶ
- 自動起動（オートスタート）をONにする

<img class="shot" src="/images/shizuku-next/battery-allow.jpg" alt="OriginOSのバックグラウンド電力コントロール画面。許可するのラジオボタンを丸で強調">

ウィザードのステップ3で許可したのと同じ設定です。「Shizukuが勝手に止まる」という相談の9割はこれが原因なので、最初に必ず確認してください。

自動起動の管理画面でも、Shizuku-NextがON（アクティブ化済み）になっているか見ておきましょう。

<img class="shot" src="/images/shizuku-next/autostart.jpg" alt="自動起動の管理画面でShizuku-Nextが有効になっている様子">

### 便利設定：ユーザー補助を自動でオフにされないようにする

自動ペアリングの要であるユーザー補助サービスですが、中国版ROMは**しばらく使っていないアプリのユーザー補助を勝手にオフにしてしまう**ことがあります。オフにされると、次にペアリングが必要になったときに自動読み取りが効かず、「あれ、自動で進まない」という状態になります。

対策として便利なのが、**ユーザー補助が自動でオフにされないようにする設定**です。機種やROMによって場所は違いますが、ユーザー補助まわりやアプリの管理画面に「自動でオフにしない」系の項目がある場合はONにしておきましょう。あわせて、電池を「制限なし」にすることと自動起動ON（上の注意1の対策）が効いていると、ユーザー補助が維持されやすくなります。ここを押さえておくと、自動ペアリングがいつでも使える状態を保てて快適です。

<img class="shot" src="/images/shizuku-next/accessibility-keep.jpg" alt="Shizuku-Nextのユーザー補助管理画面（起動時にスタートと、維持したいアプリのトグル）">

さらに、Shizuku-Next自体にもユーザー補助を維持する機能があります。「ユーザー補助」の管理画面で**①「起動時にスタート」をON**にすると、再起動のたびにユーザー補助を自動でオンに戻して、そのまま維持してくれます。あわせて**②維持したいアプリをON**にしておくのがポイントで、上の画面ではCircle To SearchとShizuku-Next自体をONにしています。次の実例のような「気づいたら死んでる」問題への対策にもなります。

### 実例：囲って検索アプリ「Circle To Search」がタスクキルで死ぬ問題

具体例として、このアプリで解説します。

<div class="linkcard">
<a href="https://play.google.com/store/apps/details?id=org.circleai">
<span class="lc-text"><strong>Circle To Search - AI Select</strong><span class="lc-desc">Google Play — 画面を囲んでAI検索・翻訳・OCRができるアプリ</span><span class="lc-host">play.google.com</span></span>
<img class="lc-thumb" src="/images/cards/circle-to-search.jpg" alt="">
</a>
</div>

「Circle To Search - AI Select」は、画面上の内容を囲むジェスチャーで、その場でAI検索・翻訳・文字読み取り（OCR）ができるアプリです。本来は一部の機種にしかない「かこって検索」のような機能を、**中国版スマホでも使えるようにしてくれる**便利なアプリで、フローティングボタンや画面端のジェスチャーから起動します。

ただし仕組み上、このアプリは**ユーザー補助サービスを使って画面を読み取る**方式です。つまり、ユーザー補助と常駐が生きていることが前提になります。

ここで中国版ROMのタスクキルの厳しさが効いてきます。再起動したときや時間が経ったときにアプリが起動してこず、ユーザー補助もろとも切れてしまうと、ジェスチャーをしても何も起きない「死んだ」状態になってしまうことがあるんです。

これをShizuku-Next側の設定でかなり解決できます。

1. **Labsの「自動スタート管理」で、このアプリの自動起動を「許可」にする**（機能ツアーで紹介した画面です）
2. OS側の自動起動もONにし、電池は「制限なし」にする（注意1の対策）
3. **ユーザー補助が自動でオフにされない設定**を併用する（すぐ上の便利設定）

この3つを押さえておくと、再起動後もアプリの常駐が戻りやすくなり、「気づいたら死んでた」がぐっと減ります。ユーザー補助や常駐が前提のアプリ全般に使える考え方なので、同じタイプのアプリで困っている人は試してみてください。

### 注意2：開発者向けオプションの場所がバラバラ

- ColorOS：設定 → その他の設定 → 開発者向けオプション。ビルド番号は「デバイスについて → バージョン情報」の中
- OriginOS：設定 → その他の設定 → 開発者向けオプション。ビルド番号は「ソフトウェアバージョン情報」あたり
- HyperOS：設定 → デバイス情報 → OSバージョンを連打。さらに権限付与系の操作には「USBデバッグ（セキュリティ設定）」という別項目のONが必要な場合があります（MiアカウントのログインやSIMが必要なことも）

メーカーごとに場所も名前も違うので、**設定アプリの検索窓で「開発者」「デバッグ」と検索する**のが一番確実です。

なおColorOSは、Shizukuの起動にOS側の追加手順（開発者向けオプション内の監視系設定の変更など）が必要になるのが他OSと違うところです。ここは長くなるので、詳しくは上級者向けの記事にまとめてあります。ColorOSの人は先にこちらをどうぞ。

<div class="linkcard">
<a href="/blog/coloros-advanced/">
<span class="lc-text"><strong>ColorOS 上級者向け設定 shizuku rootモジュールなど</strong><span class="lc-desc">かぶかぶ — ColorOSでShizukuを起動するための特別な手順はこちら</span><span class="lc-host">kabukabu.dpdns.org</span></span>
<img class="lc-thumb" src="/images/cards/coloros-advanced.jpg" alt="">
</a>
</div>

### 注意3：ペアリングで詰まったら

- ペアリングコードの画面と入力欄を同時に見る必要があるので、**画面分割（マルチウィンドウ）を使う**のが定番です
- Shizuku-Nextの自動ペアリング（コード自動読み取り）が効く機種なら、この手順自体が不要になります
- Wi-Fiが不安定だと失敗しやすいので、自宅の安定したWi-Fiでやるのがおすすめです

### 注意4：銀行・決済アプリに検出されることがある

開発者向けオプションやデバッグがONだと、一部の銀行アプリ・決済アプリが起動を拒否することがあります。Shizuku-Nextには「開発者向けオプションを無効にする」（ADB設定を保持したまま開発者オプション自体をオフに見せる機能）やステルスモードがあり、回避できる場合があります。ただし**確実に回避できる保証はない**ので、大事な決済アプリがある人は様子を見ながら使ってください。

### 便利なところ：GMSがなくても単体で完結する

Shizuku-NextはGoogle Play依存ではなく、GitHubから入れて単体で動きます。GMSのない中国版本体でも問題なく使えるのは、中国版ユーザーには大きなメリットです。在庫管理やアップデートもアプリ内から確認できます。

## Shizukuおすすめアプリ

Shizukuを入れたら、対応アプリで真価を発揮します。なお、**権限管理とシェルについてはShizuku-Next本体の機能で代用できる**ので（上の機能ツアー参照）、ここでは本体にはないものを中心に紹介します。

- **Hail**：使わないアプリを「凍結」して電池と通信を止めるアプリ。プリインアプリの無力化にも

<div class="linkcard">
<a href="https://github.com/aistra0528/Hail">
<span class="lc-text"><strong>Hail</strong><span class="lc-desc">GitHub aistra0528 — Shizukuでアプリを凍結・無効化できるアプリ</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/hail.jpg" alt="">
</a>
</div>

- **Canta**：rootなしでプリインアプリをアンインストールできるアプリ。消しすぎ注意ですが強力です

<div class="linkcard">
<a href="https://github.com/samolego/Canta">
<span class="lc-text"><strong>Canta</strong><span class="lc-desc">GitHub samolego — Shizukuでプリインアプリをアンインストール</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/canta.jpg" alt="">
</a>
</div>

- **Dhizuku**：デバイスオーナー権限を複数アプリで共有するための仕組み。対応アプリと組み合わせて使います

<div class="linkcard">
<a href="https://github.com/iamr0s/Dhizuku">
<span class="lc-text"><strong>Dhizuku</strong><span class="lc-desc">GitHub iamr0s — デバイスオーナー権限を複数アプリで共有</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/dhizuku.jpg" alt="">
</a>
</div>

- **Swift Backup**：アプリとデータをバックアップ。Shizukuでより深いバックアップが可能になります

<div class="linkcard">
<a href="https://play.google.com/store/apps/details?id=org.swiftapps.swiftbackup">
<span class="lc-text"><strong>Swift Backup</strong><span class="lc-desc">Google Play — Shizuku対応のバックアップアプリ</span><span class="lc-host">play.google.com</span></span>
<img class="lc-thumb" src="/images/cards/swift-backup.jpg" alt="">
</a>
</div>

- **SystemUI Tuner**：ステータスバーやクイック設定など、隠しUI設定をいじれるアプリ

<div class="linkcard">
<a href="https://play.google.com/store/apps/details?id=com.zacharee1.systemuituner">
<span class="lc-text"><strong>SystemUI Tuner</strong><span class="lc-desc">Google Play — 隠しUI設定をいじれるアプリ</span><span class="lc-host">play.google.com</span></span>
<img class="lc-thumb" src="/images/cards/systemui-tuner.jpg" alt="">
</a>
</div>

- **InstallerX Revived**：標準のパッケージインストーラーを置き換える高機能インストーラー。APK／APKS／APKM／XAPK／ZIP内のAPKまで対応し、Shizukuと組み合わせると確認ダイアログなしのサイレントインストールや、ダウングレードインストールまでできます。中国版の純正インストーラーが使いにくい問題の解決策にもなります

<div class="linkcard">
<a href="https://github.com/wxxsfxyzm/InstallerX-Revived">
<span class="lc-text"><strong>InstallerX Revived</strong><span class="lc-desc">GitHub wxxsfxyzm — Shizukuでサイレントインストールできる高機能インストーラー</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/installerx.jpg" alt="">
</a>
</div>

- **Obtainium**：GitHubなどのリリースページから、アプリの更新を直接取得するアップデーター。Shizukuと連携させると、更新をバックグラウンドでサイレントインストールできて、毎回「インストールしますか」を押さずに済みます。Shizuku-Next自体の更新管理にも使えます。また、**インストール元をGoogle Playとしてインストールすることもできる**ので、Playストアで入れたアプリとして扱えます

<div class="linkcard">
<a href="https://github.com/ImranR98/Obtainium">
<span class="lc-text"><strong>Obtainium</strong><span class="lc-desc">GitHub ImranR98 — GitHub等から直接アップデートを取得。Shizukuで自動インストールも</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/obtainium.jpg" alt="">
</a>
</div>

- **Morphe**：YouTubeなどにパッチを当てて使うためのパッチャー。パッチ完了後の自動インストールにShizukuが使えて、確認ダイアログなしでそのままインストールされます。**インストール元をGoogle Playとしてインストールすることもできる**ので、Playストアで入れたアプリとして扱えます。あと、パッチしたアプリの「デフォルトで開くリンク」の設定も簡単に修正できます

<div class="linkcard">
<a href="https://github.com/MorpheApp/morphe-manager">
<span class="lc-text"><strong>Morphe</strong><span class="lc-desc">GitHub MorpheApp — パッチ後の自動インストールにShizuku対応</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/morphe.jpg" alt="">
</a>
</div>

- **ZArchiver**：老舗の圧縮・解凍＆ファイル管理アプリ。設定でルートアクセスの種類を「Shizuku」に切り替えると、今のAndroidでは通常開けなくなっている **Android/data や Android/obb の中に入れる**ようになります

<div class="linkcard">
<a href="https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver">
<span class="lc-text"><strong>ZArchiver</strong><span class="lc-desc">Google Play — Shizuku経由でAndroid/data・obbにアクセスできるファイル管理アプリ</span><span class="lc-host">play.google.com</span></span>
<img class="lc-thumb" src="/images/cards/zarchiver.jpg" alt="">
</a>
</div>

- **Key Mapper**：音量キーやサイドキーなどを好きな動作に割り当て直せるリマッパー。Shizukuと組み合わせると、専用キーボードに切り替えずにキー入力を送れたり、WRITE_SECURE_SETTINGSをPCなしで付与できたりします。さらにShizuku経由で「エキスパートモード」を起動すると、**画面オフの状態でもリマップが効く**ようになります

<div class="linkcard">
<a href="https://github.com/keymapperorg/KeyMapper">
<span class="lc-text"><strong>Key Mapper</strong><span class="lc-desc">GitHub keymapperorg — Shizukuでエキスパートモード（画面オフでもリマップ）が使える</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/keymapper.jpg" alt="">
</a>
</div>

対応アプリを探すなら、Shizuku対応アプリ専門のストアアプリ「ShizuStore」や、有志のまとめリストが便利です。

<div class="linkcard">
<a href="https://github.com/timschneeb/awesome-shizuku">
<span class="lc-text"><strong>timschneeb/awesome-shizuku</strong><span class="lc-desc">GitHub — Shizuku対応アプリのまとめリスト</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/awesome-shizuku.jpg" alt="">
</a>
</div>

ちなみに筆者は、ColorOSでFCMプッシュ通知を守るためのShizukuモジュール「ColorOS-FCM」を作って公開しています。中国版ColorOSで通知に困っている人は、よければこちらもどうぞ。

<div class="linkcard">
<a href="https://github.com/kabukabu-a11y/coloros-fcm">
<span class="lc-text"><strong>kabukabu-a11y/coloros-fcm</strong><span class="lc-desc">GitHub — ColorOS-FCM（拙作のShizukuモジュール）</span><span class="lc-host">github.com</span></span>
<img class="lc-thumb gh" src="/images/cards/coloros-fcm.jpg" alt="">
</a>
</div>

## よくある質問

**Q. 再起動したらShizukuが止まっています**
A. ワイヤレスデバッグ方式の仕様です。「起動時にスタート」をONにしておくと自動で立ち上がります。それでも止まっている場合は、アプリを開いて「開始」を押してください。

**Q. 今までのShizuku対応アプリはそのまま使えますか？**
A. 使えます。Shizuku-Nextは公式Shizukuと同じパッケージ名・APIを引き継いでいるので、対応アプリの入れ直しは不要です。ただし乗り換え後は各アプリが最初にShizukuへの許可を聞き直してくるので、そのとき許可し直してください。

**Q. 公式Shizukuから乗り換えるには？**
A. 公式Shizukuをアンインストール → Shizuku-Nextをインストール、の順です。署名が違うので上書きはできません。対応アプリへの許可は取り直しになる場合があります。

**Q. root化とどっちがいいですか？**
A. できることの範囲はrootが上ですが、リスクと手間も大きいです。「プリイン削除・権限管理・凍結」くらいならShizukuで十分なことが多いので、まずはShizukuからがおすすめです。

**Q. 安全ですか？**
A. Shizuku-Nextはオープンソース（Apache-2.0）で、トラッキングや広告はありません。ただし「強い権限を渡す仕組み」自体は強力なので、許可を求めてくるアプリが信頼できるかどうかは自分で判断してください。知らないアプリに気軽に許可しないのが鉄則です。

## まとめ

- Shizukuは「rootなしでアプリに強い権限を渡す」仕組み
- 公式Shizukuの開発が止まった今、後継の**Shizuku-Next**が実質の本命
- セットアップは「インストール → ウィザード → 制限解除 → ペアリング → 起動」の5段構え
- 中国版スマホでは**電池制限の解除が最重要**。ここを押さえれば安定して動きます
- 起動時スタート＋Watchdogで、再起動後もほぼ手間なしに

公式Shizukuを使っていて「最近アップデート来ないな」と思っていた人、これからShizukuを始める人、どちらにもShizuku-Nextはおすすめです。
