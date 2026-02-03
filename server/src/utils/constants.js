// like every time writing admin,etc
export const UserRolesEnum = {
  ADMIN: "admin",
  PROJECT_ADMIN: "project_admin",
  MEMBER: "member",
};

//return array of [admin,project-admin,member]
export const AvailableUserRole = Object.values(UserRolesEnum);

export const TaskStatusEnum = {
  TODO: "todo",
  IN_PROCESS: "in_process",
  DONE: "done",
};

export const AvailableTaskStatus = Object.values(TaskStatusEnum);
