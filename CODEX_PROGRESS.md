## 2026-12-27 V6 獨立重建（IN PROGRESS）

- 使用者最新方向：V6 不再以 V5 題庫、舊詳解、資料格式或 UI 為基礎，V5 根目錄及資料保持不變。
- 新增獨立 `v6/` 靜態前端、統一資料引擎、321 官方題號/17卷、268客觀答案核對/53人工、16獨立解法草稿、22候選分類、單元篩選/組卷/個人進度/收藏/錯題/間隔複習、獨立本機儲存、權利及內容審核閘門。未獲第三方內容授權，321題目前僅官方連結，完整內嵌0題；不冒充已完成。
- Tests: `node v6/tests/engine.test.mjs`、`node v6/tests/ui-logic.test.mjs` PASS；Chromium 真正 executable 缺失，真實瀏覽器與離線驗收待執行。所有 V5 runtime、version.json、Supabase 不改、不部署。
- Next: 首份整卷授權/獨立內容核對 → approved-content → 視覺及公式、圖表、題組、課綱分類與實機驗收 → 批次17卷。詳見 v6/README.md。

---

## 2026-12-27 V6 Phase 01–03 (IN PROGRESS)

- Created development branch from V5 main; 17 CEEC source sets, 321-row register, 90 V5 objective answers and 9 Phase00.8 sample objective keys matched; 53 manual rubric checks pending. No full question audit or runtime integration yet.
- Fixed missing answer default and approval/publish gates. Isolated importer and register tests passed. No runtime, deployment or Supabase changes. See docs/v6-phase01-03.md.

---

## 2026-09-28 古文30篇來源擴充（IN PROGRESS）

### Current Task / Completed
- 依最新 `main` 6611573 接續：篇目 Registry 早已含核心15與平台選編延伸15；`chinese-data.js` 早已有30篇各自練習題、總計150題與詳解，不再重建。
- 在現有111–115國綜與成功高中114上兩份已核對真題中，嚴格依題幹／共用情境挑出28題（學測19、成功高中9）對應13篇。關聯獨立存於 `classical-question-links.js`，只指向統一題庫原ID，不複製題目、原卷選項或解答；排除題組提及但小題不涉及該篇者。
- 古文精讀入口增加篇目真題來源篩選與來源／篇目數，保留原有分層詳解、答題及錯題。真題平台詳解仍標 `needs_review`，不升格 verified，不加入已驗證統計，不寫入正式 Supabase。

### Modified / Important Files
- `classical-question-links.js`、`subject-adapters.js`、`index.html`、`scripts/validate.mjs`、`tests/v5-data.test.cjs`、`app.js`、`version.json`、`CHANGELOG.md`、`docs/architecture.md`。

### Tests / Remaining / Next Step
- 篇目來源回歸檢查28題原ID唯一、metadata／題組／詳解存在、未升格 verified、學測與學校練習入口可按篇目抽題；`npm test` 靜態／資料／年度／migration 皆通過，最後的瀏覽器階段因缺 Edge (`/opt/microsoft/msedge/msedge`) 未執行。未在有瀏覽器環境完成手機視覺測試。
- 尚有17篇無可嚴格對應的已收錄真題；仍可練既有平台題。後續只搜尋111學年度以後、原題及答案可核對的學校／學測來源；出版社內容在取得權利與答案核實前不複製進題庫。版本／快取目前 `5.0-classical-links-1`；已獲使用者允許 commit、push 與部署，發布狀態請以 Git 與線上實況核對。

---

## 2026-09-28 成功高中 114 上高一國綜期末考（來源缺件／尚未接入）

### Current Task / Completed
- 已核對 GitHub main `7f5d34c` 與乾淨工作樹；讀取 AGENTS.md、架構、既有成功高中題庫及測試。校方試題集成列有 114-1-3 高一國綜 PDF，但所連原卷當日回傳 HTTP 404；無法核對題幹、選項、題組或頁碼。
- 從校方 114-1 高一期末考解答 ZIP 解出「解答-114-1-期末高一國文A卷.pdf」，核對其 1–42 題印答（單選 26、多選 10、混合 6）；僅將答案及可追溯來源寫入 `data/staging/cksh-114-1-3-g1-chinese-source-audit.json`。來源缺件時可作答題數維持 0，未修改共用題庫、正式 Supabase、版本或快取。

### Tests / Remaining / Next Step
- 待取得原卷 PDF；再逐題核對原題與選項順序，排除爭議題，建立可作答題面和詳解，沿用統一題庫與來源捷徑。原卷核對前不得依答案表反推題目。此次僅來源審查，沒有部署新題。

---

## 2026-09-28 成功高中 114 上高一國綜第二次期中考（程式完成／瀏覽器待環境）

### Current Task / Completed
- 核對校方 9 頁解析卷、原卷選項及印答；原 34 題中 27 題接進同一 Unified Question Bank，保留原題號與選項順序。第 2、3、6、12、24、25、26 題不納入，並記錄原因。第一次期中考 33 題及 GSAT 題庫原檔不變。
- 六組閱讀題組可在共用題卡讀到平台整理的作答線索；原 PDF 仍供選用核對。25 選擇題加逐選項分析；32／34 手寫題保留原卷參考作答，手動核對。
- 試卷來源捷徑從 metadata 設定第一次／第二次段考，題庫的作答、詳解、錯題同用共用元件；不寫入正式 Supabase。

### Modified / Important Files
- `data/staging/cksh-114-1-2-g1-chinese.json`、`data/staging/cksh-114-1-2-g1-chinese-explanations.cjs`、`scripts/build-cksh-114-chinese-second.mjs`、`school-cksh-114-chinese-second-unified-bank.js`。
- `school-exam-sources.js`、`unified-question-bank.js`、`app.js`、`index.html`、`subject-adapters.js`、`tests/school-exam-intake.test.mjs`、`tests/v5-browser.cjs`、`version.json`、`CHANGELOG.md`。

### Tests / Remaining / Next Step
- `npm run test:school-intake`、`npm run validate`、所有年度 Golden／Explanation V2 與 migration、`git diff --check` 通過。完整 `npm test` 最後的瀏覽器階段因缺 `/opt/microsoft/msedge/msedge` 無法啟動；需在有瀏覽器環境檢查互動與 390px 版面。校方原卷中部分現代作品全文不複製，題組由平台摘要代替；詳解與分類仍為待人工複核草稿。
- 推送第一版 `d4ac191` 後，在線上瀏覽器核對 27 題題卡、原卷首題 D 選項判分及分層詳解；另發現第 13、27 題跨頁頁碼、第 23 題表格欄位顯示問題，已修正並更新快取至 `5.0-cksh-114-chinese-exam2-3`。補丁 `npm test` 靜態／資料／年度／migration 通過，最後仍受本機缺 Edge 阻擋；待推送補丁後再次核對 Pages 與瀏覽器畫面。
- 第二版 `e7f5878` 上線後發現：重新整理已選國綜的頁面，科目按鈕仍顯示國綜，但年級選項停在數學、國文題數暫列 0。改由啟動流程在讀取已存國綜科目後執行現有 `switchSubject()`，並新增瀏覽器重整斷言。第三版 `513cbe8` 的 Pages 部署成功；線上重整後顯示「高一國文／題庫 150 題」，第二次試卷捷徑產生 27 題，Q13／Q23／Q27 題面已核對，Q34 以共用人工作答卡顯示。線上快取版本 `5.0-cksh-114-chinese-exam2-3`；本機與 origin/main 同步且工作目錄乾淨。本機 Playwright Edge 缺失仍在，但公開網站的桌面互動已經實測，窄螢幕自動瀏覽器測試待環境支援。

---

---

## 2026-09-27 成功高中 114 國綜真題選項與頁內題目（程式完成／瀏覽器待環境）

### Current Task / Completed
- 使用者指出真題選項隨機排列會使題目與答案不一致；共用題卡現在固定 `ceec_official`、`school_official`、`school_exam_verified` 選項原順序，只有平台模擬題保留隨機排列。題庫 ID、答案及學習紀錄未更動。
- 下載成功高中校方 9 頁解析卷，逐題檢查第 23 題以外的 31 道選擇題：題卡 A～E 選項文字／順序與 PDF 全部一致，31 道卷面印答位置也相符。第 23 題繼續完全排除；第 32、33 題保留人工評分。
- 沿用既有 34 題 Raw／Staging／詳解，新增 33 題題面／原順序選項與 7 組閱讀情境的展示資料，再生成原有 Unified Question Bank 投影。古文、選項、數值圖表及填表要求可在題卡直接閱讀；現代文章／長詩以平台撰寫的完整作答線索呈現，原卷 PDF 留作選用核對。未替換或覆蓋原始 Raw／Staging。

### Modified / Important Files
- `app.js`、`index.html`：真題固定選項順序、題組內文與窄螢幕換行；來源 PDF 為選用連結。
- `data/staging/cksh-114-1-1-g1-chinese-question-text.json`、`data/staging/cksh-114-1-1-g1-chinese-reading-contexts.json`：原題面／選項與閱讀情境補充。
- `scripts/build-cksh-114-chinese-staging.mjs`、`school-cksh-114-chinese-unified-bank.js`、`school-exam-sources.js`：原有題庫增量更新。
- `tests/school-exam-intake.test.mjs`、`tests/v5-browser.cjs`、`CHANGELOG.md`、`version.json`、`subject-adapters.js`、本檔。

### Tests / Remaining / Next Step
- PDF 原卷逐題選項文字／順序／答案位置核對 31/31 通過；`npm run test:school-intake`、`npm run validate`、111–115 數 A 和 111–115 國綜 Golden／Explanation V2、migration、`git diff --check` 通過。完整 `npm test` 只在最後的 browser 測試因缺 `/opt/microsoft/msedge/msedge` 無法啟動；待有瀏覽器時跑互動與 390px 版面回歸。已推送 GitHub main `36fd860`，Pages `version.json` 顯示 `5.0-cksh-114-chinese-inline-2`，線上 `index.html`、`app.js`、學校題庫及題面資料檔與本機一致。

---

## 2026-09-27 成功高中 114 國綜接入統一題庫（程式完成／瀏覽器待環境）

### Current Task / Completed
- 遵照使用者指示，把已完成 Raw／Staging 的 34 題中卷面答案有爭議的第 23 題直接排除，不再投入爭議題校勘；其餘 33 題沿用已建立的題幹／選項轉述、7 組題組、卷面答案與逐題 Explanation V2 草稿，成為同一個 Unified Question Bank 的 `school_official` 來源。
- 題庫共用練習、詳解及錯題元件沿用，既有來源索引提供一鍵篩選；整卷依原題號呈現（跳過 23），現代作品與圖表連到校方 PDF，平台轉述及詳解仍標待複核、`sync_disabled`，不列為已驗證題目。沒有寫入正式 Supabase 或新建平行題庫。
- 共用選項排序使單選題的 `answer` 與畫面索引一致；多選保留原順序。其他學測題庫與平台題保留。

