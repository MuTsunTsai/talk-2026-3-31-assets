import {
	TaskStatus,
	TaskPriority,
	ProjectStatus,
	UserRole,
	NotificationType
} from "./enums";

// 使用者介面
export interface User {
	id: string;
	email: string;
	name: string;
	avatar: string;
	role: UserRole;
	department: string;
	jobTitle: string;
	phone: string;
	createdAt: string;
	updatedAt: string;
	lastLoginAt: string;
	isActive: boolean;
}

// 標籤介面
export interface Label {
	id: string;
	name: string;
	color: string;
}

// 子任務介面
export interface Subtask {
	id: string;
	taskId: string;
	title: string;
	completed: boolean;
	assigneeId: string | null;
	createdAt: string;
	updatedAt: string;
}

// 附件介面
export interface Attachment {
	id: string;
	taskId: string;
	fileName: string;
	fileSize: number;
	fileType: string;
	url: string;
	uploadedBy: string;
	createdAt: string;
}

// 留言介面
export interface Comment {
	id: string;
	taskId: string;
	authorId: string;
	author: User;
	content: string;
	createdAt: string;
	updatedAt: string;
	isEdited: boolean;
}

// 任務介面
export interface Task {
	id: string;
	projectId: string;
	title: string;
	description: string;
	status: TaskStatus;
	priority: TaskPriority;
	assigneeId: string | null;
	assignee: User | null;
	reporterId: string;
	reporter: User;
	labels: Label[];
	subtasks: Subtask[];
	dueDate: string | null;
	estimatedHours: number | null;
	actualHours: number | null;
	order: number;
	createdAt: string;
	updatedAt: string;
}

// 團隊成員介面（含專案角色）
export interface TeamMember {
	id: string;
	userId: string;
	user: User;
	projectId: string;
	role: UserRole;
	joinedAt: string;
}

// 專案介面
export interface Project {
	id: string;
	name: string;
	description: string;
	status: ProjectStatus;
	ownerId: string;
	owner: User;
	members: TeamMember[];
	labels: Label[];
	startDate: string;
	endDate: string | null;
	createdAt: string;
	updatedAt: string;
	taskCount: number;
	completedTaskCount: number;
}

// 通知介面
export interface Notification {
	id: string;
	type: NotificationType;
	title: string;
	message: string;
	recipientId: string;
	senderId: string;
	sender: User;
	projectId: string | null;
	taskId: string | null;
	isRead: boolean;
	createdAt: string;
}

// 活動紀錄介面
export interface ActivityItem {
	id: string;
	type: string;
	description: string;
	userId: string;
	user: User;
	projectId: string | null;
	taskId: string | null;
	metadata: Record<string, unknown>;
	createdAt: string;
}

// 通知設定介面
export interface NotificationSettings {
	taskAssigned: boolean;
	taskCompleted: boolean;
	commentAdded: boolean;
	projectInvite: boolean;
	deadlineApproaching: boolean;
	mentionedInComment: boolean;
	emailNotifications: boolean;
	pushNotifications: boolean;
}
