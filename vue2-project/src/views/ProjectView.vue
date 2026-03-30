<template>
	<div class="project-view-page">
		<base-spinner v-if="loading" size="large" class="page-spinner" />

		<template v-else-if="project">
			<project-detail :project="project">
				<router-view :project="project" />
			</project-detail>
		</template>

		<base-empty-state
			v-else
			title="找不到專案"
			description="該專案可能已被刪除或您沒有存取權限。"
			icon="folder"
		>
			<base-button type="primary" @click="goToProjects">
				返回專案列表
			</base-button>
		</base-empty-state>
	</div>
</template>

<script lang="ts">
	import { Component, Vue, Watch } from "vue-property-decorator";

	// 單一專案檢視頁面元件
	@Component({
		components: {
			ProjectDetail: () => import("@/components/projects/ProjectDetail.vue"),
		},
	})
	export default class ProjectView extends Vue {
		// 載入狀態
		loading = false;

		// 取得目前專案資料
		get project(): Record<string, unknown> | null {
			return this.$store.getters["projects/currentProject"];
		}

		// 取得路由中的專案 ID
		get projectId(): string {
			return this.$route.params.projectId;
		}

		// 元件掛載時載入專案資料
		mounted(): void {
			this.fetchProject();
		}

		// 監聽路由參數變更，重新載入專案資料
		@Watch("$route.params.projectId")
		onProjectIdChange(): void {
			this.fetchProject();
		}

		// 載入專案資料
		async fetchProject(): Promise<void> {
			if (!this.projectId) return;

			this.loading = true;
			try {
				await this.$store.dispatch("projects/fetchProject", this.projectId);
				// 設定麵包屑
				this.$store.dispatch("ui/setBreadcrumbs", [
					{ label: "首頁", to: "/" },
					{ label: "專案列表", to: "/projects" },
					{ label: this.project?.name as string || "專案詳情" },
				]);
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "載入專案失敗", type: "error" });
			} finally {
				this.loading = false;
			}
		}

		// 返回專案列表
		goToProjects(): void {
			this.$router.push({ path: "/projects" });
		}
	}
</script>

<style lang="scss" scoped>
	.project-view-page {
		padding: 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
		min-height: 400px;
	}

	.page-spinner {
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 300px;
	}
</style>
