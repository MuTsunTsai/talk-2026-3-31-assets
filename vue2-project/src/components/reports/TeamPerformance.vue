<template>
	<div class="team-performance">
		<h3 class="team-performance__title">團隊績效</h3>
		<div class="team-performance__table-wrapper">
			<table class="team-performance__table">
				<thead>
					<tr>
						<th class="team-performance__th">成員</th>
						<th class="team-performance__th team-performance__th--center">指派任務</th>
						<th class="team-performance__th team-performance__th--center">已完成</th>
						<th class="team-performance__th team-performance__th--center">完成率</th>
						<th class="team-performance__th team-performance__th--center">平均完成時間</th>
					</tr>
				</thead>
				<tbody>
					<tr
						v-for="member in memberStats"
						:key="member.id"
						class="team-performance__row"
					>
						<td class="team-performance__td">
							<div class="team-performance__member">
								<span class="team-performance__avatar">
									{{ member.name.charAt(0) }}
								</span>
								<span class="team-performance__name">{{ member.name }}</span>
							</div>
						</td>
						<td class="team-performance__td team-performance__td--center">
							{{ member.assigned }}
						</td>
						<td class="team-performance__td team-performance__td--center">
							{{ member.completed }}
						</td>
						<td class="team-performance__td team-performance__td--center">
							<span
								class="team-performance__rate"
								:class="getRateClass(member.completionRate)"
							>
								{{ member.completionRate }}%
							</span>
						</td>
						<td class="team-performance__td team-performance__td--center">
							{{ member.avgCompletionTime }} 天
						</td>
					</tr>
				</tbody>
			</table>
		</div>
		<!-- 無資料狀態 -->
		<div v-if="memberStats.length === 0" class="team-performance__empty">
			目前沒有團隊績效資料
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Prop, Vue } from "vue-property-decorator";

	// 成員統計介面
	interface MemberStat {
		id: string;
		name: string;
		assigned: number;
		completed: number;
		completionRate: number;
		avgCompletionTime: number;
	}

	/**
	 * 團隊績效表格元件
	 * 顯示每位成員的任務統計數據
	 */
	@Component
	export default class TeamPerformance extends Vue {
		// 專案 ID
		@Prop({ type: String, required: true })
		readonly projectId!: string;

		// 模擬成員統計資料
		get memberStats(): MemberStat[] {
			return [
				{ id: "1", name: "王小明", assigned: 15, completed: 12, completionRate: 80, avgCompletionTime: 2.5 },
				{ id: "2", name: "李美麗", assigned: 12, completed: 11, completionRate: 92, avgCompletionTime: 1.8 },
				{ id: "3", name: "張大偉", assigned: 18, completed: 14, completionRate: 78, avgCompletionTime: 3.1 },
				{ id: "4", name: "陳小華", assigned: 10, completed: 9, completionRate: 90, avgCompletionTime: 2.0 },
				{ id: "5", name: "林志玲", assigned: 14, completed: 8, completionRate: 57, avgCompletionTime: 4.2 },
			];
		}

		/**
		 * 根據完成率回傳對應的 CSS class
		 * @param rate - 完成百分比
		 */
		getRateClass(rate: number): string {
			if (rate >= 90) return "team-performance__rate--high";
			if (rate >= 70) return "team-performance__rate--medium";
			return "team-performance__rate--low";
		}
	}
</script>

<style lang="scss" scoped>
	.team-performance {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 20px;
		border: 1px solid #e2e8f0;

		&__title {
			margin: 0 0 16px 0;
			font-size: 16px;
			color: #1e293b;
		}

		&__table-wrapper {
			overflow-x: auto;
		}

		// 表格
		&__table {
			width: 100%;
			border-collapse: collapse;
		}

		&__th {
			padding: 10px 12px;
			text-align: left;
			font-size: 12px;
			font-weight: 600;
			color: #64748b;
			text-transform: uppercase;
			border-bottom: 2px solid #e2e8f0;
			white-space: nowrap;

			&--center {
				text-align: center;
			}
		}

		&__row {
			&:hover {
				background-color: #f8fafc;
			}
		}

		&__td {
			padding: 12px;
			border-bottom: 1px solid #f1f5f9;
			font-size: 14px;
			color: #334155;

			&--center {
				text-align: center;
			}
		}

		// 成員資訊
		&__member {
			display: flex;
			align-items: center;
			gap: 10px;
		}

		&__avatar {
			width: 32px;
			height: 32px;
			border-radius: 50%;
			background-color: #e0e7ff;
			color: #3b82f6;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 13px;
			font-weight: 600;
		}

		&__name {
			font-weight: 500;
		}

		// 完成率樣式
		&__rate {
			display: inline-block;
			padding: 2px 8px;
			border-radius: 10px;
			font-size: 13px;
			font-weight: 600;

			&--high {
				background-color: #dcfce7;
				color: #16a34a;
			}

			&--medium {
				background-color: #fef9c3;
				color: #ca8a04;
			}

			&--low {
				background-color: #fee2e2;
				color: #dc2626;
			}
		}

		// 無資料狀態
		&__empty {
			text-align: center;
			padding: 40px 20px;
			color: #94a3b8;
			font-size: 14px;
		}
	}
</style>