### Modified / Important Files
- `school-cksh-114-chinese-unified-bank.js`（從既有 Raw 生成的 33 題可練習投影）、`scripts/build-cksh-114-chinese-staging.mjs`、`unified-question-bank.js`、`app.js`、`index.html`、`school-exam-sources.js`、`subject-adapters.js`。
- `tests/school-exam-intake.test.mjs`、`tests/v5-browser.cjs`、111–114 國綜 Golden 舊 renderer 斷言、`version.json`、`CHANGELOG.md`。

### Tests / Remaining / Next Step
- `npm run validate`、整卷 intake／runtime 33 題與既有 282 題共存測試、111–115 數 A 與 111–115 國綜 Golden、Explanation V2、migration 及 `git diff --check` 通過；完整 `npm test` 只在最後的 browser 測試受缺少 `/opt/microsoft/msedge/msedge` 阻擋。瀏覽器互動及 390px 版面回歸已寫入 `tests/v5-browser.cjs`，待有瀏覽器環境執行。已推送 GitHub main `1ff2f0c`；Pages 的 `version.json` 為 `5.0-cksh-114-chinese-1`，線上 `index.html`、`app.js`、`unified-question-bank.js`、33 題學校題庫檔與本機逐位元相同。下次有瀏覽器環境時執行 UI／390px 回歸。

---

## 2026-09-27 成功高中 114 國綜原卷回查（IN PROGRESS）

### Current Task / Completed
- 從成功高中「試題集成」點開校方原始解析卷 PDF（9 個 PDF 頁），核對第 1–34 題的 PDF 頁碼及 7 組共用題幹的明示邊界；第 8、19、30 題跨頁，來源頁欄位保留兩頁。
- 第 32、33 題屬手寫題，原卷表格及參考答案確實印在 PDF 第 8、9 頁；待審清單已記錄各填答格的參考內容與人工評分狀態，原卷 `printed_answers` 的 null 仍表示「非選不可自動計分」，不誤記成沒有答案。
- 以原卷逐題建立 34 題平台轉述題意、32 題選擇題的選項摘要，現代文章與詩句只保留來源 PDF 情境；資料設為 `platform_paraphrase_needs_review`，未接入共用作答頁，需再核對轉述沒有改變題意。
- 沿用 `scripts/batch-exam-import.mjs` 生成整卷 Raw／Staging：34 題（單選 22、多選 10、手寫 2）、7 題組、題號無缺漏；34 題與 7 組均需審查，Q23 是唯一 blocking `official_answer_mismatch`，其餘 31 道選擇題與校方卷面印答相符，兩道手寫題另有卷內參考。現代文本權利、圖表版面、低分類信心與轉述均列 exception。僅在測試中斷言 `approveBatch` 必須拒絕 Q23，沒有執行正式發布。
- 查教育部《重編國語辭典修訂本》兼收「無庸置疑／毋庸置疑」，修正既有第 2 題平台詳解：卷面 D 項「無庸至疑」僅「至」為錯字，保留校方第 2 題答案 B。
- 校方原卷第 23 題明列 A、B、D；與教育部字典中的成語語義不合，維持 `answer_match=false`、`needs_review`，尚未收到校方更正。第 5 題修辭判法、第 25／29 題推論與整卷平台詳解仍待人工審閱；未進共用可作答題庫或正式 Supabase。

### Modified / Important Files
- `data/staging/cksh-114-1-1-g1-chinese-intake.cjs`：原卷頁碼、題組邊界、32／33 題參考答案。
- `data/staging/cksh-114-1-1-g1-chinese-question-drafts.cjs`：全 34 題轉述題意與選項摘要，仍待審。
- `scripts/build-cksh-114-chinese-staging.mjs`、`data/raw/cksh-114-1-1-g1-chinese.json`、`data/staging/cksh-114-1-1-g1-chinese.batch-import-v1.json`：沿用既有整卷匯入器的可重建待審產物。
- `data/staging/cksh-114-1-1-g1-chinese-explanations.js`：第 2 題錯字分析增量修正。
- `tests/school-exam-intake.test.mjs`、`CHANGELOG.md`、本檔：回歸與交接。

### Tests / Remaining / Known Issues / Next Step
- 34 題平台轉述與原卷頁碼已有 Raw／Staging 草稿；尚須逐題比對原卷確保轉述不失真，並審閱題組共用閱讀情境及現代文本權利。第 5／25／29 題推論、第 23 題校方更正仍未釐清，整卷不可發布。下一步處理 exception queue，經人工審定後才接共用題庫。
- `npm run test:school-intake`、`npm run test:batch-import`、`git diff --check` 通過；完整 `npm test` 的 validate、資料、年度／跨年度、詳解、migration 均通過，最後 browser 因缺 `/opt/microsoft/msedge/msedge` 無法啟動。未改前端與 build/cache，網站內容保持原樣。

---

## 2026-09-27 成功高中 114 國綜逐題審查清單（IN PROGRESS）

### Current Task / Completed
- 核對 GitHub `main` `7aa8cd7` 與本機 `9f0edcc` 的內容樹相同，工作樹原先乾淨；沿用已收錄校方卷面答案及 34 題 Explanation V2 草稿，未重新產生詳解。
- 新增 `data/staging/cksh-114-1-1-g1-chinese-intake.cjs`，按 1–34 原題號列出卷面答案、題型、7 個待核題組及逐題 review reasons。第 23 題 `answer_match=false`；第 5、25、29 題另標推論待核；32、33 題保留人工評分與參考答案尚未轉錄的旗標。題幹、選項、原 PDF 頁碼仍未驗證，全部 34 題均不可發布。
- 校方 PDF 在本次環境以搜尋服務直接開啟、瀏覽器及命令列抓取均未成功，故未根據不完整資料編造題面或選項。尚未改動共用題庫／renderer／正式 Supabase 或網站 build。

### Modified / Important Files
- `data/staging/cksh-114-1-1-g1-chinese-intake.cjs`：僅審查用、不可作答的逐題清單。
- `tests/school-exam-intake.test.mjs`：34 題題號、答案、題型、題組及所有發布閘門檢查。
- `CODEX_PROGRESS.md`、`CHANGELOG.md`：進度與限制。

### Tests / Remaining / Known Issues / Next Step
- `npm run test:school-intake`、`git diff --check` 通過；完整 `npm test` 的 validate、資料／年度／詳解、migration 均通過，最後瀏覽器測試因環境缺少 `/opt/microsoft/msedge/msedge` 中止。未執行手機瀏覽器互動測試。
- 下一步在能取回校方 PDF 的環境核對 34 題題面、選項、共用文本與頁碼，優先查證 Q23 校方印答衝突、Q5／25／29 詳解推論及 Q32／33 人工評分規準。整卷審核後才循現有 importer → 統一題庫發布；其餘七校仍須取得可追溯的原卷與答案。

---

## 2026-09-27 八校真題來源接入（IN PROGRESS）

### Current Task / Completed
- 已核對八校入口為建中、北一女、師大附中、成功、中山女高、松山、延平、薇閣；現有八校段考範圍是平台模擬，並無可作答的八校已驗證真題。
- 成功高中國文試題集成提供 114 上高一國綜第一次期中考解析卷。已轉錄 1–34 題卷面答案與原卷 URL，登錄為待審來源索引；另行發布的解答 ZIP 不含國文科。
- 已為全 34 題建立平台自製 Explanation V2 草稿，含考點、關鍵、完整推理、易錯、選擇題逐項分析及兩道手寫題要點；第 5、25、29 題部分解讀需再做原卷語境人工複核。此檔只在 staging，沒有接入可作答題庫或顯示為正式詳解。
- 原卷第 23 題印出 ABD，但該題成語選項語義與此不符。狀態 `needs_review`；34 題尚未完成逐題題幹、題組、答案、平台詳解及權利複核，不納入統一題庫的作答、錯題或已驗證數量。
- 國文八校來源頁可從成功高中一列連到校方原卷；來源索引列出待審原因，其他七校仍顯示待收集。未寫入正式 Supabase。
- 另查到北一女中 114 上高一期末各科解答公告（含數學、國文 PDF），但尚未找到對應校方原試題；只有答案不可冒充完整真題。其餘校別尚未取得可核對的完整試題與答案配對。

### Modified / Important Files
- `school-exam-sources.js`：一份校方整卷來源與 34 題卷面答案的待審清單。
- `data/staging/cksh-114-1-1-g1-chinese-explanations.js`：34 題待審平台分層詳解草稿。
- `app.js`、`index.html`、`subject-adapters.js`：現有來源頁入口、build 與 cache 更新。
- `tests/school-exam-intake.test.mjs`、`package.json`：檢查題號、疑義答案及未發布狀態。
- `version.json`、`CHANGELOG.md`、本檔：版本與交接記錄。

### Tests
- `npm run validate`、`npm run test:school-intake` 及 `npm test` 中所有資料／年度／migration 子項通過；34/34 題草稿都有四層詳解，32 題選擇題各有對應選項解析（含第 23 題待審說明）。
- 完整 `npm test` 最後的瀏覽器測試因本機缺少 `/opt/microsoft/msedge/msedge` 而中止；未能執行實際手機版瀏覽器檢查。
- `git diff --check` 通過。GitHub `main` 提交 `878e9e281584966937bd8bfd7a9a051c2f8381a5`，Pages workflow #140（run 36290728842）成功；線上 `version.json` 為 `5.0-school-intake-1`，`school-exam-sources.js` HTTP 200。

### Remaining / Known Issues / Next Step
- 應先取得第 23 題校方更正或審定證據；再依原卷逐題建立題幹／選項摘要、題組並複核目前平台詳解草稿與單元分類，整份審查通過後才加入同一 Question Bank。第 5、25、29 題另需確認推論有無超出原卷證據。
- 七校須分別尋找 110 學年度以後可追溯的校方原題與可核對答案；不得把既有平台模擬範圍算成真題。
- 使用者已授權提交、推送與部署；此階段僅上線校方來源索引，待審詳解尚未接入作答 UI。
- **中斷點**：使用者表示快沒額度，要求先記錄；停止於來源索引與34題詳解草稿。下次先核對 GitHub `main` 與工作樹，重讀 `AGENTS.md`、本檔、`docs/architecture.md`；從成功高中114上高一國綜原卷逐題題面／選項摘要及題組接入開始。現有詳解草稿可增量修正，勿重新產生或把待審答案自動標成 verified。先處理第23題校方印答衝突，以及第5、25、29題的推論核對。確定可作答資料後才修改 `unified-question-bank.js` 共用映射與練習來源篩選，勿新增學校專用renderer。北一女中目前僅找到答案公告，缺原卷。

---

## 2026-09-26 115數A第2題核對與題卡修正（已推送並部署）

