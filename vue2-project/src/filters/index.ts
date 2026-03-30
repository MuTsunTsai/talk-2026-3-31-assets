// 全域過濾器註冊入口
import Vue from "vue";
import { dateFormat, relativeTime } from "./date";
import { currency, truncate, capitalize } from "./text";

/**
 * 註冊所有全域過濾器
 * 在 Vue 實例建立前呼叫
 */
export function registerFilters(): void {
	Vue.filter("dateFormat", dateFormat);
	Vue.filter("relativeTime", relativeTime);
	Vue.filter("currency", currency);
	Vue.filter("truncate", truncate);
	Vue.filter("capitalize", capitalize);
}
