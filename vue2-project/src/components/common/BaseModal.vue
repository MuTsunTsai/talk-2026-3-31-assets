<template>
	<transition name="base-modal">
		<div
			v-if="isVisible"
			class="base-modal__overlay"
			@click.self="handleBackdropClick"
		>
			<div
				ref="modalContent"
				:class="['base-modal__container', `base-modal__container--${size}`]"
				role="dialog"
				aria-modal="true"
				tabindex="-1"
			>
				<!-- 彈窗標頭 -->
				<div class="base-modal__header">
					<slot name="header">
						<h3 class="base-modal__title">{{ title }}</h3>
					</slot>
					<button
						v-if="closable"
						class="base-modal__close"
						@click="handleClose"
						aria-label="關閉"
					>
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
							<path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
						</svg>
					</button>
				</div>
				<!-- 彈窗內容 -->
				<div class="base-modal__body">
					<slot></slot>
				</div>
				<!-- 彈窗底部 -->
				<div v-if="$slots.footer" class="base-modal__footer">
					<slot name="footer"></slot>
				</div>
			</div>
		</div>
	</transition>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Mixins } from "vue-property-decorator";
	import ModalMixin from "@/mixins/ModalMixin";

	/**
	 * 基礎彈窗元件
	 * 繼承 ModalMixin 取得 isVisible、open()、close() 等功能
	 * 支援標頭、內容、底部三個具名插槽
	 */
	@Component
	export default class BaseModal extends Mixins(ModalMixin) {
		// 彈窗標題
		@Prop({ type: String, default: "" })
		readonly title!: string;

		// 彈窗尺寸
		@Prop({ type: String, default: "md" })
		readonly size!: "sm" | "md" | "lg";

		// 是否可關閉
		@Prop({ type: Boolean, default: true })
		readonly closable!: boolean;

		/**
		 * 覆寫 ModalMixin 的 open 方法
		 * 開啟後透過 $nextTick 聚焦到內容區
		 */
		open(): void {
			this.isVisible = true;
			this.$nextTick(() => {
				const content = this.$refs.modalContent as HTMLElement;
				if (content) {
					content.focus();
				}
			});
		}

		/**
		 * 發射 close 事件並關閉彈窗
		 */
		@Emit("close")
		handleClose(): void {
			this.close();
		}

		/**
		 * 點擊遮罩層時關閉
		 */
		handleBackdropClick(): void {
			if (this.closable) {
				this.handleClose();
			}
		}

		/**
		 * 按下 Escape 鍵關閉彈窗
		 */
		private handleKeyDown(event: KeyboardEvent): void {
			if (event.key === "Escape" && this.closable && this.isVisible) {
				this.handleClose();
			}
		}

		mounted(): void {
			document.addEventListener("keydown", this.handleKeyDown);
		}

		beforeDestroy(): void {
			document.removeEventListener("keydown", this.handleKeyDown);
		}
	}
</script>

<style lang="scss" scoped>
	.base-modal {
		// 遮罩層
		&__overlay {
			position: fixed;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background-color: rgba(0, 0, 0, 0.5);
			display: flex;
			align-items: center;
			justify-content: center;
			z-index: 1000;
			padding: 24px;
		}

		// 容器
		&__container {
			background-color: var(--color-surface);
			border-radius: 12px;
			box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
			display: flex;
			flex-direction: column;
			max-height: calc(100vh - 48px);
			outline: none;

			&--sm {
				width: 400px;
			}

			&--md {
				width: 560px;
			}

			&--lg {
				width: 800px;
			}
		}

		// 標頭
		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 20px 24px 16px;
			border-bottom: 1px solid #e2e8f0;
		}

		// 標題
		&__title {
			margin: 0;
			font-size: 18px;
			font-weight: 600;
			color: #1e293b;
			line-height: 1.4;
		}

		// 關閉按鈕
		&__close {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 32px;
			height: 32px;
			border: none;
			background: none;
			border-radius: 6px;
			color: #94a3b8;
			cursor: pointer;
			transition: all 0.15s ease;
			flex-shrink: 0;
			margin-left: 12px;

			&:hover {
				background-color: #f1f5f9;
				color: #475569;
			}
		}

		// 內容區
		&__body {
			padding: 24px;
			overflow-y: auto;
			flex: 1;
		}

		// 底部
		&__footer {
			display: flex;
			align-items: center;
			justify-content: flex-end;
			gap: 8px;
			padding: 16px 24px;
			border-top: 1px solid #e2e8f0;
		}
	}

	// 過渡動畫
	.base-modal-enter-active,
	.base-modal-leave-active {
		transition: opacity 0.25s ease;

		.base-modal__container {
			transition: transform 0.25s ease, opacity 0.25s ease;
		}
	}

	.base-modal-enter,
	.base-modal-leave-to {
		opacity: 0;

		.base-modal__container {
			transform: scale(0.94) translateY(-8px);
			opacity: 0;
		}
	}
</style>
