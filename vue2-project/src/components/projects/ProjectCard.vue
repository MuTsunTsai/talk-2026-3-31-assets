<template>
	<div class="project-card" @click="handleClick">
		<!-- 卡片標頭：名稱與狀態 -->
		<div class="project-card__header">
			<h3 class="project-card__name">{{ project.name }}</h3>
			<span :class="['project-card__status', `project-card__status--${project.status}`]">
				{{ statusLabel }}
			</span>
		</div>

		<!-- 專案描述，使用截斷過濾器 -->
		<p class="project-card__description">
			{{ project.description | truncate(80) }}
		</p>

		<!-- 進度條 -->
		<div class="project-card__progress">
			<div class="progress-bar">
				<div
					class="progress-bar__fill"
					:style="{ width: progressPercent + '%' }"
				></div>
			</div>
			<span class="project-card__task-count">
				{{ project.completedTaskCount }}/{{ project.taskCount }} 任務完成
			</span>
		</div>

		<!-- 底部：成員頭像與最後更新時間 -->
		<div class="project-card__footer">
			<div class="project-card__members">
				<div
					v-for="(member, idx) in displayedMembers"
					:key="member.id"
					class="project-card__avatar"
					:style="{ zIndex: displayedMembers.length - idx }"
					:title="member.name"
				>
					{{ member.name.charAt(0) }}
				</div>
				<span v-if="extraMembersCount > 0" class="project-card__avatar project-card__avatar--extra">
					+{{ extraMembersCount }}
				</span>
			</div>
			<span class="project-card__updated">
				最後更新 {{ project.updatedAt | relativeTime }}
			</span>
		</div>

		<!-- 編輯按鈕 -->
		<button class="project-card__edit-btn" @click.stop="handleEdit">
			編輯
		</button>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Project, User } from "@/types/models";
	import { ProjectStatus } from "@/types/enums";

	// 專案卡片元件，顯示單一專案的摘要資訊
	@Component({
		filters: {
			// 本地截斷過濾器
			truncate(value: string, length: number): string {
				if (!value) return "";
				if (value.length <= length) return value;
				return value.substring(0, length) + "...";
			},
		},
	})
	export default class ProjectCard extends Vue {
		// 專案資料
		@Prop({ type: Object, required: true })
		readonly project!: Project;

		// 最多顯示的成員頭像數量
		readonly maxVisibleMembers: number = 4;

		// 計算進度百分比
		get progressPercent(): number {
			if (this.project.taskCount === 0) return 0;
			return Math.round(
				(this.project.completedTaskCount / this.project.taskCount) * 100
			);
		}

		// 取得狀態標籤文字
		get statusLabel(): string {
			const labels: Record<ProjectStatus, string> = {
				[ProjectStatus.Active]: "進行中",
				[ProjectStatus.Archived]: "已封存",
				[ProjectStatus.OnHold]: "暫停中",
			};
			return labels[this.project.status] || "未知";
		}

		// 要顯示的成員（限制數量）
		get displayedMembers(): User[] {
			return this.project.members.slice(0, this.maxVisibleMembers);
		}

		// 超出顯示數量的成員人數
		get extraMembersCount(): number {
			return Math.max(0, this.project.members.length - this.maxVisibleMembers);
		}

		// 點擊卡片事件
		@Emit("click")
		handleClick(): Project {
			return this.project;
		}

		// 編輯按鈕事件
		@Emit("edit")
		handleEdit(): Project {
			return this.project;
		}
	}
</script>

<style lang="scss" scoped>
	.project-card {
		position: relative;
		padding: 20px;
		border: 1px solid #ebeef5;
		border-radius: 12px;
		background: var(--color-surface);
		cursor: pointer;
		transition: all 0.3s ease;

		// 懸停效果
		&:hover {
			transform: translateY(-4px);
			box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
			border-color: #409eff;
		}

		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 8px;
		}

		&__name {
			font-size: 16px;
			font-weight: 600;
			color: #303133;
			margin: 0;
		}

		&__status {
			font-size: 12px;
			padding: 2px 8px;
			border-radius: 10px;
			font-weight: 500;

			&--Active {
				background: #e1f3d8;
				color: #67c23a;
			}

			&--Archived {
				background: #f0f0f0;
				color: #909399;
			}

			&--OnHold {
				background: #fdf6ec;
				color: #e6a23c;
			}
		}

		&__description {
			font-size: 13px;
			color: #606266;
			line-height: 1.5;
			margin: 0 0 12px;
		}

		&__progress {
			margin-bottom: 14px;

			.progress-bar {
				height: 6px;
				background: #ebeef5;
				border-radius: 3px;
				overflow: hidden;
				margin-bottom: 4px;

				&__fill {
					height: 100%;
					background: linear-gradient(90deg, #409eff, #67c23a);
					border-radius: 3px;
					transition: width 0.4s ease;
				}
			}
		}

		&__task-count {
			font-size: 12px;
			color: #909399;
		}

		&__footer {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		&__members {
			display: flex;
			align-items: center;
		}

		&__avatar {
			width: 28px;
			height: 28px;
			border-radius: 50%;
			background: #409eff;
			color: #fff;
			font-size: 12px;
			display: flex;
			align-items: center;
			justify-content: center;
			border: 2px solid #fff;
			margin-left: -8px;

			&:first-child {
				margin-left: 0;
			}

			&--extra {
				background: #909399;
				font-size: 10px;
			}
		}

		&__updated {
			font-size: 12px;
			color: #c0c4cc;
		}

		&__edit-btn {
			position: absolute;
			top: 12px;
			right: 12px;
			padding: 4px 12px;
			font-size: 12px;
			border: 1px solid #dcdfe6;
			border-radius: 4px;
			background: var(--color-surface);
			color: #606266;
			cursor: pointer;
			opacity: 0;
			transition: opacity 0.2s;
		}

		&:hover &__edit-btn {
			opacity: 1;
		}
	}
</style>
