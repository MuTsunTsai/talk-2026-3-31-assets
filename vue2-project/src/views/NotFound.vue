<template>
	<div class="not-found-page">
		<div class="not-found-content">
			<div class="illustration">
				<div class="error-code">404</div>
				<div class="error-graphic">
					<div class="circle circle--lg"></div>
					<div class="circle circle--md"></div>
					<div class="circle circle--sm"></div>
				</div>
			</div>

			<h1 class="not-found-title">頁面不存在</h1>
			<p class="not-found-description">
				很抱歉，您所尋找的頁面不存在或已被移除。
				<br />
				請確認網址是否正確，或返回首頁繼續瀏覽。
			</p>

			<div class="not-found-actions">
				<base-button variant="primary" size="lg" @click="goHome">
					返回首頁
				</base-button>
				<base-button variant="secondary" size="lg" @click="goBack">
					返回上一頁
				</base-button>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 404 找不到頁面元件
	@Component
	export default class NotFound extends Vue {
		// 導向至儀表板首頁
		goHome(): void {
			this.$router.push("/dashboard");
		}

		// 返回上一頁
		goBack(): void {
			this.$router.go(-1);
		}
	}
</script>

<style lang="scss" scoped>
	.not-found-page {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		background-color: #f9fafb;
		padding: 2rem;
	}

	.not-found-content {
		text-align: center;
		max-width: 500px;
	}

	.illustration {
		position: relative;
		margin-bottom: 2rem;
	}

	.error-code {
		font-size: 8rem;
		font-weight: 800;
		color: #e5e7eb;
		line-height: 1;
		user-select: none;
	}

	.error-graphic {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
	}

	.circle {
		position: absolute;
		border-radius: 50%;
		opacity: 0.15;

		&--lg {
			width: 120px;
			height: 120px;
			background-color: #667eea;
			top: -60px;
			left: -60px;
			animation: pulse 3s ease-in-out infinite;
		}

		&--md {
			width: 80px;
			height: 80px;
			background-color: #764ba2;
			top: -40px;
			left: -40px;
			animation: pulse 3s ease-in-out infinite 0.5s;
		}

		&--sm {
			width: 40px;
			height: 40px;
			background-color: #667eea;
			top: -20px;
			left: -20px;
			animation: pulse 3s ease-in-out infinite 1s;
		}
	}

	@keyframes pulse {
		0%, 100% {
			transform: scale(1);
			opacity: 0.15;
		}
		50% {
			transform: scale(1.1);
			opacity: 0.25;
		}
	}

	.not-found-title {
		font-size: 1.75rem;
		font-weight: 700;
		color: #1f2937;
		margin-bottom: 0.75rem;
	}

	.not-found-description {
		color: #6b7280;
		font-size: 1rem;
		line-height: 1.6;
		margin-bottom: 2rem;
	}

	.not-found-actions {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
	}
</style>
