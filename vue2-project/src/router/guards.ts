// 路由守衛 — 處理認證、權限檢查與頁面標題更新
import VueRouter, { Route } from "vue-router";
import { Store } from "vuex";

/**
 * 設定路由守衛
 * @param router - Vue Router 實例
 * @param store - Vuex Store 實例
 */
export function setupGuards(router: VueRouter, store: Store<any>): void {
	// 前置守衛：檢查是否需要認證
	router.beforeEach((to: Route, _from: Route, next: Function) => {
		const token = localStorage.getItem("token");

		// 需要認證但尚未登入 → 導向登入頁
		if (to.matched.some(record => record.meta.requiresAuth) && !token) {
			next({ path: "/login", query: { redirect: to.fullPath } });
			return;
		}

		// 訪客頁面但已登入 → 導向儀表板
		if (to.matched.some(record => record.meta.guest) && token) {
			next({ path: "/dashboard" });
			return;
		}

		// 需要管理員權限但使用者非管理員 → 導向儀表板
		if (to.matched.some(record => record.meta.requiresAdmin)) {
			const userRole = store.getters["auth/userRole"];
			if (userRole !== "admin") {
				next({ path: "/dashboard" });
				return;
			}
		}

		next();
	});

	// 後置守衛：更新頁面標題
	router.afterEach((to: Route) => {
		const title = to.meta?.title || to.name || "TeamFlow";
		document.title = `${title} | TeamFlow`;
	});
}
