import { Project, TeamMember } from "../types/models";
import { ProjectStatus, UserRole } from "../types/enums";
import { delay, generateId } from "../utils/helpers";
import { mockUsers } from "./user.service";

// 模擬專案資料
const mockProjects: Project[] = [
	{
		id: "proj-001",
		name: "TeamFlow 平台開發",
		description: "公司內部專案管理平台的全端開發，包含任務看板、團隊協作與報表功能。",
		status: ProjectStatus.Active,
		ownerId: "user-001",
		owner: mockUsers[0],
		members: [
			{ id: "tm-001-0", userId: "user-001", user: mockUsers[0], projectId: "proj-001", role: UserRole.Admin, joinedAt: "2024-01-15T08:00:00Z" },
			{ id: "tm-001-1", userId: "user-002", user: mockUsers[1], projectId: "proj-001", role: UserRole.Manager, joinedAt: "2024-01-20T08:00:00Z" },
			{ id: "tm-001-2", userId: "user-003", user: mockUsers[2], projectId: "proj-001", role: UserRole.Member, joinedAt: "2024-02-01T08:00:00Z" },
			{ id: "tm-001-3", userId: "user-004", user: mockUsers[3], projectId: "proj-001", role: UserRole.Member, joinedAt: "2024-02-15T08:00:00Z" },
			{ id: "tm-001-4", userId: "user-005", user: mockUsers[4], projectId: "proj-001", role: UserRole.Member, joinedAt: "2024-03-01T08:00:00Z" },
		],
		labels: [
			{ id: "lbl-001", name: "前端", color: "#1890ff" },
			{ id: "lbl-002", name: "後端", color: "#52c41a" },
			{ id: "lbl-003", name: "設計", color: "#722ed1" },
			{ id: "lbl-004", name: "Bug", color: "#f5222d" },
		],
		startDate: "2024-01-15",
		endDate: "2026-06-30",
		createdAt: "2024-01-15T08:00:00Z",
		updatedAt: "2026-03-25T14:00:00Z",
		taskCount: 48,
		completedTaskCount: 32,
	},
	{
		id: "proj-002",
		name: "客戶入口網站改版",
		description: "重新設計客戶入口網站的 UI/UX，提升使用體驗與轉換率，包含 RWD 響應式設計。",
		status: ProjectStatus.Active,
		ownerId: "user-002",
		owner: mockUsers[1],
		members: [
			{ id: "tm-002-0", userId: "user-002", user: mockUsers[1], projectId: "proj-002", role: UserRole.Manager, joinedAt: "2025-08-01T08:00:00Z" },
			{ id: "tm-002-1", userId: "user-003", user: mockUsers[2], projectId: "proj-002", role: UserRole.Member, joinedAt: "2025-08-05T08:00:00Z" },
			{ id: "tm-002-2", userId: "user-004", user: mockUsers[3], projectId: "proj-002", role: UserRole.Member, joinedAt: "2025-08-05T08:00:00Z" },
		],
		labels: [
			{ id: "lbl-005", name: "UI", color: "#eb2f96" },
			{ id: "lbl-006", name: "效能", color: "#fa8c16" },
		],
		startDate: "2025-08-01",
		endDate: "2026-04-30",
		createdAt: "2025-08-01T08:00:00Z",
		updatedAt: "2026-03-24T16:30:00Z",
		taskCount: 35,
		completedTaskCount: 20,
	},
	{
		id: "proj-003",
		name: "行動 App v2.0",
		description: "TeamFlow 行動應用程式第二版，新增離線模式、推播通知與手勢操作支援。",
		status: ProjectStatus.Active,
		ownerId: "user-001",
		owner: mockUsers[0],
		members: [
			{ id: "tm-003-0", userId: "user-001", user: mockUsers[0], projectId: "proj-003", role: UserRole.Admin, joinedAt: "2025-11-01T08:00:00Z" },
			{ id: "tm-003-1", userId: "user-003", user: mockUsers[2], projectId: "proj-003", role: UserRole.Member, joinedAt: "2025-11-05T08:00:00Z" },
			{ id: "tm-003-2", userId: "user-005", user: mockUsers[4], projectId: "proj-003", role: UserRole.Member, joinedAt: "2025-11-05T08:00:00Z" },
		],
		labels: [
			{ id: "lbl-007", name: "iOS", color: "#2f54eb" },
			{ id: "lbl-008", name: "Android", color: "#52c41a" },
		],
		startDate: "2025-11-01",
		endDate: "2026-07-31",
		createdAt: "2025-11-01T08:00:00Z",
		updatedAt: "2026-03-26T11:00:00Z",
		taskCount: 28,
		completedTaskCount: 8,
	},
	{
		id: "proj-004",
		name: "資料分析儀表板",
		description: "建立公司營運數據的視覺化儀表板，整合各部門 KPI 指標與即時監控。",
		status: ProjectStatus.OnHold,
		ownerId: "user-002",
		owner: mockUsers[1],
		members: [
			{ id: "tm-004-0", userId: "user-002", user: mockUsers[1], projectId: "proj-004", role: UserRole.Manager, joinedAt: "2025-06-01T08:00:00Z" },
			{ id: "tm-004-1", userId: "user-005", user: mockUsers[4], projectId: "proj-004", role: UserRole.Member, joinedAt: "2025-06-10T08:00:00Z" },
		],
		labels: [
			{ id: "lbl-009", name: "資料庫", color: "#13c2c2" },
			{ id: "lbl-010", name: "圖表", color: "#fa541c" },
		],
		startDate: "2025-06-01",
		endDate: null,
		createdAt: "2025-06-01T08:00:00Z",
		updatedAt: "2026-01-15T09:00:00Z",
		taskCount: 15,
		completedTaskCount: 6,
	},
	{
		id: "proj-005",
		name: "舊系統 API 遷移",
		description: "將舊有的 REST API 遷移至新架構，包含文件更新與相容性測試。",
		status: ProjectStatus.Archived,
		ownerId: "user-001",
		owner: mockUsers[0],
		members: [
			{ id: "tm-005-0", userId: "user-001", user: mockUsers[0], projectId: "proj-005", role: UserRole.Admin, joinedAt: "2024-09-01T08:00:00Z" },
			{ id: "tm-005-1", userId: "user-005", user: mockUsers[4], projectId: "proj-005", role: UserRole.Member, joinedAt: "2024-09-05T08:00:00Z" },
		],
		labels: [
			{ id: "lbl-011", name: "API", color: "#1890ff" },
			{ id: "lbl-012", name: "文件", color: "#595959" },
		],
		startDate: "2024-09-01",
		endDate: "2025-03-31",
		createdAt: "2024-09-01T08:00:00Z",
		updatedAt: "2025-04-01T10:00:00Z",
		taskCount: 22,
		completedTaskCount: 22,
	},
];

