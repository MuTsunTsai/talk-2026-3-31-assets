// 確認對話框外掛 — 透過 Vuex 管理 Modal 狀態並回傳 Promise
import Vue, { PluginObject } from "vue";
import { Store } from "vuex";

// 定義 $confirm 方法的介面
type ConfirmFunction = (message: string, title?: string) => Promise<boolean>;

// 擴充 Vue 型別定義
declare module "vue/types/vue" {
	interface Vue {
		$confirm: ConfirmFunction;
	}
}

// 確認對話框外掛物件
const ConfirmDialogPlugin: PluginObject<{ store: Store<any> }> = {
	install(VueConstructor: typeof Vue, options?: { store: Store<any> }): void {
		if (!options || !options.store) {
			throw new Error("[ConfirmDialogPlugin] 需要提供 Vuex store 實例");
		}

		const store = options.store;

		/**
		 * 顯示確認對話框，回傳 Promise<boolean>
		 * 使用者確認時 resolve(true)，取消時 resolve(false)
		 */
		VueConstructor.prototype.$confirm = function (
			message: string,
			title: string = "確認"
		): Promise<boolean> {
			return new Promise<boolean>((resolve) => {
				// 透過 Vuex 設定 activeModal 狀態
				store.dispatch("ui/activeModal", {
					type: "confirm",
					title,
					message,
					onConfirm: () => {
						resolve(true);
					},
					onCancel: () => {
						resolve(false);
					},
				});
			});
		};
	},
};

export default ConfirmDialogPlugin;
