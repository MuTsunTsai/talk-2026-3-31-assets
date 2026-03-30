<template>
	<div class="project-detail">
		<!-- 專案概覽標頭 -->
		<div class="project-detail__header">
			<div class="project-detail__title-row">
				<h1 class="project-detail__name">{{ project.name }}</h1>
				<span :class="['project-detail__status', `project-detail__status--${project.status}`]">
					{{ statusLabel }}
				</span>
			</div>
			<p class="project-detail__description">{{ project.description }}</p>
		</div>

		<!-- 統計資訊卡片 -->
		<div class="project-detail__stats">
			<div class="stat-card">
				<span class="stat-card__value">{{ project.taskCount }}</span>
				<span class="stat-card__label">總任務數</span>
			</div>
			<div class="stat-card">
				<span class="stat-card__value">{{ project.completedTaskCount }}</span>
				<span class="stat-card__label">已完成</span>
			</div>
			<div class="stat-card">
				<span class="stat-card__value">{{ progressPercent }}%</span>
				<span class="stat-card__label">完成率</span>
			</div>
			<div class="stat-card">
				<span class="stat-card__value">{{ project.members.length }}</span>
				<span class="stat-card__label">成員數</span>
			</div>
		</div>

		<!-- 擁有者資訊 -->
		<div class="project-detail__owner">
			<span class="project-detail__owner-label">專案擁有者：</span>
			<div class="project-detail__owner-info">
				<div class="owner-avatar">{{ project.owner.name.charAt(0) }}</div>
				<span class="owner-name">{{ project.owner.name }}</span>
			</div>
		</div>

		<!-- 成員列表預覽 -->
		<div class="project-detail__members-preview">
			<h3>專案成員</h3>
			<div class="members-row">
				<div
					v-for="member in project.members"
					:key="member.id"
					class="member-chip"
				>
					<span class="member-chip__avatar">{{ member.name.charAt(0) }}</span>
					<span class="member-chip__name">{{ member.name }}</span>
				</div>
			</div>
		</div>

		<!-- 分頁導覽 -->
		<BaseTabs :tabs="tabs" :active-tab="activeTab" @tab-change="onTabChange">
			<template #看板>
				<div class="project-detail__tab-content">
					<p>看板檢視內容區域</p>
				</div>
			</template>
			<template #時間軸>
				<div class="project-detail__tab-content">
					<p>時間軸檢視內容區域</p>
				</div>
			</template>
			<template #成員>
				<div class="project-detail__tab-content">
					<p>成員管理內容區域</p>
				</div>
			</template>
			<template #設定>
				<div class="project-detail__tab-content">
					<p>專案設定內容區域</p>
				</div>
			</template>
		</BaseTabs>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { Project } from "@/types/models";
	import { ProjectStatus } from "@/types/enums";
	import BaseTabs from "@/components/common/BaseTabs.vue";

	// 專案詳細資訊元件，包含完整概覽與分頁導覽
	@Component({
		components: {
			BaseTabs,
		},
	})
	export default class ProjectDetail extends Vue {
		// 專案資料
		@Prop({ type: Object, required: true })
		readonly project!: Project;

		// 目前的分頁標籤
		activeTab: string = "看板";

		// 分頁標籤列表
		get tabs(): string[] {
			return ["看板", "時間軸", "成員", "設定"];
		}

		// 計算完成率
		get progressPercent(): number {
			if (this.project.taskCount === 0) return 0;
			return Math.round(
				(this.project.completedTaskCount / this.project.taskCount) * 100
			);
		}

		// 取得狀態顯示文字
		get statusLabel(): string {
			const labels: Record<ProjectStatus, string> = {
				[ProjectStatus.Active]: "進行中",
				[ProjectStatus.Archived]: "已封存",
				[ProjectStatus.OnHold]: "暫停中",
			};
			return labels[this.project.status] || "未知";
		}

		// 切換分頁
		onTabChange(tab: string): void {
			this.activeTab = tab;
		}
	}
</script>

<style lang="scss" scoped>
	.project-detail {
		max-width: 960px;
		margin: 0 auto;

		&__header {
			margin-bottom: 24px;
		}

		&__title-row {
			display: flex;
			align-items: center;
			gap: 12px;
			margin-bottom: 8px;
		}

		&__name {
			font-size: 24px;
			font-weight: 700;
			color: #303133;
			margin: 0;
		}

		&__status {
			font-size: 13px;
			padding: 3px 10px;
			border-radius: 12px;
			font-weight: 500;

			&--Active { background: #e1f3d8; color: #67c23a; }
			&--Archived { background: #f0f0f0; color: #909399; }
			&--OnHold { background: #fdf6ec; color: #e6a23c; }
		}

		&__description {
			font-size: 14px;
			color: #606266;
			line-height: 1.6;
			margin: 0;
		}

		&__stats {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			gap: 16px;
			margin-bottom: 24px;

			.stat-card {
				background: #f5f7fa;
				padding: 16px;
				border-radius: 8px;
				text-align: center;

				&__value {
					display: block;
					font-size: 28px;
					font-weight: 700;
					color: #409eff;
				}

				&__label {
					display: block;
					font-size: 13px;
					color: #909399;
					margin-top: 4px;
				}
			}
		}

		&__owner {
			display: flex;
			align-items: center;
			gap: 8px;
			margin-bottom: 24px;
			font-size: 14px;

			&-label {
				color: #909399;
			}

			&-info {
				display: flex;
				align-items: center;
				gap: 8px;
			}

			.owner-avatar {
				width: 32px;
				height: 32px;
				border-radius: 50%;
				background: #409eff;
				color: #fff;
				display: flex;
				align-items: center;
				justify-content: center;
				font-size: 14px;
				font-weight: 600;
			}

			.owner-name {
				font-weight: 500;
				color: #303133;
			}
		}

		&__members-preview {
			margin-bottom: 24px;

			h3 {
				font-size: 16px;
				color: #303133;
				margin: 0 0 12px;
			}

			.members-row {
				display: flex;
				flex-wrap: wrap;
				gap: 8px;
			}

			.member-chip {
				display: flex;
				align-items: center;
				gap: 6px;
				padding: 4px 12px 4px 4px;
				background: #f5f7fa;
				border-radius: 20px;

				&__avatar {
					width: 24px;
					height: 24px;
					border-radius: 50%;
					background: #67c23a;
					color: #fff;
					display: flex;
					align-items: center;
					justify-content: center;
					font-size: 11px;
				}

				&__name {
					font-size: 13px;
					color: #606266;
				}
			}
		}

		&__tab-content {
			padding: 24px 0;
			min-height: 200px;
			color: #606266;
		}
	}
</style>
