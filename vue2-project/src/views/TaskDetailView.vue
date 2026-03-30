<template>
	<div class="task-detail-page">
		<base-spinner v-if="loading" size="large" class="page-spinner" />

		<template v-else-if="task">
			<div class="task-detail-layout">
				<div class="task-main">
					<task-detail
						:task="task"
						@update="handleTaskUpdate"
						@delete="handleTaskDelete"
					/>

					<base-card title="留言討論" class="task-section">
						<task-comments
							:task-id="taskId"
							:comments="task.comments || []"
						/>
					</base-card>
				</div>

				<div class="task-sidebar">
					<base-card title="附件" class="task-section">
						<task-attachments
							:task-id="taskId"
							:attachments="task.attachments || []"
							@upload="handleUpload"
						/>
					</base-card>
				</div>
			</div>
		</template>

		<base-empty-state
			v-else
			title="找不到任務"
			description="該任務可能已被刪除或您沒有存取權限。"
			icon="clipboard"
		>
			<base-button variant="primary" @click="goBack">
				返回上一頁
			</base-button>
		</base-empty-state>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 任務詳情頁面元件
	@Component({
		components: {
			TaskDetail: () => import("@/components/tasks/TaskDetail.vue"),
			TaskComments: () => import("@/components/tasks/TaskComments.vue"),
			TaskAttachments: () => import("@/components/tasks/TaskAttachments.vue"),
		},
	})
	export default class TaskDetailView extends Vue {
		// 載入狀態
		loading = false;

		// 取得目前任務資料
		get task(): Record<string, unknown> | null {
			return this.$store.state.tasks.currentTask;
		}

		// 取得路由中的任務 ID
		get taskId(): string {
			return this.$route.params.taskId;
		}

		// 取得路由中的專案 ID
		get projectId(): string {
			return this.$route.params.projectId;
		}

		// 元件掛載時載入任務資料
		mounted(): void {
			this.fetchTask();
		}

		// 載入任務資料並設定麵包屑
		async fetchTask(): Promise<void> {
			this.loading = true;
			try {
				await this.$store.dispatch("tasks/fetchTask", this.taskId);
				// 設定多層級麵包屑
				this.$store.dispatch("ui/setBreadcrumbs", [
					{ label: "首頁", to: "/" },
					{ label: "專案列表", to: "/projects" },
					{
						label: this.$store.getters["projects/currentProject"]?.name || "專案",
						to: `/projects/${this.projectId}`,
					},
					{ label: this.task?.title as string || "任務詳情" },
				]);
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "載入任務失敗", type: "error" });
			} finally {
				this.loading = false;
			}
		}

		// 處理任務更新
		async handleTaskUpdate(data: Record<string, unknown>): Promise<void> {
			try {
				await this.$store.dispatch("tasks/updateTask", {
					taskId: this.taskId,
					...data,
				});
				this.$store.dispatch("ui/showToast", { message: "任務已更新", type: "success" });
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "更新任務失敗", type: "error" });
			}
		}

		// 處理任務刪除
		async handleTaskDelete(): Promise<void> {
			try {
				await this.$store.dispatch("tasks/deleteTask", this.taskId);
				this.$store.dispatch("ui/showToast", { message: "任務已刪除", type: "success" });
				this.$router.push(`/projects/${this.projectId}/tasks`);
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "刪除任務失敗", type: "error" });
			}
		}

		// 處理附件上傳
		async handleUpload(file: File): Promise<void> {
			try {
				// 模擬附件上傳（此專案無實際後端）
				await new Promise(resolve => setTimeout(resolve, 500));
				console.log("附件上傳模擬完成:", file.name);
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "附件上傳失敗", type: "error" });
			}
		}

		// 返回上一頁
		goBack(): void {
			this.$router.go(-1);
		}
	}
</script>

<style lang="scss" scoped>
	.task-detail-page {
		padding: 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
	}

	.task-detail-layout {
		display: grid;
		grid-template-columns: 1fr 320px;
		gap: 1.5rem;
	}

	.task-main {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.task-sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.task-section {
		min-height: 150px;
	}

	.page-spinner {
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 300px;
	}

	@media (max-width: 768px) {
		.task-detail-layout {
			grid-template-columns: 1fr;
		}
	}
</style>
