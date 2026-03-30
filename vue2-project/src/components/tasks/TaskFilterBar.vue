<template>
	<div class="task-filter-bar">
		<!-- 搜尋文字 -->
		<div class="task-filter-bar__field task-filter-bar__field--search">
			<label class="task-filter-bar__label">搜尋</label>
			<div class="task-filter-bar__input-wrapper">
				<i class="icon-search task-filter-bar__input-icon"></i>
				<input
					v-model="localFilters.search"
					type="text"
					class="task-filter-bar__input"
					placeholder="搜尋任務名稱..."
					@input="onFilterChange"
				/>
				<button
					v-if="localFilters.search"
					class="task-filter-bar__clear"
					@click="clearSearch"
				>
					&times;
				</button>
			</div>
		</div>

		<!-- 狀態篩選 -->
		<div class="task-filter-bar__field">
			<label class="task-filter-bar__label">狀態</label>
			<select
				v-model="localFilters.status"
				class="task-filter-bar__select"
				@change="onFilterChange"
			>
				<option value="">全部狀態</option>
				<option value="todo">待辦</option>
				<option value="in-progress">進行中</option>
				<option value="in-review">審查中</option>
				<option value="done">已完成</option>
			</select>
		</div>

		<!-- 優先度篩選 -->
		<div class="task-filter-bar__field">
			<label class="task-filter-bar__label">優先度</label>
			<select
				v-model="localFilters.priority"
				class="task-filter-bar__select"
				@change="onFilterChange"
			>
				<option value="">全部優先度</option>
				<option value="low">低</option>
				<option value="medium">中</option>
				<option value="high">高</option>
				<option value="urgent">緊急</option>
			</select>
		</div>

		<!-- 指派人篩選 -->
		<div class="task-filter-bar__field">
			<label class="task-filter-bar__label">指派人</label>
			<select
				v-model="localFilters.assigneeId"
				class="task-filter-bar__select"
				@change="onFilterChange"
			>
				<option value="">全部成員</option>
				<option value="unassigned">未指派</option>
				<option
					v-for="member in projectMembers"
					:key="member.id"
					:value="member.id"
				>
					{{ member.name }}
				</option>
			</select>
		</div>

		<!-- 清除所有篩選 -->
		<div class="task-filter-bar__actions">
			<button
				v-if="hasActiveFilters"
				class="task-filter-bar__reset-btn"
				@click="resetFilters"
			>
				<i class="icon-x"></i>
				清除篩選
			</button>
		</div>

		<!-- 目前篩選摘要 -->
		<div v-if="hasActiveFilters" class="task-filter-bar__active">
			<span class="task-filter-bar__active-label">篩選中：</span>
			<span
				v-for="(tag, index) in activeFilterTags"
				:key="index"
				class="task-filter-bar__active-tag"
			>
				{{ tag }}
			</span>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Watch, Emit, Vue } from "vue-property-decorator";
	import { User } from "@/types/models";

	// 篩選條件介面
	interface FilterOptions {
		search: string;
		status: string;
		priority: string;
		assigneeId: string;
	}

	@Component
	export default class TaskFilterBar extends Vue {
		// 外部傳入的篩選條件
		@Prop({ type: Object, required: true })
		readonly filters!: FilterOptions;

		// 本地篩選條件副本
		localFilters: FilterOptions = {
			search: "",
			status: "",
			priority: "",
			assigneeId: "",
		};

		// 監聽外部篩選條件變化（展示 Vue 2 深層監聽）
		@Watch("filters", { deep: true, immediate: true })
		onFiltersChanged(newFilters: FilterOptions): void {
			this.localFilters = { ...newFilters };
		}

		// 專案成員
		get projectMembers(): User[] {
			return this.$store.getters["projects/currentMembers"] || [];
		}

		// 是否有啟用的篩選
		get hasActiveFilters(): boolean {
			return !!(
				this.localFilters.search ||
				this.localFilters.status ||
				this.localFilters.priority ||
				this.localFilters.assigneeId
			);
		}

		// 目前啟用的篩選標籤
		get activeFilterTags(): string[] {
			const tags: string[] = [];

			if (this.localFilters.search) {
				tags.push(`搜尋: "${this.localFilters.search}"`);
			}
			if (this.localFilters.status) {
				const statusLabels: Record<string, string> = {
					"todo": "待辦",
					"in-progress": "進行中",
					"in-review": "審查中",
					"done": "已完成",
				};
				tags.push(`狀態: ${statusLabels[this.localFilters.status] || this.localFilters.status}`);
			}
			if (this.localFilters.priority) {
				const priorityLabels: Record<string, string> = {
					"low": "低",
					"medium": "中",
					"high": "高",
					"urgent": "緊急",
				};
				tags.push(`優先度: ${priorityLabels[this.localFilters.priority] || this.localFilters.priority}`);
			}
			if (this.localFilters.assigneeId) {
				if (this.localFilters.assigneeId === "unassigned") {
					tags.push("指派人: 未指派");
				} else {
					const member = this.projectMembers.find(
						(m: User) => m.id === this.localFilters.assigneeId
					);
					tags.push(`指派人: ${member ? member.name : "未知"}`);
				}
			}

			return tags;
		}

		// 篩選條件變更時發送事件
		@Emit("change")
		onFilterChange(): FilterOptions {
			return { ...this.localFilters };
		}

		// 清除搜尋文字
		clearSearch(): void {
			this.localFilters.search = "";
			this.onFilterChange();
		}

		// 重置所有篩選
		resetFilters(): void {
			this.localFilters = {
				search: "",
				status: "",
				priority: "",
				assigneeId: "",
			};
			this.onFilterChange();
		}
	}
