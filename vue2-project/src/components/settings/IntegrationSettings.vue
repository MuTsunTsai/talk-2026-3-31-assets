<template>
	<div class="integration-settings">
		<h2 class="integration-settings__title">整合服務</h2>
		<p class="integration-settings__desc">
			連接第三方服務以擴展 TeamFlow 的功能
		</p>

		<!-- 整合清單 -->
		<div class="integration-settings__list">
			<div
				v-for="integration in integrations"
				:key="integration.id"
				class="integration-settings__item"
			>
				<div class="integration-settings__item-icon">
					{{ integration.icon }}
				</div>
				<div class="integration-settings__item-info">
					<h4 class="integration-settings__item-name">
						{{ integration.name }}
					</h4>
					<p class="integration-settings__item-desc">
						{{ integration.description }}
					</p>
					<!-- 狀態徽章 -->
					<span
						class="integration-settings__status"
						:class="integration.connected
							? 'integration-settings__status--connected'
							: 'integration-settings__status--disconnected'"
					>
						{{ integration.connected ? "已連接" : "未連接" }}
					</span>
				</div>
				<div class="integration-settings__item-action">
					<button
						class="integration-settings__toggle-btn"
						:class="integration.connected
							? 'integration-settings__toggle-btn--disconnect'
							: 'integration-settings__toggle-btn--connect'"
						@click="toggleConnection(integration)"
					>
						{{ integration.connected ? "中斷連接" : "連接" }}
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 整合服務介面
	interface Integration {
		id: string;
		name: string;
		icon: string;
		description: string;
		connected: boolean;
	}

	/**
	 * 整合服務設定元件
	 * 管理第三方服務的連線狀態（模擬）
	 */
	@Component
	export default class IntegrationSettings extends Vue {
		// 整合清單
		integrations: Integration[] = [
			{
				id: "slack",
				name: "Slack",
				icon: "💬",
				description: "將 TeamFlow 通知傳送至 Slack 頻道，團隊即時掌握專案進度",
				connected: true,
			},
			{
				id: "github",
				name: "GitHub",
				icon: "🐙",
				description: "連結 GitHub 儲存庫，自動追蹤 commit 與 PR 狀態",
				connected: false,
			},
			{
				id: "google-calendar",
				name: "Google Calendar",
				icon: "📅",
				description: "同步任務截止日期至 Google 日曆，不錯過任何期限",
				connected: false,
			},
		];

		// 切換連線狀態
		toggleConnection(integration: Integration): void {
			integration.connected = !integration.connected;
			this.$emit("connection-changed", {
				id: integration.id,
				connected: integration.connected,
			});
		}
	}
</script>

<style lang="scss" scoped>
	.integration-settings {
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

		// 清單
		&__list {
			display: flex;
			flex-direction: column;
			gap: 16px;
		}

		// 單一整合項目
		&__item {
			display: flex;
			align-items: center;
			gap: 16px;
			padding: 20px;
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			transition: border-color 0.15s ease;

			&:hover {
				border-color: #cbd5e1;
			}
		}

		&__item-icon {
			font-size: 32px;
			width: 48px;
			height: 48px;
			display: flex;
			align-items: center;
			justify-content: center;
			background-color: #f8fafc;
			border-radius: 10px;
			flex-shrink: 0;
		}

		&__item-info {
			flex: 1;
			min-width: 0;
		}

		&__item-name {
			margin: 0 0 4px 0;
			font-size: 16px;
			color: #1e293b;
			font-weight: 600;
		}

		&__item-desc {
			margin: 0 0 8px 0;
			font-size: 13px;
			color: #64748b;
			line-height: 1.4;
		}

		// 狀態徽章
		&__status {
			display: inline-block;
			padding: 2px 8px;
			border-radius: 10px;
			font-size: 12px;
			font-weight: 500;

			&--connected {
				background-color: #dcfce7;
				color: #16a34a;
			}

			&--disconnected {
				background-color: #f1f5f9;
				color: #94a3b8;
			}
		}

		&__item-action {
			flex-shrink: 0;
		}

		// 連線/斷線按鈕
		&__toggle-btn {
			padding: 8px 20px;
			border-radius: 6px;
			font-size: 14px;
			font-weight: 500;
			cursor: pointer;
			font-family: inherit;
			transition: all 0.15s ease;

			&--connect {
				background-color: #3b82f6;
				color: #fff;
				border: none;

				&:hover {
					background-color: #2563eb;
				}
			}

			&--disconnect {
				background-color: transparent;
				color: #64748b;
				border: 1px solid #cbd5e1;

				&:hover {
					color: #ef4444;
					border-color: #ef4444;
				}
			}
		}

		// 響應式
		@media (max-width: 600px) {
			&__item {
				flex-direction: column;
				align-items: flex-start;
			}

			&__item-action {
				width: 100%;
			}

			&__toggle-btn {
				width: 100%;
			}
		}
	}
</style>
