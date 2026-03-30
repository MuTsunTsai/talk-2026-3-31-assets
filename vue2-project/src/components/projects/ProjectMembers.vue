<template>
	<div class="project-members">
		<!-- 標題與新增成員搜尋 -->
		<div class="project-members__header">
			<h2 class="project-members__title">專案成員 ({{ members.length }})</h2>
			<div class="project-members__search">
				<input
					v-model="searchQuery"
					type="text"
					class="search-input"
					placeholder="搜尋使用者以新增成員..."
				/>
				<button
					class="btn btn--primary btn--sm"
					:disabled="!selectedUser"
					@click="addMember"
				>
					新增成員
				</button>
			</div>
		</div>

		<!-- 搜尋結果下拉選單 -->
		<div v-if="searchResults.length > 0" class="project-members__search-results">
			<div
				v-for="user in searchResults"
				:key="user.id"
				:class="['search-result-item', { 'search-result-item--selected': selectedUser && selectedUser.id === user.id }]"
				@click="selectUser(user)"
			>
				<BaseAvatar :name="user.name" size="small" />
				<span class="search-result-item__name">{{ user.name }}</span>
			</div>
		</div>

		<!-- 成員列表 -->
		<div class="project-members__list">
			<div
				v-for="member in members"
				:key="member.id"
				class="member-row"
			>
				<div class="member-row__info">
					<BaseAvatar :name="member.name" size="medium" />
					<div class="member-row__details">
						<span class="member-row__name">{{ member.name }}</span>
						<UserRoleBadge :user="member" />
					</div>
				</div>
				<button
					class="btn btn--danger btn--sm"
					@click="removeMember(member)"
				>
					移除
				</button>
			</div>
		</div>

		<!-- 無成員提示 -->
		<div v-if="members.length === 0" class="project-members__empty">
			<p>目前沒有任何專案成員</p>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";
	import { User } from "@/types/models";
	import BaseAvatar from "@/components/common/BaseAvatar.vue";
	import UserRoleBadge from "@/components/users/UserRoleBadge.vue";

	// 專案成員管理元件，支援搜尋新增與移除成員
	@Component({
		components: {
			BaseAvatar,
			UserRoleBadge,
		},
	})
	export default class ProjectMembers extends Vue {
		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 目前的成員列表
		@Prop({ type: Array, required: true })
		readonly members!: User[];

		// 搜尋文字
		searchQuery: string = "";

		// 選中的使用者
		selectedUser: User | null = null;

		// 搜尋結果（模擬資料）
		get searchResults(): User[] {
			if (this.searchQuery.trim().length < 2) return [];
			// 從 Vuex 取得所有使用者並過濾
			const allUsers: User[] = this.$store.getters["users/allUsers"] || [];
			const memberIds = new Set(this.members.map(m => m.id));
			return allUsers.filter(
				user =>
					!memberIds.has(user.id) &&
					user.name.toLowerCase().includes(this.searchQuery.toLowerCase())
			);
		}

		// 選取搜尋結果中的使用者
		selectUser(user: User): void {
			this.selectedUser = user;
		}

		// 新增成員
		addMember(): void {
			if (!this.selectedUser) return;
			this.$emit("add-member", {
				projectId: this.projectId,
				user: this.selectedUser,
			});
			this.selectedUser = null;
			this.searchQuery = "";
		}

		// 移除成員
		removeMember(member: User): void {
			this.$emit("remove-member", {
				projectId: this.projectId,
				userId: member.id,
			});
		}
	}
</script>

<style lang="scss" scoped>
	.project-members {
		&__header {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 20px;
			flex-wrap: wrap;
			gap: 12px;
		}

		&__title {
			font-size: 18px;
			font-weight: 600;
			color: #303133;
			margin: 0;
		}

		&__search {
			display: flex;
			gap: 8px;

			.search-input {
				padding: 8px 12px;
				border: 1px solid #dcdfe6;
				border-radius: 6px;
				font-size: 14px;
				width: 240px;

				&:focus {
					outline: none;
					border-color: #409eff;
				}
			}
		}

		&__search-results {
			background: var(--color-surface);
			border: 1px solid #ebeef5;
			border-radius: 8px;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
			margin-bottom: 16px;
			max-height: 200px;
			overflow-y: auto;

			.search-result-item {
				display: flex;
				align-items: center;
				gap: 10px;
				padding: 10px 16px;
				cursor: pointer;
				transition: background 0.15s;

				&:hover {
					background: #f5f7fa;
				}

				&--selected {
					background: #ecf5ff;
				}

				&__name {
					font-size: 14px;
					color: #303133;
				}
			}
		}

		&__list {
			display: flex;
			flex-direction: column;
			gap: 8px;
		}

		&__empty {
			text-align: center;
			padding: 40px 0;
			color: #909399;
			font-size: 14px;
		}
	}

	.member-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 16px;
		background: var(--color-surface);
		border: 1px solid #ebeef5;
		border-radius: 8px;
		transition: background 0.15s;

		&:hover {
			background: #fafafa;
		}

		&__info {
			display: flex;
			align-items: center;
			gap: 12px;
		}

		&__details {
			display: flex;
			flex-direction: column;
			gap: 2px;
		}

		&__name {
			font-size: 14px;
			font-weight: 500;
			color: #303133;
		}
	}

	.btn {
		padding: 10px 20px;
		border: none;
		border-radius: 6px;
		font-size: 14px;
		cursor: pointer;
		transition: all 0.2s;

		&--sm { padding: 6px 14px; font-size: 13px; }
		&--primary { background: #409eff; color: #fff; &:hover { background: #66b1ff; } &:disabled { background: #a0cfff; cursor: not-allowed; } }
		&--danger { background: #f56c6c; color: #fff; &:hover { background: #f78989; } }
	}
</style>
