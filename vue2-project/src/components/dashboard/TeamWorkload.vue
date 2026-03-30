<template>
	<div class="team-workload">
		<div class="team-workload__header">
			<h3 class="team-workload__title">團隊工作量</h3>
			<span class="team-workload__subtitle">各成員任務分配</span>
		</div>

		<!-- 無資料狀態 -->
		<div v-if="memberWorkloads.length === 0" class="team-workload__empty">
			<p>目前沒有團隊成員資料</p>
		</div>

		<!-- 成員列表 -->
		<div v-else class="team-workload__list">
			<div
				v-for="member in memberWorkloads"
				:key="member.userId"
				class="team-workload__member"
			>
				<!-- 頭像 -->
				<div class="team-workload__avatar">
					<BaseAvatar
						v-if="member.avatar"
						:src="member.avatar"
						:alt="member.name"
						size="sm"
					/>
					<span v-else class="team-workload__avatar-fallback">
						{{ member.name.charAt(0) }}
					</span>
				</div>

				<!-- 成員資訊與工作量條 -->
				<div class="team-workload__info">
					<div class="team-workload__name-row">
						<span class="team-workload__name">{{ member.name }}</span>
						<span class="team-workload__task-count">{{ member.taskCount }} 項任務</span>
					</div>

					<!-- 工作量長條圖 -->
					<div class="team-workload__bar-container">
						<div class="team-workload__bar-track">
							<div
								class="team-workload__bar-fill"
								:class="getBarColorClass(member.taskCount)"
								:style="{ width: getBarWidth(member.taskCount) + '%' }"
							></div>
						</div>
					</div>

					<!-- 任務狀態細分 -->
					<div class="team-workload__breakdown">
						<span class="team-workload__breakdown-item team-workload__breakdown-item--progress">
							進行中 {{ member.inProgressCount }}
						</span>
						<span class="team-workload__breakdown-item team-workload__breakdown-item--review">
							審核中 {{ member.inReviewCount }}
						</span>
						<span class="team-workload__breakdown-item team-workload__breakdown-item--done">
							已完成 {{ member.doneCount }}
						</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { Task } from "@/types/models";

	// 成員工作量資料結構
	interface MemberWorkload {
		userId: string;
		name: string;
		avatar: string;
		taskCount: number;
		inProgressCount: number;
		inReviewCount: number;
		doneCount: number;
	}

	@Component({
		name: "TeamWorkload",
	})
	export default class TeamWorkload extends Vue {
		/**
		 * 計算各成員的工作量分配
		 * 依據 Vuex 中的任務列表，以指派人分組統計
		 */
		get memberWorkloads(): MemberWorkload[] {
			const tasks: Task[] = this.$store.state.tasks.tasks || [];
			const workloadMap: Record<string, MemberWorkload> = {};

			for (const task of tasks) {
				if (!task.assignee) continue;

				const userId = task.assignee.id;
				if (!workloadMap[userId]) {
					workloadMap[userId] = {
						userId,
						name: task.assignee.name,
						avatar: task.assignee.avatar || "",
						taskCount: 0,
						inProgressCount: 0,
						inReviewCount: 0,
						doneCount: 0,
					};
				}

				workloadMap[userId].taskCount++;

				if (task.status === "in_progress") {
					workloadMap[userId].inProgressCount++;
				} else if (task.status === "in_review") {
					workloadMap[userId].inReviewCount++;
				} else if (task.status === "done") {
					workloadMap[userId].doneCount++;
				}
			}

			// 依任務數量由多到少排序
			return Object.values(workloadMap).sort((a, b) => b.taskCount - a.taskCount);
		}

		/**
		 * 所有成員中的最大任務數量，用來計算長條圖比例
		 */
		get maxTaskCount(): number {
			if (this.memberWorkloads.length === 0) return 1;
			return Math.max(...this.memberWorkloads.map(m => m.taskCount), 1);
		}

		/**
		 * 計算長條圖的寬度百分比
		 * @param taskCount - 該成員的任務數量
		 * @returns 寬度百分比（0-100）
		 */
		getBarWidth(taskCount: number): number {
			return Math.round((taskCount / this.maxTaskCount) * 100);
		}

		/**
		 * 依任務數量回傳對應的顏色 CSS 類別
		 * @param taskCount - 該成員的任務數量
		 * @returns CSS 類別名稱
		 */
		getBarColorClass(taskCount: number): string {
			if (taskCount >= 10) return "team-workload__bar-fill--heavy";
			if (taskCount >= 5) return "team-workload__bar-fill--moderate";
			return "team-workload__bar-fill--light";
		}
	}
</script>

<style lang="scss" scoped>
	.team-workload {
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
		border: 1px solid #f3f4f6;
		padding: 24px;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 20px;
		}

		&__title {
			font-size: 16px;
			font-weight: 700;
			color: #111827;
			margin: 0;
		}

		&__subtitle {
			font-size: 13px;
			color: #9ca3af;
		}

		&__empty {
			text-align: center;
			padding: 32px 0;
			color: #9ca3af;
			font-size: 14px;
		}

		&__list {
			display: flex;
			flex-direction: column;
			gap: 18px;
		}

		&__member {
			display: flex;
			align-items: flex-start;
			gap: 12px;
		}

		&__avatar {
			flex-shrink: 0;
			width: 36px;
			height: 36px;
		}

		&__avatar-fallback {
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

		&__info {
			flex: 1;
			min-width: 0;
		}

		&__name-row {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 6px;
		}

		&__name {
			font-size: 14px;
			font-weight: 600;
			color: #111827;
		}

		&__task-count {
			font-size: 12px;
			color: #6b7280;
		}

		&__bar-container {
			margin-bottom: 6px;
		}

		&__bar-track {
			width: 100%;
			height: 8px;
			background: #f3f4f6;
			border-radius: 4px;
			overflow: hidden;
		}

		&__bar-fill {
			height: 100%;
			border-radius: 4px;
			transition: width 0.4s ease;

			&--light {
				background: linear-gradient(90deg, #818cf8, #a78bfa);
			}

			&--moderate {
				background: linear-gradient(90deg, #f59e0b, #f97316);
			}

			&--heavy {
				background: linear-gradient(90deg, #ef4444, #dc2626);
			}
		}

		&__breakdown {
			display: flex;
			gap: 12px;
		}

		&__breakdown-item {
			font-size: 11px;
			font-weight: 500;

			&--progress { color: #2563eb; }
			&--review { color: #d97706; }
			&--done { color: #059669; }
		}
	}
</style>
