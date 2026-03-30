<template>
	<div class="team-members-page">
		<div class="page-header">
			<div class="header-left">
				<h1 class="page-title">團隊成員</h1>
				<p class="page-subtitle">
					共 {{ memberCount }} 位成員
				</p>
			</div>
			<div class="header-actions">
				<base-input
					v-model="searchQuery"
					placeholder="搜尋成員..."
					class="search-input"
				/>
			</div>
		</div>

		<user-list
			:search="searchQuery"
			@select="viewUserProfile"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 團隊成員頁面元件
	@Component({
		components: {
			UserList: () => import("@/components/users/UserList.vue"),
		},
	})
	export default class TeamMembers extends Vue {
		// 搜尋關鍵字
		searchQuery = "";

		// 取得團隊成員數量
		get memberCount(): number {
			return this.$store.getters["users/memberCount"] || 0;
		}

		// 元件掛載時設定麵包屑
		mounted(): void {
			this.$store.dispatch("ui/setBreadcrumbs", [
				{ label: "首頁", to: "/" },
				{ label: "團隊成員" },
			]);

			// 載入團隊成員資料
			this.$store.dispatch("users/fetchUsers");
		}

		// 檢視使用者個人檔案
		viewUserProfile(userId: string): void {
			this.$router.push({ name: "UserProfile", params: { userId } });
		}
	}
</script>

<style lang="scss" scoped>
	.team-members-page {
		padding: 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
	}

	.page-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	.header-left {
		flex: 1;
	}

	.page-title {
		font-size: 1.75rem;
		font-weight: 700;
		color: #1f2937;
		margin-bottom: 0.25rem;
	}

	.page-subtitle {
		color: #6b7280;
		font-size: 0.95rem;
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.search-input {
		width: 280px;
	}
</style>
