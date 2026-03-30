<template>
	<div class="project-timeline">
		<!-- 時間軸標頭 -->
		<div class="project-timeline__header">
			<h2 class="project-timeline__title">專案時間軸</h2>
			<div class="project-timeline__group-toggle">
				<button
					:class="['group-btn', { active: groupBy === 'week' }]"
					@click="groupBy = 'week'"
				>
					按週
				</button>
				<button
					:class="['group-btn', { active: groupBy === 'month' }]"
					@click="groupBy = 'month'"
				>
					按月
				</button>
			</div>
		</div>

		<!-- 甘特圖式時間軸 -->
		<div class="project-timeline__chart">
			<!-- 時間刻度標頭 -->
			<div class="timeline-scale">
				<div class="timeline-scale__label">任務</div>
				<div class="timeline-scale__periods">
					<div
						v-for="period in periods"
						:key="period.key"
						class="timeline-scale__period"
					>
						{{ period.label | dateFormat }}
					</div>
				</div>
			</div>

			<!-- 任務列表 -->
			<div
				v-for="task in tasks"
				:key="task.id"
				class="timeline-row"
			>
				<div class="timeline-row__label" :title="task.name">
					{{ task.name }}
				</div>
				<div class="timeline-row__track">
					<div
						class="timeline-row__bar"
						:style="getBarStyle(task)"
						:class="`timeline-row__bar--${task.status}`"
					>
						<span class="timeline-row__bar-text">{{ task.name }}</span>
					</div>
				</div>
			</div>

			<!-- 無任務提示 -->
			<div v-if="tasks.length === 0" class="project-timeline__empty">
				<p>目前沒有任何任務可顯示</p>
			</div>
		</div>

		<!-- 圖例說明 -->
		<div class="project-timeline__legend">
			<div class="legend-item">
				<span class="legend-item__color legend-item__color--completed"></span>
				<span>已完成</span>
			</div>
			<div class="legend-item">
				<span class="legend-item__color legend-item__color--in-progress"></span>
				<span>進行中</span>
			</div>
			<div class="legend-item">
				<span class="legend-item__color legend-item__color--pending"></span>
				<span>待處理</span>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	// 任務資料介面
	interface TimelineTask {
		id: string;
		name: string;
		startDate: string;
		endDate: string;
		status: "completed" | "in-progress" | "pending";
	}

	// 時間區段介面
	interface TimePeriod {
		key: string;
		label: string;
		start: Date;
		end: Date;
	}

	// 專案時間軸元件，以甘特圖形式展示任務排程
	@Component
	export default class ProjectTimeline extends Vue {
		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 分組方式：按週或按月
		groupBy: "week" | "month" = "week";

		// 任務列表
		tasks: TimelineTask[] = [];

		// 時間軸起始日期
		get timelineStart(): Date {
			if (this.tasks.length === 0) return new Date();
			const dates = this.tasks.map(t => new Date(t.startDate).getTime());
			return new Date(Math.min(...dates));
		}

		// 時間軸結束日期
		get timelineEnd(): Date {
			if (this.tasks.length === 0) return new Date();
			const dates = this.tasks.map(t => new Date(t.endDate).getTime());
			return new Date(Math.max(...dates));
		}

		// 總天數範圍
		get totalDays(): number {
			const diff = this.timelineEnd.getTime() - this.timelineStart.getTime();
			return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
		}

		// 時間區段
		get periods(): TimePeriod[] {
			const result: TimePeriod[] = [];
			const current = new Date(this.timelineStart);

			while (current <= this.timelineEnd) {
				const periodStart = new Date(current);
				if (this.groupBy === "week") {
					current.setDate(current.getDate() + 7);
				} else {
					current.setMonth(current.getMonth() + 1);
				}
				result.push({
					key: periodStart.toISOString(),
					label: periodStart.toISOString().substring(0, 10),
					start: periodStart,
					end: new Date(current),
				});
			}

			return result;
		}

		// 計算任務條的樣式（位置與寬度）
		getBarStyle(task: TimelineTask): Record<string, string> {
			const taskStart = new Date(task.startDate).getTime();
			const taskEnd = new Date(task.endDate).getTime();
			const timelineStartMs = this.timelineStart.getTime();

			const leftPercent =
				((taskStart - timelineStartMs) / (this.totalDays * 86400000)) * 100;
			const widthPercent =
				((taskEnd - taskStart) / (this.totalDays * 86400000)) * 100;

			return {
				left: `${Math.max(0, leftPercent)}%`,
				width: `${Math.max(2, widthPercent)}%`,
			};
		}

		// 載入任務資料
		async loadTasks(): Promise<void> {
			this.tasks = await this.$store.dispatch(
				"projects/fetchTimelineTasks",
				this.projectId
			);
		}

		mounted(): void {
			this.loadTasks();
		}
	}
</script>

<style lang="scss" scoped>
	.project-timeline {
		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 20px;
		}

		&__title {
			font-size: 18px;
			font-weight: 600;
			color: #303133;
			margin: 0;
		}

		&__group-toggle {
			display: flex;
			gap: 4px;

			.group-btn {
				padding: 6px 14px;
				border: 1px solid #dcdfe6;
				background: var(--color-surface);
				border-radius: 4px;
				font-size: 13px;
				cursor: pointer;
				transition: all 0.2s;

				&.active {
					background: #409eff;
					color: #fff;
					border-color: #409eff;
				}
			}
		}

		&__chart {
			border: 1px solid #ebeef5;
			border-radius: 8px;
			overflow: hidden;
			background: var(--color-surface);
		}

		&__empty {
			text-align: center;
			padding: 40px 0;
			color: #909399;
			font-size: 14px;
		}

		&__legend {
			display: flex;
			gap: 20px;
			margin-top: 16px;
			padding: 0 4px;

			.legend-item {
				display: flex;
				align-items: center;
				gap: 6px;
				font-size: 13px;
				color: #606266;

				&__color {
					width: 12px;
					height: 12px;
					border-radius: 3px;

					&--completed { background: #67c23a; }
					&--in-progress { background: #409eff; }
					&--pending { background: #dcdfe6; }
				}
			}
		}
	}

	.timeline-scale {
		display: flex;
		border-bottom: 1px solid #ebeef5;
		background: #f5f7fa;

		&__label {
			width: 160px;
			min-width: 160px;
			padding: 10px 12px;
			font-size: 13px;
			font-weight: 600;
			color: #606266;
			border-right: 1px solid #ebeef5;
		}

		&__periods {
			display: flex;
			flex: 1;
		}

		&__period {
			flex: 1;
			padding: 10px 8px;
			font-size: 12px;
			color: #909399;
			text-align: center;
			border-right: 1px solid #ebeef5;

			&:last-child { border-right: none; }
		}
	}

	.timeline-row {
		display: flex;
		border-bottom: 1px solid #f0f0f0;

		&:last-child { border-bottom: none; }

		&__label {
			width: 160px;
			min-width: 160px;
			padding: 12px;
			font-size: 13px;
			color: #303133;
			border-right: 1px solid #ebeef5;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__track {
			flex: 1;
			position: relative;
			height: 40px;
		}

		&__bar {
			position: absolute;
			top: 8px;
			height: 24px;
			border-radius: 4px;
			display: flex;
			align-items: center;
			padding: 0 8px;
			transition: all 0.3s;

			&--completed { background: #67c23a; }
			&--in-progress { background: #409eff; }
			&--pending { background: #dcdfe6; }

			&-text {
				font-size: 11px;
				color: #fff;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}
		}
	}
</style>
