<template>
	<div class="file-uploader">
		<!-- 隱藏的檔案輸入 -->
		<input
			ref="fileInput"
			type="file"
			class="file-uploader__input"
			:multiple="multiple"
			:accept="accept"
			@change="handleFileChange"
		/>

		<!-- 拖放區域 -->
		<div
			class="file-uploader__dropzone"
			:class="{ 'file-uploader__dropzone--active': isDragging }"
			@click="triggerFileInput"
			@dragenter.prevent="onDragEnter"
			@dragleave.prevent="onDragLeave"
			@dragover.prevent
			@drop.prevent="onDrop"
		>
			<div class="file-uploader__dropzone-icon">📁</div>
			<p class="file-uploader__dropzone-text">
				拖放檔案到此處，或<span class="file-uploader__dropzone-link">點擊選擇檔案</span>
			</p>
			<p class="file-uploader__dropzone-hint">
				{{ accept ? `支援格式：${accept}` : "支援所有檔案格式" }}
			</p>
		</div>

		<!-- 已選擇的檔案清單 -->
		<ul v-if="files.length > 0" class="file-uploader__list">
			<li
				v-for="(file, index) in files"
				:key="index"
				class="file-uploader__file"
			>
				<span class="file-uploader__file-icon">📄</span>
				<div class="file-uploader__file-info">
					<span class="file-uploader__file-name">{{ file.name }}</span>
					<span class="file-uploader__file-size">{{ file.size | fileSize }}</span>
				</div>
				<button
					class="file-uploader__file-remove"
					@click="removeFile(index)"
				>
					✕
				</button>
			</li>
		</ul>

		<!-- 上傳按鈕 -->
		<button
			v-if="files.length > 0"
			class="file-uploader__upload-btn"
			@click="handleUpload"
		>
			上傳 {{ files.length }} 個檔案
		</button>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { fileSize } from "@/filters/text";

	/**
	 * 檔案上傳元件
	 * 支援拖放上傳與手動選擇檔案
	 * 使用 $refs.fileInput 觸發隱藏的檔案輸入
	 */
	@Component({
		filters: {
			fileSize,
		},
	})
	export default class FileUploader extends Vue {
		// 是否允許多選
		@Prop({ type: Boolean, default: false })
		readonly multiple!: boolean;

		// 接受的檔案類型
		@Prop({ type: String, default: "" })
		readonly accept!: string;

		// 已選擇的檔案陣列
		files: File[] = [];

		// 是否正在拖曳
		isDragging: boolean = false;

		/**
		 * 觸發隱藏的檔案輸入
		 */
		triggerFileInput(): void {
			const input = this.$refs.fileInput as HTMLInputElement;
			if (input) {
				input.click();
			}
		}

		/**
		 * 處理檔案選擇事件
		 */
		handleFileChange(event: Event): void {
			const input = event.target as HTMLInputElement;
			if (input.files) {
				this.addFiles(Array.from(input.files));
			}
			// 重設 input 以允許重複選擇同一檔案
			input.value = "";
		}

		/**
		 * 新增檔案到列表
		 */
		addFiles(newFiles: File[]): void {
			if (this.multiple) {
				this.files = [...this.files, ...newFiles];
			} else {
				this.files = newFiles.slice(0, 1);
			}
		}

		/**
		 * 移除指定索引的檔案
		 */
		removeFile(index: number): void {
			this.files = this.files.filter((_, i) => i !== index);
		}

		/**
		 * 處理上傳
		 */
		handleUpload(): void {
			this.$emit("upload", [...this.files]);
			this.files = [];
		}

		// 拖曳進入
		onDragEnter(): void {
			this.isDragging = true;
		}

		// 拖曳離開
		onDragLeave(): void {
			this.isDragging = false;
		}

		// 拖放檔案
		onDrop(event: DragEvent): void {
			this.isDragging = false;
			if (event.dataTransfer?.files) {
				this.addFiles(Array.from(event.dataTransfer.files));
			}
		}
	}
</script>

<style lang="scss" scoped>
	.file-uploader {
		// 隱藏原生檔案輸入
		&__input {
			display: none;
		}

		// 拖放區域
		&__dropzone {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 32px 20px;
			border: 2px dashed #cbd5e1;
			border-radius: 8px;
			background-color: #f8fafc;
			cursor: pointer;
			transition: all 0.2s ease;

			&:hover {
				border-color: #93c5fd;
				background-color: #eff6ff;
			}

			&--active {
				border-color: #3b82f6;
				background-color: #eff6ff;
			}
		}

		&__dropzone-icon {
			font-size: 36px;
			margin-bottom: 8px;
		}

		&__dropzone-text {
			margin: 0 0 4px 0;
			font-size: 14px;
			color: #475569;
		}

		&__dropzone-link {
			color: #3b82f6;
			font-weight: 500;
		}

		&__dropzone-hint {
			margin: 0;
			font-size: 12px;
			color: #94a3b8;
		}

		// 檔案清單
		&__list {
			list-style: none;
			margin: 12px 0 0;
			padding: 0;
			display: flex;
			flex-direction: column;
			gap: 8px;
		}

		&__file {
			display: flex;
			align-items: center;
			gap: 10px;
			padding: 10px 12px;
			background-color: #f8fafc;
			border: 1px solid #e2e8f0;
			border-radius: 6px;
		}

		&__file-icon {
			font-size: 20px;
			flex-shrink: 0;
		}

		&__file-info {
			flex: 1;
			min-width: 0;
			display: flex;
			flex-direction: column;
			gap: 2px;
		}

		&__file-name {
			font-size: 14px;
			color: #334155;
			font-weight: 500;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		&__file-size {
			font-size: 12px;
			color: #94a3b8;
		}

		&__file-remove {
			padding: 4px 8px;
			background: transparent;
			border: none;
			color: #94a3b8;
			cursor: pointer;
			font-size: 14px;
			border-radius: 4px;
			transition: all 0.1s ease;

			&:hover {
				background-color: #fee2e2;
				color: #ef4444;
			}
		}

		// 上傳按鈕
		&__upload-btn {
			margin-top: 12px;
			width: 100%;
			padding: 10px;
			background-color: #3b82f6;
			color: #fff;
			border: none;
			border-radius: 6px;
			font-size: 14px;
			font-weight: 500;
			cursor: pointer;
			font-family: inherit;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #2563eb;
			}
		}
	}
</style>
