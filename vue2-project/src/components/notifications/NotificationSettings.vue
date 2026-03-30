<template>
	<div class="notification-settings">
		<h3 class="notification-settings__title">通知設定</h3>
		<p class="notification-settings__description">
			選擇要接收的通知類型，您可以隨時調整這些偏好設定。
		</p>

		<!-- 通知類型設定區塊 -->
		<div class="notification-settings__section">
			<h4 class="notification-settings__section-title">通知類型</h4>

			<!-- 各類型切換開關 -->
			<div
				v-for="category in notificationCategories"
				:key="category.key"
				class="notification-settings__item"
			>
				<div class="notification-settings__item-info">
					<span class="notification-settings__item-label">{{ category.label }}</span>
					<span class="notification-settings__item-desc">{{ category.description }}</span>
				</div>
				<label class="notification-settings__toggle">
					<input
						type="checkbox"
						:checked="prefs[category.key]"
						class="notification-settings__toggle-input"
						@change="handleToggle(category.key, $event)"
					/>
					<span class="notification-settings__toggle-slider"></span>
				</label>
			</div>
		</div>

		<!-- 通知管道設定區塊 -->
		<div class="notification-settings__section">
			<h4 class="notification-settings__section-title">通知管道</h4>

			<div class="notification-settings__item">
				<div class="notification-settings__item-info">
					<span class="notification-settings__item-label">電子郵件通知</span>
					<span class="notification-settings__item-desc">透過電子郵件接收通知</span>
				</div>
				<label class="notification-settings__toggle">
					<input
						type="checkbox"
						:checked="prefs.emailNotifications"
						class="notification-settings__toggle-input"
						@change="handleToggle('emailNotifications', $event)"
					/>
					<span class="notification-settings__toggle-slider"></span>
				</label>
			</div>

			<div class="notification-settings__item">
				<div class="notification-settings__item-info">
					<span class="notification-settings__item-label">推播通知</span>
					<span class="notification-settings__item-desc">透過瀏覽器推播接收通知</span>
				</div>
				<label class="notification-settings__toggle">
					<input
						type="checkbox"
						:checked="prefs.pushNotifications"
						class="notification-settings__toggle-input"
						@change="handleToggle('pushNotifications', $event)"
					/>
					<span class="notification-settings__toggle-slider"></span>
				</label>
			</div>
		</div>

		<!-- 儲存按鈕 -->
		<div class="notification-settings__actions">
			<button
				class="notification-settings__save-btn"
				:disabled="isSubmitting"
				@click="handleSave"
			>
				{{ isSubmitting ? "儲存中..." : "儲存設定" }}
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import { NotificationSettings as NotificationPrefs } from "@/types/models";
	import FormValidationMixin from "@/mixins/FormValidationMixin";

	// 通知類型定義
	interface NotificationCategory {
		key: keyof NotificationPrefs;
		label: string;
		description: string;
	}

	/**
	 * 通知設定元件
	 * 混入 FormValidationMixin 管理提交狀態
	 * 使用 this.$set 進行動態屬性更新（Vue 2 反應式特性限制）
	 */
	@Component
	export default class NotificationSettingsComponent extends Mixins(FormValidationMixin) {
		// 通知偏好設定
		prefs: NotificationPrefs = {
			taskAssigned: true,
			taskCompleted: true,
			commentAdded: true,
			projectInvite: true,
			deadlineApproaching: true,
			mentionedInComment: true,
			emailNotifications: true,
			pushNotifications: true,
		};

		// 通知類型分類列表
		readonly notificationCategories: NotificationCategory[] = [
			{
				key: "taskAssigned",
				label: "任務指派",
				description: "當有任務被指派給您時",
			},
			{
				key: "taskCompleted",
				label: "任務完成",
				description: "當您參與的任務被標記為完成時",
			},
			{
				key: "commentAdded",
				label: "新增留言",
				description: "當有人在您的任務中留言時",
			},
			{
				key: "projectInvite",
				label: "專案邀請",
				description: "當您被邀請加入專案時",
			},
			{
				key: "deadlineApproaching",
				label: "截止日期提醒",
				description: "當任務的截止日期即將到來時",
			},
			{
				key: "mentionedInComment",
				label: "留言中被提及",
				description: "當有人在留言中提到您時",
			},
		];

		/**
		 * 處理切換開關變更
		 * 使用 this.$set 確保 Vue 2 的反應式系統能偵測到動態屬性變更
		 */
		handleToggle(category: keyof NotificationPrefs, event: Event): void {
			const target = event.target as HTMLInputElement;
			const enabled = target.checked;
			this.$set(this.prefs, category, enabled);
		}

		/**
		 * 儲存通知偏好設定至 Vuex
		 */
		async handleSave(): Promise<void> {
			this.isSubmitting = true;
			try {
				await this.$store.dispatch("notifications/updateSettings", this.prefs);
			} catch (error) {
				this.setError("save", "儲存失敗，請稍後再試");
			} finally {
				this.isSubmitting = false;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.notification-settings {
		padding: 24px;
		max-width: 600px;
		background: var(--color-surface);
		border: 1px solid #ebeef5;
		border-radius: 12px;

		// 標題
		&__title {
			font-size: 18px;
			font-weight: 600;
			color: #1e293b;
			margin: 0 0 6px;
		}

		// 說明
		&__description {
			font-size: 14px;
			color: #64748b;
			margin: 0 0 24px;
			line-height: 1.5;
		}

		// 設定區塊
		&__section {
			margin-bottom: 24px;

			&:last-of-type {
				margin-bottom: 28px;
			}
		}

		// 區塊標題
		&__section-title {
			font-size: 15px;
			font-weight: 600;
			color: #334155;
			margin: 0 0 12px;
			padding-bottom: 8px;
			border-bottom: 1px solid #f1f5f9;
		}

		// 設定項目
		&__item {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 12px 0;

			&:not(:last-child) {
				border-bottom: 1px solid #f8fafc;
			}
		}

		// 項目資訊
		&__item-info {
			display: flex;
			flex-direction: column;
			gap: 2px;
		}

		// 項目標籤
		&__item-label {
			font-size: 14px;
			font-weight: 500;
			color: #1e293b;
		}

		// 項目描述
		&__item-desc {
			font-size: 12px;
			color: #94a3b8;
		}

		// 切換開關
		&__toggle {
			position: relative;
			display: inline-flex;
			width: 44px;
			height: 24px;
			cursor: pointer;
			flex-shrink: 0;
		}

		// 隱藏原生 checkbox
		&__toggle-input {
			opacity: 0;
			width: 0;
			height: 0;
			position: absolute;

			&:checked + .notification-settings__toggle-slider {
				background-color: #3b82f6;

				&::before {
					transform: translateX(20px);
				}
			}

			&:focus-visible + .notification-settings__toggle-slider {
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.35);
			}
		}

		// 滑桿
		&__toggle-slider {
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background-color: #cbd5e1;
			border-radius: 12px;
			transition: all 0.25s ease;

			&::before {
				content: "";
				position: absolute;
				height: 18px;
				width: 18px;
				left: 3px;
				bottom: 3px;
				background-color: #fff;
				border-radius: 50%;
				transition: transform 0.25s ease;
			}
		}

		// 操作按鈕
		&__actions {
			display: flex;
			justify-content: flex-end;
		}

		// 儲存按鈕
		&__save-btn {
			padding: 10px 24px;
			font-size: 14px;
			font-weight: 500;
			color: #fff;
			background: #3b82f6;
			border: none;
			border-radius: 6px;
			cursor: pointer;
			transition: background-color 0.2s ease;
			font-family: inherit;

			&:hover:not(:disabled) {
				background: #2563eb;
			}

			&:disabled {
				opacity: 0.55;
				cursor: not-allowed;
			}
		}
	}
</style>