### Current Task / Completed
- 使用者提供115數A第2題影片並指示相同答案即可pass。影片網頁已打開，無字幕與逐字稿，播放器未載入影格；因此未聲稱已查證影片結論。改依官方PDF試卷及參考答案核對，根號代入為18、18、19，官方答案①與現有答案一致。
- 115統一題庫與Raw的第2題分類狀態改 verified；平台製作詳解維持 draft_review_required，修正歷史旗標仍保留。修正共用renderer來源的舊無根號題幹及缺失的五個選項；其餘19題答案與內容不變，不寫入Supabase。

### Modified / Important Files
- `gsat-115-unified-bank.js`、`unified-question-bank.js`、`data/raw/ceec-115-matha.json`、`tests/gsat-115.test.cjs`、`tests/gsat-115-matha-explanation-v2.test.mjs`、`app.js`、`index.html`、`subject-adapters.js`、`version.json`、`CHANGELOG.md`。

### Tests / Remaining / Known Issues
- PASS：115數A題庫、Explanation V2及Golden、111–114數A及114–115國綜跨年測試、validate、migration。
- 完整 `npm test` 已執行至最後 browser test，環境缺少 `/opt/microsoft/msedge/msedge`，故瀏覽器測試尚未通過；待可用瀏覽器環境驗證互動。第2題影片本身無法直接核實。
- `git diff --check` 與新 build 的 `npm run validate` 通過；使用者已明確授權本輪 commit、push 或部署。功能已推送至 GitHub main `b95f52f`，Pages workflow 成功；線上 `version.json` 為 `5.0-115-matha-q02-official-check`，線上題庫、runtime 與首頁皆與本機檔案一致，第2題含兩個根號、五個選項、答案①，115年仍為20題。

## 2026-09-26 114 國綜題庫與詳解（已推送並部署）

### Current Task
- 114國綜在起始main `e87cf9d` 中尚未建立；用既有115國綜官方PDF連結模式、新增資料並接入統一題庫。使用者已授權commit／push／部署；功能提交 `9898bc1` 已推送main。

### Completed
- 官方試卷12個PDF頁（封面及印刷頁1–11）、選擇題參考答案及非選評分原則已下載核對。建立36題／100分，單選26、多選7、非選3；9組共享情境，答案manifest 36/36相符；Q34–36以官方滿分參考答案與配分標註。
- 36題Explanation V2均包含考點、破題、步驟、常見錯誤、策略與複習，33題選擇題均有逐選項分析。沒有複製未釐清版權的現代文章全文；原卷圖像或表格由官方PDF指定頁面呈現。
- Raw／Staging透過既有batch importer生成：36題無validation error，4題（Q8、Q13、Q14、Q23）因圖像／表格情境列逐題exception，7組閱讀情境列題組級rights／外部原文exception。全部仍為needs_review／draft_review_required／sync_disabled。
- 新資料加入共用bank與既有練習／模考路徑；版本及快取更新為`5.0-batch-chinese-114-1`。未更動舊年度內容、首頁設計或正式Supabase。
- 共用題卡為無group_id的國綜單題補上官方PDF原頁連結；國綜其他年度亦可使用，題組既有連結不重複。

### Tests
- PASS：114國綜Golden（題數、配分、答案、9題組、4題圖表複核旗標、114／115國綜加111–115數A共172題runtime）、115國綜Golden／V2、111–114數A Golden與114 V2、validate（432組範圍及23個browser scripts）、V5資料、語法及diff檢查。
- BLOCKED/FAIL：`npm test`於既有115數A測試needs_review預期清單遇到Q2差異；本輪未修改115資料。Playwright瀏覽器測試待有Edge／Chromium的環境執行。

### Modified / Important Files
- `gsat-114-chinese-unified-bank.js`、`data/raw/ceec-114-chinese.json`、`data/staging/ceec-114-chinese.batch-import-v1.json`、`scripts/build-gsat-114-chinese-golden.mjs`。
- `unified-question-bank.js`、`index.html`、`app.js`、`subject-adapters.js`、`version.json`。
- `tests/gsat-114-chinese-golden.test.mjs`、`tests/browser.test.cjs`、`scripts/validate.mjs`、`package.json`、`docs/architecture.md`、`CHANGELOG.md`。

### Remaining / Known Issues
- 人工複核Q8的籤詩卡片、Q13–14的MBTI圖表、Q23的五行圖與7組共用現代文本權利／外部上下文；詳解仍為平台稿。
- Pages `version.json`已更新至`5.0-batch-chinese-114-1`，首頁及114題庫HTTP 200、線上runtime載入172題，其中114國綜36題／9題組／36題V2，Q8、13、14、23視覺複核旗標保留。
- 尚未執行實機iPhone Safari瀏覽器檢查；本機Playwright仍因缺少Edge而無法啟動。下一步依序處理113國綜，先核對遠端是否已有該年度資料。

---

## 2026-09-26 111數A既有詳解增量優化（已推送並部署）

### Current Task
- 111年度依序接續112／113／114優化完成；本輪保留既有題庫與所有正確資料，增補11題Explanation V2。commit `0ae7178` 已推送main；Pages build `5.0-111-matha-explanation-v2` 已核對。

### Completed
- 確認111數A既有20題、題號1–20、答案manifest 20/20、平台原詳解20/20、Q18–20同一題組，以及Q3散布圖、Q11立體圖均存在。沒有重匯試卷、新增題目、覆蓋原詳解或改答案。
- 依大考中心111數A原卷、官方答案及非選評分原則檢查題面與解答。針對Q3、Q6–Q12、Q14、Q16、Q20中推理較短或需要展開的題目增加V2；多選題逐項分析，Q20補足官方面積分割。其餘9題沿用原解答。
- Q11補上空間座標、平面法向量與線段角比較；Q14補齊消去矩陣回代與原式檢查；Q16說明正射影條件如何限定平面法向量；Q20依官方評分原則推導Ω及R的面積。沒有發現需更正的官方答案或已確認題目錯誤。
- 共用renderer已讀取原有V2欄位；本輪只接入111資料的V2傳遞，不另改整體UI。延用114已完成的共用字級、行距與手機換行改善；Q3／Q11原圖、Q18–20題組維持不變。
- V2與分類仍為`draft_review_required`／`needs_review`，同步仍關閉；未寫入正式Supabase。

### Tests
- PASS：111 Golden、111 Math A Explanation V2（保留20題答案、原解答、題組與圖片，新增11題V2及選項分析）、112–114 Golden與V2、`npm run validate`（432組範圍／420答案與ID檢查／22 browser scripts）、V5 data、Batch Importer、migration、語法及diff檢查。
- BLOCKED/FAIL：完整`npm test`在既有`tests/gsat-115.test.cjs`因needs_review清單差異中止；測試預期`[5,8,10,11,12]`，實際`[2,5,8,10,11,12]`。本輪未修改115資料或測試。
- 另行執行未被完整測試跑到的項目：115國綜Golden／V2通過；115數A Golden因既有「選擇題均須有五個選項」斷言失敗，115數A V2測試因資料狀態`reviewed`與舊測試期待`draft_review_required`不符失敗。
- BLOCKED：`npm run test:browser`因環境缺少`/opt/microsoft/msedge/msedge`無法啟動；無法執行瀏覽器及實機iPhone Safari測試。

### Modified / Important Files
- `gsat-111-unified-bank.js`：僅新增11題Explanation V2欄位並傳遞至既有runtime mapping；原答案、原詳解、題組、分類、圖片不變。
- `tests/gsat-111-matha-explanation-v2.test.mjs`、`package.json`：新增年度詳解保留與V2 regression並納入`npm test`。
- `app.js`、`index.html`、`subject-adapters.js`、`version.json`：同步build/cache識別。
- `CHANGELOG.md`：記錄本年度增量修改。

### Remaining / Known Issues
- 線上`version.json`與111 runtime已載入20題／11題V2／Q18–20題組，Q3與Q11圖檔HTTP 200；部署不會把平台詳解自動標成人工審閱。
- 完整npm test既有115斷言差異與本機缺少Edge仍待後續處理，與111內容無關。

---

## 2026-09-26 112數A既有詳解增量優化（已推送並部署）

### Current Task
- 112年度增量修改及年度回歸已推送至GitHub main（commit `8520382`），Pages build `5.0-112-matha-explanation-v2` 及兩張圖檔已核對。下一年度為111年。

### Completed
- 盤點確認既有20題、題號1–20、官方答案20/20、舊詳解20/20、第18–20題共用題組與非選作答要點俱全；未重匯試卷、未新增題目、未改答案manifest。
- 依官方PDF確認網站正規化時遺漏第2題圓切線示意圖與第18–20題共用圖；恢復官方圖像裁切，題幹補回「如圖」描述。Q3散布圖必要條件已在原題幹以原點與斜率描述，Q13表格數值已完整列入題幹；未遺漏判題資料。原題、圖表、題組及資料顯示沿共用renderer接入。
- 對第2、5、7–20題共16題增補Explanation V2；單選／多選題補逐選項分析，Q19／Q20列出非選作答要點。其餘Q1、Q3、Q4、Q6原詳解保留不動；Q17移除原解中錯誤提及不存在題圖的語句。所有V2與分類維持 `draft_review_required`／`needs_review`。
- 依官方參考答案比對20題答案manifest；依官方非選參考答案／評分原則核對Q19、Q20推理。沒有發現需修改官方答案或題目數值的錯誤。未寫Supabase。
- 更新共用題組圖renderer、112資料cache marker、`version.json`、`CHANGELOG.md`；新增112 V2 regression test並加入Golden與 `npm test`。

### Tests
- PASS：112 Math A V2、112 Golden、111–114數A Golden、`npm run validate`（432組範圍／420答案與ID檢查／22 browser scripts）、V5、Batch Importer、migration、`node --check app.js`、`node --check gsat-112-unified-bank.js`、`git diff --check`。
- BLOCKED/FAIL：完整 `npm test` 在既有 `tests/gsat-115.test.cjs` 預期needs_review為 `[5,8,10,11,12]`，實際資料為 `[2,5,8,10,11,12]` 時中止；未修改115資料或測試。
- BLOCKED：`npm run test:browser` 因環境缺少 `/opt/microsoft/msedge/msedge` 無法啟動；本輪無真機iPhone Safari測試。

### Modified / Important Files
- `gsat-112-unified-bank.js`：僅增量加入V2欄位與漏失圖示，原答案及解答物件保留。
- `assets/gsat-112-q02.png`、`assets/gsat-112-q18-20.png`：官方PDF局部圖。
- `app.js`、`index.html`、`subject-adapters.js`、`version.json`、`package.json`。
- `tests/gsat-112-matha-explanation-v2.test.mjs`、`tests/gsat-112-golden.test.mjs`。

### Remaining / Known Issues
- 112 commit `8520382` 已推送；線上 `version.json` build為 `5.0-112-matha-explanation-v2`，兩張圖檔皆HTTP 200。
- 完整npm test既有115測試差異及Edge瀏覽器環境限制仍待之後另行處理；不屬於112資料修正範圍。
- 下一年度依序處理111數A。

### Next Step
- 開始盤點111年既有題庫與詳解。

