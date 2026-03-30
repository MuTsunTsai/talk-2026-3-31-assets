// 日期相關過濾器 — 格式化與相對時間

/**
 * 將 ISO 日期字串格式化為 YYYY/MM/DD
 * @param value - ISO 格式的日期字串
 * @returns 格式化後的日期字串
 */
export function dateFormat(value: string): string {
	if (!value) return "";

	const date = new Date(value);

	if (isNaN(date.getTime())) {
		return value;
	}

	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");

	return `${year}/${month}/${day}`;
}

/**
 * 將 ISO 日期字串轉換為相對時間描述（中文）
 * @param value - ISO 格式的日期字串
 * @returns 相對時間字串，例如 "3 分鐘前"、"2 小時前"
 */
export function relativeTime(value: string): string {
	if (!value) return "";

	const date = new Date(value);

	if (isNaN(date.getTime())) {
		return value;
	}

	const now = new Date();
	const diffMs = now.getTime() - date.getTime();
	const diffSeconds = Math.floor(diffMs / 1000);
	const diffMinutes = Math.floor(diffSeconds / 60);
	const diffHours = Math.floor(diffMinutes / 60);
	const diffDays = Math.floor(diffHours / 24);
	const diffWeeks = Math.floor(diffDays / 7);
	const diffMonths = Math.floor(diffDays / 30);
	const diffYears = Math.floor(diffDays / 365);

	if (diffSeconds < 60) {
		return "剛剛";
	} else if (diffMinutes < 60) {
		return `${diffMinutes} 分鐘前`;
	} else if (diffHours < 24) {
		return `${diffHours} 小時前`;
	} else if (diffDays < 7) {
		return `${diffDays} 天前`;
	} else if (diffWeeks < 4) {
		return `${diffWeeks} 週前`;
	} else if (diffMonths < 12) {
		return `${diffMonths} 個月前`;
	} else {
		return `${diffYears} 年前`;
	}
}
