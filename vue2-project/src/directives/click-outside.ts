// v-click-outside 自訂指令 — 偵測元素外部的點擊事件
import { DirectiveOptions } from "vue";

// 用於儲存事件處理器的映射
const handlerMap = new Map<HTMLElement, (event: MouseEvent) => void>();

/**
 * 點擊外部指令
 * 當使用者點擊綁定元素以外的區域時，呼叫指定的回呼函式
 *
 * 使用範例：v-click-outside="handleClose"
 */
const clickOutsideDirective: DirectiveOptions = {
	bind(el: HTMLElement, binding) {
		const handler = (event: MouseEvent) => {
			// 判斷點擊目標是否在元素外部
			if (!el.contains(event.target as Node) && el !== event.target) {
				if (typeof binding.value === "function") {
					binding.value(event);
				}
			}
		};

		handlerMap.set(el, handler);

		// 延遲綁定，避免綁定時的點擊事件立即觸發
		setTimeout(() => {
			document.addEventListener("click", handler);
		}, 0);
	},

	unbind(el: HTMLElement) {
		const handler = handlerMap.get(el);
		if (handler) {
			document.removeEventListener("click", handler);
			handlerMap.delete(el);
		}
	},
};

export default clickOutsideDirective;
