<template>
	<div class="projects-page">
		<div class="projects-header">
			<div class="header-left">
				<h1 class="page-title">專案列表</h1>
				<p class="page-subtitle">管理與檢視所有團隊專案</p>
			</div>
			<base-button type="primary" @click="showCreateModal = true">
				<span class="btn-icon">+</span>
				新增專案
			</base-button>
		</div>

		<project-filter
			:filters="filters"
			@change="handleFilterChange"
			class="projects-filter"
		/>

		<project-list
			:filters="filters"
			@select="navigateToProject"
		/>

		<base-modal
			:visible="showCreateModal"
			title="新增專案"
			@close="showCreateModal = false"
		>
			<project-form
				@submit="handleCreateProject"
				@cancel="showCreateModal = false"
			/>
		</base-modal>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 專案篩選條件介面
	interface ProjectFilters {
		search: string;
		status: string;
		sortBy: string;
	}

	// 專案列表頁面元件
	@Component({
		components: {
			ProjectList: () => import("@/components/projects/ProjectList.vue"),
			ProjectFilter: () => import("@/components/projects/ProjectFilter.vue"),
			ProjectForm: () => import("@/components/projects/ProjectForm.vue"),
		},
	})
	export default class Projects extends Vue {
		// 是否顯示新增專案的對話框
		showCreateModal = false;

		// 篩選條件
		filters: ProjectFilters = {
			search: "",
			status: "all",
			sortBy: "updatedAt",
		};

		// 元件掛載時設定麵包屑
		mounted(): void {
			this.$store.dispatch("ui/setBreadcrumbs", [
				{ label: "首頁", to: "/" },
				{ label: "專案列表" },
			]);
		}

		// 處理篩選條件變更
		handleFilterChange(newFilters: ProjectFilters): void {
			this.filters = { ...newFilters };
		}

		// 導向至指定專案
		navigateToProject(projectId: string): void {
			this.$router.push({ name: "ProjectView", params: { projectId } });
		}

		// 處理新增專案
		async handleCreateProject(projectData: Record<string, unknown>): Promise<void> {
			try {
				await this.$store.dispatch("projects/createProject", projectData);
				this.showCreateModal = false;
				this.$store.dispatch("ui/showToast", { message: "專案建立成功", type: "success" });
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "專案建立失敗", type: "error" });
			}
		}
	}
</script>

<style lang="scss" scoped>
	.projects-page {
		padding: 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
	}

	.projects-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	.header-left {
		flex: 1;
	}

	.page-title {
		font-size: 1.75rem;
		font-weight: 700;
		color: #1f2937;
		margin-bottom: 0.25rem;
	}

	.page-subtitle {
		color: #6b7280;
		font-size: 0.95rem;
	}

	.btn-icon {
		margin-right: 0.25rem;
		font-size: 1.1rem;
	}

	.projects-filter {
		margin-bottom: 1.5rem;
	}
</style>