---

## 2026-09-26 113數A既有詳解增量優化（已推送並部署）

### Current Task
- 已完成113年度增量優化，透過 GitHub 寫入介面推送至main（commit `8945cdb`）；GitHub Pages build `5.0-113-matha-explanation-v2` 與Q2圖檔已核對。112、111尚未處理。

### Completed
- 工作起點從保留副本快轉至GitHub最新 `main` `a19e84c`；確認113數A原有20題、題號1–20、官方答案20/20、Q18–20共用題組與既有解答完整。未新增或重匯題目，未更動答案manifest。
- 依官方試卷及參考答案核對題面與答案。原題Q2寫有「如圖」但網站未呈現正方體圖，補上標明平台重繪的示意圖；Q7官方回覆維持答案③④，原答案保留並記錄 `official_answer_objection_resolved`。
- 對Q2、Q3–Q6、Q8–Q13、Q17共12題增補Explanation V2；逐步推理、考點、破題、常見錯誤、技巧與複習均補齊。有選項題附逐選項分析。其餘題目保留原解答；所有題目仍為 `needs_review`／`draft_review_required`，不將平台詳解冒充人工驗證。
- 共用renderer映射V2、題圖與審閱旗標；圖說區分官方原圖與平台重繪。114年度已完成的共用字級、行距與窄螢幕排版沿用，未另改首頁或整體手機介面。
- 發現GitHub `main` `a19e84c` 的 `app.js` 存在截斷文字並遺失模考及其後續共用功能。以最後完整版本 `4c9ffa4` 的 `app.js` 恢復，再套回113 build marker及題圖caption；未更動其他流程。
- 更新build/cache、`version.json`、`CHANGELOG.md`；新增113 V2 regression test，並加強113 Golden對Q2圖與Q7旗標的檢查。未寫Supabase。

### Tests
- PASS：113 Golden、113 Explanation V2、111–114數A Golden、114 Explanation V2、V5 data、Batch Importer、115國綜Golden／Explanation V2、migration、`npm run validate`、`git diff --check`、`node --check app.js`、`node --check gsat-113-unified-bank.js`。
- BLOCKED/FAIL：完整 `npm test` 在未修改的 `tests/gsat-115.test.cjs` 因實際needs_review題號多出Q2而中止；測試預期 `[5,8,10,11,12]`，資料實際為 `[2,5,8,10,11,12]`。
- BLOCKED：`npm run test:browser` 因環境沒有 `/opt/microsoft/msedge/msedge` 無法啟動Playwright；未完成真機iPhone測試。

### Modified / Important Files
- `gsat-113-unified-bank.js`、`assets/gsat-113-q02-cube.png`：保留原題答案並增量加入V2／題圖。
- `app.js`：恢復截斷遺失的共用程式；V2 renderer、題圖caption與build marker。
- `tests/gsat-113-matha-explanation-v2.test.mjs`、`tests/gsat-113-golden.test.mjs`、`package.json`。
- `index.html`、`subject-adapters.js`、`version.json`、`CHANGELOG.md`。

### Remaining / Known Issues
- 113 commit `8945cdb` 已推送；線上 `version.json` build為 `5.0-113-matha-explanation-v2`，Q2圖檔HTTP 200。完整npm test的115既有預期差異及缺少Edge限制仍存在。
- 112、111年度尚未處理；維持原順序下一步先處理112，再處理111。
- 115測試預期差異與本機缺少Edge是既有問題，本輪未修改115資料或正式Supabase。

### Next Step
- 完成113年回報後，依序開始112年盤點與增量優化。

---

## 2026-09-26 114數A既有詳解優化（已推送並部署）

### Current Task
- 依序優化111–114學測數A；114年度增量修改已推送至GitHub main（commit `15872c4e013e24747c5f4f2429e81c181017e4cb`）並核對 GitHub Pages 線上 build `5.0-114-matha-explanation-v2`。下一年度為113年。

### Completed
- GitHub main起點核對為4c9ffa4；確認114現有題庫20題、題號1–20、原始答案manifest 20/20、選擇題選項、選填與非選及Q18–20共用題組均存在。保留原解答與全部題庫資料。
- 查核大考中心114數A官方試題PDF及平台答案manifest；本輪未發現需改題幹或答案的已確認錯誤。沒有寫Supabase。
- 對Q4、Q5、Q7–Q12、Q14–Q17、Q20增補共13題Explanation V2（考點、破題、逐步推理、常見錯誤、技巧、複習；有選項者含逐選項分析）。Q1–Q3、Q6、Q13、Q18、Q19保留既有詳解。新增V2仍標記draft_review_required；題庫classification仍needs_review。
- 共用題目／選項／題組題幹／詳解字級與行距放大，保留詳解換行並補窄螢幕換行；未改首頁整體布局。
- 新增114詳解回歸測試，驗證20題、順序、answers manifest、題組、V2目標題及未修改舊詳解；將其加入npm test。調整既有國綜共用字級測試，驗證新版responsive字級。
- 同步app build marker、index快取識別、subject-adapters lazy cache、version.json與CHANGELOG。

### Tests
- PASS：npm run validate。
- PASS：114/113/112/111數A Golden tests、114新增V2測試、Batch Importer、115國綜Golden、115國綜Explanation V2、migration。
- PASS：git diff --check、node --check app.js、node --check gsat-114-unified-bank.js。
- BLOCKED/FAIL（既有115測試不一致，未改115題庫資料）：完整npm test在tests/gsat-115.test.cjs停止；測試預期needs_review題號為[5,8,10,11,12]，實際未修改115 bank另含Q2。另test:matha-explanation-v2預期全部status為draft_review_required，現有115題庫已有reviewed狀態。
- BLOCKED：npm run test:browser要求/opt/microsoft/msedge/msedge，目前環境未安裝Edge，故未完成瀏覽器或iPhone實測。

### Modified / Important Files
- gsat-114-unified-bank.js：在原題物件補充V2並傳遞到統一題庫；保留舊explanation、題目與答案。
- index.html：共用題面／選項／詳解排版和快取。
- app.js：build marker。
- subject-adapters.js、version.json、package.json、CHANGELOG.md。
- tests/gsat-114-matha-explanation-v2.test.mjs、tests/gsat-115-chinese-explanation-v2.test.mjs。

### Remaining / Known Issues
- 114年修改已經使用者授權並完成commit/push/deploy；未處理113、112、111年度。
- 瀏覽器實測仍待可用Edge環境；npm整體門檻受未修改的115測試與當前資料不一致影響。
- 尚未處理113、112、111年度。

### Next Step
- 開始113年數A盤點；保留完整npm test既有115測試不一致及瀏覽器環境限制紀錄。

---

## 2026-09-26 115數A V2 全20題發布

- 115數A20/20題V2詳解完成，保留原答案manifest。第2題根號與第15題對數括號已修正，保留人工複核標記。
- 完成結構及答案一致性驗證；完整npm與實機測試尚未執行。未寫Supabase。

## 2026-09-26 115數A Explanation V2 第二階段 checkpoint

- 以main 6bfadfc為基準，新增第8、9、11、12、16、20題V2詳解，累計16/20題；未修改答案manifest。
- 第2題正規化題幹仍與保存答案衝突，維持needs_review；10、15、17題尚待完整推導核對。
- 本輪僅暫存未提交Git tree，未commit/push/deploy；未寫Supabase。完整npm test及瀏覽器測試待執行。

## 2026-09-26 115數A Explanation V2 checkpoint

- 以已部署 HEAD 88d6a0f 為基準，沿用國綜共用 Explanation V2 renderer；115數A先完成10題（1、3、4、5、6、7、13、14、18、19）的逐步解答，其他題保留舊詳解，不冒充已完成。
- 第2題正規化題幹與官方答案 manifest 存在衝突，已在題目 metadata 標記 normalized_stem_answer_conflict，須優先核對官方原文，不更改 manifest。
- 新增 tests/gsat-115-matha-explanation-v2.test.mjs 與 npm test script；完整 Node/browser tests 尚待執行；不寫 Supabase。
- 本批僅建立未提交Git tree；未commit/push/deploy。

## 2026-09-26 Explanation V2 release checkpoint

- 基準 main 5da692e0；暫存 tree 00ad2f8534f1a1691bbf03bf408d4d64bb3e4773。115 國綜36題 V2、33題選項解析、Q32–34分項作答要點已接入共用 renderer；Golden manifest 答案36/36一致。
- 新增 tests/gsat-115-chinese-explanation-v2.test.mjs，package.json 納入 test:explanation-v2。程式語法與資料映射檢查通過；完整 npm test、Playwright/iPhone 實測尚未執行。
- 全部平台詳解仍 draft_review_required、needs_review、sync_disabled；官方 PDF 本輪未重取，未進行新的逐題原文覆核，不寫 Supabase。
- build 5.0-explanation-v2-2；HTML 的變更腳本 cache-busting 同步更新。

# CODEX_PROGRESS.md

> 本檔案是 high-school-review 的開發交接紀錄。每次開始工作先讀 `AGENTS.md` 與本檔，再核對 Git HEAD、`version.json` 與實際程式；實際 repository 狀態優先。

## 2026-09-26 國綜考科選項無法選擇修正 checkpoint

- 使用者實際截圖顯示 `practiceVariant` 選單只包含「全部考科」，且畫面仍抽出數學題。這證明上一 checkpoint 將「欄位存在」誤判為「國綜可選」；問題並非手機快取。
- 根因：variant 選項只在部分範圍／科目初始化時更新，且只從目前首頁科目取值。數學首頁時沒有國綜選項。
- 本地修正：從統一 Question Bank 所有學測真題產生考科選項；可在數學首頁直接選「國綜」，此選擇會改以國綜真題集篩選；考科改變時章節 checkbox 清單同步採該考科實際 topic。
- build/cache更新為`5.0-batch-chinese-115-3`；瀏覽器 regression 增加「數學首頁直接選國綜並取得36題」斷言。Validate、V5 data、GSAT各Golden、Batch Importer、migration均PASS，`git diff --check`與`node --check app.js` PASS；`npm test`僅最後 browser 階段無法啟動，環境缺`/opt/microsoft/msedge/msedge`。使用者已授權提交與部署，功能 commit `f3975b6` 已推送；線上版本、考科篩選程式及國綜runtime 36題／9組已核對。尚未寫Supabase；真機互動仍待使用者確認，因本機無Edge無法執行Playwright。

## 2026-09-26 115 國綜線上篩選修正 checkpoint

