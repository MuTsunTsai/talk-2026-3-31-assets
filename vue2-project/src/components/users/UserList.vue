<template>
	<div class="user-list">
		<!-- 標頭：標題與搜尋 -->
		<div class="user-list__header">
			<h2 class="user-list__title">團隊成員</h2>
			<div class="user-list__search">
				<input
					v-model="searchQuery"
					type="text"
					class="user-list__search-input"
					placeholder="搜尋成員..."
				/>
			</div>
		</div>

		<!-- 載入狀態 -->
		<div v-if="loading" class="user-list__loading">
			<span>載入中...</span>
		</div>

		<!-- 使用者網格 -->
		<div v-else class="user-list__grid">
			<UserCard
				v-for="user in paginatedUsers"
				:key="user.id"
				:user="user"
				@click="handleUserClick"
			/>
		</div>

		<!-- 無結果提示 -->
		<div v-if="!loading && filteredUsers.length === 0" class="user-list__empty">
			<p>找不到符合條件的成員</p>
		</div>

		<!-- 分頁控制 -->
		<BasePagination
			v-if="filteredUsers.length > perPage"
			:current-page="currentPage"
			:total-pages="totalPages"
			:page-range="pageRange"
			@page-change="goToPage"
			@prev="prevPage"
			@next="nextPage"
		/>
	</div>
</template>

<script lang="ts">
	import { Component, Mixins, Watch } from "vue-property-decorator";
	import { User } from "@/types/models";
	import PaginationMixin from "@/mixins/PaginationMixin";
	import UserCard from "./UserCard.vue";
	import BasePagination from "@/components/common/BasePagination.vue";

	/**
	 * 使用者列表元件
	 * 混入 PaginationMixin 提供分頁功能
	 * 從 Vuex users 模組取得使用者資料並以網格方式呈現
	 */
	@Component({
		components: {
			UserCard,
			BasePagination,
		},
	})
	export default class UserList extends Mixins(PaginationMixin) {
		// 搜尋關鍵字
		searchQuery: string = "";

		/**
		 * 從 Vuex 取得的使用者列表
		 */
		get users(): User[] {
			return this.$store.state.users.users;
		}

		/**
		 * 載入狀態
		 */
		get loading(): boolean {
			return this.$store.state.users.loading;
		}

		/**
		 * 依搜尋關鍵字過濾的使用者列表
		 */
		get filteredUsers(): User[] {
			if (!this.searchQuery.trim()) {
				return this.users;
			}
			const query = this.searchQuery.toLowerCase();
			return this.users.filter((user) =>
				user.name.toLowerCase().includes(query) ||
				user.email.toLowerCase().includes(query)
			);
		}

		/**
		 * 當前頁面顯示的使用者
		 */
		get paginatedUsers(): User[] {
			const start = (this.currentPage - 1) * this.perPage;
			const end = start + this.perPage;
			return this.filteredUsers.slice(start, end);
		}

		/**
		 * 監聽過濾結果變動，更新總筆數並重設頁碼
		 */
		@Watch("filteredUsers")
		onFilteredUsersChange(): void {
			this.totalItems = this.filteredUsers.length;
			this.currentPage = 1;
		}

		/**
		 * 元件建立時取得使用者資料
		 */
		created(): void {
			this.perPage = 12;
			this.$store.dispatch("users/fetchUsers");
		}

		/**
		 * 處理使用者卡片點擊事件
		 */
		handleUserClick(user: User): void {
			this.$router.push({ name: "UserProfile", params: { id: user.id } });
		}
	}
</script>

<style lang="scss" scoped>
	.user-list {
		padding: 24px;

		// 標頭
		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 24px;
		}

		// 標題
		&__title {
			font-size: 20px;
			font-weight: 600;
			color: #1e293b;
			margin: 0;
		}

		// 搜尋欄位
		&__search-input {
			padding: 8px 14px;
			font-size: 14px;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			outline: none;
			min-width: 240px;
			transition: border-color 0.2s;
			font-family: inherit;

			&:focus {
				border-color: #3b82f6;
				box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
			}

			&::placeholder {
				color: #94a3b8;
			}
		}

		// 載入中
		&__loading {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 48px;
			color: #64748b;
			font-size: 15px;
		}

		// 使用者網格
		&__grid {
			display: grid;
			grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
			gap: 16px;
			margin-bottom: 24px;
		}

		// 無結果
		&__empty {
			text-align: center;
			padding: 48px;
			color: #94a3b8;
			font-size: 15px;

			p {
				margin: 0;
			}
		}
	}
</style>
