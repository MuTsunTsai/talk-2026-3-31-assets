<template>
	<div class="user-profile">
		<!-- 頭像區塊 -->
		<div class="user-profile__avatar-section">
			<BaseAvatar
				:src="user.avatar"
				:name="user.name"
				size="xl"
			/>
		</div>

		<!-- 使用者資訊 -->
		<div class="user-profile__info">
			<h2 class="user-profile__name">{{ user.name }}</h2>
			<p class="user-profile__email">{{ user.email }}</p>

			<!-- 角色徽章 -->
			<div class="user-profile__role">
				<UserRoleBadge :role="user.role" />
			</div>

			<!-- 部門與職稱 -->
			<div class="user-profile__details">
				<div class="user-profile__detail-item">
					<span class="user-profile__detail-label">部門</span>
					<span class="user-profile__detail-value">{{ user.department }}</span>
				</div>
				<div class="user-profile__detail-item">
					<span class="user-profile__detail-label">職稱</span>
					<span class="user-profile__detail-value">{{ user.jobTitle }}</span>
				</div>
				<div class="user-profile__detail-item">
					<span class="user-profile__detail-label">電話</span>
					<span class="user-profile__detail-value">{{ user.phone }}</span>
				</div>
				<div class="user-profile__detail-item">
					<span class="user-profile__detail-label">加入日期</span>
					<span class="user-profile__detail-value">{{ user.createdAt | dateFormat }}</span>
				</div>
			</div>
		</div>

		<!-- 狀態標記 -->
		<div class="user-profile__status">
			<BaseBadge
				:label="user.isActive ? '啟用中' : '已停用'"
				:variant="user.isActive ? 'success' : 'secondary'"
			/>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { User } from "@/types/models";
	import BaseAvatar from "@/components/common/BaseAvatar.vue";
	import BaseBadge from "@/components/common/BaseBadge.vue";
	import UserRoleBadge from "./UserRoleBadge.vue";

	/**
	 * 使用者個人檔案元件
	 * 完整顯示使用者的頭像、姓名、信箱、角色與加入日期等資訊
	 */
	@Component({
		components: {
			BaseAvatar,
			BaseBadge,
			UserRoleBadge,
		},
	})
	export default class UserProfile extends Vue {
		// 使用者資料
		@Prop({ type: Object, required: true })
		readonly user!: User;
	}
</script>

<style lang="scss" scoped>
	.user-profile {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 32px 24px;
		background: var(--color-surface);
		border: 1px solid #ebeef5;
		border-radius: 12px;

		// 頭像區塊
		&__avatar-section {
			margin-bottom: 16px;
		}

		// 資訊區塊
		&__info {
			text-align: center;
			width: 100%;
		}

		// 姓名
		&__name {
			font-size: 22px;
			font-weight: 600;
			color: #1e293b;
			margin: 0 0 4px;
		}

		// 電子郵件
		&__email {
			font-size: 14px;
			color: #64748b;
			margin: 0 0 12px;
		}

		// 角色
		&__role {
			margin-bottom: 20px;
		}

		// 詳細資訊區
		&__details {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 12px;
			text-align: left;
			padding: 16px;
			background: #f8fafc;
			border-radius: 8px;
		}

		// 單項詳細資訊
		&__detail-item {
			display: flex;
			flex-direction: column;
			gap: 2px;
		}

		// 詳細資訊標籤
		&__detail-label {
			font-size: 12px;
			color: #94a3b8;
			font-weight: 500;
		}

		// 詳細資訊值
		&__detail-value {
			font-size: 14px;
			color: #334155;
			font-weight: 500;
		}

		// 狀態區塊
		&__status {
			margin-top: 16px;
		}
	}
</style>
