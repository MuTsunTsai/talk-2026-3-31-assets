// 主題混入 — 提供深色/淺色主題的切換與套用
import { Component, Vue, Watch } from "vue-property-decorator";

@Component
export default class ThemeMixin extends Vue {
	/**
	 * 是否為深色主題（從 Vuex ui 模組讀取）
	 */
	get isDarkTheme(): boolean {
		return this.$store.getters["ui/isDarkTheme"];
	}

	/**
	 * 當前主題名稱
	 */
	get currentTheme(): string {
		return this.isDarkTheme ? "dark" : "light";
	}

	/**
	 * 監聽主題變化，自動套用樣式
	 */
	@Watch("isDarkTheme")
	onThemeChange(): void {
		this.applyTheme();
	}

	/**
	 * 元件掛載後套用主題
	 */
	mounted(): void {
		this.applyTheme();
	}

	/**
	 * 切換主題（派送 Vuex action）
	 */
	toggleTheme(): void {
		this.$store.dispatch("ui/toggleTheme");
	}

	/**
	 * 將主題 class 套用到 document.body
	 * 深色主題加上 dark-theme class，淺色主題移除
	 */
	applyTheme(): void {
		if (this.isDarkTheme) {
			document.body.classList.add("dark-theme");
			document.body.classList.remove("light-theme");
		} else {
			document.body.classList.add("light-theme");
			document.body.classList.remove("dark-theme");
		}
	}
}
