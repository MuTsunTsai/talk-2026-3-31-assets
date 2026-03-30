<template>
	<div class="task-comment">
		<!-- 作者頭像 -->
		<div class="task-comment__avatar-wrapper">
			<img
				:src="comment.author.avatar"
				:alt="comment.author.name"
				class="task-comment__avatar"
			/>
		</div>

		<!-- 留言內容 -->
		<div class="task-comment__content">
			<!-- 標題列：作者名稱 + 時間 -->
			<div class="task-comment__header">
				<span class="task-comment__author">{{ comment.author.name }}</span>
				<!-- 使用全域過濾器顯示相對時間 -->
				<span class="task-comment__time">
					{{ comment.createdAt | relativeTime }}
				</span>
				<span
					v-if="isEdited"
					class="task-comment__edited"
					:title="'編輯於 ' + comment.updatedAt"
				>
					（已編輯）
				</span>
			</div>

			<!-- 留言本文 -->
			<div v-if="!isEditing" class="task-comment__body">
				<p>{{ comment.content }}</p>
			</div>

			<!-- 編輯模式 -->
			<div v-else class="task-comment__edit-form">
				<textarea
					v-model="editedContent"
					class="task-comment__textarea"
					rows="3"
				></textarea>
				<div class="task-comment__edit-actions">
					<button class="btn btn--primary btn--sm" @click="saveEdit">
						儲存
					</button>
					<button class="btn btn--secondary btn--sm" @click="cancelEdit">
						取消
					</button>
				</div>
			</div>

			<!-- 操作按鈕（僅限自己的留言） -->
			<div v-if="isOwnComment && !isEditing" class="task-comment__actions">
				<button
					class="task-comment__action-btn"
					@click="startEdit"
				>
					編輯
				</button>
				<button
					class="task-comment__action-btn task-comment__action-btn--danger"
					@click="onDelete"
				>
					刪除
				</button>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { Comment, User } from "@/types/models";

	@Component
	export default class TaskComment extends Vue {
		// 留言資料
		@Prop({ type: Object, required: true })
		readonly comment!: Comment;

		// 是否正在編輯
		isEditing: boolean = false;

		// 編輯中的內容
		editedContent: string = "";

		// 目前登入的使用者
		get currentUser(): User | null {
			return this.$store.state.auth.user;
		}

		// 判斷是否為自己的留言
		get isOwnComment(): boolean {
			if (!this.currentUser) {
				return false;
			}
			return this.comment.author.id === this.currentUser.id;
		}

		// 判斷是否曾被編輯
		get isEdited(): boolean {
			return this.comment.updatedAt !== this.comment.createdAt;
		}

		// 開始編輯
		startEdit(): void {
			this.editedContent = this.comment.content;
			this.isEditing = true;
		}

		// 儲存編輯
		@Emit("edit")
		saveEdit(): { commentId: string; content: string } {
			this.isEditing = false;
			return {
				commentId: this.comment.id,
				content: this.editedContent,
			};
		}

		// 取消編輯
		cancelEdit(): void {
			this.isEditing = false;
			this.editedContent = "";
		}

		// 刪除留言
		@Emit("delete")
		onDelete(): string {
			return this.comment.id;
		}
	}
</script>

<style lang="scss" scoped>
	.task-comment {
		display: flex;
		gap: 12px;
		padding: 12px 0;

		& + & {
			border-top: 1px solid #f4f5f7;
		}

		&__avatar-wrapper {
			flex-shrink: 0;
		}

		&__avatar {
			width: 32px;
			height: 32px;
			border-radius: 50%;
			object-fit: cover;
		}

		&__content {
			flex: 1;
			min-width: 0;
		}

		&__header {
			display: flex;
			align-items: baseline;
			gap: 8px;
			margin-bottom: 4px;
		}

		&__author {
			font-size: 14px;
			font-weight: 600;
			color: #172b4d;
		}

		&__time {
			font-size: 12px;
			color: #6b778c;
		}

		&__edited {
			font-size: 12px;
			color: #97a0af;
			font-style: italic;
		}

		&__body {
			font-size: 14px;
			color: #172b4d;
			line-height: 1.5;

			p {
				margin: 0;
			}
		}

		&__edit-form {
			margin-top: 4px;
		}

		&__textarea {
			width: 100%;
			padding: 8px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 14px;
			resize: vertical;
		}

		&__edit-actions {
			display: flex;
			gap: 8px;
			margin-top: 8px;
		}

		&__actions {
			display: flex;
			gap: 12px;
			margin-top: 4px;
		}

		&__action-btn {
			border: none;
			background: none;
			padding: 0;
			font-size: 12px;
			color: #6b778c;
			cursor: pointer;
			text-decoration: underline;

			&:hover {
				color: #172b4d;
			}

			&--danger:hover {
				color: #de350b;
			}
		}
	}

	.btn {
		padding: 4px 12px;
		border: none;
		border-radius: 4px;
		font-size: 13px;
		cursor: pointer;

		&--sm {
			padding: 4px 10px;
		}

		&--primary {
			background-color: #0052cc;
			color: #fff;
		}

		&--secondary {
			background-color: #dfe1e6;
			color: #172b4d;
		}
	}
</style>
