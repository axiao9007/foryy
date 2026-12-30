# 68 支互動玩偶動畫 MP4 生成提示詞清單

適用工具：Veo / Kling / Hailuo / Runway / Seedance 等「圖生影（Image-to-Video）」工具。

## 0. 使用前必讀（最高成功率做法）
1. **先做 6 支測試（Pilot Batch）**：先用奶油日常服（`assets/ref-pet.png` 或原圖）生成下面 6 支：
   - `pet-idle.mp4`、`pet-wave.mp4`、`pet-nuzzle.mp4`、`pet-cake.mp4`、`pet-danceCandy.mp4`、`pet-sleep.mp4`
   - 跑 `tools/convert_videos.ps1` 轉成 `360x640 / 24fps` 丟進 `assets/`，先在網頁實測去背無綠邊、腳底對齊與切換流暢度，再批次產其餘 62 支。
2. **每套服裝對應的首幀圖與幕布顏色**：
   - `pet-*`（奶油日常服）：首幀用奶油毛衣圖，背景 **純綠幕 `#00FF00`**
   - `pajama-*`（草莓睡衣）：首幀用粉色小熊睡衣圖，背景 **純綠幕 `#00FF00`**
   - `mint-*`（薄荷毛衣）：首幀用薄荷綠毛衣圖，背景 **純藍幕 `#0000FF`**（避免薄荷色被綠幕吃掉）
   - `festival-*`（櫻桃慶典洋裝）：首幀用紅白洋裝圖，背景 **純綠幕 `#00FF00`**
3. **固定模板公式**：
   - 每次生成時，把 `[OUTFIT_BASE]` 與 `[ACTION_PROMPT]` 拼在一起貼上即可（英文提示詞在多數圖生影模型穩定度最高，下方附中文對照）。

---

## 1. 四套服裝共用前綴 `[OUTFIT_BASE]`

### `pet`（奶油日常服｜綠幕）
```text
2D anime chibi doll animation, full body centered, exact same character from reference image (long dark brown hair, fluffy brown bear ears headband, whipped cream and red cherry on top of head, big shiny brown eyes, soft blush, cream-white oversized long-sleeve knit sweater covering hands, cream pants and shoes). Solid flat pure chroma key green background (#00FF00), zero shadows on background, locked static front camera, smooth 24fps anime motion, seamless 5-second loop, no text, no watermark.
```

### `pajama`（草莓睡衣｜綠幕）
```text
2D anime chibi doll animation, full body centered, exact same character from reference image (long dark brown hair, fluffy brown bear ears headband, whipped cream and red cherry on top of head, big shiny brown eyes, soft blush, pastel pink long-sleeve pajama top with small brown bear patch on sleeve, matching pink pajama pants). Solid flat pure chroma key green background (#00FF00), zero shadows on background, locked static front camera, smooth 24fps anime motion, seamless 5-second loop, no text, no watermark.
```

### `mint`（薄荷毛衣｜藍幕）
```text
2D anime chibi doll animation, full body centered, exact same character from reference image (long dark brown hair, fluffy brown bear ears headband, whipped cream and red cherry on top of head, big shiny brown eyes, soft blush, pastel mint-green oversized knit sweater with long sleeves covering hands, cream pants and shoes). Solid flat pure chroma key blue background (#0000FF), zero shadows on background, locked static front camera, smooth 24fps anime motion, seamless 5-second loop, no text, no watermark.
```

### `festival`（櫻桃慶典洋裝｜綠幕）
```text
2D anime chibi doll animation, full body centered, exact same character from reference image (long dark brown hair, fluffy brown bear ears headband, whipped cream and red cherry on top of head, big shiny brown eyes, soft blush, festive red and white long-sleeve dress with golden waist bow, white ruffled skirt hem, red Mary Jane shoes). Solid flat pure chroma key green background (#00FF00), zero shadows on background, locked static front camera, smooth 24fps anime motion, seamless 5-second loop, no text, no watermark.
```

---

## 2. 17 個動作提示詞 `[ACTION_PROMPT]`（每套服裝各跑一次，共 4×17 = 68 支）

> 檔名規則：`{prefix}-{action}.mp4`（例如 `pet-idle.mp4`、`mint-danceCandy.mp4`、`festival-danceFestival.mp4`）

### 日常與互動（5 支）
1. **`idle`**（待機・眨眼呼吸）
   ```text
   Action: Standing gently in place, soft breathing chest movement, natural blinking eyes twice, tiny cheerful smile, hair and long sleeves sway slightly, returns to starting pose for seamless loop.
   ```
2. **`wave`**（揮手打招呼）
   ```text
   Action: Cheerfully raises right long sleeve and waves warmly at the viewer, bright happy smile, slight head tilt, hair bounces gently, lowers sleeve back to starting pose.
   ```
3. **`nuzzle`**（摸頭蹭蹭臉紅・亦作抱抱）
   ```text
   Action: Closes eyes happily with rosy blush, tilts head gently side to side as if nuzzling into a warm hand, hugs both oversized sleeves near cheeks, shy affectionate smile, soft sway.
   ```
