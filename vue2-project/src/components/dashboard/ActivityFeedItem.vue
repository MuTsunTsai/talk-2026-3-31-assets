<template>
	<div class="activity-feed-item" :class="`activity-feed-item--${activity.type}`">
		<!-- 使用者頭像 -->
		<div class="activity-feed-item__avatar">
			<img
				v-if="activity.user && activity.user.avatar"
				:src="activity.user.avatar"
				:alt="activity.user.name"
				class="activity-feed-item__avatar-img"
			/>
			<span v-else class="activity-feed-item__avatar-placeholder">
				{{ userInitial }}
			</span>
		</div>

		<!-- 活動內容 -->
		<div class="activity-feed-item__content">
			<p class="activity-feed-item__description">
				<strong class="activity-feed-item__user-name">{{ userName }}</strong>
				<span class="activity-feed-item__action">{{ activity.description }}</span>
			</p>
			<span class="activity-feed-item__timestamp">
				{{ activity.createdAt | relativeTime }}
			</span>
		</div>

		<!-- 活動類型標籤 -->
		<span class="activity-feed-item__badge" :class="`activity-feed-item__badge--${activity.type}`">
			{{ activityTypeLabel }}
		</span>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { ActivityItem } from "@/types/models";

	@Component({
		name: "ActivityFeedItem",
	})
	export default class ActivityFeedItem extends Vue {
		// 活動紀錄資料
		@Prop({ type: Object, required: true })
		readonly activity!: ActivityItem;

		/**
		 * 取得使用者名稱
		 */
		get userName(): string {
			return this.activity.user?.name || "未知使用者";
		}

		/**
		 * 取得使用者名稱首字作為頭像替代文字
		 */
		get userInitial(): string {
			return this.userName.charAt(0).toUpperCase();
		}

		/**
		 * 依據活動類型回傳對應的標籤文字
		 */
		get activityTypeLabel(): string {
			const typeMap: Record<string, string> = {
				"task_created": "新任務",
				"task_completed": "已完成",
				"task_assigned": "已指派",
				"comment_added": "留言",
				"project_created": "新專案",
				"member_joined": "加入",
			};
			return typeMap[this.activity.type] || "活動";
		}
	}
</script>

<style lang="scss" scoped>
	.activity-feed-item {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding: 14px 0;
		border-bottom: 1px solid #f3f4f6;

		&:last-child {
			border-bottom: none;
		}

		&__avatar {
			flex-shrink: 0;
			width: 36px;
			height: 36px;
		}

		&__avatar-img {
			width: 36px;
			height: 36px;
			border-radius: 50%;
			object-fit: cover;
		}

		&__avatar-placeholder {
			width: 36px;
			height: 36px;
			border-radius: 50%;
			background: #e0e7ff;
			color: #4f46e5;
			font-size: 14px;
			font-weight: 700;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		&__content {
			flex: 1;
			min-width: 0;
		}

		&__description {
			font-size: 14px;
			color: #374151;
			margin: 0 0 4px;
			line-height: 1.4;
		}

		&__user-name {
			color: #111827;
			margin-right: 4px;
		}

		&__action {
			color: #6b7280;
		}

		&__timestamp {
			font-size: 12px;
			color: #9ca3af;
		}

		&__badge {
			flex-shrink: 0;
			padding: 2px 8px;
			border-radius: 12px;
			font-size: 11px;
			font-weight: 600;
			white-space: nowrap;

			&--task_created {
				background: #eff6ff;
				color: #2563eb;
			}

			&--task_completed {
				background: #ecfdf5;
				color: #059669;
			}

			&--task_assigned {
				background: #f5f3ff;
				color: #7c3aed;
			}

			&--comment_added {
				background: #fff7ed;
				color: #d97706;
			}

			&--project_created {
				background: #fdf2f8;
				color: #db2777;
			}

			&--member_joined {
				background: #ecfeff;
				color: #0891b2;
			}
		}

		// 不同活動類型左側邊框色
		&--task_completed {
			border-left: 3px solid #059669;
			padding-left: 12px;
		}

		&--task_created {
			border-left: 3px solid #2563eb;
			padding-left: 12px;
		}
	}
</style>
