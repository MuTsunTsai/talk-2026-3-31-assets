<template>
	<div class="user-card" @click="handleClick">
		<!-- 頭像 -->
		<div class="user-card__avatar">
			<img
				v-if="user.avatar && !avatarError"
				:src="user.avatar"
				:alt="user.name"
				class="user-card__avatar-image"
				@error="avatarError = true"
			/>
			<span v-else class="user-card__avatar-initials">
				{{ user.name.charAt(0) }}
			</span>
		</div>

		<!-- 使用者資訊 -->
		<div class="user-card__info">
			<h4 class="user-card__name">{{ user.name }}</h4>
			<p class="user-card__email">{{ user.email }}</p>
		</div>

		<!-- 角色徽章 -->
		<div class="user-card__role">
			<span :class="['user-card__role-badge', `user-card__role-badge--${user.role}`]">
				{{ user.role | capitalize }}
			</span>
		</div>

		<!-- 狀態指示燈 -->
		<span
			:class="['user-card__status-dot', { 'user-card__status-dot--active': user.isActive }]"
			:title="user.isActive ? '線上' : '離線'"
		></span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { User } from "@/types/models";

	/**
	 * 使用者卡片元件
	 * 以卡片形式呈現使用者的頭像、姓名、信箱與角色
	 * 點擊卡片可導航至使用者個人檔案頁面
	 */
	@Component({
		filters: {
			// 將角色名稱首字母大寫
			capitalize(value: string): string {
				if (!value) return "";
				return value.charAt(0).toUpperCase() + value.slice(1);
			},
		},
	})
	export default class UserCard extends Vue {
		// 使用者資料
		@Prop({ type: Object, required: true })
		readonly user!: User;

		// 頭像載入失敗標記
		avatarError: boolean = false;

		/**
		 * 處理卡片點擊事件
		 */
		@Emit("click")
		handleClick(): User {
			return this.user;
		}
	}
</script>

<style lang="scss" scoped>
	.user-card {
		position: relative;
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 16px;
		background: var(--color-surface);
		border: 1px solid #ebeef5;
		border-radius: 10px;
		cursor: pointer;
		transition: all 0.25s ease;

		&:hover {
			transform: translateY(-2px);
			box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
			border-color: #3b82f6;
		}

		// 頭像
		&__avatar {
			flex-shrink: 0;
			width: 44px;
			height: 44px;
			border-radius: 50%;
			overflow: hidden;
			background: #3b82f6;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		&__avatar-image {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}

		&__avatar-initials {
			color: #fff;
			font-size: 18px;
			font-weight: 600;
		}

		// 使用者資訊
		&__info {
			flex: 1;
			min-width: 0;
		}

		&__name {
			font-size: 15px;
			font-weight: 600;
			color: #1e293b;
			margin: 0 0 2px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__email {
			font-size: 13px;
			color: #64748b;
			margin: 0;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		// 角色徽章
		&__role-badge {
			display: inline-block;
			padding: 2px 10px;
			font-size: 12px;
			font-weight: 500;
			border-radius: 12px;

			&--admin {
				background: #fff2f0;
				color: #ff4d4f;
				border: 1px solid #ffccc7;
			}

			&--manager {
				background: #e6f7ff;
				color: #1890ff;
				border: 1px solid #91d5ff;
			}

			&--member {
				background: #f6ffed;
				color: #52c41a;
				border: 1px solid #b7eb8f;
			}

			&--viewer {
				background: #f5f5f5;
				color: #595959;
				border: 1px solid #d9d9d9;
			}
		}

		// 狀態指示燈
		&__status-dot {
			position: absolute;
			top: 12px;
			right: 12px;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			background: #d9d9d9;

			&--active {
				background: #52c41a;
				box-shadow: 0 0 0 2px rgba(82, 196, 26, 0.2);
			}
		}
	}
</style>
