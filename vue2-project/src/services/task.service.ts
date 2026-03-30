import { Task, Comment, Attachment } from "../types/models";
import { TaskStatus, TaskPriority } from "../types/enums";
import { delay, generateId } from "../utils/helpers";
import { mockUsers } from "./user.service";

// 模擬任務資料
const mockTasks: Task[] = [
	{
		id: "task-001",
		projectId: "proj-001",
		title: "建立使用者認證模組",
		description: "實作 JWT Token 驗證流程，包含登入、登出、Token 刷新機制。需支援記住我功能與多裝置登入限制。",
		status: TaskStatus.Done,
		priority: TaskPriority.High,
		assigneeId: "user-005",
		assignee: mockUsers[4],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [{ id: "lbl-002", name: "後端", color: "#52c41a" }],
		subtasks: [
			{ id: "st-001-1", taskId: "task-001", title: "設計 JWT 架構", completed: true, assigneeId: "user-005", createdAt: "2026-01-10T08:00:00Z", updatedAt: "2026-01-12T10:00:00Z" },
			{ id: "st-001-2", taskId: "task-001", title: "實作 Token 刷新端點", completed: true, assigneeId: "user-005", createdAt: "2026-01-10T08:00:00Z", updatedAt: "2026-01-15T14:00:00Z" },
		],
		dueDate: "2026-02-15",
		estimatedHours: 24,
		actualHours: 20,
		order: 1,
		createdAt: "2026-01-10T08:00:00Z",
		updatedAt: "2026-02-10T16:30:00Z",
	},
	{
		id: "task-002",
		projectId: "proj-001",
		title: "設計任務看板 UI",
		description: "設計拖曳式任務看板介面，支援待辦、進行中、審核中、已完成四個欄位，含拖曳動畫效果。",
		status: TaskStatus.Done,
		priority: TaskPriority.High,
		assigneeId: "user-004",
		assignee: mockUsers[3],
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [{ id: "lbl-003", name: "設計", color: "#722ed1" }],
		subtasks: [],
		dueDate: "2026-02-20",
		estimatedHours: 16,
		actualHours: 18,
		order: 2,
		createdAt: "2026-01-12T08:00:00Z",
		updatedAt: "2026-02-18T11:00:00Z",
	},
	{
		id: "task-003",
		projectId: "proj-001",
		title: "實作拖曳排序功能",
		description: "使用 vuedraggable 實作任務卡片在不同狀態欄之間的拖曳移動，需同步更新後端狀態。",
		status: TaskStatus.InReview,
		priority: TaskPriority.High,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [{ id: "lbl-001", name: "前端", color: "#1890ff" }],
		subtasks: [
			{ id: "st-003-1", taskId: "task-003", title: "整合 vuedraggable", completed: true, assigneeId: "user-003", createdAt: "2026-02-20T08:00:00Z", updatedAt: "2026-02-25T10:00:00Z" },
			{ id: "st-003-2", taskId: "task-003", title: "處理跨欄拖曳邏輯", completed: true, assigneeId: "user-003", createdAt: "2026-02-20T08:00:00Z", updatedAt: "2026-03-01T14:00:00Z" },
			{ id: "st-003-3", taskId: "task-003", title: "撰寫單元測試", completed: false, assigneeId: "user-003", createdAt: "2026-02-20T08:00:00Z", updatedAt: "2026-02-20T08:00:00Z" },
		],
		dueDate: "2026-03-30",
		estimatedHours: 20,
		actualHours: 15,
		order: 3,
		createdAt: "2026-02-20T08:00:00Z",
		updatedAt: "2026-03-25T09:00:00Z",
	},
	{
		id: "task-004",
		projectId: "proj-001",
		title: "建立通知系統",
		description: "實作即時通知功能，包含任務指派、留言提及、截止日提醒等通知類型，支援瀏覽器推播。",
		status: TaskStatus.InProgress,
		priority: TaskPriority.Medium,
		assigneeId: "user-005",
		assignee: mockUsers[4],
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [{ id: "lbl-002", name: "後端", color: "#52c41a" }],
		subtasks: [
			{ id: "st-004-1", taskId: "task-004", title: "設計通知資料模型", completed: true, assigneeId: "user-005", createdAt: "2026-03-01T08:00:00Z", updatedAt: "2026-03-05T10:00:00Z" },
			{ id: "st-004-2", taskId: "task-004", title: "實作 WebSocket 連線", completed: false, assigneeId: "user-005", createdAt: "2026-03-01T08:00:00Z", updatedAt: "2026-03-01T08:00:00Z" },
		],
		dueDate: "2026-04-15",
		estimatedHours: 32,
		actualHours: 12,
		order: 4,
		createdAt: "2026-03-01T08:00:00Z",
		updatedAt: "2026-03-26T15:00:00Z",
	},
	{
		id: "task-005",
		projectId: "proj-001",
		title: "優化首頁載入效能",
		description: "目前首頁載入時間超過 3 秒，需進行效能分析並優化，目標降至 1.5 秒以內。",
		status: TaskStatus.InProgress,
		priority: TaskPriority.Urgent,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [
			{ id: "lbl-001", name: "前端", color: "#1890ff" },
			{ id: "lbl-004", name: "Bug", color: "#f5222d" },
		],
		subtasks: [],
		dueDate: "2026-03-28",
		estimatedHours: 12,
		actualHours: 6,
		order: 5,
		createdAt: "2026-03-20T08:00:00Z",
		updatedAt: "2026-03-27T08:00:00Z",
	},
	{
		id: "task-006",
		projectId: "proj-001",
		title: "撰寫 API 文件",
		description: "使用 Swagger/OpenAPI 格式撰寫完整的 REST API 文件，涵蓋所有端點的請求與回應範例。",
		status: TaskStatus.Todo,
		priority: TaskPriority.Low,
		assigneeId: "user-005",
		assignee: mockUsers[4],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [{ id: "lbl-002", name: "後端", color: "#52c41a" }],
		subtasks: [],
		dueDate: "2026-04-30",
		estimatedHours: 16,
		actualHours: null,
		order: 6,
		createdAt: "2026-03-15T08:00:00Z",
		updatedAt: "2026-03-15T08:00:00Z",
	},
	{
		id: "task-007",
		projectId: "proj-001",
		title: "實作檔案上傳功能",
		description: "支援任務附件上傳，限制單檔 10MB、支援圖片預覽、拖曳上傳，需整合 S3 儲存。",
		status: TaskStatus.Todo,
		priority: TaskPriority.Medium,
		assigneeId: null,
		assignee: null,
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [
			{ id: "lbl-001", name: "前端", color: "#1890ff" },
			{ id: "lbl-002", name: "後端", color: "#52c41a" },
		],
		subtasks: [],
		dueDate: "2026-05-15",
		estimatedHours: 20,
		actualHours: null,
		order: 7,
		createdAt: "2026-03-18T08:00:00Z",
		updatedAt: "2026-03-18T08:00:00Z",
	},
	{
		id: "task-008",
		projectId: "proj-002",
		title: "重構首頁版面配置",
		description: "依照新的設計稿重構首頁版面，改用 CSS Grid 實作，提升 RWD 斷點處理。",
		status: TaskStatus.InProgress,
		priority: TaskPriority.High,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [{ id: "lbl-005", name: "UI", color: "#eb2f96" }],
		subtasks: [],
		dueDate: "2026-04-10",
		estimatedHours: 24,
		actualHours: 8,
		order: 1,
		createdAt: "2026-03-10T08:00:00Z",
		updatedAt: "2026-03-26T17:00:00Z",
	},
	{
		id: "task-009",
		projectId: "proj-002",
		title: "圖片延遲載入機制",
		description: "實作圖片 lazy loading 與漸進式載入效果，搭配 WebP 格式轉換以提升頁面效能。",
		status: TaskStatus.Todo,
		priority: TaskPriority.Medium,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [{ id: "lbl-006", name: "效能", color: "#fa8c16" }],
		subtasks: [],
		dueDate: "2026-04-20",
		estimatedHours: 8,
		actualHours: null,
		order: 2,
		createdAt: "2026-03-12T08:00:00Z",
		updatedAt: "2026-03-12T08:00:00Z",
	},
	{
		id: "task-010",
		projectId: "proj-002",
		title: "表單驗證元件化",
		description: "將各頁面的表單驗證邏輯抽取為共用元件，統一錯誤提示樣式與驗證規則管理。",
		status: TaskStatus.InReview,
		priority: TaskPriority.Medium,
		assigneeId: "user-004",
		assignee: mockUsers[3],
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [{ id: "lbl-005", name: "UI", color: "#eb2f96" }],
		subtasks: [],
		dueDate: "2026-04-05",
		estimatedHours: 12,
		actualHours: 10,
		order: 3,
		createdAt: "2026-03-05T08:00:00Z",
		updatedAt: "2026-03-24T14:00:00Z",
	},
	{
		id: "task-011",
		projectId: "proj-003",
		title: "離線模式資料同步",
		description: "實作離線時的資料暫存機制，並在網路恢復後自動同步，需處理衝突解決策略。",
		status: TaskStatus.InProgress,
		priority: TaskPriority.Urgent,
		assigneeId: "user-005",
		assignee: mockUsers[4],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [{ id: "lbl-007", name: "iOS", color: "#2f54eb" }, { id: "lbl-008", name: "Android", color: "#52c41a" }],
		subtasks: [
			{ id: "st-011-1", taskId: "task-011", title: "設計離線資料庫結構", completed: true, assigneeId: "user-005", createdAt: "2026-03-01T08:00:00Z", updatedAt: "2026-03-08T10:00:00Z" },
			{ id: "st-011-2", taskId: "task-011", title: "實作衝突解決演算法", completed: false, assigneeId: "user-005", createdAt: "2026-03-01T08:00:00Z", updatedAt: "2026-03-01T08:00:00Z" },
		],
		dueDate: "2026-04-30",
		estimatedHours: 40,
		actualHours: 18,
		order: 1,
		createdAt: "2026-03-01T08:00:00Z",
		updatedAt: "2026-03-26T16:00:00Z",
	},
	{
		id: "task-012",
		projectId: "proj-003",
		title: "推播通知整合",
		description: "整合 Firebase Cloud Messaging 推播服務，支援 iOS 與 Android 雙平台的推播通知。",
		status: TaskStatus.Todo,
		priority: TaskPriority.High,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [{ id: "lbl-007", name: "iOS", color: "#2f54eb" }, { id: "lbl-008", name: "Android", color: "#52c41a" }],
		subtasks: [],
		dueDate: "2026-05-15",
		estimatedHours: 16,
		actualHours: null,
		order: 2,
		createdAt: "2026-03-10T08:00:00Z",
		updatedAt: "2026-03-10T08:00:00Z",
	},
	{
		id: "task-013",
		projectId: "proj-001",
		title: "使用者權限管理介面",
		description: "建立管理者可操作的權限管理頁面，支援角色指派、權限細粒度控制與操作紀錄。",
		status: TaskStatus.Todo,
		priority: TaskPriority.Medium,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-001",
		reporter: mockUsers[0],
		labels: [{ id: "lbl-001", name: "前端", color: "#1890ff" }],
		subtasks: [],
		dueDate: "2026-05-01",
		estimatedHours: 20,
		actualHours: null,
		order: 8,
		createdAt: "2026-03-22T08:00:00Z",
		updatedAt: "2026-03-22T08:00:00Z",
	},
	{
		id: "task-014",
		projectId: "proj-001",
		title: "修復搜尋結果分頁問題",
		description: "搜尋結果超過一頁時，切換至第二頁會重置搜尋條件，需修正狀態管理邏輯。",
		status: TaskStatus.InProgress,
		priority: TaskPriority.High,
		assigneeId: "user-003",
		assignee: mockUsers[2],
		reporterId: "user-004",
		reporter: mockUsers[3],
		labels: [
			{ id: "lbl-001", name: "前端", color: "#1890ff" },
			{ id: "lbl-004", name: "Bug", color: "#f5222d" },
		],
		subtasks: [],
		dueDate: "2026-03-29",
		estimatedHours: 4,
		actualHours: 2,
		order: 9,
		createdAt: "2026-03-25T10:00:00Z",
		updatedAt: "2026-03-27T11:00:00Z",
	},
	{
		id: "task-015",
		projectId: "proj-001",
		title: "深色模式支援",
		description: "為整個平台加入深色模式切換功能，包含主題色彩變數定義與各元件樣式調整。",
		status: TaskStatus.Todo,
		priority: TaskPriority.Low,
		assigneeId: "user-004",
		assignee: mockUsers[3],
		reporterId: "user-002",
		reporter: mockUsers[1],
		labels: [
			{ id: "lbl-001", name: "前端", color: "#1890ff" },
			{ id: "lbl-003", name: "設計", color: "#722ed1" },
		],
		subtasks: [],
		dueDate: "2026-06-01",
		estimatedHours: 24,
		actualHours: null,
		order: 10,
		createdAt: "2026-03-20T08:00:00Z",
		updatedAt: "2026-03-20T08:00:00Z",
	},
];