- 使用者iPhone截圖顯示頁首仍為`111數A Batch`，確認是手機仍載入舊頁面快取；舊介面也確實只有來源／年度，沒有可辨識的國綜考科欄位，章節則為單選select。
- 本機已新增`practiceVariant`考科篩選，依目前科目由Unified Question Bank產生選項：國文為國綜、數學為數學A；單一考科會自動選取。
- `topicFilter`改為checkbox複選：未勾選代表全部章節，可同時選多個章節，出題採聯集。科目切換時清除前一科章節選擇，避免跨科殘留。
- build/cache更新為`5.0-batch-chinese-115-2`並加入HTML no-cache提示。Validate、V5 data、Batch Importer、115國綜、111–115數A、migration與`git diff --check`均PASS；browser assertions已加入國綜考科與兩章節同時勾選，但本環境仍缺Edge，未實際啟動Playwright。
- 使用者已明確授權commit／push／部署；功能提交`8845168`已推送`main`。GitHub Pages線上build為`5.0-batch-chinese-115-2`，已核對國綜考科欄位、章節checkbox複選元件及線上115國綜36題／9題組。未寫入Supabase，也未改題目答案或詳解內容；本機仍缺Edge，故Playwright未啟動。

## 2026-09-26 115 國綜 Golden Sample + 官方 PDF 連結模式 checkpoint

- 111數A完成後，使用者指定下一步處理學測國文。Reality Check確認GitHub `main` 最新為111數A已部署狀態；既有國文為150題平台原創、30篇Classical Text Registry，尚無已收錄國文真題，因此從115國綜建立第一份跨科Golden Sample，未重做既有國文內容。
- 官方來源採大考中心115國綜試卷12個PDF頁面（含作答說明，試題印刷頁1–11）、選擇題答案1頁、非選擇題評分原則3頁；已下載、抽取文字並渲染核對。全卷36題／100分，單選26、多選7、非選3，題號1–36及官方答案36/36一致，共9組Question Group。
- 新增 `gsat-115-chinese-unified-bank.js`、`scripts/build-gsat-115-chinese-golden.mjs`、`data/raw/ceec-115-chinese.json`、`data/staging/ceec-115-chinese.batch-import-v1.json` 與Golden regression。每題平台詳解均包含考什麼、破題關鍵、完整步驟、常見錯誤，仍保持`needs_review`且不冒充官方詳解。
- Batch Importer V1新增題組級validation與`group_exception_queue`：若異常屬於同一共用文章／圖像／權利情境，只建立一筆題組工作，不為每小題重複建立人工審查。既有逐題approval流程保持相容，新增題組例外也必須明確approval才能發布。
- 補查大考中心25頁「試題或答案反映意見回覆」，確認Q4、6、12、16、18、19、20、24、27、29、30、33、35、36共14題曾有反映意見且官方逐題回覆後維持答案；每題保存官方回覆URL並標為`official_answer_objection_resolved`，不自行改答。
- 最新Review Summary：total 36、clean 22、question needs_review 14、group_needs_review 7、error 0、warning 14、題號缺漏0、exam_errors 0；14筆逐題warning均為官方異議已回覆，7組題組例外均為`rights_review_required`＋`external_context_required`。Q14–15結構化量詞資料及Q22–24古典文本不列入現代全文權利例外。
- 使用者已決定採「官方PDF連結模式」。未釐清權利的現代文章不複製全文，只顯示平台摘要、官方PDF指定頁面連結與「平台詳解／分類待審閱」揭露；共用renderer已支援此模式，未另建國文專用題面。
- `UnifiedQuestionBank` bridge已由數學硬編碼泛化為依來源科目映射，115國綜36題與9組Question Group已接入本機runtime；選擇國文／學測真題／115年度可依原題號載入完整36題。runtime內容仍保留`classification_status=needs_review`、`explanation_status=draft_review_required`與`sync_disabled`。
- 部署前審查時本批為`ready_for_human_review=true`、`ready_for_publish=false`；尚未完成逐題／題組人工approval，亦未寫入正式Supabase。前端可顯示題目，但不因此把AI內容冒充為人工verified。
- 測試：115國綜Golden runtime（與111–115數A共存136題）、validate、V5 data、Batch Importer、既有115數A與跨年度Golden、migration均PASS，`git diff --check` PASS。Playwright browser仍因環境缺少`/opt/microsoft/msedge/msedge`無法啟動；browser suite已加入國文36題、9題組、8個PDF連結及36個待審閱標籤斷言，須在有Edge／Chromium環境執行。
- 使用者已明確授權115國綜commit／push／部署；主里程碑提交`8a88366`已推送`main`。GitHub Pages線上`version.json`為`5.0-batch-chinese-115-1`，新題庫腳本HTTP 200；線上runtime核對為36題、9題組，部署完成。此處的「已部署」不等於把AI分類／詳解改標人工verified，資料審閱狀態仍照實保留。
- Next: 完成必要人工Review與browser UI回歸後才可把本批標為Published；不可為了顯示完整試卷而違反現代文章rights規則。

## 2026-09-26 Repository Reality Check + 111 數A checkpoint

- Repository `kenny17go/high-school-review` 已從 GitHub 最新 `main` clone；工作開始時 branch 為 `main`、HEAD 與 `origin/main` 同為 `e44f0ba`（112數A跨年度批次），工作樹乾淨。最近四個資料里程碑 commit 為112／113／114／115，111資料尚未存在於 GitHub；沒有未提交的111檔案、builder、staging或 runtime 接線，故中斷點在111資料建置開始之前。
- 已核對 `AGENTS.md`、本檔、`docs/architecture.md`、`version.json`、`CHANGELOG.md`、最近 commits 與實際檔案；既有115／114／113／112 Golden artifacts、統一 Question Bank 與 Batch Importer 保留並回歸。
- 新增111數A官方來源：大考中心原卷（8頁）、選擇（填）題答案（1頁）、非選評分原則（3頁）。逐頁下載、文字抽取並渲染檢查原卷圖示；資料題數20、配分100、官方答案20/20、題號1–20無缺漏。原始來源網址寫入 Raw 與每題 provenance。
- 新增 `gsat-111-unified-bank.js`、兩個官方圖示 asset、`scripts/build-gsat-111-golden.mjs`，重建 `data/raw/ceec-111-matha.json` 與 `data/staging/ceec-111-matha.batch-import-v1.json`。Review Summary clean 20、validation needs_review 0、error 0、warning 0、Exception Queue 0；自動分類與平台詳解仍全數 `classification_status=needs_review`、`ready_for_publish=false`，不會把 AI／平台內容標成 verified。
- Q3散布圖與Q11立體圖以官方頁面裁切圖接入共用題面；`app.js` 的共用練習／模考 renderer 支援受限的本機 image asset。修正共用「我不會」按鈕把字串題目 ID 轉成數字的 bug，避免111學測記錄失效。
- 共用 runtime 接入111完整20題，Q18–Q20共用題組；練習年份新增111，111–115共100題。更新 build/cache `5.0-batch-111-1`、CHANGELOG、architecture 與 regression test。
- 驗證：`npm test` 除 Playwright browser step 外已通過 validate、V5 data、115 GSAT、Batch Importer、115/114/113/112/111 Golden、PostgreSQL migration，`git diff --check` PASS。Browser step因環境無 `/opt/microsoft/msedge/msedge`，嘗試下載 Chromium也被執行環境截成0 MiB非zip，未能啟動；已新增 browser assertions 檢查111完整20題、圖片載入及字串ID學習紀錄，需在有Chromium/Edge的環境執行。
- 本輪未連接或寫入正式 Supabase。使用者已明確授權111數A commit／push／部署；主里程碑提交 `6135f3d` 已推送 `main`，GitHub Pages 線上 `version.json` 為 `5.0-batch-111-1`，111題庫腳本回傳HTTP 200，部署完成。
- Next: 111里程碑已交付。後續若繼續歷屆批次，可從110學測數A開始，沿用同一 Batch Importer V1 與人工只處理 Exception Queue 的流程。

## 2026-09-25 112 數A完整20題跨年度 Batch milestone

- 沿用現有 `batch-import-v1`、Unified Question Bank V1、Question Group 與共用 renderer；沒有新增112專用 importer、renderer或第二套題庫，也未連接或寫入正式 Supabase。
- 依大考中心官方試卷8頁、選擇（填）題參考答案1頁、非選擇題滿分參考答案與評分原則3頁逐頁渲染核驗112數A 20題／100分；題型為單選7、多選6、選填5、非選2，Q18–Q20共用題組。
- 新增 `gsat-112-unified-bank.js`、`scripts/build-gsat-112-golden.mjs`，產生 `data/raw/ceec-112-matha.json` 與 `data/staging/ceec-112-matha.batch-import-v1.json`。答案20/20與官方 manifest 一致，題號1–20無缺號。
- Review Summary：clean 20、needs_review 0（指額外驗證例外為0）、error 0、warning 0、Exception Queue 0；整批20題的 `classification_status` 仍固定為 `needs_review`，`ready_for_publish=false`，runtime `sync_disabled`，不把自動內容假裝成人工核准。
- Q19／Q20附官方評分原則；官方答案分別核對為 `Q=(-36/25,48/25)` 且 `BQ=2AP`，以及點線距離 `72/25`、四邊形面積 `108/25`。
- 共用 runtime 擴為112／113／114／115數A共80題；大量題庫年份篩選新增112，選定年度依原題號取得完整20題。build/cache更新為 `5.0-batch-112-1`，新增112 Golden與80題唯一ID、題型分布、題組回歸，113／114回歸同步提升為80題。
- `validate`、V5 data、115 GSAT、Batch Importer、115／114／113／112 Golden與PostgreSQL migration均PASS；`git diff --check` PASS。browser test已加入112／113／114各20題UI斷言，但本機仍缺少 `/opt/microsoft/msedge/msedge`，Playwright無法啟動，屬既知執行環境限制。
- 本紀錄撰寫時尚待授權；GitHub 實際狀態已由後續 commit `e44f0ba` 確認112里程碑已 commit／push。下一批111進度詳見本檔最前方最新 reality check。

## 2026-09-25 113 數A完整20題跨年度 Batch milestone

- 以最新已部署的114／115流程為基礎，沿用同一 `batch-import-v1`、Unified Question Bank V1、Question Group 與共用 renderer；未建立113專用 importer、renderer或第二套題庫，也未寫入正式 Supabase。
- 依大考中心官方試卷、選擇（填）題參考答案、非選擇題評分原則及第7題試題／答案反映意見回覆，逐頁渲染核驗113數A 20題／100分；題型為單選7、多選6、選填5、非選2，Q18–Q20共用題組。
- 新增 `gsat-113-unified-bank.js`、`scripts/build-gsat-113-golden.mjs`，產生 `data/raw/ceec-113-matha.json` 與 `data/staging/ceec-113-matha.batch-import-v1.json`。答案20/20與官方 manifest 一致，題號1–20無缺號、error 0。
- Review Summary：clean 19、needs_review 1、warning 1、Exception Queue 1。唯一例外為Q7 `official_answer_objection_resolved`：考後有人主張平移後圖形亦應算相同，但大考中心明確以坐標點集不同回覆並維持官方答案③④；資料保留官方回覆 URL 與原答案，不自行改答。
- 所有20題分類與平台詳解均保持 `needs_review`、`ready_for_publish=false`；runtime 使用 `sync_disabled`。Q19／Q20附官方評分原則，Q16填答經版面核對為 `2√5/5`。
- 共用 runtime 現含113／114／115數A共60題；大量題庫年份篩選新增113，選定年度依原題號取得完整20題。build/cache 更新為 `5.0-batch-113-1`，新增113 Golden／Exception Queue／60題唯一ID與題型分布回歸，114回歸同步提升為60題。
- Validate、V5 data、115 GSAT、Batch Importer、115／114／113 Golden與PostgreSQL migration均PASS。browser test已加入113與114各20題UI斷言；本機環境沒有Edge／Chromium，故本機 Playwright 無法啟動，但部署後已用線上瀏覽器實測113篩選可產生完整20題且題號01–20連續。
- 使用者已明確授權113數A commit／push／部署；主里程碑提交 `2e1fd45` 已推送 main，GitHub Pages `pages-build-deployment #104` 成功。線上 build 為 `5.0-batch-113-1`，實測113／114／115共用 runtime，113篩選顯示20題、來源與年度文字正確。下一建議批次為112學測數A。

