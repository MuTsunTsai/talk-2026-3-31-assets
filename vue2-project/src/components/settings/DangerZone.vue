<template>
	<div class="danger-zone">
		<h2 class="danger-zone__title">危險區域</h2>
		<p class="danger-zone__desc">
			以下操作可能造成不可逆的影響，請謹慎執行
		</p>

		<div class="danger-zone__actions">
			<!-- 匯出資料 -->
			<div class="danger-zone__action">
				<div class="danger-zone__action-info">
					<h4 class="danger-zone__action-title">匯出資料</h4>
					<p class="danger-zone__action-desc">
						將所有專案、任務與成員資料匯出為 JSON 格式檔案
					</p>
				</div>
				<button
					class="danger-zone__btn danger-zone__btn--secondary"
					@click="handleExportData"
				>
					匯出資料
				</button>
			</div>

			<!-- 轉移擁有權 -->
			<div class="danger-zone__action">
				<div class="danger-zone__action-info">
					<h4 class="danger-zone__action-title">轉移擁有權</h4>
					<p class="danger-zone__action-desc">
						將此工作空間的擁有權轉移給其他團隊成員，轉移後您將失去管理員權限
					</p>
				</div>
				<button
					class="danger-zone__btn danger-zone__btn--warning"
					@click="handleTransferOwnership"
				>
					轉移擁有權
				</button>
			</div>

			<!-- 刪除工作空間 -->
			<div class="danger-zone__action danger-zone__action--destructive">
				<div class="danger-zone__action-info">
					<h4 class="danger-zone__action-title danger-zone__action-title--danger">
						刪除工作空間
					</h4>
					<p class="danger-zone__action-desc">
						永久刪除此工作空間及其所有資料，包括專案、任務、留言與附件。此操作無法復原。
					</p>
				</div>
				<button
					class="danger-zone__btn danger-zone__btn--danger"
					@click="handleDeleteWorkspace"
				>
					刪除工作空間
				</button>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	/**
	 * 危險區域設定元件
	 * 提供刪除工作空間、匯出資料、轉移擁有權等高風險操作
	 * 所有操作均透過 $confirm 外掛確認
	 */
	@Component
	export default class DangerZone extends Vue {
		/**
		 * 處理匯出資料
		 */
		async handleExportData(): Promise<void> {
			const confirmed = await this.$confirm(
				"確定要匯出所有工作空間資料嗎？匯出過程可能需要數分鐘。",
				"匯出資料"
			);
			if (confirmed) {
				this.$emit("export-data");
			}
		}

		/**
		 * 處理轉移擁有權
		 */
		async handleTransferOwnership(): Promise<void> {
			const confirmed = await this.$confirm(
				"確定要轉移工作空間的擁有權嗎？轉移後您將失去管理員權限，此操作無法自行復原。",
				"轉移擁有權"
			);
			if (confirmed) {
				this.$emit("transfer-ownership");
			}
		}

		/**
		 * 處理刪除工作空間
		 */
		async handleDeleteWorkspace(): Promise<void> {
			const confirmed = await this.$confirm(
				"確定要永久刪除此工作空間嗎？所有專案、任務、留言和附件都將被永久刪除，此操作無法復原！",
				"刪除工作空間"
			);
			if (confirmed) {
				this.$emit("delete-workspace");
			}
		}
	}
</script>

<style lang="scss" scoped>
	.danger-zone {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 24px;
		border: 1px solid #fca5a5;

		&__title {
			margin: 0 0 8px 0;
			font-size: 20px;
			color: #dc2626;
			font-weight: 700;
		}

		&__desc {
			margin: 0 0 24px 0;
			color: #64748b;
			font-size: 14px;
		}

		&__actions {
			display: flex;
			flex-direction: column;
			gap: 16px;
		}

		// 單一操作項目
		&__action {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 20px;
			padding: 20px;
			border: 1px solid #e2e8f0;
			border-radius: 8px;

			&--destructive {
				border-color: #fca5a5;
				background-color: #fef2f2;
			}
		}

		&__action-info {
			flex: 1;
		}

		&__action-title {
			margin: 0 0 4px 0;
			font-size: 15px;
			color: #1e293b;
			font-weight: 600;

			&--danger {
				color: #dc2626;
			}
		}

		&__action-desc {
			margin: 0;
			font-size: 13px;
			color: #64748b;
			line-height: 1.5;
		}

		// 按鈕樣式
		&__btn {
			flex-shrink: 0;
			padding: 8px 20px;
			border-radius: 6px;
			font-size: 14px;
			font-weight: 500;
			cursor: pointer;
			font-family: inherit;
			white-space: nowrap;
			transition: all 0.15s ease;

			&--secondary {
				background-color: var(--color-surface);
				color: #475569;
				border: 1px solid #cbd5e1;

				&:hover {
					background-color: #f1f5f9;
					border-color: #94a3b8;
				}
			}

			&--warning {
				background-color: var(--color-surface);
				color: #d97706;
				border: 1px solid #f59e0b;

				&:hover {
					background-color: #fffbeb;
					border-color: #d97706;
				}
			}

			&--danger {
				background-color: #ef4444;
				color: #fff;
				border: none;

				&:hover {
					background-color: #dc2626;
				}
			}
		}

		// 響應式
		@media (max-width: 600px) {
			&__action {
				flex-direction: column;
				align-items: flex-start;
			}

			&__btn {
				width: 100%;
				text-align: center;
			}
		}
	}
</style>
