<template>
	<div class="user-search" v-click-outside="closeDropdown">
		<!-- 搜尋輸入欄位 -->
		<BaseInput
			v-model="query"
			label="搜尋使用者"
			placeholder="輸入姓名或信箱..."
			@input="handleInput"
		/>

		<!-- 搜尋結果下拉選單 -->
		<div v-if="showDropdown && results.length > 0" class="user-search__dropdown">
			<div
				v-for="user in results"
				:key="user.id"
				class="user-search__item"
				@click="handleSelect(user)"
			>
				<!-- 使用者頭像 -->
				<div class="user-search__item-avatar">
					<img
						v-if="user.avatar"
						:src="user.avatar"
						:alt="user.name"
						class="user-search__item-avatar-image"
					/>
					<span v-else class="user-search__item-avatar-initials">
						{{ user.name.charAt(0) }}
					</span>
				</div>

				<!-- 使用者資訊 -->
				<div class="user-search__item-info">
					<span class="user-search__item-name">{{ user.name }}</span>
					<span class="user-search__item-email">{{ user.email }}</span>
				</div>
			</div>
		</div>

		<!-- 無搜尋結果 -->
		<div v-if="showDropdown && query.length > 0 && results.length === 0 && !searching" class="user-search__dropdown">
			<div class="user-search__empty">
				找不到符合「{{ query }}」的使用者
			</div>
		</div>

		<!-- 搜尋中提示 -->
		<div v-if="showDropdown && searching" class="user-search__dropdown">
			<div class="user-search__loading">搜尋中...</div>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Emit, Vue } from "vue-property-decorator";
	import { User } from "@/types/models";
	import { debounce } from "@/utils/helpers";
	import BaseInput from "@/components/common/BaseInput.vue";

	/**
	 * 使用者搜尋元件
	 * 提供即時搜尋功能，使用防抖機制避免過多請求
	 * 選取使用者後透過 select 事件通知父元件
	 */
	@Component({
		components: {
			BaseInput,
		},
	})
	export default class UserSearch extends Vue {
		// 搜尋關鍵字
		query: string = "";

		// 搜尋結果
		results: User[] = [];

		// 是否顯示下拉選單
		showDropdown: boolean = false;

		// 是否正在搜尋
		searching: boolean = false;

		// 防抖搜尋函式
		private debouncedSearch!: () => void;

		/**
		 * 元件建立時初始化防抖搜尋函式
		 */
		created(): void {
			this.debouncedSearch = debounce(() => {
				this.performSearch();
			}, 300) as () => void;
		}

		/**
		 * 處理輸入事件，觸發防抖搜尋
		 */
		handleInput(): void {
			this.showDropdown = true;
			if (this.query.trim().length === 0) {
				this.results = [];
				this.searching = false;
				return;
			}
			this.searching = true;
			this.debouncedSearch();
		}

		/**
		 * 執行搜尋邏輯
		 * 從 Vuex store 中篩選符合條件的使用者
		 */
		performSearch(): void {
			const allUsers: User[] = this.$store.state.users.users;
			const q = this.query.toLowerCase().trim();

			this.results = allUsers.filter((user) =>
				user.name.toLowerCase().includes(q) ||
				user.email.toLowerCase().includes(q)
			).slice(0, 8);

			this.searching = false;
		}

		/**
		 * 處理使用者選取事件
		 */
		@Emit("select")
		handleSelect(user: User): User {
			this.query = user.name;
			this.showDropdown = false;
			return user;
		}

		/**
		 * 關閉下拉選單（由 v-click-outside 觸發）
		 */
		closeDropdown(): void {
			this.showDropdown = false;
		}
	}
</script>

<style lang="scss" scoped>
	.user-search {
		position: relative;
		width: 100%;

		// 下拉選單
		&__dropdown {
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			margin-top: 4px;
			background: var(--color-surface);
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
			z-index: 100;
			max-height: 320px;
			overflow-y: auto;
		}

		// 搜尋結果項目
		&__item {
			display: flex;
			align-items: center;
			gap: 12px;
			padding: 10px 14px;
			cursor: pointer;
			transition: background-color 0.15s;

			&:hover {
				background-color: #f1f5f9;
			}

			&:not(:last-child) {
				border-bottom: 1px solid #f1f5f9;
			}
		}

		// 項目頭像
		&__item-avatar {
			flex-shrink: 0;
			width: 32px;
			height: 32px;
			border-radius: 50%;
			overflow: hidden;
			background: #3b82f6;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		&__item-avatar-image {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}

		&__item-avatar-initials {
			color: #fff;
			font-size: 14px;
			font-weight: 600;
		}

		// 項目資訊
		&__item-info {
			display: flex;
			flex-direction: column;
			min-width: 0;
		}

		&__item-name {
			font-size: 14px;
			font-weight: 500;
			color: #1e293b;
		}

		&__item-email {
			font-size: 12px;
			color: #64748b;
		}

		// 無結果與載入中
		&__empty,
		&__loading {
			padding: 16px;
			text-align: center;
			font-size: 14px;
			color: #94a3b8;
		}
	}
</style>
