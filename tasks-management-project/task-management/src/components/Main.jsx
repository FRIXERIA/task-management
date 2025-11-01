import { useContext, useState } from "react";
import { TaskContext } from "../context/context";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import Chip from "@mui/material/Chip";
import { Link } from "react-router-dom";
import routes from "../routes";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function Main() {
  const {
    tasks,
    tagColor,
    statusColor,
    tags,
    statuses,
    dialougeMsg,
    openDialouge,
    open,
    handleClose,
  } = useContext(TaskContext);
  const [statusfilter, setStatusFilter] = useState("");
  const [tagfilter, setTagFilter] = useState("");
  const filterTasks = () => {
    if (statusfilter && tagfilter) {
      return tasks.filter(
        (task) =>
          task?.status.name === statusfilter && task?.tag.name === tagfilter
      );
    } else if (statusfilter) {
      return tasks.filter((task) => task?.status.name === statusfilter);
    } else if (tagfilter) {
      return tasks.filter((task) => task?.tag.name === tagfilter);
    } else {
      return tasks;
    }
  };
  const filteredTasks = [...filterTasks()].reverse();

  return (
    <div className="w-full h-full flex flex-col items-start justify-center gap-5">
      <h1 className="text-3xl font-bold ">Task Management App</h1>
      <div className="flex flex-row gap-3 justify-between items-center w-full">
        <div className=" flex flex-row gap-2 items-center">
          <FormControl
            variant="outlined"
            size="small"
            sx={{ m: 1, minWidth: 120 }}
          >
            <InputLabel id="select-status">Status</InputLabel>
            <Select
              variant="outlined"
              labelId="select-status"
              id="select-status"
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
              value={statusfilter}
            >
              {statuses?.map((status, index) => (
                <MenuItem
                  key={index}
                  value={status?.name}
                  onClick={() => setStatusFilter(status?.name)}
                >
                  {status?.name.toUpperCase()}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl
            variant="outlined"
            size="small"
            sx={{ m: 1, minWidth: 120 }}
          >
            <InputLabel id="select-tag">Tag</InputLabel>
            <Select
              variant="outlined"
              labelId="select-tag"
              id="select-tag"
              label="Tag"
              onChange={(e) => setTagFilter(e.target.value)}
              value={tagfilter}
            >
              {tags?.map((tag, index) => (
                <MenuItem
                  key={index}
                  value={tag?.name}
                  onClick={() => setTagFilter(tag?.name)}
                >
                  {tag?.name.toUpperCase()}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="contained"
            color="inherit"
            onClick={() => {
              setStatusFilter("");
              setTagFilter("");
            }}
          >
            Reset
          </Button>
        </div>
        <Button
          LinkComponent={Link}
          to={routes.CREATE_TASK}
          variant="contained"
          size="large"
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          add a new task
        </Button>
      </div>
      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert variant="filled" color="success">
          {dialougeMsg}
        </Alert>
      </Snackbar>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ml-0 justify-between items-start w-full">
        {filteredTasks.length > 0 ? (
          filteredTasks?.map((task) => {
            return (
              <div
                key={task.id}
                className="border p-6 rounded-xl  w-full bg-white shadow-md"
              >
                <h2 className="text-xl font-semibold">{task?.title}</h2>
                <p className="text-gray-600">{task?.description}</p>
                <Rating
                  name="read-only"
                  value={parseFloat(task?.priority)}
                  precision={0.5}
                  readOnly
                />
                <p className="text-sm text-gray-500">
                  <span className="font-bold">Due Date:</span>{" "}
                  {new Date(task?.dueDate).toLocaleDateString("en-GB")}
                </p>
                <p
                  className={`p-2 rounded-[50px] text-xs mt-1 font-bold ${tagColor(
                    task?.tag?.name
                  )} w-fit `}
                >
                  {task?.tag?.name.toUpperCase()}
                </p>
                <div className="flex flex-row-reverse items-center justify-between">
                  <Button
                    LinkComponent={Link}
                    to={routes.TASK(task.id)}
                    variant="contained"
                    size="small"
                    color="success"
                  >
                    view
                  </Button>
                  <Chip
                    variant="outlined"
                    label={task?.status?.name.toUpperCase()}
                    color={statusColor(task?.status?.name)}
                    size="small"
                    className="mt-[10px] font-bold"
                  />
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center col-span-full text-gray-500 text-lg items-center flex justify-center font-semibold py-10">
            No more tasks.
          </p>
        )}
      </div>
    </div>
  );
}
