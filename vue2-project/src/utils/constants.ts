import { TaskStatus, TaskPriority, ProjectStatus, UserRole } from "../types/enums";

// API 基礎路徑
export const API_BASE_URL = "https://api.teamflow.example.com/v1";

// 預設分頁大小
export const DEFAULT_PAGE_SIZE = 10;

// 日期格式
export const DATE_FORMAT = "YYYY-MM-DD";

// 任務狀態中文標籤對照
export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
	[TaskStatus.Todo]: "待辦",
	[TaskStatus.InProgress]: "進行中",
	[TaskStatus.InReview]: "審核中",
	[TaskStatus.Done]: "已完成",
};

// 任務優先度中文標籤對照
export const PRIORITY_LABELS: Record<TaskPriority, string> = {
	[TaskPriority.Low]: "低",
	[TaskPriority.Medium]: "中",
	[TaskPriority.High]: "高",
	[TaskPriority.Urgent]: "緊急",
};

// 任務優先度顏色對照
export const PRIORITY_COLORS: Record<TaskPriority, string> = {
	[TaskPriority.Low]: "#52c41a",
	[TaskPriority.Medium]: "#1890ff",
	[TaskPriority.High]: "#fa8c16",
	[TaskPriority.Urgent]: "#f5222d",
};

// 專案狀態中文標籤對照
export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
	[ProjectStatus.Active]: "進行中",
	[ProjectStatus.Archived]: "已封存",
	[ProjectStatus.OnHold]: "暫停中",
};

// 使用者角色中文標籤對照
export const USER_ROLE_LABELS: Record<UserRole, string> = {
	[UserRole.Admin]: "管理員",
	[UserRole.Manager]: "專案經理",
	[UserRole.Member]: "成員",
	[UserRole.Viewer]: "檢視者",
};

// 側邊欄導覽項目
export interface NavItem {
	icon: string;
	label: string;
	route: string;
}

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
	{ icon: "mdi-view-dashboard", label: "儀表板", route: "/dashboard" },
	{ icon: "mdi-folder-multiple", label: "專案", route: "/projects" },
	{ icon: "mdi-checkbox-marked-outline", label: "我的任務", route: "/my-tasks" },
	{ icon: "mdi-account-group", label: "團隊", route: "/team" },
	{ icon: "mdi-bell-outline", label: "通知", route: "/notifications" },
	{ icon: "mdi-chart-bar", label: "報表", route: "/reports" },
	{ icon: "mdi-cog-outline", label: "設定", route: "/settings" },
];
