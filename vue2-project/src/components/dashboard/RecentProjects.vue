<template>
	<div class="recent-projects">
		<div class="recent-projects__header">
			<h3 class="recent-projects__title">最近專案</h3>
			<router-link to="/projects" class="recent-projects__view-all">
				查看全部 →
			</router-link>
		</div>

		<!-- 無專案狀態 -->
		<div v-if="recentProjects.length === 0" class="recent-projects__empty">
			<p>目前沒有任何專案</p>
		</div>

		<!-- 專案卡片列表 -->
		<div v-else class="recent-projects__list">
			<router-link
				v-for="project in recentProjects"
				:key="project.id"
				:to="`/projects/${project.id}`"
				class="recent-projects__card"
			>
				<!-- 專案狀態指示器 -->
				<span
					class="recent-projects__status-dot"
					:class="`recent-projects__status-dot--${project.status}`"
				></span>

				<!-- 專案資訊 -->
				<div class="recent-projects__card-body">
					<h4 class="recent-projects__card-name">{{ project.name }}</h4>
					<p class="recent-projects__card-description">
						{{ project.description | truncate(60) }}
					</p>
				</div>

				<!-- 進度與成員資訊 -->
				<div class="recent-projects__card-footer">
					<div class="recent-projects__progress">
						<div class="recent-projects__progress-bar">
							<div
								class="recent-projects__progress-fill"
								:style="{ width: getProgressPercent(project) + '%' }"
							></div>
						</div>
						<span class="recent-projects__progress-text">
							{{ getProgressPercent(project) }}%
						</span>
					</div>
					<div class="recent-projects__members">
						<span class="recent-projects__member-count">
							{{ project.members ? project.members.length : 0 }} 位成員
						</span>
					</div>
				</div>
			</router-link>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";
	import { Project } from "@/types/models";

	@Component({
		name: "RecentProjects",
	})
	export default class RecentProjects extends Vue {
		/**
		 * 從 Vuex 取得最近的 5 個專案（依更新時間排序）
		 */
		get recentProjects(): Project[] {
			const projects: Project[] = this.$store.state.projects.projects || [];
			return [...projects]
				.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
				.slice(0, 5);
		}

		/**
		 * 計算專案的完成百分比
		 * @param project - 專案物件
		 * @returns 完成百分比（0-100）
		 */
		getProgressPercent(project: Project): number {
			if (!project.taskCount || project.taskCount === 0) return 0;
			return Math.round((project.completedTaskCount / project.taskCount) * 100);
		}
	}
</script>

<style lang="scss" scoped>
	.recent-projects {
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

		&__view-all {
			font-size: 13px;
			color: #4f46e5;
			text-decoration: none;

			&:hover {
				text-decoration: underline;
			}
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
			gap: 12px;
		}

		&__card {
			display: block;
			padding: 16px;
			border: 1px solid #e5e7eb;
			border-radius: 10px;
			text-decoration: none;
			color: inherit;
			transition: all 0.2s ease;

			&:hover {
				border-color: #a5b4fc;
				box-shadow: 0 2px 8px rgba(79, 70, 229, 0.08);
			}
		}

		&__status-dot {
			display: inline-block;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			margin-bottom: 8px;

			&--active { background: #059669; }
			&--on_hold { background: #d97706; }
			&--archived { background: #9ca3af; }
		}

		&__card-body {
			margin-bottom: 12px;
		}

		&__card-name {
			font-size: 15px;
			font-weight: 600;
			color: #111827;
			margin: 0 0 4px;
		}

		&__card-description {
			font-size: 13px;
			color: #6b7280;
			margin: 0;
			line-height: 1.4;
		}

		&__card-footer {
			display: flex;
			justify-content: space-between;
			align-items: center;
		}

		&__progress {
			display: flex;
			align-items: center;
			gap: 8px;
			flex: 1;
			max-width: 200px;
		}

		&__progress-bar {
			flex: 1;
			height: 6px;
			background: #e5e7eb;
			border-radius: 3px;
			overflow: hidden;
		}

		&__progress-fill {
			height: 100%;
			background: #4f46e5;
			border-radius: 3px;
			transition: width 0.3s ease;
		}

		&__progress-text {
			font-size: 12px;
			font-weight: 600;
			color: #4b5563;
			min-width: 32px;
		}

		&__members {
			flex-shrink: 0;
		}

		&__member-count {
			font-size: 12px;
			color: #9ca3af;
		}
	}
</style>
