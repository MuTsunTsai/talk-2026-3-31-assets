// 分頁混入 — 提供分頁相關的資料與方法
import { Component, Vue } from "vue-property-decorator";

@Component
export default class PaginationMixin extends Vue {
	// 當前頁碼
	currentPage: number = 1;
	// 每頁顯示筆數
	perPage: number = 10;
	// 總筆數
	totalItems: number = 0;

	/**
	 * 計算總頁數
	 */
	get totalPages(): number {
		return Math.ceil(this.totalItems / this.perPage) || 1;
	}

	/**
	 * 計算可見的頁碼範圍
	 * 顯示當前頁前後各兩頁的頁碼
	 */
	get pageRange(): number[] {
		const range: number[] = [];
		const delta = 2;
		const start = Math.max(1, this.currentPage - delta);
		const end = Math.min(this.totalPages, this.currentPage + delta);

		for (let i = start; i <= end; i++) {
			range.push(i);
		}

		return range;
	}

	/**
	 * 跳轉至指定頁碼
	 * @param page - 目標頁碼
	 */
	goToPage(page: number): void {
		if (page >= 1 && page <= this.totalPages) {
			this.currentPage = page;
		}
	}

	/**
	 * 跳轉至下一頁
	 */
	nextPage(): void {
		if (this.currentPage < this.totalPages) {
			this.currentPage++;
		}
	}

	/**
	 * 跳轉至上一頁
	 */
	prevPage(): void {
		if (this.currentPage > 1) {
			this.currentPage--;
		}
	}

	/**
	 * 重設分頁狀態
	 */
	resetPagination(): void {
		this.currentPage = 1;
		this.totalItems = 0;
	}
}
