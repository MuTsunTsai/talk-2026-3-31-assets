import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

// 匯入全域樣式
import "@/assets/styles/global.scss";

// 匯入並安裝外掛
import { installPlugins } from "@/plugins";

// 匯入並註冊全域過濾器
import { registerFilters } from "@/filters";

// 匯入並註冊全域指令
import { registerDirectives } from "@/directives";

// 匯入基礎元件
import BaseButton from "@/components/common/BaseButton.vue";
import BaseInput from "@/components/common/BaseInput.vue";
import BaseSelect from "@/components/common/BaseSelect.vue";
import BaseModal from "@/components/common/BaseModal.vue";
import BaseCard from "@/components/common/BaseCard.vue";
import BaseAvatar from "@/components/common/BaseAvatar.vue";
import BaseBadge from "@/components/common/BaseBadge.vue";
import BaseSpinner from "@/components/common/BaseSpinner.vue";
import BaseEmptyState from "@/components/common/BaseEmptyState.vue";

// 關閉生產環境提示
Vue.config.productionTip = false;

// 執行註冊
registerFilters();
registerDirectives();
installPlugins(store);

// 註冊全域基礎元件
Vue.component("BaseButton", BaseButton);
Vue.component("BaseInput", BaseInput);
Vue.component("BaseSelect", BaseSelect);
Vue.component("BaseModal", BaseModal);
Vue.component("BaseCard", BaseCard);
Vue.component("BaseAvatar", BaseAvatar);
Vue.component("BaseBadge", BaseBadge);
Vue.component("BaseSpinner", BaseSpinner);
Vue.component("BaseEmptyState", BaseEmptyState);

// 建立 Vue 根實例
new Vue({
	router,
	store,
	render: h => h(App),
}).$mount("#app");
