import { Notification, NotificationSettings } from "../types/models";
import { NotificationType } from "../types/enums";
import { delay } from "../utils/helpers";
import { mockUsers } from "./user.service";

// 模擬通知資料
const mockNotifications: Notification[] = [
	{
		id: "notif-001",
		type: NotificationType.TaskAssigned,
		title: "新任務指派",
		message: "林雅婷 將任務「優化首頁載入效能」指派給你",
		recipientId: "user-003",
		senderId: "user-002",
		sender: mockUsers[1],
		projectId: "proj-001",
		taskId: "task-005",
		isRead: false,
		createdAt: "2026-03-27T09:30:00Z",
	},
	{
		id: "notif-002",
		type: NotificationType.CommentAdded,
		title: "新留言",
		message: "陳威明 在任務「實作拖曳排序功能」留下了新的留言",
		recipientId: "user-003",
		senderId: "user-001",
		sender: mockUsers[0],
		projectId: "proj-001",
		taskId: "task-003",
		isRead: false,
		createdAt: "2026-03-27T08:45:00Z",
	},
	{
		id: "notif-003",
		type: NotificationType.DeadlineApproaching,
		title: "截止日將近",
		message: "任務「修復搜尋結果分頁問題」將於 2 天後到期",
		recipientId: "user-003",
		senderId: "user-001",
		sender: mockUsers[0],
		projectId: "proj-001",
		taskId: "task-014",
		isRead: false,
		createdAt: "2026-03-27T08:00:00Z",
	},
	{
		id: "notif-004",
		type: NotificationType.TaskCompleted,
		title: "任務已完成",
		message: "王建豪 完成了任務「建立使用者認證模組」",
		recipientId: "user-001",
		senderId: "user-003",
		sender: mockUsers[2],
		projectId: "proj-001",
		taskId: "task-001",
		isRead: true,
		createdAt: "2026-03-26T17:00:00Z",
	},
	{
		id: "notif-005",
		type: NotificationType.MentionedInComment,
		title: "有人提到你",
		message: "黃美玲 在「表單驗證元件化」的留言中提到了你",
		recipientId: "user-003",
		senderId: "user-004",
		sender: mockUsers[3],
		projectId: "proj-002",
		taskId: "task-010",
		isRead: true,
		createdAt: "2026-03-26T15:30:00Z",
	},
	{
		id: "notif-006",
		type: NotificationType.ProjectInvite,
		title: "專案邀請",
		message: "林雅婷 邀請你加入專案「客戶入口網站改版」",
		recipientId: "user-005",
		senderId: "user-002",
		sender: mockUsers[1],
		projectId: "proj-002",
		taskId: null,
		isRead: true,
		createdAt: "2026-03-25T10:00:00Z",
	},
	{
		id: "notif-007",
		type: NotificationType.TaskAssigned,
		title: "新任務指派",
		message: "陳威明 將任務「推播通知整合」指派給你",
		recipientId: "user-003",
		senderId: "user-001",
		sender: mockUsers[0],
		projectId: "proj-003",
		taskId: "task-012",
		isRead: true,
		createdAt: "2026-03-24T14:00:00Z",
	},
	{
		id: "notif-008",
		type: NotificationType.CommentAdded,
		title: "新留言",
		message: "張國維 在任務「離線模式資料同步」留下了新的留言",
		recipientId: "user-001",
		senderId: "user-005",
		sender: mockUsers[4],
		projectId: "proj-003",
		taskId: "task-011",
		isRead: true,
		createdAt: "2026-03-24T11:20:00Z",
	},
	{
		id: "notif-009",
		type: NotificationType.DeadlineApproaching,
		title: "截止日將近",
		message: "任務「重構首頁版面配置」將於 14 天後到期",
		recipientId: "user-003",
		senderId: "user-002",
		sender: mockUsers[1],
		projectId: "proj-002",
		taskId: "task-008",
		isRead: true,
		createdAt: "2026-03-23T08:00:00Z",
	},
	{
		id: "notif-010",
		type: NotificationType.TaskCompleted,
		title: "任務已完成",
		message: "黃美玲 完成了任務「設計任務看板 UI」",
		recipientId: "user-002",
		senderId: "user-004",
		sender: mockUsers[3],
		projectId: "proj-001",
		taskId: "task-002",
		isRead: true,
		createdAt: "2026-03-22T16:45:00Z",
	},
];

// 預設通知設定
const mockSettings: NotificationSettings = {
	taskAssigned: true,
	taskCompleted: true,
	commentAdded: true,
	projectInvite: true,
	deadlineApproaching: true,
	mentionedInComment: true,
	emailNotifications: true,
	pushNotifications: false,
};

// 取得所有通知
export async function getNotifications(): Promise<Notification[]> {
	await delay(400);
	return mockNotifications.map((n) => ({ ...n }));
}

// 將指定通知標記為已讀
export async function markAsRead(id: string): Promise<Notification> {
	await delay(200);
	const notification = mockNotifications.find((n) => n.id === id);
	if (!notification) {
		throw new Error(`找不到通知：${id}`);
	}
	notification.isRead = true;
	return { ...notification };
}

// 將所有通知標記為已讀
export async function markAllAsRead(): Promise<void> {
	await delay(300);
	mockNotifications.forEach((n) => {
		n.isRead = true;
	});
}

// 取得通知設定
export async function getSettings(): Promise<NotificationSettings> {
	await delay(300);
	return { ...mockSettings };
}

// 更新通知設定
export async function updateSettings(data: Partial<NotificationSettings>): Promise<NotificationSettings> {
	await delay(400);
	Object.assign(mockSettings, data);
	return { ...mockSettings };
}
