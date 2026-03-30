// 外掛統一註冊入口
import Vue from "vue";
import { Store } from "vuex";
import ToastPlugin from "./toast";
import ConfirmDialogPlugin from "./confirm-dialog";

/**
 * 安裝所有自訂外掛
 * @param store - Vuex Store 實例，供外掛存取全域狀態
 */
export function installPlugins(store: Store<any>): void {
	Vue.use(ToastPlugin, { store });
	Vue.use(ConfirmDialogPlugin, { store });
}
