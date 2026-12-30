# 動畫素材替換說明（assets/）

本專案已內建 **WebGL 即時去背（Chromakey + Despill）** 播放器、跨段對齊表（`centerX` / `footY` / `scale`）與雙緩衝短淡入淡出切換。

> 由於目前環境無法直接生成 24fps 全身動畫 MP4，現在先以 4 張高解析去背參考立繪（`ref-pet.png`、`ref-pajama.png`、`ref-mint.png`、`ref-festival.png`）作為乾淨佔位圖，絕不使用假貼圖、染色換裝或縮放假動作。只要將下列 `.mp4` 放入 `assets/`，網頁就會自動偵測並切換為即時去背動畫播放。

## 影片規格
- 解析度：`360x640`（9:16）
- 幀率：`24fps`、約 5 秒可循環（`sleep` 段 48 格即可）
- 去背背景：
  - `pet`（奶油日常服）、`pajama`（草莓睡衣）、`festival`（櫻桃慶典洋裝）：純綠幕 `#00FF00`
  - `mint`（薄荷毛衣）：純藍幕 `#0000FF`

## 檔名清單（4 套服裝 × 17 個動作 = 68 支）
前綴分別為 `pet-`、`pajama-`、`mint-`、`festival-`，接上以下 17 個動作名（`hug` 若未獨立提供會自動對應 `nuzzle`）：

1. `idle.mp4` — 待機（眨眼呼吸）
2. `wave.mp4` — 揮手打招呼
3. `nuzzle.mp4` — 摸頭蹭蹭臉紅（亦支援 `hug.mp4` 抱抱）
4. `laugh.mp4` — 大笑
5. `stretch.mp4` — 伸懶腰打哈欠
6. `dance.mp4` — 一般舞蹈
7. `danceCandy.mp4` — 草莓糖果舞
8. `danceWaltz.mp4` — 奶油圓舞曲
9. `danceLullaby.mp4` — 月光搖籃曲
10. `danceFestival.mp4` — 櫻桃慶典舞
11. `cake.mp4` — 吃草莓蛋糕（叉子）
12. `pudding.mp4` — 吃布丁（湯匙）
13. `cookie.mp4` — 吃餅乾（雙袖捧著咬）
14. `cherry.mp4` — 吃櫻桃（捏梗送嘴）
15. `milk.mp4` — 喝草莓牛奶（吸管）
16. `cocoa.mp4` — 喝熱可可（雙袖捧馬克杯）
17. `sleep.mp4` — 躺床閉眼睡覺（48 格）

## 對齊微調
在 `index.html` 的 `CLIP_ALIGN` 設定表中，可針對單一影片（例如 `'pet-danceCandy'`）或服裝預設值微調 `{ x, y, scale }`，讓每段動畫的腳底與中心點完全對齊。
