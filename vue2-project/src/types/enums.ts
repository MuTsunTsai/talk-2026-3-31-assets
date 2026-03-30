// 任務狀態列舉
export enum TaskStatus {
	Todo = "todo",
	InProgress = "in_progress",
	InReview = "in_review",
	Done = "done"
}

// 任務優先度列舉
export enum TaskPriority {
	Low = "low",
	Medium = "medium",
	High = "high",
	Urgent = "urgent"
}

// 專案狀態列舉
export enum ProjectStatus {
	Active = "active",
	Archived = "archived",
	OnHold = "on_hold"
}

// 使用者角色列舉
export enum UserRole {
	Admin = "admin",
	Manager = "manager",
	Member = "member",
	Viewer = "viewer"
}

// 通知類型列舉
export enum NotificationType {
	TaskAssigned = "task_assigned",
	TaskCompleted = "task_completed",
	CommentAdded = "comment_added",
	ProjectInvite = "project_invite",
	DeadlineApproaching = "deadline_approaching",
	MentionedInComment = "mentioned_in_comment"
}
