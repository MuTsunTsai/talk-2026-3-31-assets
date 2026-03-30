// 路由設定 — 定義所有頁面路徑與懶載入元件
import Vue from "vue";
import VueRouter, { RouteConfig } from "vue-router";
import store from "@/store";
import { setupGuards } from "./guards";

Vue.use(VueRouter);

// 路由定義
const routes: RouteConfig[] = [
	{
		path: "/",
		redirect: "/dashboard",
	},
	{
		path: "/login",
		name: "Login",
		component: () => import("@/views/Login.vue"),
		meta: { guest: true, title: "登入" },
	},
	{
		path: "/register",
		name: "Register",
		component: () => import("@/views/Register.vue"),
		meta: { guest: true, title: "註冊" },
	},
	{
		path: "/forgot-password",
		name: "ForgotPassword",
		component: () => import("@/views/ForgotPassword.vue"),
		meta: { guest: true, title: "忘記密碼" },
	},
	{
		path: "/dashboard",
		name: "Dashboard",
		component: () => import("@/views/Dashboard.vue"),
		meta: { requiresAuth: true, title: "儀表板" },
	},
	{
		path: "/projects",
		name: "Projects",
		component: () => import("@/views/Projects.vue"),
		meta: { requiresAuth: true, title: "專案列表" },
	},
	{
		path: "/projects/:projectId",
		component: () => import("@/views/ProjectView.vue"),
		meta: { requiresAuth: true },
		children: [
			{
				path: "",
				redirect: "board",
			},
			{
				path: "board",
				name: "ProjectBoard",
				component: () => import("@/views/TaskBoardView.vue"),
				meta: { requiresAuth: true, title: "專案看板" },
			},
			{
				path: "timeline",
				name: "ProjectTimeline",
				component: () => import("@/components/projects/ProjectTimeline.vue"),
				meta: { requiresAuth: true, title: "專案時程" },
			},
			{
				path: "settings",
				name: "ProjectSettings",
				component: () => import("@/components/projects/ProjectSettings.vue"),
				meta: { requiresAuth: true, requiresAdmin: true, title: "專案設定" },
			},
			{
				path: "members",
				name: "ProjectMembers",
				component: () => import("@/components/projects/ProjectMembers.vue"),
				meta: { requiresAuth: true, title: "專案成員" },
			},
		],
	},
	{
		path: "/tasks/:taskId",
		name: "TaskDetail",
		component: () => import("@/views/TaskDetailView.vue"),
		meta: { requiresAuth: true, title: "任務詳情" },
	},
	{
		path: "/team",
		name: "Team",
		component: () => import("@/views/TeamMembers.vue"),
		meta: { requiresAuth: true, title: "團隊" },
	},
	{
		path: "/profile/:userId?",
		name: "Profile",
		component: () => import("@/views/UserProfileView.vue"),
		meta: { requiresAuth: true, title: "個人檔案" },
	},
	{
		path: "/reports",
		name: "Reports",
		component: () => import("@/views/Reports.vue"),
		meta: { requiresAuth: true, requiresAdmin: true, title: "報表" },
	},
	{
		path: "/notifications",
		name: "Notifications",
		component: () => import("@/views/Notifications.vue"),
		meta: { requiresAuth: true, title: "通知" },
	},
	{
		path: "/settings",
		component: () => import("@/views/Settings.vue"),
		meta: { requiresAuth: true },
		children: [
			{
				path: "",
				redirect: "general",
			},
			{
				path: "general",
				name: "SettingsGeneral",
				component: () => import("@/components/settings/GeneralSettings.vue"),
				meta: { requiresAuth: true, title: "一般設定" },
			},
			{
				path: "notifications",
				name: "SettingsNotifications",
				component: () => import("@/components/settings/NotificationPrefs.vue"),
				meta: { requiresAuth: true, title: "通知設定" },
			},
			{
				path: "team",
				name: "SettingsTeam",
				component: () => import("@/components/settings/TeamSettings.vue"),
				meta: { requiresAuth: true, title: "團隊設定" },
			},
			{
				path: "integrations",
				name: "SettingsIntegrations",
				component: () => import("@/components/settings/IntegrationSettings.vue"),
				meta: { requiresAuth: true, title: "整合設定" },
			},
			{
				path: "danger",
				name: "SettingsDanger",
				component: () => import("@/components/settings/DangerZone.vue"),
				meta: { requiresAuth: true, title: "危險區域" },
			},
		],
	},
	{
		// 萬用路由 — 匹配所有未定義的路徑
		path: "*",
		name: "NotFound",
		component: () => import("@/views/NotFound.vue"),
		meta: { title: "頁面不存在" },
	},
];

// 建立路由實例
const router = new VueRouter({
	mode: "history",
	base: process.env.BASE_URL,
	routes,
	scrollBehavior(_to, _from, savedPosition) {
		if (savedPosition) {
			return savedPosition;
		}
		return { x: 0, y: 0 };
	},
});

// 設定路由守衛
setupGuards(router, store);

export default router;
