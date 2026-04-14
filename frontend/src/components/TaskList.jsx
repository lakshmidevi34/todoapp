import React, { useState } from 'react'
import { useContext } from 'react'
import { loginContextObj } from '../contexts/LoginContext'
import axios from 'axios'
import { Modal } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { BiSolidCalendarEdit } from "react-icons/bi";function TaskList() {

  const { currentUser, setCurrentUser } = useContext(loginContextObj)
  const { register, handleSubmit, setValue } = useForm()

  //  MODAL STATE
  const [modalState, setModalState] = useState(false)
  const [taskToBeEditted, setTaskToBeEditted] = useState(null)

  //  OPEN MODAL (FIXED)
  const openModal = (taskObj) => {
    setTaskToBeEditted(taskObj)

    //  Correct values
    setValue("taskName", taskObj.taskName)
    setValue("description", taskObj.description)

    setModalState(true)
  }

  const closeModal = () => setModalState(false)

  //  SAVE EDITED TASK (FIXED URL + SYNTAX)
  const saveModifiedTask = async (modifiedTaskObj) => {
    try {
      let res = await axios.put(
        `http://localhost:8000/user-api/edit-todo/userid/${currentUser._id}/taskid/${taskToBeEditted._id}`,
        modifiedTaskObj,
        {
          withCredentials: true
        }
      )

      if (res.status === 200) {
        setCurrentUser(res.data.payload)
        closeModal()
      }
    } catch (err) {
      console.error("Edit failed:", err.response?.data || err.message)
      alert("Failed to edit task")
    }
  }

  //  MARK AS COMPLETED
  const setTaskCompleted = async (taskid) => {
    if (!currentUser?._id) return alert("User not logged in")

    try {
      let res = await axios.put(
        `http://localhost:8000/user-api/edit-status/userid/${currentUser._id}/taskid/${taskid}`,
        {},
        { withCredentials: true }
      )

      if (res.status === 200) {
        setCurrentUser(res.data.payload)
      }
    } catch (err) {
      console.error("Status update failed:", err.response?.data || err.message)
    }
  }

  //  DELETE TASK
  const deleteTask = async (taskid) => {
    if (!currentUser?._id) return alert("User not logged in")

    try {
      let res = await axios.put(
        `http://localhost:8000/user-api/delete-todo/userid/${currentUser._id}/taskid/${taskid}`,
        {},
        { withCredentials: true }
      )

      if (res.status === 200) {
        setCurrentUser(res.data.payload)
      }
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message)
    }
  }

  return (
    <div className='mt-4'>
      <h1 className='text-success text-center'>List of Tasks</h1>

      {currentUser?.todos?.length === 0 && (
        <p className="text-muted text-center">No tasks available</p>
      )}

      {currentUser?.todos?.map((todoObj) => (
        <div
          key={todoObj._id}
          className="border p-3 mb-3" 
        >

          {/*  DELETE BUTTON FIXED POSITION */}
          <button
            className="btn-close btn-close-white d-flex"
            onClick={() => deleteTask(todoObj._id)}
          ></button>

          {/*  STATUS BADGE */}
          <div className="text-end mb-2">
            <span className={`badge ${
              todoObj.status === "completed"
                ? "bg-success"
                : "bg-warning text-dark"
            }`}>
              {todoObj.status}
            </span>
          </div>

          <h5>{todoObj.taskName}</h5>
          <p>{todoObj.description}</p>

          {/*  EDIT BUTTON */}
          <div className="text-start">
            {todoObj.status !== "completed" && (
              <button className="btn btn-light btn" onClick={() => openModal(todoObj)}>
                <BiSolidCalendarEdit />
              </button>
            )}
          </div>

          {/*  COMPLETE BUTTON */}
          <div className='text-end'>
            {todoObj.status !== "completed" && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setTaskCompleted(todoObj._id)}
              >
                Mark as Completed
              </button>
            )}
          </div>
        </div>
      ))}

      {/*  MODAL */}
      <Modal show={modalState} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="w-75 mx-auto mt-3"
                onSubmit={handleSubmit(saveModifiedTask)}>

            <div className="mb-3">
              <input
                type="text"
                {...register("taskName")}
                className="form-control"
                placeholder="Task Name"
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                {...register("description")}
                className="form-control"
                placeholder="Task Description"
              />
            </div>

            <button type="submit" className="btn btn-danger w-100">
              Save
            </button>

          </form>
        </Modal.Body>
      </Modal>
    </div>
  )
}

export default TaskList