// 模擬留言資料
const mockComments: Comment[] = [
	{
		id: "cmt-001",
		taskId: "task-003",
		authorId: "user-001",
		author: mockUsers[0],
		content: "拖曳功能的流暢度很重要，請特別注意效能優化，避免在大量卡片時出現卡頓。",
		createdAt: "2026-03-20T10:00:00Z",
		updatedAt: "2026-03-20T10:00:00Z",
		isEdited: false,
	},
	{
		id: "cmt-002",
		taskId: "task-003",
		authorId: "user-003",
		author: mockUsers[2],
		content: "已使用虛擬滾動處理大量卡片的情境，目前測試 200 張卡片拖曳仍保持 60fps。",
		createdAt: "2026-03-21T14:30:00Z",
		updatedAt: "2026-03-21T14:30:00Z",
		isEdited: false,
	},
	{
		id: "cmt-003",
		taskId: "task-005",
		authorId: "user-002",
		author: mockUsers[1],
		content: "這個效能問題影響到用戶體驗評分，麻煩優先處理。目前 Lighthouse 分數只有 45 分。",
		createdAt: "2026-03-22T09:15:00Z",
		updatedAt: "2026-03-22T09:15:00Z",
		isEdited: false,
	},
	{
		id: "cmt-004",
		taskId: "task-005",
		authorId: "user-003",
		author: mockUsers[2],
		content: "初步分析發現主要瓶頸在首頁的圖表元件，載入了過多的第三方套件。考慮改為動態 import。",
		createdAt: "2026-03-23T11:00:00Z",
		updatedAt: "2026-03-23T15:00:00Z",
		isEdited: true,
	},
	{
		id: "cmt-005",
		taskId: "task-014",
		authorId: "user-004",
		author: mockUsers[3],
		content: "復現步驟：搜尋任意關鍵字 → 點選第二頁 → 搜尋框被清空，URL 參數也消失了。",
		createdAt: "2026-03-25T10:30:00Z",
		updatedAt: "2026-03-25T10:30:00Z",
		isEdited: false,
	},
];

