// Vuex Store 根設定 - 註冊所有模組
import Vue from "vue";
import Vuex from "vuex";
import { RootState } from "@/store/types";
import auth from "@/store/modules/auth";
import projects from "@/store/modules/projects";
import tasks from "@/store/modules/tasks";
import users from "@/store/modules/users";
import notifications from "@/store/modules/notifications";
import ui from "@/store/modules/ui";

Vue.use(Vuex);

export default new Vuex.Store<RootState>({
	modules: {
		auth,
		projects,
		tasks,
		users,
		notifications,
		ui,
	},
});
