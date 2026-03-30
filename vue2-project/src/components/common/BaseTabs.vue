<template>
	<div class="base-tabs">
		<!-- 頁籤列表 -->
		<div class="base-tabs__nav" ref="nav" role="tablist">
			<button
				v-for="tab in tabs"
				:key="tab.key"
				:ref="`tab-${tab.key}`"
				:class="[
					'base-tabs__tab',
					{
						'base-tabs__tab--active': tab.key === value,
						'base-tabs__tab--disabled': tab.disabled,
					}
				]"
				:disabled="tab.disabled"
				:aria-selected="tab.key === value"
				role="tab"
				@click="selectTab(tab)"
			>
				<!-- 頁籤圖示 -->
				<i v-if="tab.icon" :class="tab.icon" class="base-tabs__tab-icon"></i>
				<!-- 頁籤標籤 -->
				<span class="base-tabs__tab-label">{{ tab.label }}</span>
			</button>
			<!-- 動態底線指示器 -->
			<div
				class="base-tabs__indicator"
				:style="indicatorStyle"
			></div>
		</div>
		<!-- 頁籤面板內容（作用域插槽） -->
		<div class="base-tabs__panels">
			<template v-for="tab in tabs">
				<div
					v-if="tab.key === value"
					:key="tab.key"
					class="base-tabs__panel"
					role="tabpanel"
				>
					<slot name="tab" :tab="tab" :isActive="tab.key === value">
						<!-- 預設面板內容（若未提供插槽） -->
						<div class="base-tabs__panel-placeholder">
							{{ tab.label }} 的內容
						</div>
					</slot>
				</div>
			</template>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Watch, Vue } from "vue-property-decorator";

	// 頁籤定義介面
	interface TabItem {
		key: string;
		label: string;
		icon?: string;
		disabled?: boolean;
	}

	/**
	 * 基礎頁籤元件
	 * 支援動態底線指示器動畫
	 * 透過作用域插槽讓父元件自訂面板內容
	 * 使用 v-model（value + @input）進行雙向綁定
	 */
	@Component
	export default class BaseTabs extends Vue {
		// 頁籤定義陣列
		@Prop({ type: Array, required: true })
		readonly tabs!: TabItem[];

		// 當前啟用的頁籤 key（v-model）
		@Prop({ type: String, required: true })
		readonly value!: string;

		// 底線指示器的樣式
		private indicatorStyle: Record<string, string> = {
			width: "0px",
			transform: "translateX(0px)",
		};

		/**
		 * 選取頁籤並發射 input 事件（供 v-model 使用）
		 */
		@Emit("input")
		selectTab(tab: TabItem): string {
			if (tab.disabled) return this.value;
			return tab.key;
		}

		/**
		 * 監聽 value 變化以更新底線指示器位置
		 */
		@Watch("value", { immediate: false })
		onValueChange(): void {
			this.$nextTick(() => {
				this.updateIndicator();
			});
		}

		/**
		 * 更新底線指示器的位置與寬度
		 */
		private updateIndicator(): void {
			const refKey = `tab-${this.value}`;
			const tabRefs = this.$refs[refKey] as HTMLElement[] | undefined;
			if (!tabRefs || tabRefs.length === 0) return;

			const tabEl = tabRefs[0];
			const nav = this.$refs.nav as HTMLElement;
			if (!tabEl || !nav) return;

			const navRect = nav.getBoundingClientRect();
			const tabRect = tabEl.getBoundingClientRect();

			this.indicatorStyle = {
				width: `${tabRect.width}px`,
				transform: `translateX(${tabRect.left - navRect.left}px)`,
			};
		}

		mounted(): void {
			// 初始化底線指示器位置
			this.$nextTick(() => {
				this.updateIndicator();
			});
		}

		updated(): void {
			this.updateIndicator();
		}
	}
</script>

<style lang="scss" scoped>
	.base-tabs {
		width: 100%;

		// 頁籤導覽列
		&__nav {
			display: flex;
			align-items: center;
			position: relative;
			border-bottom: 2px solid #e2e8f0;
			gap: 0;
		}

		// 單一頁籤
		&__tab {
			display: inline-flex;
			align-items: center;
			gap: 6px;
			padding: 12px 20px;
			font-size: 14px;
			font-weight: 500;
			color: #64748b;
			background: none;
			border: none;
			cursor: pointer;
			transition: color 0.2s ease;
			position: relative;
			white-space: nowrap;
			font-family: inherit;

			&:hover:not(:disabled) {
				color: #334155;
			}

			// 啟用狀態
			&--active {
				color: #3b82f6;

				&:hover {
					color: #3b82f6;
				}
			}

			// 禁用狀態
			&--disabled {
				opacity: 0.4;
				cursor: not-allowed;
			}
		}

		// 頁籤圖示
		&__tab-icon {
			font-size: 15px;
		}

		// 頁籤標籤文字
		&__tab-label {
			line-height: 1.4;
		}

		// 動態底線指示器
		&__indicator {
			position: absolute;
			bottom: -2px;
			left: 0;
			height: 2px;
			background-color: #3b82f6;
			border-radius: 2px 2px 0 0;
			transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1),
				width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
		}

		// 面板容器
		&__panels {
			padding: 20px 0;
		}

		// 單一面板
		&__panel {
			animation: tabs-fade-in 0.2s ease;
		}

		// 預設面板佔位內容
		&__panel-placeholder {
			padding: 16px 0;
			color: #94a3b8;
			font-size: 14px;
		}
	}

	// 面板淡入動畫
	@keyframes tabs-fade-in {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
