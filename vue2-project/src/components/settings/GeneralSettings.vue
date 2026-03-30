<template>
	<div class="general-settings">
		<h2 class="general-settings__title">一般設定</h2>
		<form class="general-settings__form" @submit.prevent="handleSave">
			<!-- 工作空間名稱 -->
			<div class="general-settings__field">
				<label class="general-settings__label" for="workspace-name">
					工作空間名稱
				</label>
				<input
					id="workspace-name"
					v-model="form.name"
					type="text"
					class="general-settings__input"
					:class="{ 'general-settings__input--error': hasError('name') }"
					placeholder="輸入工作空間名稱"
					@blur="validateRequired('name', form.name)"
				/>
				<span v-if="hasError('name')" class="general-settings__error">
					{{ getError('name') }}
				</span>
			</div>
			<!-- 描述 -->
			<div class="general-settings__field">
				<label class="general-settings__label" for="workspace-desc">
					描述
				</label>
				<textarea
					id="workspace-desc"
					v-model="form.description"
					class="general-settings__textarea"
					placeholder="簡短描述此工作空間的用途"
					rows="3"
				></textarea>
			</div>
			<!-- 時區 -->
			<div class="general-settings__field">
				<label class="general-settings__label" for="timezone">
					時區
				</label>
				<select
					id="timezone"
					v-model="form.timezone"
					class="general-settings__select"
				>
					<option value="Asia/Taipei">亞洲/台北 (UTC+8)</option>
					<option value="Asia/Tokyo">亞洲/東京 (UTC+9)</option>
					<option value="America/New_York">美東 (UTC-5)</option>
					<option value="America/Los_Angeles">美西 (UTC-8)</option>
					<option value="Europe/London">倫敦 (UTC+0)</option>
					<option value="Europe/Berlin">柏林 (UTC+1)</option>
				</select>
			</div>
			<!-- 語言 -->
			<div class="general-settings__field">
				<label class="general-settings__label" for="language">
					語言
				</label>
				<select
					id="language"
					v-model="form.language"
					class="general-settings__select"
				>
					<option value="zh-TW">正體中文</option>
					<option value="zh-CN">簡體中文</option>
					<option value="en">English</option>
					<option value="ja">日本語</option>
				</select>
			</div>
			<!-- 儲存按鈕 -->
			<div class="general-settings__actions">
				<button
					type="submit"
					class="general-settings__save-btn"
					:disabled="isSubmitting"
				>
					{{ isSubmitting ? "儲存中..." : "儲存設定" }}
				</button>
			</div>
		</form>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import FormValidationMixin from "@/mixins/FormValidationMixin";

	// 表單資料介面
	interface GeneralForm {
		name: string;
		description: string;
		timezone: string;
		language: string;
	}

	/**
	 * 一般設定元件
	 * 使用 FormValidationMixin 進行表單驗證
	 */
	@Component
	export default class GeneralSettings extends Mixins(FormValidationMixin) {
		// 表單資料
		form: GeneralForm = {
			name: "TeamFlow 工作空間",
			description: "我們團隊的專案管理平台",
			timezone: "Asia/Taipei",
			language: "zh-TW",
		};

		/**
		 * 驗證整個表單
		 * @returns 是否通過所有驗證
		 */
		validateForm(): boolean {
			this.clearErrors();
			let valid = true;
			if (!this.validateRequired("name", this.form.name)) {
				valid = false;
			}
			if (!this.validateMinLength("name", this.form.name, 2)) {
				valid = false;
			}
			return valid;
		}

		/**
		 * 處理儲存
		 */
		async handleSave(): Promise<void> {
			if (!this.validateForm()) return;
			this.isSubmitting = true;
			try {
				// 模擬 API 請求
				await new Promise(resolve => setTimeout(resolve, 800));
				this.$emit("saved", this.form);
			} finally {
				this.isSubmitting = false;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.general-settings {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 24px;
		border: 1px solid #e2e8f0;

		&__title {
			margin: 0 0 24px 0;
			font-size: 20px;
			color: #1e293b;
			font-weight: 700;
		}

		&__form {
			display: flex;
			flex-direction: column;
			gap: 20px;
			max-width: 480px;
		}

		&__field {
			display: flex;
			flex-direction: column;
			gap: 6px;
		}

		&__label {
			font-size: 14px;
			font-weight: 500;
			color: #334155;
		}

		&__input,
		&__textarea,
		&__select {
			padding: 10px 12px;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			font-size: 14px;
			font-family: inherit;
			color: #334155;
			outline: none;
			transition: border-color 0.15s ease;

			&:focus {
				border-color: #3b82f6;
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
			}
		}

		&__input--error {
			border-color: #ef4444;

			&:focus {
				box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
			}
		}

		&__textarea {
			resize: vertical;
		}

		&__error {
			font-size: 13px;
			color: #ef4444;
		}

		&__actions {
			padding-top: 8px;
		}

		&__save-btn {
			padding: 10px 24px;
			background-color: #3b82f6;
			color: #fff;
			border: none;
			border-radius: 6px;
			font-size: 14px;
			font-weight: 500;
			cursor: pointer;
			transition: background-color 0.15s ease;
			font-family: inherit;

			&:hover:not(:disabled) {
				background-color: #2563eb;
			}

			&:disabled {
				opacity: 0.6;
				cursor: not-allowed;
			}
		}
	}
</style>
