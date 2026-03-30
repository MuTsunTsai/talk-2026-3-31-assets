# Teamflow - Vue 2 專案概覽

Teamflow 是一個基於 Vue 2 和 TypeScript 構建的全面專案管理與協作平台。它採用模組化架構、標準化 UI 元件以及整合的狀態管理，確保代碼庫的可擴展性與可維護性。

## 🛠 技術棧

- **框架：** Vue 2.6.14 (TypeScript)
- **狀態管理：** Vuex 3.6.2 (模組化設計)
- **路由：** Vue Router 3.5.4
- **樣式：** Sass (SCSS)，並在 `vue.config.js` 中設定全域變數與 mixins 自動注入
- **HTTP 客戶端：** Axios 0.21.4
- **元件風格：** 使用 `vue-class-component` 與 `vue-property-decorator` 的類別式元件
- **代碼檢查：** 支援 TypeScript 的 ESLint

## 📂 專案結構

- `src/main.ts`: 應用程式進入點。
- `src/App.vue`: 根元件。
- `src/assets/styles/`: 全域樣式、變數與 mixins。
- `src/components/common/`: 標準化的全域 UI 元件（以 `Base` 為前綴）。
- `src/components/layout/`: 佈局相關元件（頁首、側邊欄等）。
- `src/directives/`: 自定義 Vue 指令（例如：`click-outside`、`tooltip`）。
- `src/filters/`: 全域 Vue 過濾器（例如：`date`、`text`）。
- `src/mixins/`: 共享的元件邏輯（例如：`FormValidationMixin`、`ModalMixin`）。
- `src/plugins/`: 自定義外掛（例如：`toast`、`confirm-dialog`）。
- `src/router/`: 路由定義與導航守衛。
- `src/services/`: 依功能模組劃分的 API 服務邏輯。
- `src/store/`: Vuex 根 Store 及功能模組（`auth`、`projects`、`tasks` 等）。
- `src/types/`: 共享的 TypeScript 模型與列舉 (Enums)。
- `src/utils/`: 輔助函式與常數。
- `src/views/`: 主要頁面元件。

## 🚀 關鍵指令

- `npm run serve`: 啟動開發伺服器（預設：http://localhost:8080）。
- `npm run build`: 構建生產環境成品。
- `npm run lint`: 檢查並修復程式碼格式。

## 📋 開發規範

### 元件開發
- **類別式語法：** 使用 `vue-property-decorator` 定義元件。
- **命名規範：**
  - 元件檔案名稱：`PascalCase.vue`（例如：`ProjectCard.vue`）。
  - 基礎元件：以 `Base` 為前綴（例如：`BaseButton.vue`）。
  - 模板使用：組件標籤使用 `kebab-case`（例如：`<base-button>`）。
- **樣式：** 使用 `<style lang="scss" scoped>`。全域變數與 mixins 已透過 `vue.config.js` 自動注入。

### 狀態管理
- 所有狀態變更必須透過 Vuex mutations 執行。
- 使用非同步 actions 處理 API 請求或複雜邏輯。
- 依領域模組化 Store（例如：`store/modules/projects.ts`）。

### TypeScript 使用
- 嚴格定義 Props、Data 以及函式回傳值的型別。
- 使用 `src/types/` 中的介面 (Interfaces) 與列舉 (Enums) 以確保資料一致性。

### API 通訊
- 將 API 邏輯集中在 `src/services/`，並使用 `src/services/api.ts` 中的 Axios 實例。
- 在 Actions/Services 中使用 `try/catch` 區塊並優雅地處理錯誤。

## ⚙️ 設定檔

- `vue.config.js`: Vue CLI 設定，包含 Sass 自動注入。
- `tsconfig.json`: TypeScript 編譯器設定。
- `.eslintrc.js`: ESLint 規則與設定。
- `babel.config.js`: Babel 轉譯預設設定。
