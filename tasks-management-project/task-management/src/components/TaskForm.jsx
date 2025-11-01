import { useState, useEffect, use } from "react";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  TextField,
} from "@mui/material";
import { Link } from "react-router-dom";
import routes from "../routes";
import { useContext } from "react";
import { TaskContext } from "../context/context";

export default function TaskForm({ id }) {
  const { tasks, task, getTaskById, addTask, updateTask, tags, statuses} =
    useContext(TaskContext);
  // const statusTypes = [...new Set(tasks.map((task) => task.status))];
  // const tagTypes = [...new Set(tasks.map((task) => task.tag))];
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: 0,
    dueDate: "",
    tagId: "",
    statusId: "",
  });
  useEffect(() => {
    if (id) {
      getTaskById(id).then((data) => {
        if (data) {
          setFormData({
            title: data.title || "",
            description: data.description || "",
            priority: parseFloat(data.priority) || 0,
            dueDate: data.dueDate
              ? new Date(data.dueDate).toISOString().split("T")[0]
              : "",
            tagId: data.tagId || "",
            statusId: data.statusId || "",
          });
        }
      });
    }
  }, [id]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      updateTask(id, formData)
      getTaskById(id)
    }else{
            addTask(formData);
    }
  };
  console.log("formData", formData);
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold ">{id ? "Edit A Task" : "Create A New Task "}</h1>
      <div className="w-1/2 flex flex-col items-start justify-center gap-2 p-5 border-black bg-white rounded-xl shadow-md">
        <div className="w-full h-full">
          <p className="font-bold ">Title:</p>
          <div className=" h-full flex flex-col items-start justify-center py-2 border-black rounded-xl">
            <TextField
              variant="standard"
              placeholder="Enter task title"
              className="w-full p-2 border rounded-md"
              value={formData?.title}
              name="title"
              onChange={handleChange}
            />
          </div>
          <p className="font-bold">Note:</p>
          <div className=" h-full flex flex-col items-start justify-center py-2 border-black rounded-xl">
            <TextField
              variant="standard"
              placeholder="Enter note"
              className="w-full p-2 border rounded-md"
              name="description"
              value={formData?.description}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-row justify-start gap-5 items-center">
            <div>
              <p className="font-bold">Priority:</p>
              <Rating
                precision={0.5}
                value={formData?.priority}
                onChange={(event, value) => {
                  setFormData({ ...formData, priority: value });
                }}
                name="priority"
              />
            </div>
            <div>
              <p className="font-bold">Due Date:</p>
              <input type="date" name="dueDate" value={formData?.dueDate} onChange={handleChange} />
            </div>
                <div className=" mt-3 gap-3 flex flex-row">
            <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
              <InputLabel id="select-tag">Tag</InputLabel>
              <Select
                variant="outlined"
                labelId="select-tag"
                id="select-tag"
                label="Tag"
                name="tagId"
                value={formData?.tagId}
                onChange={handleChange}
              >
                {tags?.map((tag, index) => (
                  <MenuItem
                    key={index}
                    value={tag.id}
                    // onClick={() => console.log(tag)}
                  >
                    <p>{tag.name.toUpperCase()}</p>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
              <InputLabel id="select-status">Status</InputLabel>
              <Select
                variant="outlined"
                labelId="select-status"
                id="select-t=status"
                label="Status"
                name="statusId"
                value={formData?.statusId}
                onChange={handleChange}
              >
                {statuses?.map((status, index) => (
                  <MenuItem
                    key={index}
                    value={status.id}
                  >
                    <p>{status.name.toUpperCase()}</p>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          </div>

          
        </div>
      </div>
      <div className="flex flex-row justify-between items-center w-1/2">
        <Button
          variant="contained"
          color="inherit"
          LinkComponent={Link}
          to={routes.HOME}
          className="mt-5"
        >
          Back
        </Button>
        <Button
          variant="contained"
          color="info"
          className="mt-5"
          onClick={handleSubmit}
        >
          {id ? "Edit" : "Create"}
        </Button>
      </div>
    </div>
  );
}