// 模擬附件資料
const mockAttachments: Attachment[] = [
	{
		id: "att-001",
		taskId: "task-002",
		fileName: "看板設計稿_v3.fig",
		fileSize: 4520000,
		fileType: "application/fig",
		url: "https://storage.teamflow.example.com/attachments/att-001",
		uploadedBy: "user-004",
		createdAt: "2026-02-05T14:00:00Z",
	},
	{
		id: "att-002",
		taskId: "task-002",
		fileName: "色彩規範.pdf",
		fileSize: 1280000,
		fileType: "application/pdf",
		url: "https://storage.teamflow.example.com/attachments/att-002",
		uploadedBy: "user-004",
		createdAt: "2026-02-06T09:00:00Z",
	},
	{
		id: "att-003",
		taskId: "task-005",
		fileName: "效能分析報告_lighthouse.png",
		fileSize: 350000,
		fileType: "image/png",
		url: "https://storage.teamflow.example.com/attachments/att-003",
		uploadedBy: "user-003",
		createdAt: "2026-03-22T16:00:00Z",
	},
];

// 取得專案下的所有任務
export async function getTasks(projectId: string): Promise<Task[]> {
	await delay(500);
	return mockTasks
		.filter((t) => t.projectId === projectId)
		.map((t) => ({ ...t }));
}

