<template>
	<footer class="app-footer" :class="{ 'dark': isDarkTheme }">
		<div class="footer-content">
			<!-- 版權資訊 -->
			<p class="footer-copyright">
				© 2021 TeamFlow. All rights reserved.
			</p>

			<!-- 版本號 -->
			<span class="footer-version">v{{ version }}</span>
		</div>
	</footer>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	@Component
	export default class AppFooter extends Vue {
		/** 應用程式版本號 */
		get version(): string {
			return "1.4.2";
		}

		/** 是否為深色主題 */
		get isDarkTheme(): boolean {
			return this.$store.getters["ui/isDarkTheme"];
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/assets/styles/variables";

	.app-footer {
		padding: $spacing-md $spacing-lg;
		border-top: 1px solid $border-color;
		background-color: var(--color-surface);
		flex-shrink: 0;

		&.dark {
			background-color: $dark-surface;
			border-top-color: $dark-border;
			color: $dark-text;
		}
	}

	.footer-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: $content-max-width;
		margin: 0 auto;
	}

	.footer-copyright {
		margin: 0;
		font-size: $font-size-sm;
		color: $text-muted;

		.dark & {
			color: rgba($dark-text, 0.6);
		}
	}

	.footer-version {
		font-size: $font-size-xs;
		color: $text-muted;
		background-color: $gray-100;
		padding: 2px $spacing-sm;
		border-radius: $border-radius-sm;

		.dark & {
			background-color: $dark-border;
			color: rgba($dark-text, 0.6);
		}
	}

	@media (max-width: 768px) {
		.footer-content {
			flex-direction: column;
			gap: $spacing-xs;
			text-align: center;
		}
	}
</style>
