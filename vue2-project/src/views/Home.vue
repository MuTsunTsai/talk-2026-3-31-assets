<template>
	<div class="home-page">
		<div class="home-content">
			<h1 class="home-title">TeamFlow</h1>
			<p class="home-subtitle">高效團隊協作平台</p>
			<p class="home-description">
				管理專案、追蹤任務、提升團隊生產力
			</p>
			<base-button
				type="primary"
				size="large"
				@click="goToDashboard"
			>
				進入工作台
			</base-button>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 首頁元件，作為應用程式的入口頁面
	@Component
	export default class Home extends Vue {
		// 導向至儀表板頁面
		goToDashboard(): void {
			this.$router.push({ path: "/dashboard" });
		}

		// 元件掛載後自動導向
		mounted(): void {
			// 如果使用者已登入，直接導向至儀表板
			const isAuthenticated = this.$store.getters["auth/isAuthenticated"];
			if (isAuthenticated) {
				this.$router.replace({ path: "/dashboard" });
			}
		}
	}
</script>

<style lang="scss" scoped>
	.home-page {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}

	.home-content {
		text-align: center;
		color: #fff;
		padding: 2rem;
	}

	.home-title {
		font-size: 3.5rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
	}

	.home-subtitle {
		font-size: 1.5rem;
		margin-bottom: 1rem;
		opacity: 0.9;
	}

	.home-description {
		font-size: 1.1rem;
		margin-bottom: 2rem;
		opacity: 0.8;
	}
</style>
