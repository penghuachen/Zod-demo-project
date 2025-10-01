<script setup lang="ts">
import { ref } from 'vue';
import { UserSchema, type User } from '../schemas/userSchema';
import * as z from 'zod';

const formData = ref<User>({
  name: '',
  password: '',
  age: null
});

const errors = ref<Record<string, string>>({});

const successMessage = ref('');

function validateForm<T>(data: unknown, schema: z.ZodSchema<T>) {
  const result = schema.safeParse(data);

  if (result.success) {
    return {
      success: true as const,
      data: result.data
    };
  }

  const fieldErrors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const fieldName = issue.path[0] as string;
    fieldErrors[fieldName] = issue.message;
  });

  return {
    success: false as const,
    error: result.error,
    fieldErrors
  };
}

const validationResult = ref<ReturnType<typeof validateForm<User>> | null>(null);

// 錯誤處理 (handling errors) - 使用 safeParse 方式
const handleSubmit = () => {
  // 清空之前的錯誤和成功訊息
  errors.value = {};
  successMessage.value = '';
  validationResult.value = null;

  // 準備要驗證的資料
  const user = {
    name: formData.value.name,
    password: formData.value.password,
    age: formData.value.age
  };

  // 使用驗證函數
  const validation = validateForm(user, UserSchema);
  validationResult.value = validation;

  if (validation.success) {
    successMessage.value = '使用者建立成功！';

    formData.value = {
      name: '',
      password: '',
      age: null
    };
  } else {
    errors.value = validation.fieldErrors;
  }
};



</script>
<template>
  <div>
    <h1>使用者建立表單驗證：使用 Zod v4</h1>
    <div class="container">
      <div class="content-wrapper">
        <div class="form-card">
          <h2>建立帳號</h2>

          <form @submit.prevent="handleSubmit">
            <!-- 使用者姓名 -->
            <div class="form-group">
              <input id="name" v-model="formData.name" type="text" placeholder="姓名" :class="{ error: errors.name }" />
              <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
            </div>

            <!-- 密碼 -->
            <div class="form-group">
              <input id="password" v-model="formData.password" type="password" placeholder="密碼（至少 8 碼）"
                :class="{ error: errors.password }" />
              <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
            </div>

            <!-- 年齡 -->
            <div class="form-group">
              <input id="age" v-model.number="formData.age" type="number" placeholder="年齡（選填）"
                :class="{ error: errors.age }" />
              <span v-if="errors.age" class="error-message">{{ errors.age }}</span>
            </div>

            <button type="submit" class="submit-btn">建立帳號</button>
          </form>

          <!-- 成功訊息 -->
          <div v-if="successMessage" class="success-message">
            {{ successMessage }}
          </div>
        </div>

        <!-- 右側驗證結果區塊 -->
        <Transition name="fade">
          <div v-if="validationResult" class="result-panel">
            <!-- 驗證成功 -->
            <template v-if="validationResult.success">
              <h2 class="success-title">✓ 驗證成功</h2>

              <div class="error-section">
                <h3>回傳資料</h3>
                <pre class="json-block success-block">{{ JSON.stringify(validationResult.data, null, 2) }}</pre>
              </div>
            </template>

            <!-- 驗證失敗 -->
            <template v-else>
              <h2 class="error-title">✗ 驗證失敗</h2>

              <div class="error-section">
                <h3>Error Name</h3>
                <code class="code-block">{{ validationResult.error.name }}</code>
              </div>

              <div class="error-section">
                <h3>Issues ({{ validationResult.error.issues.length }})</h3>
                <div v-for="(issue, index) in validationResult.error.issues" :key="index" class="issue-item">
                  <div class="issue-header">Issue #{{ index + 1 }}</div>
                  <div class="issue-content">
                    <div class="issue-field">
                      <span class="field-label">code:</span>
                      <code>{{ issue.code }}</code>
                    </div>
                    <div class="issue-field">
                      <span class="field-label">path:</span>
                      <code>{{ JSON.stringify(issue.path) }}</code>
                    </div>
                    <div class="issue-field">
                      <span class="field-label">message:</span>
                      <code>{{ issue.message }}</code>
                    </div>
                  </div>
                </div>
              </div>

              <div class="error-section">
                <h3>完整 JSON</h3>
                <pre class="json-block">{{ JSON.stringify(validationResult.error, null, 2) }}</pre>
              </div>
            </template>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.content-wrapper {
  display: flex;
  gap: 2rem;
  width: 100%;
  max-width: 1000px;
  align-items: flex-start;
  justify-content: center;
}

