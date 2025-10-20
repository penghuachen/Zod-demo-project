# Zod v4 表單驗證示範 Demo

這是一個使用 Vue 3 + TypeScript + Zod v4 的表單驗證示範專案，記錄如何使用 Zod 進行表單驗證的各項測試。

## 使用技術

- **框架**: Vue 3.5.21
- **語言**: TypeScript 5.8.3
- **驗證**: Zod 4.1.11
- **建構工具**: Vite 7.1.7
- **開發工具**: vue-tsc 3.0.7

## 專案結構

```
frontend/
├── src/
│   ├── components/
│   │   └── UserRegistrationForm.vue  # 使用者註冊表單組件
│   ├── schemas/
│   │   └── userSchema.ts             # Zod 驗證 Schema 定義
│   ├── App.vue                       # 根組件
│   ├── main.ts                       # 應用入口
│   └── style.css                     # 全局樣式
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 功能特色

### 1. 視覺化驗證結果
- 即時顯示驗證錯誤訊息
- 欄位層級的錯誤提示
- 驗證成功後顯示成功訊息
- 驗證失敗時顯示完整的錯誤資訊

### 2. 響應式設計
- 桌機、手機皆可使用

## 參考資源
- [Zod 官方文件](https://zod.dev/)

## 授權

MIT