// 依 ID 取得單一任務
export async function getTask(id: string): Promise<Task> {
	await delay(300);
	const task = mockTasks.find((t) => t.id === id);
	if (!task) {
		throw new Error(`找不到任務：${id}`);
	}
	return { ...task };
}

// 建立新任務
export async function createTask(data: Partial<Task>): Promise<Task> {
	await delay(600);
	const now = new Date().toISOString();
	const newTask: Task = {
		id: generateId(),
		projectId: data.projectId || "proj-001",
		title: data.title || "未命名任務",
		description: data.description || "",
		status: data.status || TaskStatus.Todo,
		priority: data.priority || TaskPriority.Medium,
		assigneeId: data.assigneeId || null,
		assignee: data.assigneeId ? mockUsers.find((u) => u.id === data.assigneeId) || null : null,
		reporterId: data.reporterId || "user-001",
		reporter: mockUsers.find((u) => u.id === data.reporterId) || mockUsers[0],
		labels: data.labels || [],
		subtasks: [],
		dueDate: data.dueDate || null,
		estimatedHours: data.estimatedHours || null,
		actualHours: null,
		order: mockTasks.filter((t) => t.projectId === data.projectId).length + 1,
		createdAt: now,
		updatedAt: now,
	};
	mockTasks.push(newTask);
	return { ...newTask };
}

