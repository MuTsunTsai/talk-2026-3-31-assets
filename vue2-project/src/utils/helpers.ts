import { TaskStatus, TaskPriority } from "../types/enums";
import { PRIORITY_COLORS } from "./constants";

// 產生唯一識別碼
export function generateId(): string {
	return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

// 延遲指定毫秒數（模擬非同步操作）
export function delay(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

// 依照指定鍵值將陣列分組
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
	return array.reduce((groups, item) => {
		const groupKey = String(item[key]);
		if (!groups[groupKey]) {
			groups[groupKey] = [];
		}
		groups[groupKey].push(item);
		return groups;
	}, {} as Record<string, T[]>);
}

// 依照日期欄位排序（由新到舊）
export function sortByDate<T>(array: T[], field: keyof T, ascending = false): T[] {
	return [...array].sort((a, b) => {
		const dateA = new Date(String(a[field])).getTime();
		const dateB = new Date(String(b[field])).getTime();
		return ascending ? dateA - dateB : dateB - dateA;
	});
}

// 取得姓名的首字母（支援中英文）
export function getInitials(name: string): string {
	if (!name) return "";
	const parts = name.trim().split(/\s+/);
	if (parts.length === 1) {
		// 中文名字取前一個字，英文取前兩個字母
		const isChinese = /[\u4e00-\u9fff]/.test(parts[0]);
		return isChinese ? parts[0].charAt(0) : parts[0].substring(0, 2).toUpperCase();
	}
	return parts
		.map((part) => part.charAt(0))
		.join("")
		.toUpperCase()
		.substring(0, 2);
}

// 取得任務狀態對應的顏色
export function getStatusColor(status: TaskStatus): string {
	const colorMap: Record<TaskStatus, string> = {
		[TaskStatus.Todo]: "#bfbfbf",
		[TaskStatus.InProgress]: "#1890ff",
		[TaskStatus.InReview]: "#722ed1",
		[TaskStatus.Done]: "#52c41a",
	};
	return colorMap[status] || "#bfbfbf";
}

// 取得任務優先度對應的顏色
export function getPriorityColor(priority: TaskPriority): string {
	return PRIORITY_COLORS[priority] || "#bfbfbf";
}

// 防抖函式：在最後一次呼叫後等待指定時間才執行
export function debounce<T extends (...args: unknown[]) => unknown>(
	fn: T,
	wait: number
): (...args: Parameters<T>) => void {
	let timer: ReturnType<typeof setTimeout> | null = null;
	return function (this: unknown, ...args: Parameters<T>) {
		if (timer) {
			clearTimeout(timer);
		}
		timer = setTimeout(() => {
			fn.apply(this, args);
			timer = null;
		}, wait);
	};
}
