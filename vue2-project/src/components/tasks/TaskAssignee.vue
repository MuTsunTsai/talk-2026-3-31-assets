<template>
	<div class="task-assignee">
		<!-- 目前指派人 -->
		<div
			class="task-assignee__current"
			@click="toggleDropdown"
		>
			<template v-if="assignee">
				<img
					:src="assignee.avatar"
					:alt="assignee.name"
					class="task-assignee__avatar"
				/>
				<span class="task-assignee__name">{{ assignee.name }}</span>
			</template>
			<template v-else>
				<div class="task-assignee__placeholder">
					<i class="icon-user"></i>
				</div>
				<span class="task-assignee__name task-assignee__name--empty">
					未指派
				</span>
			</template>
			<i class="icon-chevron-down task-assignee__arrow"></i>
		</div>

		<!-- 成員下拉選單 -->
		<div v-if="isOpen" class="task-assignee__dropdown">
			<!-- 搜尋欄 -->
			<input
				v-model="search"
				class="task-assignee__search"
				placeholder="搜尋成員..."
				@click.stop
			/>

			<!-- 成員列表 -->
			<div class="task-assignee__list">
				<!-- 取消指派選項 -->
				<div
					class="task-assignee__option"
					:class="{ 'is-selected': !assignee }"
					@click="selectAssignee(null)"
				>
					<div class="task-assignee__option-avatar task-assignee__option-avatar--none">
						<i class="icon-user-x"></i>
					</div>
					<span>未指派</span>
				</div>

				<!-- 成員選項 -->
				<div
					v-for="member in filteredMembers"
					:key="member.id"
					class="task-assignee__option"
					:class="{ 'is-selected': assignee && assignee.id === member.id }"
					@click="selectAssignee(member)"
				>
					<img
						:src="member.avatar"
						:alt="member.name"
						class="task-assignee__option-avatar"
					/>
					<div class="task-assignee__option-info">
						<span class="task-assignee__option-name">{{ member.name }}</span>
						<span class="task-assignee__option-email">{{ member.email }}</span>
					</div>
				</div>

				<!-- 無搜尋結果 -->
				<div v-if="filteredMembers.length === 0" class="task-assignee__empty">
					找不到符合的成員
				</div>
			</div>
		</div>

		<!-- 點擊外部關閉下拉選單 -->
		<div
			v-if="isOpen"
			class="task-assignee__backdrop"
			@click="closeDropdown"
		></div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Emit, Vue } from "vue-property-decorator";
	import { User } from "@/types/models";

	@Component
	export default class TaskAssignee extends Vue {
		// 目前指派人
		@Prop({ type: Object, default: null })
		readonly assignee!: User | null;

		// 專案成員列表
		@Prop({ type: Array, default: () => [] })
		readonly projectMembers!: User[];

		// 下拉選單是否展開
		isOpen: boolean = false;

		// 搜尋關鍵字
		search: string = "";

		// 過濾後的成員列表
		get filteredMembers(): User[] {
			if (!this.search.trim()) {
				return this.projectMembers;
			}
			const query = this.search.toLowerCase();
			return this.projectMembers.filter((member: User) =>
				member.name.toLowerCase().includes(query) ||
				member.email.toLowerCase().includes(query)
			);
		}

		// 切換下拉選單
		toggleDropdown(): void {
			this.isOpen = !this.isOpen;
			if (!this.isOpen) {
				this.search = "";
			}
		}

		// 關閉下拉選單
		closeDropdown(): void {
			this.isOpen = false;
			this.search = "";
		}

		// 選擇指派人
		@Emit("change")
		selectAssignee(user: User | null): User | null {
			this.closeDropdown();
			return user;
		}
	}
</script>

<style lang="scss" scoped>
	.task-assignee {
		position: relative;

		&__current {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 6px 8px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			cursor: pointer;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #f4f5f7;
			}
		}

		&__avatar {
			width: 24px;
			height: 24px;
			border-radius: 50%;
			object-fit: cover;
		}

		&__placeholder {
			width: 24px;
			height: 24px;
			border-radius: 50%;
			background-color: #dfe1e6;
			display: flex;
			align-items: center;
			justify-content: center;
			color: #6b778c;
			font-size: 12px;
		}

		&__name {
			flex: 1;
			font-size: 14px;
			color: #172b4d;

			&--empty {
				color: #6b778c;
				font-style: italic;
			}
		}

		&__arrow {
			font-size: 12px;
			color: #6b778c;
		}

		&__dropdown {
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			margin-top: 4px;
			background-color: var(--color-surface);
			border: 1px solid #dfe1e6;
			border-radius: 6px;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
			z-index: 20;
		}

		&__search {
			width: 100%;
			padding: 8px 12px;
			border: none;
			border-bottom: 1px solid #ebecf0;
			font-size: 13px;
			outline: none;
		}

		&__list {
			max-height: 200px;
			overflow-y: auto;
			padding: 4px 0;
		}

		&__option {
			display: flex;
			align-items: center;
			gap: 10px;
			padding: 8px 12px;
			cursor: pointer;
			transition: background-color 0.1s ease;

			&:hover {
				background-color: #f4f5f7;
			}

			&.is-selected {
				background-color: #deebff;
			}
		}

		&__option-avatar {
			width: 28px;
			height: 28px;
			border-radius: 50%;
			object-fit: cover;

			&--none {
				display: flex;
				align-items: center;
				justify-content: center;
				background-color: #dfe1e6;
				color: #6b778c;
				font-size: 13px;
			}
		}

		&__option-info {
			display: flex;
			flex-direction: column;
		}

		&__option-name {
			font-size: 14px;
			color: #172b4d;
		}

		&__option-email {
			font-size: 12px;
			color: #6b778c;
		}

		&__empty {
			padding: 16px;
			text-align: center;
			font-size: 13px;
			color: #6b778c;
		}

		&__backdrop {
			position: fixed;
			inset: 0;
			z-index: 19;
		}
	}
</style>
