<template>
	<div class="base-empty-state">
		<!-- 圖示 -->
		<div v-if="icon" class="base-empty-state__icon">
			<i :class="icon"></i>
		</div>
		<!-- 預設空狀態圖示（無自訂圖示時） -->
		<div v-else class="base-empty-state__icon base-empty-state__icon--default">
			<svg width="64" height="64" viewBox="0 0 64 64" fill="none">
				<rect x="8" y="14" width="48" height="36" rx="4" stroke="#cbd5e1" stroke-width="2" fill="#f8fafc"/>
				<path d="M8 22H56" stroke="#cbd5e1" stroke-width="2"/>
				<circle cx="14" cy="18" r="2" fill="#e2e8f0"/>
				<circle cx="20" cy="18" r="2" fill="#e2e8f0"/>
				<circle cx="26" cy="18" r="2" fill="#e2e8f0"/>
				<path d="M24 35L29 30L34 35L42 27" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</div>
		<!-- 標題 -->
		<h3 class="base-empty-state__title">{{ title }}</h3>
		<!-- 描述文字 -->
		<p v-if="description" class="base-empty-state__description">
			{{ description }}
		</p>
		<!-- 自訂內容插槽（帶預設回退） -->
		<div class="base-empty-state__content">
			<slot>
				<p v-if="!description" class="base-empty-state__fallback">
					目前沒有資料可以顯示
				</p>
			</slot>
		</div>
		<!-- 操作按鈕 -->
		<div v-if="actionLabel" class="base-empty-state__action">
			<button
				class="base-empty-state__btn"
				@click="$emit('action')"
			>
				{{ actionLabel }}
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";

	/**
	 * 基礎空狀態元件
	 * 當列表或頁面沒有資料時顯示的提示畫面
	 * 支援自訂圖示、描述與操作按鈕
	 */
	@Component
	export default class BaseEmptyState extends Vue {
		// 標題
		@Prop({ type: String, required: true })
		readonly title!: string;

		// 描述文字
		@Prop({ type: String, default: "" })
		readonly description!: string;

		// 自訂圖示的 CSS class
		@Prop({ type: String, default: "" })
		readonly icon!: string;

		// 操作按鈕文字
		@Prop({ type: String, default: "" })
		readonly actionLabel!: string;

		/**
		 * 操作按鈕被點擊時發射事件
		 */
		@Emit("action")
		handleAction(): void {
			// 由 @Emit 裝飾器自動發射
		}
	}
</script>

<style lang="scss" scoped>
	.base-empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 48px 24px;
		text-align: center;

		// 圖示
		&__icon {
			margin-bottom: 20px;
			color: #94a3b8;
			font-size: 48px;
			line-height: 1;

			&--default {
				opacity: 0.8;
			}
		}

		// 標題
		&__title {
			margin: 0 0 8px;
			font-size: 18px;
			font-weight: 600;
			color: #334155;
			line-height: 1.4;
		}

		// 描述
		&__description {
			margin: 0 0 4px;
			font-size: 14px;
			color: #64748b;
			line-height: 1.6;
			max-width: 400px;
		}

		// 自訂內容區
		&__content {
			margin-top: 4px;
		}

		// 預設回退文字
		&__fallback {
			font-size: 14px;
			color: #94a3b8;
			margin: 0;
		}

		// 操作按鈕區
		&__action {
			margin-top: 20px;
		}

		// 操作按鈕
		&__btn {
			display: inline-flex;
			align-items: center;
			padding: 8px 20px;
			font-size: 14px;
			font-weight: 500;
			color: #fff;
			background-color: #3b82f6;
			border: none;
			border-radius: 6px;
			cursor: pointer;
			transition: background-color 0.15s ease;
			font-family: inherit;

			&:hover {
				background-color: #2563eb;
			}

			&:active {
				background-color: #1d4ed8;
			}
		}
	}
</style>