.form-card {
  flex: 0 0 300px;
  width: 100%;
  background: rgba(40, 40, 40, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem 2.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

h1,
h2 {
  color: #ffffff;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: center;
}

.form-group {
  margin-bottom: 1.25rem;
}

input {
  width: 100%;
  padding: 1rem 1.25rem;
  background: rgba(60, 60, 60, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  font-size: 1rem;
  color: #ffffff;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

input:focus {
  outline: none;
  background: rgba(70, 70, 70, 0.7);
  border-color: rgba(255, 255, 255, 0.3);
}

input.error {
  border-color: #ff6b6b;
  background: rgba(255, 107, 107, 0.1);
}

.error-message {
  display: block;
  color: #ff6b6b;
  font-size: 0.875rem;
  margin-top: 0.5rem;
  margin-left: 0.25rem;
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  background: #ffffff;
  color: #000000;
  border: none;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.submit-btn:hover {
  background: #f0f0f0;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
}

.submit-btn:active {
  transform: translateY(0);
}

.success-message {
  margin-top: 1.5rem;
  padding: 1rem;
  background: rgba(72, 187, 120, 0.2);
  color: #9ae6b4;
  border: 1px solid rgba(72, 187, 120, 0.3);
  border-radius: 12px;
  text-align: center;
  font-weight: 500;
}

/* 右側驗證結果 Panel */
.result-panel {
  flex: 1;
  background: rgba(40, 40, 40, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  max-height: 80vh;
  overflow-y: auto;
}

.success-title {
  color: #48bb78;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid rgba(72, 187, 120, 0.3);
  padding-bottom: 0.5rem;
}

.error-title {
  color: #ff6b6b;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid rgba(255, 107, 107, 0.3);
  padding-bottom: 0.5rem;
}

.result-panel h3 {
  color: #ffffff;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.success-block {
  background: rgba(72, 187, 120, 0.1) !important;
  color: #9ae6b4 !important;
  border-color: rgba(72, 187, 120, 0.3) !important;
}

.error-section {
  margin-bottom: 1.5rem;
}

.code-block {
  display: block;
  background: rgba(60, 60, 60, 0.6);
  color: #fbbf24;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.issue-item {
  background: rgba(60, 60, 60, 0.4);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.issue-header {
  color: #a78bfa;
  font-weight: 600;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
}

.issue-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.issue-field {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.field-label {
  color: #9ca3af;
  font-size: 0.875rem;
  min-width: 70px;
  font-weight: 500;
}

.issue-field code {
  background: rgba(80, 80, 80, 0.6);
  color: #60a5fa;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  flex: 1;
}

.json-block {
  background: rgba(20, 20, 20, 0.8);
  color: #a5d6a7;
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, 0.1);
  line-height: 1.5;
}

/* Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* 手機版 Fade Transition - 由上而下 */
@media (max-width: 1024px) {
  .fade-enter-from {
    transform: translateY(-20px);
  }

  .fade-leave-to {
    transform: translateY(-20px);
  }
}

@media (max-width: 1024px) {
  .container {
    align-items: flex-start;
    padding: 1rem;
  }

  .content-wrapper {
    flex-direction: column;
    align-items: center;
  }

  .form-card {
    flex: none;
    width: 300px;
  }

  .result-panel {
    flex: none;
    width: 100%;
    width: 300px;
    max-height: 500px;
  }
}

</style>
