import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import routes from "../routes";
export const TaskContext = createContext();
const TaskProvider = (props) => {
  const baseURL = "http://localhost:3333";
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState();
  const [statuses, setStatuses] = useState();
  const [tags, setTags] = useState();
  const [dialougeMsg, setDialougeMsg] = useState("");
  const [openDeleteDialouge, setOpenDeleteDialouge] = useState(false);
  const [open, setOpen] = useState(false);
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };
  const tagColor = (tag) => {
    switch (tag) {
      case "database":
        return "bg-blue-200";
      case "security":
        return "bg-orange-200";
      case "design":
        return "bg-pink-200";
      case "frontend":
        return "bg-green-200";
      case "backend":
        return "bg-yellow-200";
      case "devops":
        return "bg-teal-200";
      case "testing":
        return "bg-purple-200";
      default:
        return "bg-gray-200";
    }
  };
  const statusColor = (status) => {
    switch (status) {
      case "todo":
        return "warning";
      case "in-progress":
        return "primary";
      case "done":
        return "success";
      default:
        return "default";
    }
  };
  useEffect(() => {
    getTasks();
    getTags();
    getStatuses();
  }, []);
  const getStatuses = async () => {
    try {
      const response = await axios.get(`${baseURL}/api/statuses`);
      if (response.status === 200) {
        setStatuses(response.data);
        return response.data;
      }
    } catch (error) {
      console.error("Error fetching statuses:", error);
    }
  };
  const getTags = async () => {
    try {
      const response = await axios.get(`${baseURL}/api/tags`);
      if (response.status === 200) {
        setTags(response.data);
        return response.data;
      }
    } catch (error) {
      console.error("Error fetching tags:", error);
    }
  };
  const getTasks = async () => {
    try {
      const response = await axios.get(`${baseURL}/api/tasks`);
      if (response.status === 200) {
        setTasks(response.data);
        return response.data;
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };
  const getTaskById = async (id) => {
    try {
      const response = await axios.get(`${baseURL}/api/tasks/${id}`);
      if (response.status === 200) {
        setTask(response.data);
        return response.data;
      }
    } catch (error) {
      console.error("Error fetching task by ID:", error);
    }
  };
  const addTask = async (data) => {
    try {
      const response = await axios.post(`${baseURL}/api/tasks`, data);
      if (response.status === 200) {
        await getTasks();
        setOpen(true);
        setDialougeMsg("Created Task Success!");
        setTimeout(() => {
          setDialougeMsg("");
        }, 4000);
        navigate(routes.HOME);
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };
  const updateTask = async (id, data) => {
    try {
      const response = await axios.put(`${baseURL}/api/tasks/${id}`, data);
      if (response.status === 200) {
        await getTasks();
        setOpen(true);
        setDialougeMsg("Edit Task Success!");
        setTimeout(() => {
          setDialougeMsg("");
        }, 4000);
                navigate(routes.TASK(id));

        return response.data;
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };
  const deleteTask = async (id) => {
    try {
      const response = await axios.delete(`${baseURL}/api/tasks/${id}`);
      if (response.status === 200) {
        await getTasks();
        setOpen(true);
        setDialougeMsg("Delete Task Success!");
        setTimeout(() => {
          setDialougeMsg("");
        }, 4000);
                navigate(routes.HOME);

        return response.data;
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };
  const contextValue = {
    tasks,
    setTasks,
    getTasks,
    task,
    setTask,
    getTaskById,
    tagColor,
    statusColor,
    addTask,
    updateTask,
    deleteTask,
    statuses,
    tags,
    dialougeMsg,
    openDeleteDialouge,
    setOpenDeleteDialouge,
    open,
    setOpen,
    handleClose,
  };
  return (
    <TaskContext.Provider value={contextValue}>
      {props.children}
    </TaskContext.Provider>
  );
};
export default TaskProvider;