// 取得所有專案
export async function getProjects(): Promise<Project[]> {
	await delay(600);
	return mockProjects.map((p) => ({ ...p }));
}

// 依 ID 取得單一專案
export async function getProject(id: string): Promise<Project> {
	await delay(400);
	const project = mockProjects.find((p) => p.id === id);
	if (!project) {
		throw new Error(`找不到專案：${id}`);
	}
	return { ...project };
}

// 建立新專案
export async function createProject(data: Partial<Project>): Promise<Project> {
	await delay(700);
	const now = new Date().toISOString();
	const newProject: Project = {
		id: generateId(),
		name: data.name || "未命名專案",
		description: data.description || "",
		status: ProjectStatus.Active,
		ownerId: data.ownerId || "user-001",
		owner: mockUsers.find((u) => u.id === data.ownerId) || mockUsers[0],
		members: [],
		labels: [],
		startDate: data.startDate || now.split("T")[0],
		endDate: data.endDate || null,
		createdAt: now,
		updatedAt: now,
		taskCount: 0,
		completedTaskCount: 0,
	};
	mockProjects.push(newProject);
	return { ...newProject };
}

// 更新專案
export async function updateProject(id: string, data: Partial<Project>): Promise<Project> {
	await delay(500);
	const index = mockProjects.findIndex((p) => p.id === id);
	if (index === -1) {
		throw new Error(`找不到專案：${id}`);
	}
	const updated: Project = {
		...mockProjects[index],
		...data,
		updatedAt: new Date().toISOString(),
	};
	mockProjects[index] = updated;
	return { ...updated };
}

// 刪除專案
export async function deleteProject(id: string): Promise<void> {
	await delay(500);
	const index = mockProjects.findIndex((p) => p.id === id);
	if (index === -1) {
		throw new Error(`找不到專案：${id}`);
	}
	mockProjects.splice(index, 1);
}

// 新增成員到專案
export async function addMember(projectId: string, userId: string): Promise<TeamMember> {
	await delay(400);
	const project = mockProjects.find((p) => p.id === projectId);
	if (!project) {
		throw new Error(`找不到專案：${projectId}`);
	}
	const user = mockUsers.find((u) => u.id === userId);
	if (!user) {
		throw new Error(`找不到使用者：${userId}`);
	}
	// 檢查是否已是成員
	if (project.members.some((m) => m.userId === userId)) {
		throw new Error("該使用者已經是此專案的成員");
	}
	const newMember: TeamMember = {
		id: generateId(),
		userId,
		user: { ...user },
		projectId,
		role: UserRole.Member,
		joinedAt: new Date().toISOString(),
	};
	project.members.push(newMember);
	return { ...newMember };
}

// 從專案移除成員
export async function removeMember(projectId: string, userId: string): Promise<void> {
	await delay(400);
	const project = mockProjects.find((p) => p.id === projectId);
	if (!project) {
		throw new Error(`找不到專案：${projectId}`);
	}
	const memberIndex = project.members.findIndex((m) => m.userId === userId);
	if (memberIndex === -1) {
		throw new Error("該使用者不是此專案的成員");
	}
	project.members.splice(memberIndex, 1);
}