4. **`laugh`**（開心大笑）
   ```text
   Action: Laughs joyfully with happy curved eyes, slight bouncy shoulders, brings both sleeves up happily near chin, hair and bear ears bounce playfully, cheerful expression.
   ```
5. **`stretch`**（伸懶腰打哈欠）
   ```text
   Action: Raises both long sleeves high overhead in a big cozy stretch, lets out a cute small yawn with eyes closing briefly, relaxes shoulders down with a soft sleepy smile.
   ```

### 舞蹈（5 支）
6. **`dance`**（一般輕快舞蹈）
   ```text
   Action: Cute rhythmic side-to-side stepping dance, swinging long sleeves cheerfully in beat, smiling brightly, hair and outfit moving naturally with every step.
   ```
7. **`danceCandy`**（草莓糖果舞）
   ```text
   Action: Energetic cute pop dance: small playful hops, waving both sleeves near cheeks, doing a cute full spin, ending with forming a big heart gesture with both sleeves, joyful sparkling smile.
   ```
8. **`danceWaltz`**（奶油圓舞曲）
   ```text
   Action: Graceful slow 3/4 waltz dance: spreads both long sleeves out softly, gentle slow twirl, elegant stepping sway, finishes with a sweet polite bow and warm smile.
   ```
9. **`danceLullaby`**（月光搖籃曲）
   ```text
   Action: Gentle sleepy bedtime sway dance: hugs a small plush brown teddy bear close to chest, rocks slowly left and right, peaceful closed-eye smile, cute tiny yawn and rubs eye softly.
   ```
10. **`danceFestival`**（櫻桃慶典舞）
    ```text
    Action: Joyful celebratory festival dance: lively big hop, raises both sleeves high in celebration, fast cheerful spin with skirt/hem flaring dynamically, playful little kick step, bright celebratory pose.
    ```

### 進食與飲品（6 支，手、袖子、頭與食物一體連動，絕不浮空）
11. **`cake`**（吃草莓蛋糕・用叉子）
    ```text
    Action: Holds a small plate with strawberry shortcake in one sleeve and uses a tiny fork with the other sleeve to lift a bite of cake to mouth, takes a happy bite, lowers fork, chews with rosy cheeks and delighted closed-eye smile. Head, hair, arms, and sleeves move together naturally.
    ```
12. **`pudding`**（吃焦糖布丁・用湯匙）
    ```text
    Action: Holds a cute dish of caramel pudding and scoops a wobbly spoonful with a small spoon, brings spoon to mouth, tastes it happily, lowers spoon while chewing softly with satisfied blissful expression.
    ```
13. **`cookie`**（吃奶油餅乾・雙袖捧著咬）
    ```text
    Action: Holds a round butter cookie with both oversized sleeves, lifts it to mouth and takes a crisp bite leaving a visible bite mark on the cookie, lowers slightly while munching happily with rosy cheeks.
    ```
14. **`cherry`**（吃櫻桃・捏著梗送進嘴）
    ```text
    Action: Holds a glossy red cherry by its stem with sleeve edge, brings it gracefully to mouth, bites the sweet cherry off happily, chews with sparkling happy eyes and delighted smile.
    ```
15. **`milk`**（喝草莓牛奶・吸管）
    ```text
    Action: Holds a cute bottle of pink strawberry milk with a striped straw using both sleeves, lifts straw to lips and takes happy sips, lowers bottle with a refreshed sweet smile and rosy cheeks.
    ```
16. **`cocoa`**（喝熱可可・雙袖捧馬克杯）
    ```text
    Action: Holds a warm ceramic mug of hot cocoa with tiny wisps of steam using both long sleeves, gently blows on it, takes a small cozy sip, lowers mug with warm relaxed eyes-closed smile.
    ```

### 睡眠（1 支，48 格／約 2 秒循環，全程閉眼）
17. **`sleep`**（躺床閉眼睡覺）
    ```text
    Action: Lying face-up peacefully in a cozy bed on a wide soft pillow, long dark brown hair spread softly around the pillow, bear ears headband and whipped cream cherry visible above the blanket, folded soft quilt covering from shoulders down. Blanket rises and falls gently with slow breathing, occasional tiny cozy nuzzle against pillow. Eyes MUST remain completely closed throughout the entire clip, never opening eyes at any frame, seamless calm 2-second loop.
    ```
    > 註：`sleep` 建議優先生成 `pajama-sleep.mp4`（夜間 00:00 自動穿草莓睡衣睡覺）。

---

## 3. 轉檔與放進專案
1. 把圖生影工具下載的原始影片放到 `c:\axiao\foryy\raw_videos\`，檔名依上述規則命名（例如 `pet-idle.mp4`）。
2. 在 PowerShell 執行：
   ```powershell
   powershell -ExecutionPolicy Bypass -File c:\axiao\foryy\tools\convert_videos.ps1
   ```
3. 腳本會自動轉成 `360x640 / 24fps / H.264 / yuv420p / faststart` 並輸出到 `c:\axiao\foryy\assets\`。
4. 重新整理 `index.html`，網頁會自動偵測並啟用 WebGL 即時去背播放！