## 2026-09-25 114 數A完整20題跨年度 Batch milestone

- 以115數A已完成流程為基礎，沿用同一 `batch-import-v1`、Unified Question Bank V1、Question Group 與共用 renderer；沒有新增114專用 importer、renderer或第二套題庫。
- 依大考中心官方試卷、參考答案及非選擇題評分原則，建立114數A 20題／100分完整資料與獨立答案 manifest；題型為單選7、多選6、選填5、非選2，Q18–Q20共用題組。
- 產生 `data/raw/ceec-114-matha.json` 與 `data/staging/ceec-114-matha.batch-import-v1.json`；Review Summary 為 clean 20、error 0、warning 0、Exception Queue 0、缺號0、答案20/20一致。
- 所有自動分類與平台詳解仍保持 `needs_review`，`ready_for_publish=false`；runtime 使用 `sync_disabled`，沒有寫入正式 Supabase，也沒有假造人工 verified/published。
- 共用 runtime 現含115與114數A共40題；大量題庫年份篩選新增114，選定年度可依原題號取完整20題。新增114 Golden/regression test並保留115回歸。
- build 更新為 `5.0-batch-114-1`。Validate、V5 data、115 GSAT、Batch Importer、115/114 Golden與PostgreSQL migration均PASS；browser test已加入114完整20題UI斷言，但執行環境缺少Edge/Chromium，且Playwright下載被截斷，故瀏覽器回歸未實際完成。
- 使用者已明確授權114數A commit／push／部署；主里程碑提交 `169908d` 已推送 main，GitHub Pages run #102 成功。線上 `version.json` 為 `5.0-batch-114-1`，實際載入線上114／115／runtime腳本驗證為40題（114與115各20題），114題號01–20與Q18–Q20題組完整。下一建議批次為113學測數A。

## 2026-09-25 115 數A完整20題 runtime 接線修正

- 使用者回報「大量題庫」篩選學測真題／115學年度只顯示6題。實際核對確認 Raw 與 Staging 均為完整20題，問題位於 `unified-question-bank.js`：content map 只有 Q1、Q2、Q3、Q4、Q6、Q18，且最後只保留整數單選答案，因而排除所有多選、選填、非選題。
- runtime bridge 已補齊 Q1–Q20 題面，並依既有共用 question contract 映射7題單選、6題多選、5題選填、2題非選；沒有建立 GSAT 專用 renderer。Q18–Q20保留同一 Question Group。
- 選定學測年度並載入完整考卷時改依 `question_number` 顯示1–20；少量抽題仍維持原本隨機行為。
- 全20題仍為本機官方來源資料，保留 `sync_disabled`；本次沒有寫入正式 Supabase，也沒有變更 Supabase schema。
- regression 改為要求 runtime 恰好20題、題號1–20連續、題型分布／選項／答案 shape／題組關係正確，避免再退回6題。
- 實際重建 Golden artifacts：20題、clean 20、Exception Queue 0、error 0、warning 0；20題仍全為 staging `needs_review`，所以 `ready_for_publish=false`，沒有藉本次前端修正偽造人工核准。
- `validate`、V5 data、GSAT、Batch Importer、Golden Sample、PostgreSQL migration 與 `git diff --check` 全部 PASS。完整 `npm test` 只在既知環境限制中止：系統缺少 `/opt/microsoft/msedge/msedge`，產品 assertions 在此之前均通過。
- build/cache 更新為 `5.0-batch-golden-3`。本節的 commit、push、Pages 與線上驗證結果須以本輪完成後的 Git/GitHub 實際狀態為準。

## 2026-09-25 Batch Importer V1 — 115 數A Golden Sample milestone

- 以最新 HEAD `9ce30d7` 為基準，在本機完整執行 Batch Importer V1；沒有重做既有架構，也沒有寫入正式 Supabase。
- 新增 `scripts/build-gsat-115-golden.mjs`，將既有 115 數A 20題 metadata、共用 runtime 題面與獨立官方答案 manifest 組成可重現 Raw input，再輸出 Staging artifact。
- 產物：`data/raw/ceec-115-matha.json`、`data/staging/ceec-115-matha.batch-import-v1.json`；20題／100分、1–20無缺號、答案20/20一致、Q18–20題組完整。
- Importer 加入整卷題數／缺號、答案 URL、官方答案 mismatch、頁碼、解析／分類 confidence、review flags 與題型／狀態統計；所有自動題仍固定 needs_review。
- 初次 Review Summary：clean 9、Exception Queue 11、blocking error 7、warning 9。接續補齊題面／選項並以官方 PDF 渲染視覺核對後，最新結果為 clean 20、Exception Queue 0、blocking error 0、warning 0；仍因全卷保持 needs_review 而 `ready_for_publish=false`。
- 找到並納入大考中心 Q19／Q20 官方非選評分原則。修正重大內容錯誤：Q20 `AP=(4,4,-2)`、體積10、最長距離√94；原資料錯寫 AP=(3,4,-3)、體積30。另修正 Q10 第四選項為65/3。
- 修正共用 runtime Q2 題幹符號為 `f(x)=[99-x]+[99+x]`；同步 build/cache 為 `5.0-batch-golden-2`，並修復本輪開始即存在的 version name/cache validation 不一致。
- 新增 `tests/gsat-115-golden.test.mjs` 並納入 `npm test`。validate、V5、GSAT、Batch Importer、Golden、PostgreSQL migration 全部 PASS。
- Browser regression 尚未在本環境完成：repository 預設 Edge 不存在；Playwright Chromium 下載因執行環境回傳 0 MiB 非 zip 而失敗。既有 browser test 未因產品 assertion 失敗，需由 GitHub Actions 或具瀏覽器環境重跑。
- 使用者已於 2026-09-25 明確授權本里程碑 commit、push、部署；提交與 Pages 結果須以 Git/GitHub 實際狀態核對。
- Next：由教師／內容審核者覆核20題分類與平台四層詳解，才可 approve/publish artifact；下一資料批次建議沿用相同 pipeline 處理114學測數學A。不可建立 GSAT 專用題庫或 renderer。

## Current Task
2026-09-20：DONE（內容與測試）— 國文既有150題內容檢查，補強124題詳解、修正語意與用字，完成回歸與相容性比對。未新增科目或真題。

使用者本輪明確要求「國文內容檢查與補強：檢查現有題目、答案與詳解，沒問題就將已完成的交接紀錄 commit、push」。測試已通過，將本次內容修正、審閱報告與交接紀錄一併交付；不用再詢問相同授權。本檔為提交前驗證快照，實際提交／推送／部署結果須以 Git 與 Pages 查核。

### 中斷點與核對依據
- 回顧前一任務「繼續專案工作」（01a0ba04-ebbd-7971-b7a2-f647f4f6cc77）：使用者要求提交／推送前詢問，之後明確回覆「同意」。該輪已成功 commit 及 push `64f2483`，才因額度中斷；不要再次提交同一批 V5 功能。
- 本次開始時本機 HEAD 與過期的 origin/main 均為 `64f2483`，工作目錄乾淨；本機只有舊 AGENTS.md，CODEX_PROGRESS.md 不存在。
- fetch 後確認遠端另有 `384a3a5`（新增交接）與 `f06aa8f`（整理維護規則），差異只有 AGENTS.md、CODEX_PROGRESS.md。已以 fast-forward 同步，沒有建立新提交。
- 已完整閱讀新舊規則、原始交接、CHANGELOG、驗證／架構／發布文件，核對程式 build marker、HTML script query、測試入口與 Git 歷史。
- docs/verification.md 的「待確認 commit / push」及工作目錄清單是上次提交前的歷史快照，不是現在狀態。

## Current Repository State
- Repository: `kenny17go/high-school-review`
- Branch: `main`
- 本輪修改基準／提交前 fetch 確認 HEAD 與 origin/main: `f06aa8f1cf4a30a060c78fbc9ac6c06f37c29e27`
- 基準 Commit: `docs: consolidate project and Codex development rules`
- 本輪交付提交名稱：`V5.0 國文題目詳解補強與交接紀錄`。完整 SHA 請由 `git log -1` 取得，不在提交內容中虛構自身 SHA。
- V5 功能提交: `64f24832c863f833259653eb4a077713060ceccb`，`V5.0 全科目核心架構與國文第一階段`
- `version.json`: V5.0 / build `5.0-content-review-1`
- Status: `unreleased`
- Base: V4.9.7.7
- 科目狀態：math = stable、chinese = phase1、physics = planned
- 前輪 GitHub Pages 已成功部署 f06aa8f；run https://github.com/kenny17go/high-school-review/actions/runs/35451525827 。這不是本輪新版的部署證據。
- 網站 https://kenny17go.github.io/high-school-review/ 。本輪推送後應核對版本為 `5.0-content-review-1`、app marker、HTML cache query 與延遲國文題庫內容；`unreleased` 是原有發布標記，不代表網站離線。
- 提交範圍僅下列8個檔案。正式資料庫、本機設定與學習紀錄沒有變更。

## Completed
- 已建立 V5 全科目共用核心架構。
- 已加入 Subject Registry / adapter 架構，後續新科目應從此接入，不複製整套 app。
- 數學 V4.9.7.7 保持 Frozen Core。
- 國文第一階段已加入：高一／高二、核心15＋平台選編延伸15篇、150題平台原創題，以及題源／能力／弱點等功能。
- 已有 learning catalog/core/storage、subject adapters/registry 等共用模組。
- 已建立測試與發布規則；正式發布前需執行 `npm test`。
- 已建立並維護 `AGENTS.md`。
- 上次已補齊國文歷屆來源／篇目／年級篩選、分類統計、雲端文章關聯、過期回應保護、跨科同 ID 隔離與 localStorage 遷移重試保護；本次測試通過，不重做。
- 已完成推送後 Pages 狀態及線上靜態檔核對。
- 本輪逐題審閱150題：未發現必須更換正確答案索引的問題；修正題幹前提／措辭，補強古文90題、白話20題、詩詞10題及語文4題的詳解。
- 《岳陽樓記》補互文與語意界限；《鴻門宴》限定短句所能支持的推論；區分「鍥」字義與成語義；延期通知先明定日期已確定；統計與閱讀題補足過度推論辨識。
- 保留全部題號、答案索引、科目／年級／技能及45文章／45題組／98文本關聯，已實際比較修改前後資料。
- 新增 `docs/chinese-content-review.md`，逐組列出全部題目覆蓋與外部核對來源；明示 AI 審閱不等於教師審定。

