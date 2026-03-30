// 文字相關過濾器 — 截斷、格式化、單位轉換

/**
 * 截斷文字並加上省略符號
 * @param value - 原始字串
 * @param length - 最大長度（預設 50）
 * @returns 截斷後的字串
 */
export function truncate(value: string, length: number = 50): string {
	if (!value) return "";
	if (value.length <= length) return value;
	return value.substring(0, length) + "...";
}

/**
 * 將第一個字母轉為大寫
 * @param value - 原始字串
 * @returns 首字母大寫的字串
 */
export function capitalize(value: string): string {
	if (!value) return "";
	return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * 將數字格式化為貨幣格式（含千分位逗號與 $ 符號）
 * @param value - 數值
 * @returns 格式化後的貨幣字串
 */
export function currency(value: number): string {
	if (value === null || value === undefined) return "";
	const formatted = value.toLocaleString("en-US", {
		minimumFractionDigits: 0,
		maximumFractionDigits: 2,
	});
	return `$${formatted}`;
}

/**
 * 將位元組數轉換為可讀的檔案大小
 * @param value - 位元組數
 * @returns 格式化後的檔案大小字串
 */
export function fileSize(value: number): string {
	if (value === null || value === undefined) return "";
	if (value === 0) return "0 B";

	const units = ["B", "KB", "MB", "GB", "TB"];
	const k = 1024;
	const i = Math.floor(Math.log(value) / Math.log(k));
	const size = parseFloat((value / Math.pow(k, i)).toFixed(2));

	return `${size} ${units[i]}`;
}

/**
 * 處理英文單複數
 * @param count - 數量
 * @param singular - 單數形式
 * @param plural - 複數形式（未提供時自動加 s）
 * @returns 帶有數量的單複數字串
 */
export function pluralize(count: number, singular: string, plural?: string): string {
	if (count === 1) {
		return `${count} ${singular}`;
	}
	return `${count} ${plural || singular + "s"}`;
}
