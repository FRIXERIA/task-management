import React, { useContext, useEffect, useState } from "react";
import { TaskContext } from "../context/context";
import {
  Alert,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Rating,
  Snackbar,
} from "@mui/material";
import { Link } from "react-router-dom";
import routes from "../routes";

export default function TaskDetail({ id }) {
  const {
    task,
    getTaskById,
    tagColor,
    statusColor,
    tags,
    statuses,
    deleteTask,
    dialougeMsg,
    openDeleteDialouge,
    setOpenDeleteDialouge,
    open,
    handleClose,
  } = useContext(TaskContext);
  useEffect(() => {
    if (id) {
      getTaskById(id);
    }
  }, []);
  
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold ">Task Detail</h1>
      <div className="w-1/2 flex flex-col items-start justify-center gap-2 p-5 border-black bg-white rounded-xl">
        <div className="w-full h-full flex flex-row items-center justify-between">
          <p className="font-bold ">Title:</p>
          <div className="gap-2 flex">
            <Button
              variant="contained"
              LinkComponent={Link}
              to={routes.EDIT_TASK(id)}
            >
              Edit
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => setOpenDeleteDialouge(true)}
            >
              Delete
            </Button>
          </div>
        </div>
        <Dialog open={openDeleteDialouge} onClose={() => setOpenDeleteDialouge(false)}>
          <DialogTitle>Delete Task?</DialogTitle>
          <DialogContent>
            Are you sure you want to delete this task? This action cannot be
            undone.
          </DialogContent>
          <DialogActions>
            <Button
              variant="outlined"
              onClick={() => setOpenDeleteDialouge(false)}
              color="inherit"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                setOpenDeleteDialouge(false);
                deleteTask(id);
              }}
              color="error"
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
        <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
          <Alert variant="filled" color="success">
            {dialougeMsg}
          </Alert>
        </Snackbar>
        <div className="w-full h-full flex flex-col items-start justify-center px-5 py-2 border-black bg-gray-100 rounded-xl">
          <p>{task?.title}</p>
        </div>
        <p className="font-bold">Note:</p>
        <div className="w-full h-full flex flex-col items-start justify-center px-5 py-2 border-black bg-gray-100 rounded-xl">
          <p>{task?.description}</p>
        </div>
        <div className="w-full h-full flex flex-row justify-start gap-5 items-center">
          <div>
            <p className="font-bold">Priority:</p>
            <Rating
              precision={0.5}
              value={parseFloat(task?.priority)}
              readOnly
            />
          </div>
          <div>
            <p className="font-bold">Due Date:</p>
            <div className="w-full h-full flex flex-col items-start justify-center px-5 py-2 border-black bg-gray-100 rounded-xl">
              <p>{new Date(task?.dueDate).toLocaleDateString("en-GB")}</p>
            </div>
          </div>
          <div>
            <p className="font-bold">Tag:</p>
            <p
              className={`p-2 rounded-[50px] text-xs mt-1 font-bold ${tagColor(
                tags?.find((tag) => tag.id === task?.tagId)?.name || ""
              )} w-fit `}
            >
              {tags?.find((tag) => tag.id === task?.tagId)?.name.toUpperCase()}
            </p>
          </div>
          <div className="flex flex-col items-start justify-center">
            <p className="font-bold">Status:</p>
            <Chip
              variant="outlined"
              label={statuses
                ?.find((status) => status.id === task?.statusId)
                ?.name.toUpperCase()}
              color={statusColor(
                statuses?.find((status) => status.id === task?.statusId)?.name
              )}
              size="small"
              className="mt-[10px] font-bold"
            />
          </div>
        </div>
      </div>

      <Button
        variant="contained"
        color="inherit"
        LinkComponent={Link}
        to={routes.HOME}
        className="mt-5"
      >
        Back to Tasks List
      </Button>
    </div>
  );
}
