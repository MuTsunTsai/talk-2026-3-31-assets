// v-tooltip 自訂指令 — 滑鼠懸停時顯示提示文字
import { DirectiveOptions, VNodeDirective } from "vue";

// 用於儲存 tooltip 元素的映射
const tooltipMap = new Map<HTMLElement, HTMLElement>();

/**
 * 取得 tooltip 的定位樣式
 * @param el - 目標元素
 * @param tooltip - tooltip 元素
 * @param position - 顯示位置（top/bottom/left/right）
 */
function positionTooltip(el: HTMLElement, tooltip: HTMLElement, position: string): void {
	const rect = el.getBoundingClientRect();
	const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
	const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

	switch (position) {
		case "bottom":
			tooltip.style.top = `${rect.bottom + scrollTop + 8}px`;
			tooltip.style.left = `${rect.left + scrollLeft + rect.width / 2}px`;
			tooltip.style.transform = "translateX(-50%)";
			break;
		case "left":
			tooltip.style.top = `${rect.top + scrollTop + rect.height / 2}px`;
			tooltip.style.left = `${rect.left + scrollLeft - 8}px`;
			tooltip.style.transform = "translate(-100%, -50%)";
			break;
		case "right":
			tooltip.style.top = `${rect.top + scrollTop + rect.height / 2}px`;
			tooltip.style.left = `${rect.right + scrollLeft + 8}px`;
			tooltip.style.transform = "translateY(-50%)";
			break;
		case "top":
		default:
			tooltip.style.top = `${rect.top + scrollTop - 8}px`;
			tooltip.style.left = `${rect.left + scrollLeft + rect.width / 2}px`;
			tooltip.style.transform = "translate(-50%, -100%)";
			break;
	}
}

/**
 * 建立 tooltip DOM 元素
 * @param text - 顯示文字
 * @returns tooltip 元素
 */
function createTooltipElement(text: string): HTMLElement {
	const tooltip = document.createElement("div");
	tooltip.className = "v-tooltip";
	tooltip.textContent = text;

	// 基本樣式
	tooltip.style.position = "absolute";
	tooltip.style.zIndex = "9999";
	tooltip.style.padding = "6px 12px";
	tooltip.style.borderRadius = "4px";
	tooltip.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
	tooltip.style.color = "#fff";
	tooltip.style.fontSize = "12px";
	tooltip.style.lineHeight = "1.4";
	tooltip.style.whiteSpace = "nowrap";
	tooltip.style.pointerEvents = "none";
	tooltip.style.opacity = "0";
	tooltip.style.transition = "opacity 0.2s ease";

	return tooltip;
}

/**
 * Tooltip 指令
 * 使用範例：
 *   v-tooltip="'提示文字'"
 *   v-tooltip:bottom="'底部提示'"
 *   v-tooltip:left="'左側提示'"
 */
const tooltipDirective: DirectiveOptions = {
	bind(el: HTMLElement, binding: VNodeDirective) {
		const text = binding.value as string;
		const position = binding.arg || "top";

		if (!text) return;

		const tooltip = createTooltipElement(text);

		// 滑鼠進入時顯示 tooltip
		const showHandler = () => {
			document.body.appendChild(tooltip);
			positionTooltip(el, tooltip, position);
			// 強制回流後再顯示，確保過渡動畫生效
			requestAnimationFrame(() => {
				tooltip.style.opacity = "1";
			});
		};

		// 滑鼠離開時隱藏 tooltip
		const hideHandler = () => {
			tooltip.style.opacity = "0";
			setTimeout(() => {
				if (tooltip.parentNode) {
					tooltip.parentNode.removeChild(tooltip);
				}
			}, 200);
		};

		el.addEventListener("mouseenter", showHandler);
		el.addEventListener("mouseleave", hideHandler);

		// 儲存參照以便清理
		tooltipMap.set(el, tooltip);
		(el as any)._tooltipShowHandler = showHandler;
		(el as any)._tooltipHideHandler = hideHandler;
	},

	update(el: HTMLElement, binding: VNodeDirective) {
		// 更新 tooltip 文字
		const tooltip = tooltipMap.get(el);
		if (tooltip && binding.value !== binding.oldValue) {
			tooltip.textContent = binding.value as string;
		}
	},

	unbind(el: HTMLElement) {
		const tooltip = tooltipMap.get(el);
		if (tooltip && tooltip.parentNode) {
			tooltip.parentNode.removeChild(tooltip);
		}
		tooltipMap.delete(el);

		// 移除事件監聽器
		if ((el as any)._tooltipShowHandler) {
			el.removeEventListener("mouseenter", (el as any)._tooltipShowHandler);
			delete (el as any)._tooltipShowHandler;
		}
		if ((el as any)._tooltipHideHandler) {
			el.removeEventListener("mouseleave", (el as any)._tooltipHideHandler);
			delete (el as any)._tooltipHideHandler;
		}
	},
};

export default tooltipDirective;
