const routes = {
  HOME: "/",
  CREATE_TASK: "/tasks/create",
  TASK: (id = ":id") => `/tasks/${id}`,
  EDIT_TASK: (id = ":id") => `/tasks/edit/${id}`,
};
export default routes;