</script>

<style lang="scss" scoped>
	.task-filter-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 12px;
		padding: 12px 16px;
		background-color: var(--color-surface);
		border-radius: 8px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
		margin-bottom: 16px;

		&__field {
			display: flex;
			flex-direction: column;
			gap: 4px;

			&--search {
				flex: 1;
				min-width: 200px;
			}
		}

		&__label {
			font-size: 11px;
			font-weight: 600;
			color: #6b778c;
			text-transform: uppercase;
		}

		&__input-wrapper {
			position: relative;
			display: flex;
			align-items: center;
		}

		&__input-icon {
			position: absolute;
			left: 10px;
			color: #97a0af;
			font-size: 14px;
		}

		&__input {
			width: 100%;
			padding: 7px 32px 7px 32px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 13px;
			transition: border-color 0.15s ease;

			&:focus {
				border-color: #0065ff;
				outline: none;
			}
		}

		&__clear {
			position: absolute;
			right: 8px;
			border: none;
			background: none;
			font-size: 16px;
			color: #6b778c;
			cursor: pointer;
			line-height: 1;

			&:hover {
				color: #172b4d;
			}
		}

		&__select {
			padding: 7px 10px;
			border: 1px solid #dfe1e6;
			border-radius: 4px;
			font-size: 13px;
			background-color: var(--color-surface);
			min-width: 120px;
		}

		&__actions {
			display: flex;
			align-items: flex-end;
		}

		&__reset-btn {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			padding: 7px 12px;
			border: none;
			border-radius: 4px;
			background-color: #ffebe6;
			color: #de350b;
			font-size: 13px;
			cursor: pointer;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #ffbdad;
			}
		}

		&__active {
			width: 100%;
			display: flex;
			align-items: center;
			gap: 6px;
			padding-top: 8px;
			border-top: 1px solid #ebecf0;
		}

		&__active-label {
			font-size: 12px;
			color: #6b778c;
		}

		&__active-tag {
			display: inline-block;
			padding: 2px 8px;
			background-color: #deebff;
			border-radius: 3px;
			font-size: 12px;
			color: #0747a6;
		}
	}
</style>
