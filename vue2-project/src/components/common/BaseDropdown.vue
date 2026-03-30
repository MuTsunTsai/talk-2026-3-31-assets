<template>
	<div
		ref="dropdown"
		class="base-dropdown"
		v-on="triggerEvents"
	>
		<!-- 觸發器插槽（作用域插槽） -->
		<div ref="trigger" class="base-dropdown__trigger">
			<slot name="trigger" :toggle="toggle" :isOpen="isOpen">
				<button class="base-dropdown__default-trigger" type="button">
					選單
					<svg
						:class="['base-dropdown__caret', { 'base-dropdown__caret--open': isOpen }]"
						width="10"
						height="10"
						viewBox="0 0 10 10"
						fill="none"
					>
						<path d="M2 3.5L5 7L8 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
					</svg>
				</button>
			</slot>
		</div>
		<!-- 下拉選單內容 -->
		<transition name="base-dropdown">
			<div
				v-if="isOpen"
				ref="menu"
				class="base-dropdown__menu"
				:class="{ 'base-dropdown__menu--right': align === 'right' }"
			>
				<slot name="menu"></slot>
			</div>
		</transition>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	/**
	 * 基礎下拉選單元件
	 * 支援 click 與 hover 兩種觸發模式
	 * 使用作用域插槽讓父元件自訂觸發器與選單內容
	 * 透過 v-click-outside 指令或 document 事件處理器關閉選單
	 */
	@Component
	export default class BaseDropdown extends Vue {
		// 觸發模式
		@Prop({ type: String, default: "click" })
		readonly trigger!: "click" | "hover";

		// 選單對齊方向
		@Prop({ type: String, default: "left" })
		readonly align!: "left" | "right";

		// 下拉選單是否開啟
		isOpen: boolean = false;

		/**
		 * 切換選單開關
		 */
		toggle(): void {
			this.isOpen = !this.isOpen;
		}

		/**
		 * 開啟選單
		 */
		show(): void {
			this.isOpen = true;
		}

		/**
		 * 關閉選單
		 */
		hide(): void {
			this.isOpen = false;
		}

		/**
		 * 根據觸發模式回傳對應的事件處理器
		 */
		get triggerEvents(): Record<string, Function> {
			if (this.trigger === "hover") {
				return {
					mouseenter: this.show,
					mouseleave: this.hide,
				};
			}
			return {};
		}

		/**
		 * 處理 click 觸發模式的文件點擊事件
		 * 點擊元件外部時自動關閉選單
		 */
		private handleOutsideClick(event: MouseEvent): void {
			const dropdown = this.$refs.dropdown as HTMLElement;
			if (dropdown && !dropdown.contains(event.target as Node)) {
				this.hide();
			}
		}

		/**
		 * 處理觸發器的點擊（僅在 click 模式下）
		 */
		private handleTriggerClick(): void {
			if (this.trigger === "click") {
				this.toggle();
			}
		}

		mounted(): void {
			// 綁定觸發器點擊事件
			const triggerEl = this.$refs.trigger as HTMLElement;
			if (triggerEl) {
				triggerEl.addEventListener("click", this.handleTriggerClick);
			}
			// 綁定外部點擊事件以關閉選單
			document.addEventListener("click", this.handleOutsideClick);
		}

		beforeDestroy(): void {
			const triggerEl = this.$refs.trigger as HTMLElement;
			if (triggerEl) {
				triggerEl.removeEventListener("click", this.handleTriggerClick);
			}
			document.removeEventListener("click", this.handleOutsideClick);
		}
	}
</script>

<style lang="scss" scoped>
	.base-dropdown {
		position: relative;
		display: inline-block;

		// 觸發器
		&__trigger {
			display: inline-flex;
			align-items: center;
		}

		// 預設觸發器按鈕
		&__default-trigger {
			display: inline-flex;
			align-items: center;
			gap: 6px;
			padding: 8px 14px;
			font-size: 14px;
			color: #334155;
			background-color: var(--color-surface);
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			cursor: pointer;
			transition: all 0.15s ease;
			font-family: inherit;

			&:hover {
				border-color: #93c5fd;
				color: #1e293b;
			}
		}

		// 下拉箭頭
		&__caret {
			transition: transform 0.2s ease;

			&--open {
				transform: rotate(180deg);
			}
		}

		// 選單容器
		&__menu {
			position: absolute;
			top: calc(100% + 4px);
			left: 0;

			&--right {
				left: auto;
				right: 0;
			}
			min-width: 180px;
			background-color: var(--color-surface);
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
			z-index: 100;
			padding: 4px;
			overflow: hidden;
		}
	}

	// 過渡動畫
	.base-dropdown-enter-active,
	.base-dropdown-leave-active {
		transition: opacity 0.15s ease, transform 0.15s ease;
	}

	.base-dropdown-enter,
	.base-dropdown-leave-to {
		opacity: 0;
		transform: translateY(-4px);
	}
</style>
