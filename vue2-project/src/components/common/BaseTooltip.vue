<template>
	<div
		class="base-tooltip"
		@mouseenter="handleMouseEnter"
		@mouseleave="handleMouseLeave"
	>
		<!-- 觸發元素（預設插槽） -->
		<div class="base-tooltip__trigger" ref="trigger">
			<slot></slot>
		</div>
		<!-- 提示框 -->
		<transition name="base-tooltip">
			<div
				v-if="visible"
				:class="['base-tooltip__content', `base-tooltip__content--${position}`]"
				role="tooltip"
			>
				<span class="base-tooltip__text">{{ content }}</span>
				<span class="base-tooltip__arrow"></span>
			</div>
		</transition>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	/**
	 * 基礎提示框元件
	 * 滑鼠懸停時顯示提示文字，支援四個方向定位
	 * 可設定延遲時間避免頻繁顯示
	 */
	@Component
	export default class BaseTooltip extends Vue {
		// 提示文字
		@Prop({ type: String, required: true })
		readonly content!: string;

		// 顯示位置
		@Prop({ type: String, default: "top" })
		readonly position!: "top" | "bottom" | "left" | "right";

		// 延遲顯示的毫秒數
		@Prop({ type: Number, default: 200 })
		readonly delay!: number;

		// 提示框是否可見
		private visible: boolean = false;

		// 延遲計時器
		private delayTimer: ReturnType<typeof setTimeout> | null = null;

		/**
		 * 滑鼠進入時啟動延遲計時器
		 */
		handleMouseEnter(): void {
			this.delayTimer = setTimeout(() => {
				this.visible = true;
			}, this.delay);
		}

		/**
		 * 滑鼠離開時清除計時器並隱藏提示框
		 */
		handleMouseLeave(): void {
			if (this.delayTimer) {
				clearTimeout(this.delayTimer);
				this.delayTimer = null;
			}
			this.visible = false;
		}

		beforeDestroy(): void {
			if (this.delayTimer) {
				clearTimeout(this.delayTimer);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.base-tooltip {
		position: relative;
		display: inline-flex;

		// 觸發元素
		&__trigger {
			display: inline-flex;
		}

		// 提示框內容
		&__content {
			position: absolute;
			z-index: 1050;
			padding: 6px 12px;
			background-color: #1e293b;
			border-radius: 6px;
			white-space: nowrap;
			pointer-events: none;

			// 上方定位
			&--top {
				bottom: calc(100% + 8px);
				left: 50%;
				transform: translateX(-50%);

				.base-tooltip__arrow {
					bottom: -4px;
					left: 50%;
					transform: translateX(-50%) rotate(45deg);
				}
			}

			// 下方定位
			&--bottom {
				top: calc(100% + 8px);
				left: 50%;
				transform: translateX(-50%);

				.base-tooltip__arrow {
					top: -4px;
					left: 50%;
					transform: translateX(-50%) rotate(45deg);
				}
			}

			// 左方定位
			&--left {
				right: calc(100% + 8px);
				top: 50%;
				transform: translateY(-50%);

				.base-tooltip__arrow {
					right: -4px;
					top: 50%;
					transform: translateY(-50%) rotate(45deg);
				}
			}

			// 右方定位
			&--right {
				left: calc(100% + 8px);
				top: 50%;
				transform: translateY(-50%);

				.base-tooltip__arrow {
					left: -4px;
					top: 50%;
					transform: translateY(-50%) rotate(45deg);
				}
			}
		}

		// 提示文字
		&__text {
			font-size: 12px;
			color: #f1f5f9;
			line-height: 1.4;
		}

		// 箭頭
		&__arrow {
			position: absolute;
			width: 8px;
			height: 8px;
			background-color: #1e293b;
		}
	}

	// 過渡動畫
	.base-tooltip-enter-active,
	.base-tooltip-leave-active {
		transition: opacity 0.15s ease;
	}

	.base-tooltip-enter,
	.base-tooltip-leave-to {
		opacity: 0;
	}
</style>
