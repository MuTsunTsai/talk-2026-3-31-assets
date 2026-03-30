<template>
	<div :class="['base-avatar', `base-avatar--${size}`]" :title="name">
		<!-- 圖片模式 -->
		<img
			v-if="src && !imageError"
			:src="src"
			:alt="name"
			class="base-avatar__image"
			@error="handleImageError"
		/>
		<!-- 首字母模式 -->
		<span v-else class="base-avatar__initials" :style="initialsStyle">
			{{ initials }}
		</span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { getInitials } from "@/utils/helpers";

	// 頭像背景色色盤
	const AVATAR_COLORS: string[] = [
		"#3b82f6",
		"#10b981",
		"#f59e0b",
		"#8b5cf6",
		"#ec4899",
		"#06b6d4",
		"#6366f1",
		"#f97316",
	];

	/**
	 * 基礎頭像元件
	 * 提供圖片時顯示圖片，否則以姓名首字母作為替代顯示
	 * 使用 helpers 中的 getInitials 取得首字母縮寫
	 */
	@Component
	export default class BaseAvatar extends Vue {
		// 頭像圖片網址
		@Prop({ type: String, default: "" })
		readonly src!: string;

		// 使用者名稱
		@Prop({ type: String, required: true })
		readonly name!: string;

		// 頭像尺寸
		@Prop({ type: String, default: "md" })
		readonly size!: "sm" | "md" | "lg" | "xl";

		// 圖片載入失敗標記
		private imageError: boolean = false;

		/**
		 * 取得名稱的首字母縮寫
		 */
		get initials(): string {
			return getInitials(this.name);
		}

		/**
		 * 根據名稱產生穩定的背景色
		 * 透過簡易雜湊確保同一名稱總是對應同一顏色
		 */
		get initialsStyle(): Record<string, string> {
			let hash = 0;
			for (let i = 0; i < this.name.length; i++) {
				hash = this.name.charCodeAt(i) + ((hash << 5) - hash);
			}
			const index = Math.abs(hash) % AVATAR_COLORS.length;
			return {
				backgroundColor: AVATAR_COLORS[index],
			};
		}

		/**
		 * 圖片載入失敗時回退至首字母模式
		 */
		handleImageError(): void {
			this.imageError = true;
		}
	}
</script>

<style lang="scss" scoped>
	.base-avatar {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		overflow: hidden;
		flex-shrink: 0;
		user-select: none;

		// 尺寸變體
		&--sm {
			width: 28px;
			height: 28px;
			font-size: 11px;
		}

		&--md {
			width: 36px;
			height: 36px;
			font-size: 13px;
		}

		&--lg {
			width: 48px;
			height: 48px;
			font-size: 18px;
		}

		&--xl {
			width: 64px;
			height: 64px;
			font-size: 24px;
		}

		// 圖片
		&__image {
			width: 100%;
			height: 100%;
			object-fit: cover;
			display: block;
		}

		// 首字母
		&__initials {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 100%;
			height: 100%;
			color: #ffffff;
			font-weight: 600;
			line-height: 1;
			letter-spacing: 0.5px;
		}
	}
</style>
