// 全域自訂指令註冊入口
import Vue from "vue";
import clickOutsideDirective from "./click-outside";
import tooltipDirective from "./tooltip";

/**
 * 註冊所有全域自訂指令
 * 在 Vue 實例建立前呼叫
 */
export function registerDirectives(): void {
	Vue.directive("click-outside", clickOutsideDirective);
	Vue.directive("tooltip", tooltipDirective);
}
