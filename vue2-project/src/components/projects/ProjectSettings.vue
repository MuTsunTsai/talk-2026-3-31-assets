<template>
	<div class="project-settings">
		<!-- 一般設定區塊 -->
		<section class="project-settings__section">
			<h2 class="project-settings__section-title">一般設定</h2>

			<div class="settings-field">
				<label class="settings-field__label">專案名稱</label>
				<input
					v-model="settings.name"
					type="text"
					class="settings-field__input"
					placeholder="請輸入專案名稱"
				/>
			</div>

			<div class="settings-field">
				<label class="settings-field__label">專案描述</label>
				<textarea
					v-model="settings.description"
					class="settings-field__textarea"
					placeholder="請輸入專案描述"
					rows="3"
				></textarea>
			</div>

			<div class="settings-field">
				<label class="settings-field__label">可見性</label>
				<select v-model="settings.visibility" class="settings-field__select">
					<option value="public">公開 - 所有團隊成員可見</option>
					<option value="private">私有 - 僅專案成員可見</option>
				</select>
			</div>

			<button class="btn btn--primary" @click="saveSettings">
				儲存設定
			</button>
		</section>

		<!-- 危險操作區塊 -->
		<section class="project-settings__section project-settings__section--danger">
			<h2 class="project-settings__section-title project-settings__section-title--danger">
				危險操作區域
			</h2>
			<p class="project-settings__danger-description">
				以下操作將會對專案造成不可逆的影響，請謹慎執行。
			</p>

			<div class="danger-actions">
				<!-- 封存專案 -->
				<div class="danger-action">
					<div class="danger-action__info">
						<h4>封存專案</h4>
						<p>封存後專案將被設為唯讀狀態，可以稍後恢復。</p>
					</div>
					<button class="btn btn--warning" @click="confirmArchive">
						封存專案
					</button>
				</div>

				<!-- 刪除專案 -->
				<div class="danger-action">
					<div class="danger-action__info">
						<h4>刪除專案</h4>
						<p>刪除後所有相關資料將永久移除，此操作無法復原。</p>
					</div>
					<button class="btn btn--danger" @click="confirmDelete">
						刪除專案
					</button>
				</div>
			</div>
		</section>

		<!-- 確認對話框 -->
		<BaseConfirmDialog
			:visible="showConfirmDialog"
			:title="confirmTitle"
			:message="confirmMessage"
			:confirm-type="confirmType"
			@confirm="onConfirm"
			@cancel="showConfirmDialog = false"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { Project } from "@/types/models";
	import BaseConfirmDialog from "@/components/common/BaseConfirmDialog.vue";

	// 設定資料介面
	interface SettingsData {
		name: string;
		description: string;
		visibility: string;
		[key: string]: string;
	}

	// 專案設定元件，包含一般設定與危險操作
	@Component({
		components: {
			BaseConfirmDialog,
		},
	})
	export default class ProjectSettings extends Vue {
		// 專案資料
		@Prop({ type: Object, required: true })
		readonly project!: Project;

		// 設定表單資料
		settings: SettingsData = {
			name: "",
			description: "",
			visibility: "public",
		};

		// 確認對話框狀態
		showConfirmDialog: boolean = false;
		confirmTitle: string = "";
		confirmMessage: string = "";
		confirmType: string = "danger";
		pendingAction: string = "";

		// 初始化設定資料
		created(): void {
			this.settings.name = this.project.name;
			this.settings.description = this.project.description;
			// 使用 $set 動態設定屬性，確保響應式追蹤
			this.$set(this.settings, "visibility", "public");
		}

		// 動態更新設定值
		updateSetting(key: string, value: string): void {
			this.$set(this.settings, key, value);
		}

		// 儲存設定
		saveSettings(): void {
			this.$emit("save", { ...this.settings });
		}

		// 確認封存操作
		confirmArchive(): void {
			this.confirmTitle = "封存專案";
			this.confirmMessage = `確定要封存專案「${this.project.name}」嗎？封存後專案將變為唯讀狀態。`;
			this.confirmType = "warning";
			this.pendingAction = "archive";
			this.showConfirmDialog = true;
		}

		// 確認刪除操作
		confirmDelete(): void {
			this.confirmTitle = "刪除專案";
			this.confirmMessage = `確定要永久刪除專案「${this.project.name}」嗎？此操作無法復原。`;
			this.confirmType = "danger";
			this.pendingAction = "delete";
			this.showConfirmDialog = true;
		}

		// 執行已確認的操作
		onConfirm(): void {
			this.showConfirmDialog = false;
			if (this.pendingAction === "archive") {
				this.$emit("archive", this.project.id);
			} else if (this.pendingAction === "delete") {
				this.$emit("delete", this.project.id);
			}
			this.pendingAction = "";
		}
	}
</script>

<style lang="scss" scoped>
	.project-settings {
		max-width: 720px;
		margin: 0 auto;

		&__section {
			background: var(--color-surface);
			border: 1px solid #ebeef5;
			border-radius: 12px;
			padding: 24px;
			margin-bottom: 24px;

			&--danger {
				border-color: #fde2e2;
			}
		}

		&__section-title {
			font-size: 18px;
			font-weight: 600;
			color: #303133;
			margin: 0 0 16px;

			&--danger {
				color: #f56c6c;
			}
		}

		&__danger-description {
			font-size: 14px;
			color: #909399;
			margin: 0 0 20px;
		}
	}

	.settings-field {
		margin-bottom: 16px;

		&__label {
			display: block;
			font-size: 14px;
			font-weight: 500;
			color: #606266;
			margin-bottom: 6px;
		}

		&__input,
		&__textarea,
		&__select {
			width: 100%;
			padding: 10px 12px;
			border: 1px solid #dcdfe6;
			border-radius: 6px;
			font-size: 14px;
			color: #303133;
			box-sizing: border-box;

			&:focus {
				outline: none;
				border-color: #409eff;
			}
		}

		&__textarea {
			resize: vertical;
		}
	}

	.danger-actions {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.danger-action {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px;
		background: #fef0f0;
		border-radius: 8px;

		&__info {
			h4 {
				font-size: 14px;
				font-weight: 600;
				color: #303133;
				margin: 0 0 4px;
			}

			p {
				font-size: 13px;
				color: #909399;
				margin: 0;
			}
		}
	}

	.btn {
		padding: 10px 20px;
		border: none;
		border-radius: 6px;
		font-size: 14px;
		cursor: pointer;
		transition: all 0.2s;
		white-space: nowrap;

		&--primary { background: #409eff; color: #fff; &:hover { background: #66b1ff; } }
		&--warning { background: #e6a23c; color: #fff; &:hover { background: #ebb563; } }
		&--danger { background: #f56c6c; color: #fff; &:hover { background: #f78989; } }
	}
</style>
