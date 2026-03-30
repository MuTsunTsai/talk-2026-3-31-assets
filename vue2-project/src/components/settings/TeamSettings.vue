<template>
	<div class="team-settings">
		<div class="team-settings__header">
			<h2 class="team-settings__title">團隊管理</h2>
			<button class="team-settings__invite-btn" @click="showInviteForm = true">
				+ 邀請成員
			</button>
		</div>

		<!-- 邀請表單 -->
		<div v-if="showInviteForm" class="team-settings__invite-form">
			<input
				v-model="inviteEmail"
				type="email"
				class="team-settings__input"
				placeholder="輸入 Email 地址"
			/>
			<select v-model="inviteRole" class="team-settings__select">
				<option value="member">成員</option>
				<option value="manager">管理員</option>
				<option value="viewer">檢視者</option>
			</select>
			<button class="team-settings__send-btn" @click="handleInvite">
				送出邀請
			</button>
			<button class="team-settings__cancel-btn" @click="showInviteForm = false">
				取消
			</button>
		</div>

		<!-- 成員列表 -->
		<div class="team-settings__list">
			<table class="team-settings__table">
				<thead>
					<tr>
						<th class="team-settings__th">成員</th>
						<th class="team-settings__th">角色</th>
						<th class="team-settings__th">加入時間</th>
						<th class="team-settings__th team-settings__th--actions">操作</th>
					</tr>
				</thead>
				<tbody>
					<tr
						v-for="member in members"
						:key="member.id"
						class="team-settings__row"
					>
						<td class="team-settings__td">
							<div class="team-settings__member-info">
								<span class="team-settings__avatar">
									{{ member.name.charAt(0) }}
								</span>
								<div>
									<div class="team-settings__name">{{ member.name }}</div>
									<div class="team-settings__email">{{ member.email }}</div>
								</div>
							</div>
						</td>
						<td class="team-settings__td">
							<select
								:value="member.role"
								class="team-settings__role-select"
								:disabled="member.isOwner"
								@change="changeRole(member.id, $event.target.value)"
							>
								<option value="admin">管理員</option>
								<option value="manager">經理</option>
								<option value="member">成員</option>
								<option value="viewer">檢視者</option>
							</select>
						</td>
						<td class="team-settings__td">
							{{ member.joinedAt }}
						</td>
						<td class="team-settings__td team-settings__td--actions">
							<button
								v-if="!member.isOwner"
								class="team-settings__remove-btn"
								@click="confirmRemove(member)"
							>
								移除
							</button>
							<span v-else class="team-settings__owner-badge">擁有者</span>
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 成員介面
	interface Member {
		id: string;
		name: string;
		email: string;
		role: string;
		joinedAt: string;
		isOwner: boolean;
	}

	/**
	 * 團隊設定元件
	 * 管理團隊成員：邀請、變更角色、移除
	 */
	@Component
	export default class TeamSettings extends Vue {
		// 是否顯示邀請表單
		showInviteForm: boolean = false;

		// 邀請 Email
		inviteEmail: string = "";

		// 邀請角色
		inviteRole: string = "member";

		// 模擬成員列表
		members: Member[] = [
			{ id: "1", name: "王小明", email: "wang@example.com", role: "admin", joinedAt: "2025-01-15", isOwner: true },
			{ id: "2", name: "李美麗", email: "li@example.com", role: "manager", joinedAt: "2025-02-20", isOwner: false },
			{ id: "3", name: "張大偉", email: "zhang@example.com", role: "member", joinedAt: "2025-03-10", isOwner: false },
			{ id: "4", name: "陳小華", email: "chen@example.com", role: "member", joinedAt: "2025-04-05", isOwner: false },
			{ id: "5", name: "林志玲", email: "lin@example.com", role: "viewer", joinedAt: "2025-05-18", isOwner: false },
		];

		// 送出邀請
		handleInvite(): void {
			if (!this.inviteEmail) return;
			this.$emit("invite", {
				email: this.inviteEmail,
				role: this.inviteRole,
			});
			this.inviteEmail = "";
			this.inviteRole = "member";
			this.showInviteForm = false;
		}

		// 變更角色
		changeRole(memberId: string, newRole: string): void {
			const member = this.members.find(m => m.id === memberId);
			if (member) {
				member.role = newRole;
				this.$emit("role-changed", { memberId, role: newRole });
			}
		}

		// 確認移除成員（使用 $confirm 外掛）
		async confirmRemove(member: Member): Promise<void> {
			const confirmed = await this.$confirm(
				`確定要將「${member.name}」從團隊中移除嗎？此操作無法復原。`,
				"移除成員"
			);
			if (confirmed) {
				this.members = this.members.filter(m => m.id !== member.id);
				this.$emit("member-removed", member.id);
			}
		}
	}
