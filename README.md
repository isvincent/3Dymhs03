# 楊梅高中 3D 校園圖誌 · Yangmei Campus Atlas

以楊梅高中校園為主題的中英雙語 3D 導覽。可從全景、正北俯視或近地視角探索地標，對照衛星影像，查看圖書館剖面與校史，並觀察四季、日出夕陽、雨夜和虛擬動物活動。

## 開啟與操作

- 直接開啟 `index.html` 可本機瀏覽，請將 `assets/` 與首頁留在相同的目錄層級。
- 點右上角 `EN` 或 `中文` 即可切換語言。語言偏好儲存在目前瀏覽器，切換時會保留正在看的場景。也可在網址加上 `?lang=en` 或 `?lang=zh` 分享指定語言。
- 桌面可以拖曳、滾輪縮放或使用鍵盤。手機與平板可用拖曳、雙指捏合或畫面上的按鈕。
- 「校園環境」提供全天時間軸、四季日夜輪播和天氣設定。「動物」提供個別跟拍、相聚和避雨活動。
- 原始照片與圖資中的文字沿用原圖。外部校方與物種資料連結依來源語言顯示。

## 專案架構

```text
.
├── index.html                 # 首頁、3D 場景、互動邏輯及內嵌媒體
├── manifest.webmanifest       # PWA 名稱、啟動網址、範圍和圖示
├── sw.js                      # 版本化的離線快取
├── .nojekyll                  # GitHub Pages 靜態檔案發布
├── README.md
├── assets/
│   ├── i18n.js                # 繁體中文文字的英文對照與即時切換
│   ├── responsive.css         # 跨尺寸與中英介面配置
│   ├── pwa.js                 # 安裝指引、Service Worker 註冊和更新
│   └── icons/
│       ├── icon-192.png
│       ├── icon-512.png
│       ├── maskable-512.png
│       └── apple-touch-180.png
├── 楊梅高中1.png               # 原始街道圖參考檔
└── 楊梅高中2.png               # 原始衛星圖參考檔
```

首頁內嵌 Three.js r160、對照圖和照片等場景所需媒體。兩張 PNG 一併提供作為來源參考。專案可直接以靜態方式發布。

## 發布到 GitHub Pages

1. 將壓縮檔解開，把其中的檔案與 `assets/` 資料夾放到 GitHub 儲存庫根目錄。請包含 `.nojekyll` 隱藏檔，並確認 `index.html` 位於根目錄。
2. 到儲存庫的 **Settings → Pages**。在 **Build and deployment** 選擇 **Deploy from a branch**。
3. 選定放置檔案的分支，例如 `main`，資料夾選 `/(root)`，然後按 **Save**。
4. 部署完成後，從 Pages 設定頁開啟配發的 HTTPS 網址。一般專案站的網址格式為 `https://帳號.github.io/儲存庫名稱/`。

Manifest、Service Worker、圖示和其他資源均使用相對路徑，可部署在儲存庫子路徑。 [GitHub Pages 發布來源說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## PWA 安裝及離線測試

在專案根目錄啟動本機預覽。

```sh
python -m http.server 8765 --bind 127.0.0.1
```

1. 開啟 [localhost 預覽](http://localhost:8765/) 或 GitHub Pages 的 HTTPS 網址。
2. 點「安裝」查看狀態。出現「離線內容已就緒」後，可在支援的瀏覽器安裝，或在 iPhone、iPad 的 Safari 使用「分享」中的「加入主畫面」。
3. 切斷網路後，重新開啟相同網址，確認可載入 3D 地圖、切換語言、打開內嵌衛星影像和瀏覽校園誌。校網、Google 地圖等外部資源需要連線。

安裝及 Service Worker 快取需要從 HTTPS 或 localhost 開啟。直接開啟本機 `index.html` 可用於瀏覽和測試頁面。 [MDN PWA 安裝說明](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing)

更新網頁資源後，請同步調整 `sw.js` 的快取版本。若畫面提示新版已就緒，可從安裝面板點「套用更新」載入新版本。

## 資料與素材

- 校園建物、校史與到校資訊彙整自校方公開資料。建物量體、植栽、日照、天候與虛擬動物活動採示意。 [楊梅高中校網](https://www.ymhs.tyc.edu.tw/) · [校方學校簡介](https://www.ymhs.tyc.edu.tw/ischool/publish_page/182/?cid=5669)
- 街道與衛星圖為原專案附帶的 Google 地圖截圖。相關圖資來源也標註在頁面中。 [Google 地圖校址](https://www.google.com/maps/search/?api=1&query=Yangmei+Senior+High+School)
- 蘊慧樓前庭照片由 Lineagesheep 拍攝，採 CC BY-SA 4.0。 [Wikimedia Commons 原圖](https://commons.wikimedia.org/wiki/File:國立楊梅高級中學.png) · [授權條款](https://creativecommons.org/licenses/by-sa/4.0/)
- Three.js r160 以 MIT 授權發布，授權聲明保存在首頁的內嵌程式碼。 [Three.js 授權](https://github.com/mrdoob/three.js/blob/r160/LICENSE)

## English quick start

Open `index.html` with the `assets/` folder beside it, or serve this directory with the Python command above. Use **EN / 中文** to change language, and **Install** to check offline availability. For GitHub Pages, upload the contents of this directory to the repository root and select **Deploy from a branch → main → /(root)**. Open the HTTPS site once to prepare offline access.
