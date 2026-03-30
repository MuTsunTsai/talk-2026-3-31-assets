// 通知模組 - 處理通知的取得、已讀標記與設定
import { Module } from "vuex";
import { NotificationsState, RootState } from "@/store/types";
import { Notification } from "@/types/models";
import * as notificationService from "@/services/notification.service";

const state: NotificationsState = {
	notifications: [],
	unreadCount: 0,
	settings: {
		taskAssigned: true,
		taskCompleted: true,
		commentAdded: true,
		projectInvite: true,
		deadlineApproaching: true,
		mentionedInComment: true,
		emailNotifications: true,
		pushNotifications: false,
	},
};

const notifications: Module<NotificationsState, RootState> = {
	namespaced: true,

	state,

	mutations: {
		// 設定通知列表
		SET_NOTIFICATIONS(state, notifications: Notification[]) {
			state.notifications = notifications;
			state.unreadCount = notifications.filter(n => !n.isRead).length;
		},

		// 新增通知
		ADD_NOTIFICATION(state, notification: Notification) {
			state.notifications.unshift(notification);
			if (!notification.isRead) {
				state.unreadCount++;
			}
		},

		// 標記單則通知為已讀
		MARK_READ(state, notificationId: string) {
			const notification = state.notifications.find(n => n.id === notificationId);
			if (notification && !notification.isRead) {
				notification.isRead = true;
				state.unreadCount = Math.max(0, state.unreadCount - 1);
			}
		},

		// 標記所有通知為已讀
		MARK_ALL_READ(state) {
			state.notifications.forEach(n => {
				n.isRead = true;
			});
			state.unreadCount = 0;
		},

		// 設定通知偏好設定
		SET_NOTIFICATION_SETTINGS(state, settings: Partial<NotificationsState["settings"]>) {
			state.settings = { ...state.settings, ...settings };
		},
	},

	actions: {
		// 取得通知列表
		async fetchNotifications({ commit }) {
			try {
				const notifications = await notificationService.getNotifications();
				commit("SET_NOTIFICATIONS", notifications);
			} catch (error) {
				throw error;
			}
		},

		// 標記單則通知為已讀
		async markAsRead({ commit }, notificationId: string) {
			try {
				await notificationService.markAsRead(notificationId);
				commit("MARK_READ", notificationId);
			} catch (error) {
				throw error;
			}
		},

		// 標記所有通知為已讀
		async markAllAsRead({ commit }) {
			try {
				await notificationService.markAllAsRead();
				commit("MARK_ALL_READ");
			} catch (error) {
				throw error;
			}
		},

		// 更新通知設定
		async updateSettings({ commit }, settings: Partial<NotificationsState["settings"]>) {
			try {
				await notificationService.updateSettings(settings);
				commit("SET_NOTIFICATION_SETTINGS", settings);
			} catch (error) {
				throw error;
			}
		},
	},

	getters: {
		// 取得未讀通知
		unreadNotifications(state): Notification[] {
			return state.notifications.filter(n => !n.isRead);
		},

		// 取得最近 5 筆通知
		recentNotifications(state): Notification[] {
			return state.notifications.slice(0, 5);
		},
	},
};

export default notifications;