## Modified / Important Files
本輪修改8個檔案：
- `chinese-data.js`：124題詳解及必要題幹／選項文字修正；不重建原題庫，不改 ID 與答案位置。
- `app.js`、`index.html`、`subject-adapters.js`、`version.json`：只同步 build／快取 `5.0-content-review-1`，確保延遲載入的新題庫生效。
- `CHANGELOG.md`：本輪內容補強紀錄。
- `docs/chinese-content-review.md`：完整審閱覆蓋與來源。
- `CODEX_PROGRESS.md`：保留首次交接核對結果，更新本輪狀態與 Next Step。

數學題庫、config.js、fallback-data.js、圖示、localStorage與雲端相容層均未修改。

目前核心檔案包含：
- `index.html`
- `app.js`
- `learning-catalog.js`
- `learning-core.js`
- `learning-storage.js`
- `subject-registry.js`
- `subject-adapters.js`
- `chinese-data.js`
- `classical-texts.js`
- `version.json`
- `CHANGELOG.md`
- `AGENTS.md`

保護檔案與既有資料規則請以 `AGENTS.md`、`DEPLOY.md`、`version.json` 為準。

## Tests
2026-09-20 本輪實際執行結果：
- 階段一（古文90題）`node tests/v5-data.test.cjs`：PASS。
- 階段二（白話／詩詞／語文補強）相同國文資料測試：PASS。
- 修改前後實際載入比對：150題的 ID、答案與 metadata 一致；45文章、45題組、98文本關聯逐項一致；124題詳解有變更。暫存快照位於忽略的 `test-results/chinese-review-before.json`、`chinese-review-after.json`，不提交。
- 完整 `npm test`：PASS，exit 0。含靜態／版本一致性、432 組數學路由與練習／模考、420 題高二及250題高一保護、國文30篇／150題／288範圍、1201筆分頁、審核匯入、localStorage、跨科、390px、雲端隔離 fixture。
- PostgreSQL migration 在本機 PGlite 重跑兩次、RLS 及禁止寫入測試：PASS；沒有對正式資料庫執行 migration 或測試寫入。
- 測試包含瀏覽器 pageerror 檢查與國文高一／高二、詳解、390px 畫面；不等於 iPhone 實機測試。
- `git diff --check`：PASS；僅LF/CRLF提示。提交前 status 僅上述8檔，保護檔案 diff 無變更。
- 前輪線上檔案比對驗證的是 acceptance-3；本輪以 push 後查核結果為準，不沿用舊結果冒充新版驗證。
- 本機 npm 不在 PATH，沿用已存在的臨時 npm 11.6.0。PowerShell 重跑方式：

```powershell
$npmTestRoot = Join-Path $env:TEMP 'high-school-review-npm-11.6.0'
$env:PATH = $npmTestRoot + ';' + $env:PATH
node (Join-Path $npmTestRoot 'node_modules/npm/bin/npm-cli.js') test
```

此路徑是本機暫存工具，未來若不存在需重新檢查工具環境，不把環境問題當成產品測試失敗。

## Remaining
- V5.0 版本檔仍標示 unreleased，但 Pages 已上線；若後續正式整理發布 metadata，需一併核對版本與變更紀錄，不能重做部署來「修復」此文字差異。
- 國文仍為 phase1，後續內容與已驗證來源需持續補充。
- 物理目前為 planned，尚待依 Subject Registry / adapter 架構加入。
- 其他高中科目應依相同共用架構逐步加入，避免建立平行、重複的 app。
- 正式資料庫 migration 不應因 migration 檔存在就視為已套用；需另行確認。
- 完整 staging copy migration 演練、正式登入／同步及 iPhone 實機 PWA 安裝／更新仍未驗證。
- 國文真題及官方課次 mapping 仍待可靠來源；150題已完成本輪 AI 審閱，但仍需教師審校。部分干擾選項偏易、能力分布不均，未將本次補詳解宣稱為完整進階題庫。

## Known Issues / Risks
- 新增科目時最重要風險是破壞數學 Frozen Core、跨科 localStorage/Supabase 紀錄隔離、年級／分流與來源映射。
- 不可清除既有 Supabase 設定、登入、學習進度、錯題與收藏等資料。
- 真題／官方來源必須可追溯；AI 或平台原創題不得標示為官方真題。
- 未釐清著作權的文本不得直接複製全文。

## Next Step
1. 讀 AGENTS.md、本檔；核對 HEAD、工作目錄、遠端與 `version.json`。本輪應可由提交名 `V5.0 國文題目詳解補強與交接紀錄` 找到交付，不以本檔提交前的基準 SHA 當最新 HEAD。
2. 若 commit／push 被中斷，先核對該提交是否已在遠端，避免重複提交；若尚未完成且測試／檔案無新變更，本輪使用者已授權繼續完成 commit／push。
3. 若推送已完成，確認 Pages 最新成功 run 對應該提交，線上 build 為 `5.0-content-review-1`，並比對 chinese-data.js。已有確認結果時不要重做功能。
4. 本輪150題審閱與124題補強已完成。後續建議由教師檢視 `docs/chinese-content-review.md`，或由使用者指定進階干擾選項／能力補強或真題來源的下一批範圍；不自行新增物理或寫入正式資料庫。
5. 新任務依最小增量實作、階段測試、更新本檔。這次 commit／push 授權只適用本輪交付，不延伸為未來所有修改。

## Limit / Handoff Rule
若 Codex 額度即將耗盡：
- 不開始新的大型修改。
- 先完成目前最小可完成單位並測試。
- 不為趕進度跳過測試或做高風險重構。
- 更新本檔，明確留下最後完成點與下一步。
\n## 2026-09-25 GSAT 115 Math A integration\n- 使用者明確授權「更新 GitHub」。\n- 已以 additive module 整合 115 學測數A：20題／100分題型、配分與官方答案結構，新增 `gsat-115-ready-data.js`、`gsat-115-engine.js`、`gsat-115-ui.js`。\n- `index.html` 的 GSAT panel 已加入 `#gsat115Ready`，保留既有 `gsatList` 與 `loadGsatV4967()`。\n- build 更新為 `5.0-gsat-115-1`；沒有修改 Frozen Core practice/mock，也沒有寫入 Supabase。\n- 新增 `tests/gsat-115.test.cjs` 並納入 npm test。\n- Q19/Q20 維持 manual_required；公式密集題題面仍以 CEEC 官方 PDF 為準。\n- Remaining：需以 GitHub Actions / Pages 實際結果驗證完整 npm test 與線上部署；未取得成功結果前不可宣稱完整 regression DONE。\n
## 2026-09-25 GSAT 115 Math A unified bank
- 使用者明確授權「更新 GitHub」。
- 新增 `gsat-115-unified-bank.js`：115數A 20題統一 metadata，包含單元、次要觀念、技能、官方答案/頁碼、平台分層解析與驗證狀態。
- `gsat-115-ui.js` 改讀統一題庫，支援 115 全題依序瀏覽與依單元篩選；逐題展開官方答案及平台「觀念／破題／完整解法／常見錯誤」。
- Q5/Q8/Q10/Q11/Q12 保留 needs_review；Q19/Q20 保留人工評閱。未寫入 Supabase，未改 Frozen Core。
- build: `5.0-gsat-115-2`；新增 unified-bank regression assertions。
- 驗證限制：本輪透過 GitHub connector 修改，未在本機 clone 執行完整 npm test；需以 GitHub Actions/Pages 實際結果確認部署與 regression，不能把未執行測試寫成 PASS。
- Next: 先驗證 Pages；之後 114–111 數A沿用同一 unified schema 批次匯入，不重建另一套題庫。

## 2026-09-25 Unified Question Bank architecture locked
- 使用者明確要求寫入 GitHub，避免後續開發走偏。
- 永久核心：所有題目只存在一個 Question Bank；學測、學校段考／校內考題、平台題只是 source metadata，不得建立來源專用平行題庫或不同 renderer。
- 「學測／學校／年份／段考／單元／弱點」全部是同一題庫的 filter/view。選定一份考卷時依 original question number 顯示全部已收錄題目。
- 所有來源共用完整題面、作答、「我不會／問 ChatGPT／詳解看不懂」、分層詳解、錯題與學習紀錄。
- 整份計分是 session/mode：單元練習逐題回饋；整份模考／整份考卷才交卷後計分。
- 現有 115 數A來源專用 UI 為過渡實作，後續應收斂進共用 Question Bank/renderer，不再擴張獨立 GSAT UI。

## 2026-09-25 Unified Question Bank implementation batch 1
- 使用者明確授權「開始進行更新」。
- 新增 unified-question-bank.js runtime bridge；115數A首批已確認可安全轉成既有單選 renderer 的 Q1/Q2/Q3/Q4/Q6/Q18 直接併入共用題庫流程。
- 「大量題庫」新增來源（全部／學測真題／學校與平台題）及年份 filter；CEEC 題使用既有題目卡、作答、我不會、問 ChatGPT、詳解看不懂、錯題／紀錄流程，不再只依賴獨立 GSAT 卡片。
- app.js 已支援字串 question id，避免 ceec-115-matha-* 與舊數字 id 衝突。
- build 更新為 5.0-unified-bank-1。
- 本批未寫 Supabase；正式資料庫完全未變更。
- 為避免未核對公式／圖形就發布，目前只接入首批單選 Golden Sample；Q5/Q8/Q10/Q11/Q12 等公式／圖形題仍保留 staging/needs_review。多選、選填、非選共用 renderer 尚待下一批擴充。
- 已新增 regression assertions，但本輪透過 GitHub connector 修改，未在本機執行完整 npm test；不得把完整 regression 宣稱為 PASS。
## 2026-09-25 Question Group architecture implemented
- 使用者同意題組方案並要求繼續。
- Question = 最小作答／評分／學習紀錄單位；Question Group = 共用閱讀情境單位，已寫入 AGENTS 永久規則。
- unified-question-bank.js schema 升為 1.1，新增 groups/group()/context()；115數A Q18–20 已建立 ceec-115-matha-g18-20。
- 共用 practice renderer 已能在單題被抽出時自動帶出 group context；同組連續題避免重複完整題幹。
- build 5.0-unified-bank-2；未寫 Supabase。
- regression assertions 已加入 tests/gsat-115.test.cjs；本輪 GitHub connector 無本機工作樹，因此尚未執行完整 npm test / 390px browser regression，狀態仍 IN PROGRESS。

