<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { CreateElement, VNode } from "vue";

	// 欄位定義介面
	interface TableColumn {
		key: string;
		label: string;
		width?: string;
		sortable?: boolean;
		align?: "left" | "center" | "right";
	}

	/**
	 * 基礎表格元件 — 使用 render function 而非 template
	 * 這是 Vue 2 遷移至 Vue 3 時的重要差異點
	 * 透過 createElement (h) 建立虛擬 DOM
	 * 支援 $scopedSlots 讓父元件自訂每個欄位的渲染
	 */
	@Component({
		inheritAttrs: false,
	})
	export default class BaseTable extends Vue {
		// 欄位定義陣列
		@Prop({ type: Array, required: true })
		readonly columns!: TableColumn[];

		// 資料陣列
		@Prop({ type: Array, default: () => [] })
		readonly data!: Record<string, unknown>[];

		// 是否載入中
		@Prop({ type: Boolean, default: false })
		readonly loading!: boolean;

		// 空資料提示文字
		@Prop({ type: String, default: "目前沒有資料" })
		readonly emptyText!: string;

		// 排序欄位
		private sortKey: string = "";

		// 排序方向
		private sortOrder: "asc" | "desc" = "asc";

		/**
		 * 處理表頭點擊排序
		 */
		handleSort(column: TableColumn): void {
			if (!column.sortable) return;

			if (this.sortKey === column.key) {
				// 同一欄位切換排序方向
				this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc";
			} else {
				this.sortKey = column.key;
				this.sortOrder = "asc";
			}
			this.$emit("sort", { key: this.sortKey, order: this.sortOrder });
		}

		/**
		 * 排序後的資料
		 */
		get sortedData(): Record<string, unknown>[] {
			if (!this.sortKey) return this.data;

			return [...this.data].sort((a, b) => {
				const valA = a[this.sortKey];
				const valB = b[this.sortKey];

				if (valA == null) return 1;
				if (valB == null) return -1;

				let comparison = 0;
				if (typeof valA === "string" && typeof valB === "string") {
					comparison = valA.localeCompare(valB);
				} else {
					comparison = (valA as number) - (valB as number);
				}

				return this.sortOrder === "asc" ? comparison : -comparison;
			});
		}

		/**
		 * 使用 render function 建構表格
		 * 透過 h (createElement) 手動建構虛擬 DOM 樹
		 */
		render(h: CreateElement): VNode {
			const self = this;

			// 建立排序圖示
			const renderSortIcon = (column: TableColumn): VNode | null => {
				if (!column.sortable) return null;

				const isActive = self.sortKey === column.key;
				const isAsc = isActive && self.sortOrder === "asc";
				const isDesc = isActive && self.sortOrder === "desc";

				return h("span", {
					class: [
						"base-table__sort-icon",
						{ "base-table__sort-icon--active": isActive },
					],
				}, [
					h("svg", {
						attrs: { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none" },
					}, [
						// 升序箭頭
						h("path", {
							attrs: {
								d: "M7 3L10 6.5H4L7 3Z",
								fill: isAsc ? "currentColor" : "#cbd5e1",
							},
						}),
						// 降序箭頭
						h("path", {
							attrs: {
								d: "M7 11L4 7.5H10L7 11Z",
								fill: isDesc ? "currentColor" : "#cbd5e1",
							},
						}),
					]),
				]);
			};

			// 建立表頭
			const thead = h("thead", { class: "base-table__head" }, [
				h("tr", { class: "base-table__head-row" },
					self.columns.map((column) =>
						h("th", {
							key: column.key,
							class: [
								"base-table__th",
								`base-table__th--${column.align || "left"}`,
								{ "base-table__th--sortable": column.sortable },
							],
							style: column.width ? { width: column.width } : {},
							on: {
								click: () => self.handleSort(column),
							},
						}, [
							h("span", { class: "base-table__th-content" }, [
								column.label,
								renderSortIcon(column),
							]),
						])
					)
				),
			]);

			// 建立載入中覆蓋層
			const loadingOverlay = self.loading
				? h("div", { class: "base-table__loading" }, [
					h("div", { class: "base-table__loading-spinner" }),
					h("span", { class: "base-table__loading-text" }, "載入中..."),
				])
				: null;

			// 建立表格主體
			let tbody: VNode;

			if (self.sortedData.length === 0 && !self.loading) {
				// 空資料狀態
				tbody = h("tbody", { class: "base-table__body" }, [
					h("tr", { class: "base-table__empty-row" }, [
						h("td", {
							class: "base-table__empty-cell",
							attrs: { colspan: self.columns.length },
						}, [
							h("div", { class: "base-table__empty" }, [
								h("p", { class: "base-table__empty-text" }, self.emptyText),
							]),
						]),
					]),
				]);
			} else {
				tbody = h("tbody", { class: "base-table__body" },
					self.sortedData.map((row, rowIndex) =>
						h("tr", {
							key: rowIndex,
							class: "base-table__row",
						},
							self.columns.map((column) => {
								// 檢查是否有對應的 scopedSlot
								const scopedSlot = self.$scopedSlots[column.key];
								const cellContent = scopedSlot
									? scopedSlot({ row, value: row[column.key], index: rowIndex })
									: String(row[column.key] ?? "");

								return h("td", {
									key: column.key,
									class: [
										"base-table__td",
										`base-table__td--${column.align || "left"}`,
									],
								}, Array.isArray(cellContent) ? cellContent : [cellContent]);
							})
						)
					)
				);
			}

			// 組裝完整表格
			return h("div", {
				class: "base-table__wrapper",
				attrs: self.$attrs,
				on: self.$listeners,
			}, [
				loadingOverlay,
				h("table", { class: "base-table" }, [thead, tbody]),
			]);
		}
	}
</script>

<style lang="scss" scoped>
	.base-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 14px;

		// 包裹層
		&__wrapper {
			position: relative;
			overflow-x: auto;
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			background-color: var(--color-surface);
		}

		// 表頭
		&__head {
			background-color: #f8fafc;
		}

		&__head-row {
			border-bottom: 1px solid #e2e8f0;
		}

		// 表頭儲存格
		&__th {
			padding: 12px 16px;
			font-weight: 600;
			color: #475569;
			white-space: nowrap;
			border-bottom: 2px solid #e2e8f0;

			&--left {
				text-align: left;
			}

			&--center {
				text-align: center;
			}

			&--right {
				text-align: right;
			}

			&--sortable {
				cursor: pointer;
				user-select: none;

				&:hover {
					color: #1e293b;
					background-color: #f1f5f9;
				}
			}
		}

		// 表頭內容
		&__th-content {
			display: inline-flex;
			align-items: center;
			gap: 4px;
		}

		// 排序圖示
		&__sort-icon {
			display: inline-flex;
			color: #94a3b8;
			transition: color 0.15s ease;

			&--active {
				color: #3b82f6;
			}
		}

		// 資料列
		&__row {
			border-bottom: 1px solid #f1f5f9;
			transition: background-color 0.1s ease;

			&:hover {
				background-color: #f8fafc;
			}

			&:last-child {
				border-bottom: none;
			}
		}

		// 資料儲存格
		&__td {
			padding: 12px 16px;
			color: #334155;
			line-height: 1.5;

			&--left {
				text-align: left;
			}

			&--center {
				text-align: center;
			}

			&--right {
				text-align: right;
			}
		}

		// 空資料狀態
		&__empty-cell {
			padding: 0;
		}

		&__empty {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 48px 24px;
		}

		&__empty-text {
			font-size: 14px;
			color: #94a3b8;
			margin: 0;
		}

		// 載入中覆蓋層
		&__loading {
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 12px;
			background-color: rgba(255, 255, 255, 0.75);
			z-index: 10;
			border-radius: 8px;
		}

		&__loading-spinner {
			width: 28px;
			height: 28px;
			border: 3px solid #e2e8f0;
			border-top-color: #3b82f6;
			border-radius: 50%;
			animation: table-spin 0.8s linear infinite;
		}

		&__loading-text {
			font-size: 13px;
			color: #64748b;
		}
	}

	@keyframes table-spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}
</style>