// 更新任務
export async function updateTask(id: string, data: Partial<Task>): Promise<Task> {
	await delay(400);
	const index = mockTasks.findIndex((t) => t.id === id);
	if (index === -1) {
		throw new Error(`找不到任務：${id}`);
	}
	const updated: Task = {
		...mockTasks[index],
		...data,
		updatedAt: new Date().toISOString(),
	};
	mockTasks[index] = updated;
	return { ...updated };
}

// 刪除任務
export async function deleteTask(id: string): Promise<void> {
	await delay(400);
	const index = mockTasks.findIndex((t) => t.id === id);
	if (index === -1) {
		throw new Error(`找不到任務：${id}`);
	}
	mockTasks.splice(index, 1);
}

// 移動任務至指定狀態
export async function moveTask(id: string, status: TaskStatus): Promise<Task> {
	await delay(300);
	const index = mockTasks.findIndex((t) => t.id === id);
	if (index === -1) {
		throw new Error(`找不到任務：${id}`);
	}
	mockTasks[index] = {
		...mockTasks[index],
		status,
		updatedAt: new Date().toISOString(),
	};
	return { ...mockTasks[index] };
}

// 取得任務的留言
export async function getComments(taskId: string): Promise<Comment[]> {
	await delay(300);
	return mockComments
		.filter((c) => c.taskId === taskId)
		.map((c) => ({ ...c }));
}

// 新增留言到任務
export async function addComment(taskId: string, data: { authorId: string; content: string }): Promise<Comment> {
	await delay(400);
	const author = mockUsers.find((u) => u.id === data.authorId);
	if (!author) {
		throw new Error(`找不到使用者：${data.authorId}`);
	}
	const now = new Date().toISOString();
	const newComment: Comment = {
		id: generateId(),
		taskId,
		authorId: data.authorId,
		author: { ...author },
		content: data.content,
		createdAt: now,
		updatedAt: now,
		isEdited: false,
	};
	mockComments.push(newComment);
	return { ...newComment };
}

// 取得任務的附件
export async function getAttachments(taskId: string): Promise<Attachment[]> {
	await delay(300);
	return mockAttachments
		.filter((a) => a.taskId === taskId)
		.map((a) => ({ ...a }));
}
