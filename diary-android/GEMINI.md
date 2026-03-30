# 專案概觀：簡單日記 (Simple Diary)

「簡單日記」是一款使用 Kotlin 開發的現代化 Android 應用程式。本專案採用 MVVM 架構與 Repository 模式，確保程式碼權責分離且易於維護。應用程式提供直覺的使用者介面，支援富文本（Rich-text）編輯功能，方便使用者建立與管理日記。

## 核心技術棧

- **開發語言：** Kotlin
- **架構模式：** MVVM (Model-View-ViewModel) 結合 Repository 模式。
- **建置系統：** Gradle (Kotlin DSL)
- **UI 框架：** 
    - **ViewBinding：** 用於安全且高效的佈局元件存取。
    - **Fragments & Navigation Component：** 導覽組件，用於管理畫面切換與深度連結（Deep linking）。
    - **Material Design：** 打造符合現代美學且一致的介面設計。
    - **richeditor-android：** 提供日記的富文本編輯功能。
- **資料庫：** Room (SQLite) 用於本地資料持久化。
- **並行處理：** Kotlin Coroutines 處理非同步資料操作。
- **開發工具：** KSP (Kotlin Symbol Processing) 用於 Room 註解處理。

## 專案架構

- **`data`：** 包含 Room 實體 (`DiaryEntry`)、資料存取物件 (`DiaryDao`)、資料庫定義 (`DiaryDatabase`) 以及 `DiaryRepository`。Repository 封裝了底層資料來源，供應用程式其他部分使用。
- **`ui`：** 依功能模組分類：
    - `list`：包含 `DiaryListFragment`、`DiaryListViewModel` 及 `DiaryEntryAdapter`，負責顯示日記列表。
    - `edit`：包含 `DiaryEditFragment`、`DiaryEditViewModel` 及 `ImagePickerBottomSheet`，負責日記的撰寫與編輯。
- **`util`：** 工具類別，如 `DateFormatter`（日期格式化）、`ImageStorageHelper`（圖片儲存輔助）及 `ShareHelper`（分享功能）。

## 建置與執行

### 常用指令

- **建置專案：**
  ```powershell
  ./gradlew assembleDebug
  ```
- **執行本地測試：**
  ```powershell
  ./gradlew test
  ```
- **執行儀器化測試 (Instrumented Tests)：**
  ```powershell
  ./gradlew connectedAndroidTest
  ```
- **Lint 檢查：**
  ```powershell
  ./gradlew lint
  ```
- **清理專案：**
  ```powershell
  ./gradlew clean
  ```

## 開發規範

- **ViewBinding：** 嚴禁使用 `findViewById`，請統一使用 ViewBinding。
- **導覽機制：** 所有的畫面轉換必須透過 Navigation Component 處理，並使用 `nav_graph.xml` 中定義的 SafeArgs 或 Bundle 傳遞參數。
- **Repository 模式：** ViewModel 僅能透過 `DiaryRepository` 存取資料，嚴禁直接呼叫 `DiaryDao`。
- **非同步任務：** 在 ViewModel 中請使用 `viewModelScope`，在 Fragment 中則使用 `lifecycleScope` 來管理協程 (Coroutine)。
- **介面設計：** 應遵循 Material Design 組件規範與佈景主題。
- **程式碼風格：** 遵循標準 Kotlin 編碼慣例與慣用法。
