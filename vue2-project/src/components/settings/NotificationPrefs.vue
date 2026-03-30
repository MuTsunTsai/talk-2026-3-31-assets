<template>
	<div class="notification-prefs">
		<h2 class="notification-prefs__title">通知設定</h2>
		<p class="notification-prefs__desc">
			設定您希望如何接收各類通知
		</p>

		<!-- 通知管道 -->
		<section class="notification-prefs__section">
			<h3 class="notification-prefs__section-title">通知管道</h3>
			<div class="notification-prefs__channel-list">
				<div
					v-for="channel in channels"
					:key="channel.key"
					class="notification-prefs__toggle-row"
				>
					<div class="notification-prefs__toggle-info">
						<span class="notification-prefs__toggle-label">{{ channel.label }}</span>
						<span class="notification-prefs__toggle-desc">{{ channel.description }}</span>
					</div>
					<label class="notification-prefs__switch">
						<input
							type="checkbox"
							:checked="channelSettings[channel.key]"
							@change="toggleChannel(channel.key)"
						/>
						<span class="notification-prefs__switch-slider"></span>
					</label>
				</div>
			</div>
		</section>

		<!-- 分類通知 -->
		<section class="notification-prefs__section">
			<h3 class="notification-prefs__section-title">通知類別</h3>
			<div class="notification-prefs__category-list">
				<div
					v-for="category in categories"
					:key="category.key"
					class="notification-prefs__toggle-row"
				>
					<div class="notification-prefs__toggle-info">
						<span class="notification-prefs__toggle-label">{{ category.label }}</span>
						<span class="notification-prefs__toggle-desc">{{ category.description }}</span>
					</div>
					<label class="notification-prefs__switch">
						<input
							type="checkbox"
							:checked="categorySettings[category.key]"
							@change="toggleCategory(category.key)"
						/>
						<span class="notification-prefs__switch-slider"></span>
					</label>
				</div>
			</div>
		</section>

		<!-- 儲存按鈕 -->
		<div class="notification-prefs__actions">
			<button class="notification-prefs__save-btn" @click="handleSave">
				儲存偏好
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 通知管道介面
	interface Channel {
		key: string;
		label: string;
		description: string;
	}

	// 通知類別介面
	interface Category {
		key: string;
		label: string;
		description: string;
	}

	/**
	 * 通知偏好設定元件
	 * 管理各種通知管道與類別的開關
	 */
	@Component
	export default class NotificationPrefs extends Vue {
		// 通知管道設定
		channelSettings: Record<string, boolean> = {
			email: true,
			inApp: true,
			push: false,
		};

		// 通知類別設定
		categorySettings: Record<string, boolean> = {
			taskAssigned: true,
			taskCompleted: true,
			commentAdded: true,
			projectInvite: true,
			deadlineApproaching: true,
			mentionedInComment: true,
		};

		// 通知管道定義
		get channels(): Channel[] {
			return [
				{ key: "email", label: "電子郵件通知", description: "透過 Email 接收通知" },
				{ key: "inApp", label: "應用程式內通知", description: "在 TeamFlow 內顯示通知" },
				{ key: "push", label: "推播通知", description: "透過瀏覽器推播接收通知" },
			];
		}

		// 通知類別定義
		get categories(): Category[] {
			return [
				{ key: "taskAssigned", label: "任務指派", description: "當有任務被指派給你時通知" },
				{ key: "taskCompleted", label: "任務完成", description: "當你追蹤的任務完成時通知" },
				{ key: "commentAdded", label: "新留言", description: "當你的任務有新留言時通知" },
				{ key: "projectInvite", label: "專案邀請", description: "當你被邀請加入專案時通知" },
				{ key: "deadlineApproaching", label: "截止日期將至", description: "當任務截止日期接近時通知" },
				{ key: "mentionedInComment", label: "留言提及", description: "當你在留言中被提及時通知" },
			];
		}

		// 切換管道開關
		toggleChannel(key: string): void {
			this.channelSettings = {
				...this.channelSettings,
				[key]: !this.channelSettings[key],
			};
		}

		// 切換類別開關
		toggleCategory(key: string): void {
			this.categorySettings = {
				...this.categorySettings,
				[key]: !this.categorySettings[key],
			};
		}

		// 儲存設定
		handleSave(): void {
			this.$emit("saved", {
				channels: { ...this.channelSettings },
				categories: { ...this.categorySettings },
			});
		}
	}
</script>

<style lang="scss" scoped>
	.notification-prefs {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 24px;
		border: 1px solid #e2e8f0;

		&__title {
			margin: 0 0 8px 0;
			font-size: 20px;
			color: #1e293b;
			font-weight: 700;
		}

		&__desc {
			margin: 0 0 24px 0;
			color: #64748b;
			font-size: 14px;
		}

		// 區塊
		&__section {
			margin-bottom: 28px;
		}

		&__section-title {
			margin: 0 0 16px 0;
			font-size: 16px;
			color: #334155;
			font-weight: 600;
			padding-bottom: 8px;
			border-bottom: 1px solid #f1f5f9;
		}

		// 切換列
		&__toggle-row {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 12px 0;
			border-bottom: 1px solid #f8fafc;
		}

		&__toggle-info {
			display: flex;
			flex-direction: column;
			gap: 2px;
		}

		&__toggle-label {
			font-size: 14px;
			font-weight: 500;
			color: #334155;
		}

		&__toggle-desc {
			font-size: 13px;
			color: #94a3b8;
		}

		// 切換開關
		&__switch {
			position: relative;
			width: 44px;
			height: 24px;
			flex-shrink: 0;

			input {
				opacity: 0;
				width: 0;
				height: 0;
			}
		}

		&__switch-slider {
			position: absolute;
			inset: 0;
			background-color: #cbd5e1;
			border-radius: 12px;
			cursor: pointer;
			transition: all 0.2s ease;

			&::before {
				content: "";
				position: absolute;
				height: 18px;
				width: 18px;
				left: 3px;
				bottom: 3px;
				background-color: #fff;
				border-radius: 50%;
				transition: transform 0.2s ease;
			}
		}

		&__switch input:checked + &__switch-slider {
			background-color: #3b82f6;

			&::before {
				transform: translateX(20px);
			}
		}

		// 操作按鈕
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
			font-family: inherit;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #2563eb;
			}
		}
	}
</style>
