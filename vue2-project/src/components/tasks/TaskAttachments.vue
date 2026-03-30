<template>
	<div class="task-attachments">
		<!-- 附件列表 -->
		<div class="task-attachments__list">
			<div
				v-for="attachment in attachments"
				:key="attachment.id"
				class="task-attachments__item"
			>
				<!-- 檔案類型圖示 -->
				<div class="task-attachments__icon" :class="'task-attachments__icon--' + getFileCategory(attachment.type)">
					<i :class="getFileIcon(attachment.type)"></i>
				</div>

				<!-- 檔案資訊 -->
				<div class="task-attachments__info">
					<span class="task-attachments__name" :title="attachment.name">
						{{ attachment.name }}
					</span>
					<span class="task-attachments__meta">
						<!-- 使用本地過濾器格式化檔案大小 -->
						{{ attachment.size | fileSize }} · {{ attachment.uploadedAt | dateFormat }}
					</span>
				</div>

				<!-- 操作按鈕 -->
				<div class="task-attachments__actions">
					<button
						class="task-attachments__btn"
						title="下載"
						@click="downloadAttachment(attachment)"
					>
						<i class="icon-download"></i>
					</button>
					<button
						class="task-attachments__btn task-attachments__btn--danger"
						title="刪除"
						@click="removeAttachment(attachment.id)"
					>
						<i class="icon-trash"></i>
					</button>
				</div>
			</div>
		</div>

		<!-- 空狀態 -->
		<div v-if="attachments.length === 0" class="task-attachments__empty">
			<p>目前沒有附件</p>
		</div>

		<!-- 上傳按鈕 -->
		<div class="task-attachments__upload">
			<label class="task-attachments__upload-btn">
				<i class="icon-upload"></i>
				上傳附件
				<input
					ref="fileInput"
					type="file"
					class="task-attachments__file-input"
					multiple
					@change="onFileSelect"
				/>
			</label>
			<span class="task-attachments__upload-hint">
				支援所有檔案格式，單檔上限 10MB
			</span>
		</div>

		<!-- 上傳進度 -->
		<div v-if="uploading" class="task-attachments__progress">
			<div class="task-attachments__progress-bar">
				<div
					class="task-attachments__progress-fill"
					:style="{ width: uploadProgress + '%' }"
				></div>
			</div>
			<span class="task-attachments__progress-text">
				上傳中... {{ uploadProgress }}%
			</span>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { getAttachments as fetchAttachments } from "@/services/task.service";

	// 附件資料介面
	interface Attachment {
		id: string;
		name: string;
		type: string;
		size: number;
		url: string;
		uploadedAt: string;
	}

	// 檔案類型對應圖示
	const FILE_ICONS: Record<string, string> = {
		image: "icon-image",
		document: "icon-file-text",
		spreadsheet: "icon-file-spreadsheet",
		pdf: "icon-file-pdf",
		archive: "icon-file-archive",
		video: "icon-film",
		audio: "icon-music",
		default: "icon-file",
	};

	@Component({
		filters: {
			// 本地過濾器：格式化檔案大小
			fileSize(bytes: number): string {
				if (bytes === 0) {
					return "0 B";
				}
				const units = ["B", "KB", "MB", "GB"];
				const k = 1024;
				const i = Math.floor(Math.log(bytes) / Math.log(k));
				const size = parseFloat((bytes / Math.pow(k, i)).toFixed(1));
				return `${size} ${units[i]}`;
			},
		},
	})
	export default class TaskAttachments extends Vue {
		// 任務 ID
		@Prop({ type: String, required: true })
		readonly taskId!: string;

		// 是否正在上傳
		uploading: boolean = false;

		// 上傳進度百分比
		uploadProgress: number = 0;

		// 附件列表（從 service 載入）
		attachmentList: Attachment[] = [];

		get attachments(): Attachment[] {
			return this.attachmentList;
		}

		// 元件掛載時載入附件資料
		async mounted(): Promise<void> {
			try {
				this.attachmentList = await fetchAttachments(this.taskId) as any;
			} catch {
				this.attachmentList = [];
			}
		}

		// 取得檔案類別
		getFileCategory(mimeType: string): string {
			if (mimeType.startsWith("image/")) return "image";
			if (mimeType === "application/pdf") return "pdf";
			if (mimeType.startsWith("video/")) return "video";
			if (mimeType.startsWith("audio/")) return "audio";
			if (mimeType.includes("spreadsheet") || mimeType.includes("excel")) return "spreadsheet";
			if (mimeType.includes("zip") || mimeType.includes("archive") || mimeType.includes("rar")) return "archive";
			if (mimeType.includes("document") || mimeType.includes("word") || mimeType.startsWith("text/")) return "document";
			return "default";
		}

		// 取得檔案類型對應的圖示 class
		getFileIcon(mimeType: string): string {
			const category = this.getFileCategory(mimeType);
			return FILE_ICONS[category] || FILE_ICONS.default;
		}

		// 選擇檔案
		onFileSelect(event: Event): void {
			const input = event.target as HTMLInputElement;
			const files = input.files;
			if (!files || files.length === 0) {
				return;
			}

			// 模擬上傳
			this.uploading = true;
			this.uploadProgress = 0;

			const interval = setInterval(() => {
				this.uploadProgress += 10;
				if (this.uploadProgress >= 100) {
					clearInterval(interval);
					this.uploading = false;
					this.uploadProgress = 0;

					// 分派 Vuex action 儲存附件
					this.$store.dispatch("tasks/uploadAttachments", {
						taskId: this.taskId,
						files: Array.from(files),
					});

					// 清空 input
					input.value = "";
				}
			}, 200);
		}

		// 下載附件
		downloadAttachment(attachment: Attachment): void {
			window.open(attachment.url, "_blank");
		}

		// 刪除附件
		removeAttachment(attachmentId: string): void {
			if (confirm("確定要刪除此附件嗎？")) {
				this.$store.dispatch("tasks/removeAttachment", {
					taskId: this.taskId,
					attachmentId,
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.task-attachments {
		&__list {
			display: flex;
			flex-direction: column;
			gap: 8px;
			margin-bottom: 12px;
		}

		&__item {
			display: flex;
			align-items: center;
			gap: 12px;
			padding: 10px 12px;
			background-color: #f4f5f7;
			border-radius: 6px;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #ebecf0;
			}
		}

		&__icon {
			width: 36px;
			height: 36px;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 6px;
			font-size: 18px;
			color: #fff;

			&--image { background-color: #36b37e; }
			&--pdf { background-color: #de350b; }
			&--document { background-color: #0065ff; }
			&--spreadsheet { background-color: #00875a; }
			&--archive { background-color: #ff991f; }
			&--video { background-color: #6554c0; }
			&--audio { background-color: #00b8d9; }
			&--default { background-color: #6b778c; }
		}

		&__info {
			flex: 1;
			min-width: 0;
		}

		&__name {
			display: block;
			font-size: 14px;
			font-weight: 500;
			color: #172b4d;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&__meta {
			font-size: 12px;
			color: #6b778c;
		}

		&__actions {
			display: flex;
			gap: 4px;
		}

		&__btn {
			width: 28px;
			height: 28px;
			border: none;
			border-radius: 4px;
			background-color: transparent;
			cursor: pointer;
			color: #6b778c;

			&:hover {
				background-color: #dfe1e6;
			}

			&--danger:hover {
				background-color: #ffebe6;
				color: #de350b;
			}
		}

		&__empty {
			text-align: center;
			padding: 16px;
			color: #6b778c;
			font-size: 14px;
		}

		&__upload {
			margin-top: 12px;
		}

		&__upload-btn {
			display: inline-flex;
			align-items: center;
			gap: 6px;
			padding: 8px 16px;
			background-color: #f4f5f7;
			border: 1px dashed #c1c7d0;
			border-radius: 4px;
			font-size: 14px;
			color: #172b4d;
			cursor: pointer;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #ebecf0;
			}
		}

		&__file-input {
			display: none;
		}

		&__upload-hint {
			display: block;
			margin-top: 4px;
			font-size: 12px;
			color: #97a0af;
		}

		&__progress {
			margin-top: 12px;
		}

		&__progress-bar {
			height: 6px;
			background-color: #dfe1e6;
			border-radius: 3px;
			overflow: hidden;
		}

		&__progress-fill {
			height: 100%;
			background-color: #0065ff;
			border-radius: 3px;
			transition: width 0.2s ease;
		}

		&__progress-text {
			display: block;
			margin-top: 4px;
			font-size: 12px;
			color: #6b778c;
		}
	}
</style>