</script>

<style lang="scss" scoped>
	.team-settings {
		background: var(--color-surface);
		border-radius: 8px;
		padding: 24px;
		border: 1px solid #e2e8f0;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 20px;
		}

		&__title {
			margin: 0;
			font-size: 20px;
			color: #1e293b;
			font-weight: 700;
		}

		&__invite-btn {
			padding: 8px 16px;
			background-color: #3b82f6;
			color: #fff;
			border: none;
			border-radius: 6px;
			font-size: 14px;
			cursor: pointer;
			font-family: inherit;
			transition: background-color 0.15s ease;

			&:hover {
				background-color: #2563eb;
			}
		}

		// 邀請表單
		&__invite-form {
			display: flex;
			gap: 8px;
			margin-bottom: 20px;
			padding: 16px;
			background-color: #f8fafc;
			border-radius: 8px;
			flex-wrap: wrap;
		}

		&__input,
		&__select {
			padding: 8px 12px;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			font-size: 14px;
			font-family: inherit;
			outline: none;

			&:focus {
				border-color: #3b82f6;
			}
		}

		&__input {
			flex: 1;
			min-width: 200px;
		}

		&__send-btn {
			padding: 8px 16px;
			background-color: #22c55e;
			color: #fff;
			border: none;
			border-radius: 6px;
			font-size: 14px;
			cursor: pointer;
			font-family: inherit;

			&:hover {
				background-color: #16a34a;
			}
		}

		&__cancel-btn {
			padding: 8px 16px;
			background-color: transparent;
			color: #64748b;
			border: 1px solid #cbd5e1;
			border-radius: 6px;
			font-size: 14px;
			cursor: pointer;
			font-family: inherit;

			&:hover {
				background-color: #f1f5f9;
			}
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

			&--actions {
				text-align: right;
			}
		}

		&__row:hover {
			background-color: #f8fafc;
		}

		&__td {
			padding: 12px;
			border-bottom: 1px solid #f1f5f9;
			font-size: 14px;
			color: #334155;

			&--actions {
				text-align: right;
			}
		}

		// 成員資訊
		&__member-info {
			display: flex;
			align-items: center;
			gap: 10px;
		}

		&__avatar {
			width: 36px;
			height: 36px;
			border-radius: 50%;
			background-color: #e0e7ff;
			color: #3b82f6;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 14px;
			font-weight: 600;
			flex-shrink: 0;
		}

		&__name {
			font-weight: 500;
			color: #1e293b;
		}

		&__email {
			font-size: 13px;
			color: #94a3b8;
		}

		&__role-select {
			padding: 4px 8px;
			border: 1px solid #e2e8f0;
			border-radius: 4px;
			font-size: 13px;
			font-family: inherit;
			background-color: var(--color-surface);
			cursor: pointer;

			&:disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}

		&__remove-btn {
			padding: 4px 12px;
			background-color: transparent;
			color: #ef4444;
			border: 1px solid #ef4444;
			border-radius: 4px;
			font-size: 13px;
			cursor: pointer;
			font-family: inherit;
			transition: all 0.15s ease;

			&:hover {
				background-color: #ef4444;
				color: #fff;
			}
		}

		&__owner-badge {
			font-size: 12px;
			color: #3b82f6;
			font-weight: 600;
			background-color: #eff6ff;
			padding: 2px 8px;
			border-radius: 4px;
		}
	}
</style>
