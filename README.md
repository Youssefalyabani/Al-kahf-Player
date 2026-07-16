# Al-Kahf Player — Android アプリ化について

## これは何か
このフォルダは `index.html` を **PWA(Progressive Web App)** として動くように
した一式です。スマホの他のアプリと同様にホーム画面にアイコンが置かれ、
アドレスバーなし・フルスクリーンで起動します。ネイティブAPK(Google Play的な
配布物)ではありませんが、体感としてはほぼアプリです。

保存(ダウンロード)機能は、Claude.ai専用ストレージから **IndexedDB**
(ブラウザ標準の永続ストレージ)に切り替えました。なのでこのフォルダを
どこかにホストすれば、Claude.aiの外でも「保存」がそのまま機能します。

## 含まれるファイル
- `index.html` … アプリ本体
- `manifest.json` … PWAの設定(アイコン・アプリ名・表示モード)
- `sw.js` … Service Worker(オフラインでもアプリの外枠を起動できるようにする)
- `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` … アプリアイコン

## 手順1：どこかでホストする
PWAとして「ホーム画面に追加」を機能させるには、`https://`(もしくは
`http://localhost`)経由で開く必要があります。`file://` で直接開くだけだと
Service Workerが動かず、インストールもできません。一番簡単なのは以下のどれかです。

**GitHub Pages（無料・おすすめ）**
1. GitHubで新しいリポジトリを作成
2. このフォルダの4ファイル（index.html, manifest.json, sw.js, アイコン3つ）をアップロード
3. リポジトリの Settings → Pages で「Deploy from branch」を有効化
4. 発行された `https://ユーザー名.github.io/リポジトリ名/` にスマホでアクセス

**その他の無料ホスティング**
Netlify、Vercel、Cloudflare Pages なども、このフォルダをドラッグ&ドロップする
だけで同様に使えます。

## 手順2：Androidのホーム画面に追加
1. Android版Chromeで上記URLを開く
2. 右上の「⋮」メニュー → 「ホーム画面に追加」（自動でバナーが出ることもあります）
3. アイコンをタップすると、ブラウザのUIなしで単独アプリのように起動します

## 「本物のAPK」にしたい場合
Google Playで配布できるような署名済みAPKにするには、Android StudioやNode.js
＋ **Capacitor**（[capacitorjs.com](https://capacitorjs.com)）などのビルド
環境がご自身のPC側で必要です（この会話環境はネットワーク接続がなく、
Android SDKのダウンロードやAPKの署名ができないため、ここでは生成できません）。
大まかな流れは：

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Al-Kahf Player" "com.example.kahfplayer"
# index.html等をwww/フォルダに配置してから
npx cap add android
npx cap open android   # Android Studioが開くので、あとはビルド＆実機/APK出力
```

もしこの流れで進めたくなったら、`www/` 用にファイル構成を整理するところまでは
またここでお手伝いできます。ただ、まずはPWA版で使用感を確認してみるのを
おすすめします（保存機能を含め、機能的にはこちらで全て完結しています）。
