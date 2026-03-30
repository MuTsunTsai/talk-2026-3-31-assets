<script lang="ts">
	import Vue, { CreateElement, VNode } from "vue";
	import { Component, Prop } from "vue-property-decorator";

	// 工具列按鈕設定介面
	interface ToolbarButton {
		command: string;
		label: string;
		icon: string;
	}

	/**
	 * 富文字編輯器元件
	 * 使用 render 函式（h/createElement）而非 template
	 * 這是 Vue 2 遷移的關鍵模式之一
	 */
	@Component
	export default class RichTextEditor extends Vue {
		// 編輯器內容（用於 v-model）
		@Prop({ type: String, default: "" })
		readonly value!: string;

		// 佔位文字
		@Prop({ type: String, default: "請輸入內容..." })
		readonly placeholder!: string;

		// 工具列按鈕設定陣列
		get toolbarButtons(): ToolbarButton[] {
			return [
				{ command: "bold", label: "粗體", icon: "B" },
				{ command: "italic", label: "斜體", icon: "I" },
				{ command: "underline", label: "底線", icon: "U" },
				{ command: "insertUnorderedList", label: "無序列表", icon: "☰" },
			];
		}

		// 是否為空內容（用於顯示佔位文字）
		get isEmpty(): boolean {
			return !this.value || this.value === "<br>" || this.value === "<div><br></div>";
		}

		/**
		 * 執行 document.execCommand 格式化指令
		 * @param command - 格式化指令名稱
		 */
		execFormat(command: string): void {
			document.execCommand(command, false);
			this.emitInput();
		}

		/**
		 * 發送 input 事件（v-model 綁定）
		 */
		emitInput(): void {
			const editor = this.$refs.editor as HTMLElement;
			if (editor) {
				this.$emit("input", editor.innerHTML);
			}
		}

		/**
		 * 處理貼上事件 — 僅保留純文字
		 */
		handlePaste(event: ClipboardEvent): void {
			event.preventDefault();
			const text = event.clipboardData?.getData("text/plain") || "";
			document.execCommand("insertText", false, text);
		}

		/**
		 * 元件掛載後設定初始內容
		 */
		mounted(): void {
			const editor = this.$refs.editor as HTMLElement;
			if (editor && this.value) {
				editor.innerHTML = this.value;
			}
		}

		/**
		 * 使用 render 函式建構元件 DOM 結構
		 */
		render(h: CreateElement): VNode {
			// 建構工具列按鈕
			const toolbarChildren = this.toolbarButtons.map((btn) => {
				return h(
					"button",
					{
						class: "rich-text-editor__btn",
						attrs: {
							type: "button",
							title: btn.label,
						},
						on: {
							click: () => this.execFormat(btn.command),
						},
					},
					[
						h("span", {
							class: `rich-text-editor__btn-icon rich-text-editor__btn-icon--${btn.command}`,
						}, btn.icon),
					]
				);
			});

			// 工具列容器
			const toolbar = h("div", { class: "rich-text-editor__toolbar" }, toolbarChildren);

			// 可編輯區域
			const editorArea = h("div", {
				ref: "editor",
				class: [
					"rich-text-editor__content",
					{ "rich-text-editor__content--empty": this.isEmpty },
				],
				attrs: {
					contenteditable: "true",
					"data-placeholder": this.placeholder,
				},
				on: {
					input: () => this.emitInput(),
					paste: (e: ClipboardEvent) => this.handlePaste(e),
				},
			});

			// 根容器
			return h("div", { class: "rich-text-editor" }, [toolbar, editorArea]);
		}
	}
</script>

<style lang="scss" scoped>
	.rich-text-editor {
		border: 1px solid #cbd5e1;
		border-radius: 8px;
		overflow: hidden;
		background-color: var(--color-surface);
		transition: border-color 0.15s ease;

		&:focus-within {
			border-color: #3b82f6;
			box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
		}

		// 工具列
		&__toolbar {
			display: flex;
			gap: 2px;
			padding: 8px;
			border-bottom: 1px solid #e2e8f0;
			background-color: #f8fafc;
		}

		// 工具列按鈕
		&__btn {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: 32px;
			height: 32px;
			border: none;
			border-radius: 4px;
			background-color: transparent;
			color: #475569;
			cursor: pointer;
			transition: all 0.1s ease;
			font-family: inherit;

			&:hover {
				background-color: #e2e8f0;
				color: #1e293b;
			}

			&:active {
				background-color: #cbd5e1;
			}
		}

		&__btn-icon {
			font-size: 14px;
			font-weight: 600;
			line-height: 1;

			&--italic {
				font-style: italic;
			}

			&--underline {
				text-decoration: underline;
			}
		}

		// 可編輯內容區域
		&__content {
			min-height: 120px;
			max-height: 400px;
			overflow-y: auto;
			padding: 12px 16px;
			font-size: 14px;
			line-height: 1.6;
			color: #334155;
			outline: none;

			// 佔位文字（透過偽元素）
			&--empty::before {
				content: attr(data-placeholder);
				color: #94a3b8;
				pointer-events: none;
			}
		}
	}
</style>
