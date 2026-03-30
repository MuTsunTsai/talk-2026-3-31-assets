<template>
	<div class="user-profile-page">
		<base-spinner v-if="loading" size="large" class="page-spinner" />

		<template v-else-if="user">
			<div class="profile-header">
				<h1 class="page-title">個人檔案</h1>
				<base-button
					v-if="isOwnProfile"
					:type="editMode ? 'default' : 'primary'"
					@click="toggleEditMode"
				>
					{{ editMode ? "取消編輯" : "編輯檔案" }}
				</base-button>
			</div>

			<div class="profile-content">
				<user-profile
					v-if="!editMode"
					:user="user"
				/>

				<user-profile-form
					v-else
					:user="user"
					@submit="handleProfileUpdate"
					@cancel="editMode = false"
				/>
			</div>
		</template>

		<base-empty-state
			v-else
			title="找不到使用者"
			description="該使用者可能不存在或您沒有檢視權限。"
			icon="user"
		>
			<base-button type="primary" @click="$router.push('/team')">
				返回團隊成員
			</base-button>
		</base-empty-state>
	</div>
</template>

<script lang="ts">
	import { Component, Vue } from "vue-property-decorator";

	// 使用者個人檔案頁面元件
	@Component({
		components: {
			UserProfile: () => import("@/components/users/UserProfile.vue"),
			UserProfileForm: () => import("@/components/users/UserProfileForm.vue"),
		},
	})
	export default class UserProfileView extends Vue {
		// 載入狀態
		loading = false;

		// 是否處於編輯模式
		editMode = false;

		// 取得使用者資料
		get user(): Record<string, unknown> | null {
			// 如果沒有指定 userId，則顯示目前登入使用者
			if (!this.$route.params.userId) {
				return this.$store.getters["auth/currentUser"];
			}
			return this.$store.getters["users/getUserById"](this.$route.params.userId);
		}

		// 判斷是否為自己的個人檔案
		get isOwnProfile(): boolean {
			const currentUser = this.$store.getters["auth/currentUser"];
			if (!currentUser || !this.user) return false;
			return currentUser.id === this.user.id;
		}

		// 元件掛載時載入資料
		mounted(): void {
			this.fetchUser();
		}

		// 載入使用者資料
		async fetchUser(): Promise<void> {
			const userId = this.$route.params.userId;
			if (!userId) return;

			this.loading = true;
			try {
				await this.$store.dispatch("users/fetchUsers");
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "載入使用者資料失敗", type: "error" });
			} finally {
				this.loading = false;
			}
		}

		// 切換編輯模式
		toggleEditMode(): void {
			this.editMode = !this.editMode;
		}

		// 處理個人檔案更新
		async handleProfileUpdate(data: Record<string, unknown>): Promise<void> {
			try {
				await this.$store.dispatch("users/updateUserProfile", { id: this.$route.params.userId || (this.user as any)?.id, data });
				this.editMode = false;
				this.$store.dispatch("ui/showToast", { message: "個人檔案已更新", type: "success" });
			} catch (error) {
				this.$store.dispatch("ui/showToast", { message: "更新失敗，請稍後再試", type: "error" });
			}
		}
	}
</script>

<style lang="scss" scoped>
	.user-profile-page {
		padding: 1.5rem;
		max-width: 900px;
		margin: 0 auto;
	}

	.profile-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	.page-title {
		font-size: 1.75rem;
		font-weight: 700;
		color: #1f2937;
	}

	.profile-content {
		background: var(--color-surface);
		border-radius: 12px;
		box-shadow: 0 1px 8px rgba(0, 0, 0, 0.06);
		padding: 2rem;
	}

	.page-spinner {
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 300px;
	}
</style>
