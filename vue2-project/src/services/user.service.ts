import { User, TeamMember } from "../types/models";
import { UserRole } from "../types/enums";
import { delay } from "../utils/helpers";

// 模擬使用者資料
const mockUsers: User[] = [
	{
		id: "user-001",
		email: "chen.weiming@teamflow.tw",
		name: "陳威明",
		avatar: "https://i.pravatar.cc/150?u=user-001",
		role: UserRole.Admin,
		department: "工程部",
		jobTitle: "技術主管",
		phone: "0912-345-678",
		createdAt: "2024-01-15T08:00:00Z",
		updatedAt: "2026-03-20T10:30:00Z",
		lastLoginAt: "2026-03-27T09:00:00Z",
		isActive: true,
	},
	{
		id: "user-002",
		email: "lin.yating@teamflow.tw",
		name: "林雅婷",
		avatar: "https://i.pravatar.cc/150?u=user-002",
		role: UserRole.Manager,
		department: "產品部",
		jobTitle: "產品經理",
		phone: "0923-456-789",
		createdAt: "2024-02-01T08:00:00Z",
		updatedAt: "2026-03-18T14:20:00Z",
		lastLoginAt: "2026-03-27T08:45:00Z",
		isActive: true,
	},
	{
		id: "user-003",
		email: "wang.jianhao@teamflow.tw",
		name: "王建豪",
		avatar: "https://i.pravatar.cc/150?u=user-003",
		role: UserRole.Member,
		department: "工程部",
		jobTitle: "前端工程師",
		phone: "0934-567-890",
		createdAt: "2024-03-10T08:00:00Z",
		updatedAt: "2026-03-19T16:00:00Z",
		lastLoginAt: "2026-03-26T17:30:00Z",
		isActive: true,
	},
	{
		id: "user-004",
		email: "huang.meiling@teamflow.tw",
		name: "黃美玲",
		avatar: "https://i.pravatar.cc/150?u=user-004",
		role: UserRole.Member,
		department: "設計部",
		jobTitle: "UI/UX 設計師",
		phone: "0945-678-901",
		createdAt: "2024-04-20T08:00:00Z",
		updatedAt: "2026-03-22T11:15:00Z",
		lastLoginAt: "2026-03-27T10:00:00Z",
		isActive: true,
	},
	{
		id: "user-005",
		email: "zhang.guowei@teamflow.tw",
		name: "張國維",
		avatar: "https://i.pravatar.cc/150?u=user-005",
		role: UserRole.Member,
		department: "工程部",
		jobTitle: "後端工程師",
		phone: "0956-789-012",
		createdAt: "2024-05-05T08:00:00Z",
		updatedAt: "2026-03-21T09:45:00Z",
		lastLoginAt: "2026-03-26T18:00:00Z",
		isActive: true,
	},
	{
		id: "user-006",
		email: "li.shuzhen@teamflow.tw",
		name: "李淑珍",
		avatar: "https://i.pravatar.cc/150?u=user-006",
		role: UserRole.Viewer,
		department: "行銷部",
		jobTitle: "行銷專員",
		phone: "0967-890-123",
		createdAt: "2024-06-15T08:00:00Z",
		updatedAt: "2026-03-15T13:00:00Z",
		lastLoginAt: "2026-03-25T14:20:00Z",
		isActive: true,
	},
];

// 取得所有使用者
export async function getUsers(): Promise<User[]> {
	await delay(500);
	return [...mockUsers];
}

// 依 ID 取得單一使用者
export async function getUser(id: string): Promise<User> {
	await delay(300);
	const user = mockUsers.find((u) => u.id === id);
	if (!user) {
		throw new Error(`找不到使用者：${id}`);
	}
	return { ...user };
}

// 更新使用者個人資料
export async function updateProfile(id: string, data: Partial<User>): Promise<User> {
	await delay(600);
	const index = mockUsers.findIndex((u) => u.id === id);
	if (index === -1) {
		throw new Error(`找不到使用者：${id}`);
	}
	const updated: User = {
		...mockUsers[index],
		...data,
		updatedAt: new Date().toISOString(),
	};
	mockUsers[index] = updated;
	return { ...updated };
}

// 取得專案的團隊成員
export async function getTeamMembers(projectId: string): Promise<TeamMember[]> {
	await delay(400);
	// 模擬回傳前四位使用者作為團隊成員
	return mockUsers.slice(0, 4).map((user, index) => ({
		id: `tm-${projectId}-${index}`,
		userId: user.id,
		user: { ...user },
		projectId,
		role: user.role,
		joinedAt: user.createdAt,
	}));
}

// 匯出模擬資料供其他服務使用
export { mockUsers };
