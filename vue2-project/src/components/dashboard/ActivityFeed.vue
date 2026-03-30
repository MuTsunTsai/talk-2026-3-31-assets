<template>
	<div class="activity-feed">
		<div class="activity-feed__header">
			<h3 class="activity-feed__title">最近活動</h3>
			<span class="activity-feed__count">共 {{ totalItems }} 筆</span>
		</div>

		<!-- 載入中狀態 -->
		<div v-if="loading" class="activity-feed__loading">
			<span class="activity-feed__spinner"></span>
			載入中...
		</div>

		<!-- 無資料狀態 -->
		<div v-else-if="displayedActivities.length === 0" class="activity-feed__empty">
			<p>目前沒有任何活動紀錄</p>
		</div>

		<!-- 活動列表 -->
		<div v-else class="activity-feed__list">
			<ActivityFeedItem
				v-for="activity in displayedActivities"
				:key="activity.id"
				:activity="activity"
			/>
		</div>

		<!-- 載入更多按鈕 -->
		<div v-if="hasMoreItems" class="activity-feed__load-more">
			<button
				class="activity-feed__load-more-btn"
				:disabled="loadingMore"
				@click="loadMore"
			>
				{{ loadingMore ? "載入中..." : "載入更多" }}
			</button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins } from "vue-property-decorator";
	import PaginationMixin from "@/mixins/PaginationMixin";
	import ActivityFeedItem from "./ActivityFeedItem.vue";
	import { ActivityItem } from "@/types/models";

	@Component({
		name: "ActivityFeed",
		components: { ActivityFeedItem },
	})
	export default class ActivityFeed extends Mixins(PaginationMixin) {
		// 活動紀錄列表
		activities: ActivityItem[] = [];
		// 是否正在載入
		loading: boolean = false;
		// 是否正在載入更多
		loadingMore: boolean = false;

		/**
		 * 元件建立時取得活動紀錄
		 */
		created(): void {
			this.perPage = 5;
			this.fetchActivities();
		}

		/**
		 * 目前顯示的活動紀錄（依分頁截取）
		 */
		get displayedActivities(): ActivityItem[] {
			return this.activities.slice(0, this.currentPage * this.perPage);
		}

		/**
		 * 是否還有更多資料可以載入
		 */
		get hasMoreItems(): boolean {
			return this.displayedActivities.length < this.totalItems;
		}

		/**
		 * 從 API 取得最近的活動紀錄
		 */
		async fetchActivities(): Promise<void> {
			this.loading = true;
			try {
				// 模擬 API 回應
				await new Promise(resolve => setTimeout(resolve, 500));
				this.activities = this.getMockActivities();
				this.totalItems = this.activities.length;
			} catch {
				// 錯誤處理
			} finally {
				this.loading = false;
			}
		}

		/**
		 * 載入更多活動紀錄
		 */
		async loadMore(): Promise<void> {
			this.loadingMore = true;
			try {
				await new Promise(resolve => setTimeout(resolve, 300));
				this.nextPage();
			} finally {
				this.loadingMore = false;
			}
		}

		/**
		 * 產生模擬的活動紀錄資料
		 */
		getMockActivities(): ActivityItem[] {
			const types = [
				"task_created", "task_completed", "task_assigned",
				"comment_added", "project_created", "member_joined",
			];
			const descriptions = [
				"建立了新任務「設計首頁介面」",
				"完成了任務「API 整合測試」",
				"將任務「撰寫技術文件」指派給王小明",
				"在任務「資料庫最佳化」中新增了留言",
				"建立了新專案「TeamFlow 2.0」",
				"加入了專案「行銷活動追蹤」",
				"完成了任務「使用者回饋分析」",
				"建立了新任務「效能監控面板」",
				"更新了任務「部署自動化流程」的狀態",
				"將任務「前端重構」標記為完成",
				"在任務「安全性稽核」中新增了留言",
				"建立了新專案「客戶管理系統」",
			];
			return descriptions.map((desc, index) => ({
				id: `activity-${index + 1}`,
				type: types[index % types.length],
				description: desc,
				userId: `user-${(index % 4) + 1}`,
				user: {
					id: `user-${(index % 4) + 1}`,
					name: ["陳小華", "李大明", "王美玲", "張志偉"][index % 4],
					avatar: "",
					email: "",
					role: "member" as any,
					department: "",
					jobTitle: "",
					phone: "",
					createdAt: "",
					updatedAt: "",
					lastLoginAt: "",
					isActive: true,
				},
				projectId: null,
				taskId: null,
				metadata: {},
				createdAt: new Date(Date.now() - index * 3600000).toISOString(),
			}));
		}
	}
</script>

<style lang="scss" scoped>
	.activity-feed {
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
		border: 1px solid #f3f4f6;
		padding: 24px;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 16px;
		}

		&__title {
			font-size: 16px;
			font-weight: 700;
			color: #111827;
			margin: 0;
		}

		&__count {
			font-size: 13px;
			color: #9ca3af;
		}

		&__loading {
			text-align: center;
			padding: 32px 0;
			color: #6b7280;
			font-size: 14px;
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 8px;
		}

		&__spinner {
			width: 16px;
			height: 16px;
			border: 2px solid #e5e7eb;
			border-top-color: #4f46e5;
			border-radius: 50%;
			animation: spin 0.6s linear infinite;
		}

		&__empty {
			text-align: center;
			padding: 32px 0;
			color: #9ca3af;
			font-size: 14px;
		}

		&__list {
			max-height: 480px;
			overflow-y: auto;
		}

		&__load-more {
			padding-top: 16px;
			text-align: center;
		}

		&__load-more-btn {
			background: none;
			border: 1px solid #d1d5db;
			border-radius: 8px;
			padding: 8px 24px;
			font-size: 14px;
			color: #4b5563;
			cursor: pointer;
			transition: all 0.2s ease;

			&:hover:not(:disabled) {
				background: #f9fafb;
				border-color: #9ca3af;
			}

			&:disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
