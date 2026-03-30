// Store 根狀態介面定義
import { User } from "@/types/models";
import { Project } from "@/types/models";
import { Task, Comment } from "@/types/models";
import { Notification, NotificationSettings } from "@/types/models";
import { TaskStatus, TaskPriority } from "@/types/enums";

// 認證模組狀態
export interface AuthState {
	user: User | null;
	token: string;
	isAuthenticated: boolean;
	loginError: string;
}

// 專案模組狀態
export interface ProjectsState {
	projects: Project[];
	currentProject: Project | null;
	loading: boolean;
	error: string;
	filters: {
		status: string;
		search: string;
	};
}

// 任務模組狀態
export interface TasksState {
	tasks: Task[];
	currentTask: Task | null;
	loading: boolean;
	comments: Comment[];
	filters: {
		status: string;
		priority: string;
		assigneeId: string;
		search: string;
	};
}

// 使用者模組狀態
export interface UsersState {
	users: User[];
	teamMembers: User[];
	loading: boolean;
}

// 通知模組狀態
export interface NotificationsState {
	notifications: Notification[];
	unreadCount: number;
	settings: NotificationSettings;
}

// Toast 訊息介面
export interface Toast {
	id: string;
	message: string;
	type: "success" | "error" | "warning" | "info";
	duration: number;
}

// 麵包屑介面
export interface Breadcrumb {
	label: string;
	route?: string;
}

// UI 模組狀態
export interface UiState {
	sidebarCollapsed: boolean;
	theme: "light" | "dark";
	toasts: Toast[];
	breadcrumbs: Breadcrumb[];
	activeModal: string | null;
}

// 根狀態介面，包含所有模組狀態
export interface RootState {
	auth: AuthState;
	projects: ProjectsState;
	tasks: TasksState;
	users: UsersState;
	notifications: NotificationsState;
	ui: UiState;
}
