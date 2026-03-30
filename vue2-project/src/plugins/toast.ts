// Toast 通知外掛 — 透過 Vuex 管理通知狀態
import Vue, { PluginObject } from "vue";
import { Store } from "vuex";

// 定義 Toast 方法的介面
interface ToastMethods {
	success(message: string, duration?: number): void;
	error(message: string, duration?: number): void;
	warning(message: string, duration?: number): void;
	info(message: string, duration?: number): void;
}

// 擴充 Vue 型別定義
declare module "vue/types/vue" {
	interface Vue {
		$toast: ToastMethods;
	}
}

/**
 * 建立 Toast 方法，派送至 Vuex ui/showToast action
 */
function createToastMethods(store: Store<any>): ToastMethods {
	const showToast = (type: string, message: string, duration: number = 3000): void => {
		store.dispatch("ui/showToast", { type, message, duration });
	};

	return {
		success(message: string, duration?: number): void {
			showToast("success", message, duration);
		},
		error(message: string, duration?: number): void {
			showToast("error", message, duration);
		},
		warning(message: string, duration?: number): void {
			showToast("warning", message, duration);
		},
		info(message: string, duration?: number): void {
			showToast("info", message, duration);
		},
	};
}

// Toast 外掛物件
const ToastPlugin: PluginObject<{ store: Store<any> }> = {
	install(VueConstructor: typeof Vue, options?: { store: Store<any> }): void {
		if (!options || !options.store) {
			throw new Error("[ToastPlugin] 需要提供 Vuex store 實例");
		}

		const toastMethods = createToastMethods(options.store);

		// 掛載到 Vue.prototype，讓所有元件都能使用 this.$toast
		VueConstructor.prototype.$toast = toastMethods;
	},
};

export default ToastPlugin;
