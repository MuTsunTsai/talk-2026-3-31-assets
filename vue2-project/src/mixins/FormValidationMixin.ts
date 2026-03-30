// 表單驗證混入 — 提供常見的表單驗證方法
import { Component, Vue } from "vue-property-decorator";

@Component
export default class FormValidationMixin extends Vue {
	// 錯誤訊息映射表（欄位名稱 → 錯誤訊息）
	errors: Record<string, string> = {};
	// 是否正在提交中
	isSubmitting: boolean = false;

	/**
	 * 驗證必填欄位
	 * @param field - 欄位名稱
	 * @param value - 欄位值
	 * @returns 是否通過驗證
	 */
	validateRequired(field: string, value: string): boolean {
		if (!value || value.trim() === "") {
			this.setError(field, "此欄位為必填");
			return false;
		}
		this.clearError(field);
		return true;
	}

	/**
	 * 驗證電子郵件格式
	 * @param field - 欄位名稱
	 * @param value - 欄位值
	 * @returns 是否通過驗證
	 */
	validateEmail(field: string, value: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(value)) {
			this.setError(field, "請輸入有效的電子郵件地址");
			return false;
		}
		this.clearError(field);
		return true;
	}

	/**
	 * 驗證最短長度
	 * @param field - 欄位名稱
	 * @param value - 欄位值
	 * @param min - 最短長度
	 * @returns 是否通過驗證
	 */
	validateMinLength(field: string, value: string, min: number): boolean {
		if (!value || value.length < min) {
			this.setError(field, `此欄位至少需要 ${min} 個字元`);
			return false;
		}
		this.clearError(field);
		return true;
	}

	/**
	 * 清除所有錯誤訊息
	 */
	clearErrors(): void {
		this.errors = {};
	}

	/**
	 * 清除指定欄位的錯誤訊息
	 * @param field - 欄位名稱
	 */
	clearError(field: string): void {
		Vue.delete(this.errors, field);
	}

	/**
	 * 檢查指定欄位是否有錯誤
	 * @param field - 欄位名稱
	 * @returns 是否有錯誤
	 */
	hasError(field: string): boolean {
		return !!this.errors[field];
	}

	/**
	 * 取得指定欄位的錯誤訊息
	 * @param field - 欄位名稱
	 * @returns 錯誤訊息，無錯誤時回傳空字串
	 */
	getError(field: string): string {
		return this.errors[field] || "";
	}

	/**
	 * 設定指定欄位的錯誤訊息
	 * @param field - 欄位名稱
	 * @param message - 錯誤訊息
	 */
	setError(field: string, message: string): void {
		Vue.set(this.errors, field, message);
	}

	/**
	 * 檢查表單是否有效（無任何錯誤）
	 * @returns 表單是否有效
	 */
	isFormValid(): boolean {
		return Object.keys(this.errors).length === 0;
	}
}
