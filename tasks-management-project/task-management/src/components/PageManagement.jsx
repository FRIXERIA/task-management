import React from "react";
import { useParams, useLocation  } from "react-router-dom";
import Main from "./Main";
import TaskForm from "./TaskForm";
import TaskDetail from "./TaskDetail";

export default function PageManagement() {
  const { id } = useParams();
  const path = window.location.pathname;

  let page = "home";

  if (path.includes("/tasks/create")) {
    page = "create";
  }
  if (path.includes(`/tasks/edit/${id}`)) {
    page = "edit";
  }
   if (path.includes(`/tasks/${id}`)) {
    page = "view";
  }
  return (
    <div>
      {page === "home" && <Main />}
      {page === "create" && <TaskForm />}
      {page === "edit" && <TaskForm id={id} />}
      {page === "view" && <TaskDetail id={id} />}
    </div>
  );
}
