import { User } from "../types/models";
import { UserRole } from "../types/enums";
import { delay } from "../utils/helpers";

// 模擬的當前使用者資料
const mockCurrentUser: User = {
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
};

// 登入回傳資料介面
interface LoginResponse {
	token: string;
	user: User;
}

// 註冊所需資料介面
interface RegisterData {
	email: string;
	password: string;
	name: string;
	department?: string;
	jobTitle?: string;
}

// 模擬登入
export async function login(email: string, _password: string): Promise<LoginResponse> {
	await delay(800);

	// 模擬驗證失敗
	if (email !== "chen.weiming@teamflow.tw" && email !== "demo@teamflow.tw") {
		throw new Error("帳號或密碼不正確");
	}

	const token = "mock-jwt-token-" + Date.now();
	localStorage.setItem("auth_token", token);
	localStorage.setItem("current_user", JSON.stringify(mockCurrentUser));

	return {
		token,
		user: mockCurrentUser,
	};
}

// 模擬註冊
export async function register(data: RegisterData): Promise<LoginResponse> {
	await delay(1000);

	const newUser: User = {
		id: "user-new-" + Date.now(),
		email: data.email,
		name: data.name,
		avatar: "https://i.pravatar.cc/150?u=new",
		role: UserRole.Member,
		department: data.department || "",
		jobTitle: data.jobTitle || "",
		phone: "",
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		lastLoginAt: new Date().toISOString(),
		isActive: true,
	};

	const token = "mock-jwt-token-" + Date.now();
	localStorage.setItem("auth_token", token);
	localStorage.setItem("current_user", JSON.stringify(newUser));

	return {
		token,
		user: newUser,
	};
}

// 登出
export async function logout(): Promise<void> {
	await delay(300);
	localStorage.removeItem("auth_token");
	localStorage.removeItem("current_user");
}

// 取得當前登入使用者
export async function getCurrentUser(): Promise<User | null> {
	await delay(400);

	const stored = localStorage.getItem("current_user");
	if (stored) {
		return JSON.parse(stored) as User;
	}

	const token = localStorage.getItem("auth_token");
	if (token) {
		return mockCurrentUser;
	}

	return null;
}
