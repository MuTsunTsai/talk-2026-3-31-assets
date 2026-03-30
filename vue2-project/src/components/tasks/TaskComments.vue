<template>
	<div class="task-comments">
		<!-- 留言列表 -->
		<div class="task-comments__list">
			<TaskComment
				v-for="comment in comments"
				:key="comment.id"
				:comment="comment"
				@edit="onEditComment"
				@delete="onDeleteComment"
			/>

			<!-- 空狀態 -->
			<div v-if="comments.length === 0" class="task-comments__empty">
				<p>目前沒有留言</p>
				<p class="task-comments__empty-hint">在下方輸入第一則留言</p>
			</div>
		</div>

		<!-- 新增留言區域 -->
		<div class="task-comments__form">
			<div class="task-comments__avatar-wrapper">
				<img
					v-if="currentUser"
					:src="currentUser.avatar"
					:alt="currentUser.name"
					class="task-comments__avatar"
				/>
			</div>
			<div class="task-comments__input-wrapper">
				<textarea
					v-model="newComment"
					class="task-comments__textarea"
					rows="3"
					placeholder="撰寫留言..."
					@keydown.ctrl.enter="submitComment"
				></textarea>
				<div class="task-comments__actions">
					<span class="task-comments__hint">
						按 Ctrl + Enter 快速送出
					</span>
					<button
						class="btn btn--primary"
						:disabled="!newComment.trim()"
						@click="submitComment"
					>
						送出留言
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { Comment, User } from "@/types/models";
	import TaskComment from "./TaskComment.vue";

	@Component({
		components: {
			TaskComment,
		},
	})
	export default class TaskComments extends Vue {
		// 任務 ID
		@Prop({ type: String, required: true })
		readonly taskId!: string;

		// 新留言內容
		newComment: string = "";

		// 從 Vuex state 取得留言列表
		get comments(): Comment[] {
			return this.$store.state.tasks.comments || [];
		}

		// 目前登入的使用者
		get currentUser(): User | null {
			return this.$store.state.auth.user;
		}

		// 元件掛載時載入留言
		mounted(): void {
			this.$store.dispatch("tasks/fetchComments", this.taskId);
		}

		// 送出新留言
		submitComment(): void {
			const content = this.newComment.trim();
			if (!content) {
				return;
			}

			this.$store.dispatch("tasks/addComment", {
				taskId: this.taskId,
				content,
			}).then(() => {
				this.newComment = "";
			});
		}

		// 編輯留言
		onEditComment(payload: { commentId: string; content: string }): void {
			this.$store.dispatch("tasks/updateComment", {
				taskId: this.taskId,
				commentId: payload.commentId,
				content: payload.content,
			});
		}

		// 刪除留言
		onDeleteComment(commentId: string): void {
			if (confirm("確定要刪除此留言嗎？")) {
				this.$store.dispatch("tasks/deleteComment", {
					taskId: this.taskId,
					commentId,
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.task-comments {
		&__list {
			margin-bottom: 16px;
		}

		&__empty {
			text-align: center;
			padding: 24px;
			color: #6b778c;
			font-size: 14px;
		}

		&__empty-hint {
			font-size: 12px;
			color: #97a0af;
			margin-top: 4px;
		}

		&__form {
			display: flex;
			gap: 12px;
			padding-top: 16px;
			border-top: 1px solid #ebecf0;
		}

		&__avatar-wrapper {
			flex-shrink: 0;
		}

		&__avatar {
			width: 36px;
			height: 36px;
			border-radius: 50%;
			object-fit: cover;
		}

		&__input-wrapper {
			flex: 1;
		}

		&__textarea {
			width: 100%;
			padding: 10px 12px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 14px;
			resize: vertical;
			transition: border-color 0.2s ease;

			&:focus {
				border-color: #0065ff;
				outline: none;
				box-shadow: 0 0 0 2px rgba(0, 101, 255, 0.2);
			}
		}

		&__actions {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-top: 8px;
		}

		&__hint {
			font-size: 12px;
			color: #97a0af;
		}
	}

	.btn {
		padding: 6px 16px;
		border: none;
		border-radius: 4px;
		font-size: 14px;
		cursor: pointer;

		&--primary {
			background-color: #0052cc;
			color: #fff;

			&:disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}
	}
</style>
