<template>
	<BaseModal
		ref="modal"
		:title="title"
		size="sm"
		:closable="true"
		@close="handleCancel"
	>
		<!-- 確認訊息內容 -->
		<div class="base-confirm-dialog__body">
			<!-- 警告圖示 -->
			<div :class="['base-confirm-dialog__icon', `base-confirm-dialog__icon--${variant}`]">
				<svg v-if="variant === 'danger'" width="24" height="24" viewBox="0 0 24 24" fill="none">
					<path d="M12 9V13M12 17H12.01M10.29 3.86L1.82 18A2 2 0 0 0 3.54 21H20.46A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
				<svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none">
					<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
					<path d="M12 8V12M12 16H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
				</svg>
			</div>
			<!-- 訊息文字 -->
			<p class="base-confirm-dialog__message">{{ message }}</p>
		</div>

		<!-- 底部按鈕 -->
		<template #footer>
			<button
				class="base-confirm-dialog__btn base-confirm-dialog__btn--cancel"
				@click="handleCancel"
			>
				{{ cancelText }}
			</button>
			<button
				:class="[
					'base-confirm-dialog__btn',
					`base-confirm-dialog__btn--${variant}`
				]"
				@click="handleConfirm"
			>
				{{ confirmText }}
			</button>
		</template>
	</BaseModal>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Mixins } from "vue-property-decorator";
	import ModalMixin from "@/mixins/ModalMixin";
	import BaseModal from "./BaseModal.vue";

	/**
	 * 基礎確認對話框元件
	 * 內部使用 BaseModal 作為容器
	 * 繼承 ModalMixin 取得 open/close 能力
	 */
	@Component({
		components: {
			BaseModal,
		},
	})
	export default class BaseConfirmDialog extends Mixins(ModalMixin) {
		// 對話框標題
		@Prop({ type: String, default: "確認" })
		readonly title!: string;

		// 確認訊息
		@Prop({ type: String, required: true })
		readonly message!: string;

		// 確認按鈕文字
		@Prop({ type: String, default: "確認" })
		readonly confirmText!: string;

		// 取消按鈕文字
		@Prop({ type: String, default: "取消" })
		readonly cancelText!: string;

		// 樣式變體
		@Prop({ type: String, default: "primary" })
		readonly variant!: "danger" | "primary";

		/**
		 * 開啟對話框（代理至內部的 BaseModal）
		 */
		open(): void {
			const modal = this.$refs.modal as InstanceType<typeof BaseModal>;
			if (modal) {
				modal.open();
			}
		}

		/**
		 * 關閉對話框
		 */
		close(): void {
			const modal = this.$refs.modal as InstanceType<typeof BaseModal>;
			if (modal) {
				modal.close();
			}
		}

		/**
		 * 確認動作
		 */
		@Emit("confirm")
		handleConfirm(): void {
			this.close();
		}

		/**
		 * 取消動作
		 */
		@Emit("cancel")
		handleCancel(): void {
			this.close();
		}
	}
</script>

<style lang="scss" scoped>
	.base-confirm-dialog {
		// 內容區
		&__body {
			display: flex;
			align-items: flex-start;
			gap: 16px;
		}

		// 圖示
		&__icon {
			flex-shrink: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			width: 40px;
			height: 40px;
			border-radius: 50%;

			&--danger {
				background-color: #fef2f2;
				color: #ef4444;
			}

			&--primary {
				background-color: #eff6ff;
				color: #3b82f6;
			}
		}

		// 訊息文字
		&__message {
			margin: 0;
			font-size: 14px;
			line-height: 1.6;
			color: #475569;
			padding-top: 8px;
		}

		// 按鈕共用樣式
		&__btn {
			padding: 8px 18px;
			font-size: 14px;
			font-weight: 500;
			border-radius: 6px;
			cursor: pointer;
			transition: all 0.15s ease;
			border: 1px solid transparent;
			font-family: inherit;

			// 取消按鈕
			&--cancel {
				background-color: var(--color-surface);
				color: #475569;
				border-color: #e2e8f0;

				&:hover {
					background-color: #f8fafc;
					border-color: #cbd5e1;
				}
			}

			// 主要確認按鈕
			&--primary {
				background-color: #3b82f6;
				color: #fff;

				&:hover {
					background-color: #2563eb;
				}
			}

			// 危險確認按鈕
			&--danger {
				background-color: #ef4444;
				color: #fff;

				&:hover {
					background-color: #dc2626;
				}
			}
		}
	}
</style>