## 2026-09-25 Common mixed-type renderer implemented
- 使用者明確授權「更新 GitHub」。
- LearningCore canonical contract 已擴充 single_choice / multiple_choice / fill_blank / numeric / short_answer / essay，新增 answerKey / answered / equalAnswer / formatAnswer。
- 練習與模考共用 renderer 已支援單選、多選、選填、數值、非選文字；題組 context 繼續共用同一 renderer。
- 模考仍遵守交卷前不顯示答案／詳解；short_answer / essay 不虛構自動正誤，交卷後標示需人工／規準批改。
- LearningStorage 改用共用答案判定；多選順序不影響正確性，選填逐格精確比對。
- staging CEEC runtime 加 sync_disabled；正式 Supabase schema 尚未升級前，不同步這些新題型／字串 ID 到 production。
- build 更新 5.0-unified-bank-3；新增 mixed-type regression fixtures。
- 本批未寫 Supabase。GitHub connector 無本機工作樹，尚未實際執行 npm test / git diff --check / 390px browser regression；在這些驗證完成前狀態仍 IN PROGRESS。
- 下一個資料批次：依官方題面逐題補入115數A多選 Q7–Q12、選填 Q13–Q17、非選 Q19–Q20；公式／圖形題維持 needs_review 直到視覺核對。

## 2026-09-25 Batch exam production pipeline locked
- 使用者明確授權「更新 GitHub」。
- 已把「整份試卷」而非「逐題人工」定為長期題庫生產單位；115 數A是第一份 Golden Sample。
- 固定流程：官方整份試卷/PDF → 自動拆題與題組 → 辨識題型 → 對官方答案 → 自動分類單元/技能 → 批次平台詳解 → 自動檢查 → needs_review → exception review → verified → 一次發布整份試卷。
- Explanation Pipeline 固定四層：考什麼 → 破題關鍵 → 完整步驟 → 常見錯誤；不得逐題手工呼叫 AI 作為長期流程。
- AI／平台產生的分類與詳解即使通過自動檢查仍維持 needs_review；不得冒充官方詳解，人工覆核後才能 verified/published。
- 人工審查以 exception queue 為主，正常題不逐題重做；Importer 需產出 review summary 與異常原因。
- Raw / Staging / Published 分層；Importer 不直接寫 production Supabase。本批只有文件／架構規則更新，沒有 Supabase 寫入、沒有題庫資料改動。
- 115 Golden Sample 端到端穩定後凍結 Unified Question Schema V1，再批次跑 114→111 數A；新科目先以20–50題 Golden Sample 驗證特殊題型後擴大量。

## 2026-09-25 Batch Importer V1 implemented
- 使用者明確授權「更新 GitHub」。
- 新增 `scripts/batch-exam-import.mjs`，把已鎖定的整份試卷流程落成可執行 staging importer；輸入是一整份 exam + groups + questions JSON，輸出統一 staging artifact、review_summary、exception_queue。
- Importer V1 統一 normalize source/year/exam/variant/question number/type/group/unit/skill/explanation metadata；支援 single_choice / multiple_choice / fill_blank / numeric / short_answer / essay。
- 自動 validation 會攔截：缺來源／題號、未知題型、CEEC 非官方網域、110前學測、答案 shape/index 錯誤、缺題組 context；缺單元／skill／四層詳解則進 warning/exception queue。
- 所有自動處理題即使零 warning 仍固定 `classification_status=needs_review`；只有 `approveBatch()` 接到 reviewer + evidence 才能 verified。Blocking error 不可人工強行 approve。
- `publishArtifact()` 只產生已驗證的發布 artifact，不連線、不寫入 Supabase，維持 Raw / Staging / Published 分層。
- 新增 `tests/batch-exam-import.test.mjs`：涵蓋單選、多選、選填、非選題組、exception queue、CEEC provenance blocking、人工 review gate、publish gate。
- `package.json` 新增 `test:batch-import` 並納入完整 npm test。
- 本輪 GitHub connector 無本機工作樹，因此測試程式已加入但尚未實際執行；不得宣稱 PASS。沒有 Supabase 寫入，沒有修改既有題庫或 renderer。
- 下一步：用115數A現有20題 metadata 建第一份 importer fixture/staging artifact；先修正/驗證公式圖形與完整題面 exceptions，再讓整份115數A通過同一 review summary。之後凍結 Unified Question Schema V1，批次跑114→111。
## 2026-09-26 113 國綜年度接入（已推送並部署）

### 已完成
- 依官方試卷、選擇題答案及非選評分文件整理113國綜36題、100分：單選26、多選7、非選3，10組共享情境。36題完整題號、配分、答案均由獨立manifest比對；Q32、33、36依官方滿分參考作答標註要點與評分連結。
- 沿用共用題庫、renderer、練習與模考，現代文章只呈現摘要與官方PDF指定頁，不複製全文。33道選擇題含逐選項分析；所有平台詳解仍為`draft_review_required`，分類`needs_review`、`sync_disabled`。沒有存取正式Supabase資料。
- Raw／Staging校驗無錯誤、無缺題，8題有視覺複核旗標（6–8、15、21–22、29、33）；8組含現代文本題組列題組級外部情境及權利複核。
- 版本與快取標記`5.0-batch-chinese-113-1`，加年度Golden、跨年度208題與瀏覽器流程斷言。

### 測試與後續
- `npm ci`後`npm test`通過validate、113國綜Golden、既有數A／國綜年度、Explanation V2與migration測試；最後browser階段因缺少系統Edge失敗。嘗試安裝Playwright Chromium時下載到損壞的0 MiB封包，環境仍無可用瀏覽器，待能取得二進位的環境執行互動測試。
- 圖像、表格或特殊版面的8題仍待人工對照官方PDF；平台自製詳解尚需人工審閱。使用者已授權commit、push與部署；因本機HTTPS無GitHub憑證，經已連接GitHub工具以同一tree推送main提交`01a68f8`。Pages build/deployment run `36250069934`為success；線上`version.json`為`5.0-batch-chinese-113-1`，首頁載入113腳本，113題庫腳本與共用runtime線上SHA256均與本機一致。
## 2026-09-27 112 國綜年度接入（已推送並部署）

### Current Task / Completed
- 從main `8829aa6`核對112國綜尚未接入，依大考中心官方試卷、選擇題參考答案、非選評分原則與試題／答案反映意見回覆，建立37題／100分、10組題組（單選27、多選7、非選3）。題號1–37及答案37/37與獨立manifest一致。第33、35、37題按官方各6分滿分參考整理。
- 延用共用Question Bank、renderer、練習與模考，現代文章只保留摘要與官方PDF指定頁；34題選擇題附逐選項解析。分類`needs_review`、平台詳解`draft_review_required`、runtime `sync_disabled`，不寫入正式Supabase。
- 第22、24、25、26、27、28、30、32題的官方反映意見回覆已核對，公告答案維持不變並連結回覆PDF；第4、10–12、35、37題有表格／圖形／特殊版面視覺複核旗標。8組現代文章題組列題組級rights／external context複核。
- Raw／Staging共37題無缺題、validation error 0、逐題exception 14（異議8題及視覺6題）、題組exception 8。版本與快取`5.0-batch-chinese-112-1`，年度與跨年度245題檢查已接入。

### Modified / Important Files
- `gsat-112-chinese-unified-bank.js`、`scripts/build-gsat-112-chinese-golden.mjs`、`data/raw/ceec-112-chinese.json`、`data/staging/ceec-112-chinese.batch-import-v1.json`、`tests/gsat-112-chinese-golden.test.mjs`。
- `unified-question-bank.js`、`index.html`、`app.js`、`subject-adapters.js`、`version.json`、`package.json`、`scripts/validate.mjs`、`tests/browser.test.cjs`、`docs/architecture.md`、`CHANGELOG.md`。

### Tests / Remaining / Known Issues / Next Step
- `npm ci`後`npm test`通過validate、數A與112–115國綜Golden及V2、migration；最後browser階段缺少系統Edge而無法啟動。`git diff --check`通過；待可取得Playwright瀏覽器時驗證整卷互動與390px排版。
- 圖像／表格等6題及8組現代文本情境、全題平台自製詳解仍待人工複核；保留官方異議8題的說明。使用者已授權提交與部署；GitHub main 功能提交 `ef34ba6`，Pages run `36285032684` 成功。線上 `version.json` 為 `5.0-batch-chinese-112-1`，首頁、112 國綜腳本及共用題庫腳本的 SHA256 均與本機一致。後續視需求接續111國綜。

## 2026-09-27 111 國綜年度接入（已推送並部署）

### Current Task / Completed
- main `c425478` 起始工作樹乾淨，確認111國綜尚未接入。依大考中心111正式試卷、選擇題答案、非選評分原則及試題／答案異議回覆，新增37題／100分、9組題組：單選27、多選7、非選3。第34、35、36題皆6分；另第33、37題單選各2分。答案37/37與獨立manifest比對。
- 34題選擇題均附逐選項說明；非選題有官方滿分參考要點、配分及限字。沿用既有共用題庫與官方PDF原頁連結，不複製現代文章全文，不改已完成年度或正式Supabase。
- 第3、19、23、27、34、37題已查官方異議回覆，特別說明第27題假日仍受每日30分鐘限制、第34題「弟子操作多日」不能代替師父對耐勞苦的肯定。全部平台詳解維持`draft_review_required`，分類`needs_review`，前端同步關閉。
- 第4、11、20–25、34、37題有視覺複核旗標，連同異議共13題進exception；3組含現代文本列group rights／external context queue。Raw／Staging 37題無缺號，validation error 0，尚未人工審核完成。

### Modified / Important Files
- `gsat-111-chinese-unified-bank.js`、`scripts/build-gsat-111-chinese-golden.mjs`、`data/raw/ceec-111-chinese.json`、`data/staging/ceec-111-chinese.batch-import-v1.json`、`tests/gsat-111-chinese-golden.test.mjs`。
- `unified-question-bank.js`、`index.html`、`app.js`、`subject-adapters.js`、`version.json`、`package.json`、`scripts/validate.mjs`、`tests/browser.test.cjs`、`docs/architecture.md`、`CHANGELOG.md`。

### Tests / Remaining / Known Issues / Next Step
- 111國綜Golden與validate通過；完整`npm test`的靜態校驗、數A與111–115國綜Golden、Explanation V2及migration皆通過，browser階段因環境缺少系統Edge執行檔而無法啟動，故尚未完成互動與390px排版驗證。已目視核對官方原卷印刷第5及第9頁，其餘圖表／直排、第34題填表及第37題新聞版面仍待人工逐頁核對；現代文本權利與全部平台詳解也維持待審。
- 使用者授權commit、push、部署；GitHub Pages run `36288713506`（commit `c6abceb339e955ed50594cf5fabf48b5b331175b`）build及deploy皆成功。線上`version.json`已回報`5.0-batch-chinese-111-1`。完整`npm test`的browser階段仍受環境缺少Edge限制；不主張全部詳解已人工審核。
