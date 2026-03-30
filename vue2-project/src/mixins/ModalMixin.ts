// Modal 混入 — 提供彈窗的開關控制與 body 滾動鎖定
import { Component, Vue, Watch } from "vue-property-decorator";

@Component
export default class ModalMixin extends Vue {
	// 彈窗是否可見
	isVisible: boolean = false;

	/**
	 * 監聽 isVisible 變化，切換 body 的 overflow 樣式
	 * 防止背景在彈窗開啟時仍可滾動
	 */
	@Watch("isVisible")
	onVisibilityChange(newValue: boolean): void {
		if (newValue) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
	}

	/**
	 * 開啟彈窗
	 */
	open(): void {
		this.isVisible = true;
	}

	/**
	 * 關閉彈窗
	 */
	close(): void {
		this.isVisible = false;
	}

	/**
	 * 切換彈窗的顯示狀態
	 */
	toggle(): void {
		this.isVisible = !this.isVisible;
	}

	/**
	 * 元件銷毀前確保恢復 body 的滾動狀態
	 */
	beforeDestroy(): void {
		document.body.style.overflow = "";
	}
}
