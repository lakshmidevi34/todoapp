import { useForm } from "react-hook-form";
import { useContext } from "react";
import { loginContextObj } from "../contexts/LoginContext";
import axios from "axios";
import { MdAddTask } from "react-icons/md";

function CreateTask() {

  const { currentUser, setCurrentUser } = useContext(loginContextObj);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmitNewtask = async (newTask) => {

    // ✅ SAFETY CHECK
    if (!currentUser || !currentUser._id) {
      alert("Please login again. User session expired.");
      return;
    }

    let res = await axios.put(
      `http://localhost:8000/user-api/todo/${currentUser._id}`,
      newTask,
      { withCredentials: true }
    );

    if (res.data.message === "todo added") {
      console.log("task added");
      setCurrentUser(res.data.payload);
    }
  };

  return (
    <div className="mt-4">
      <h1 className="text-center text-danger mb-4"><MdAddTask />Create Task</h1>

      <form
        className="w-75 mx-auto mt-3"
        onSubmit={handleSubmit(onSubmitNewtask)}
      >

        <div className="mb-3">
          <input
            type="text"
            {...register("taskName", { required: true })}
            className="form-control"
            placeholder="Task Name"
          />
          {errors?.taskName?.type === "required" &&
            <p className="text-danger">Task name is required</p>}
        </div>

        <div className="mb-3">
          <input
            type="text"
            {...register("description", { required: true })}
            className="form-control"
            placeholder="Task Description"
          />
          {errors?.description?.type === "required" &&
            <p className="text-danger">Task Description is required</p>}
        </div>

        <button type="submit" className="btn btn-danger w-100">
          Create
        </button>

      </form>
    </div>
  );
}

export default CreateTask;
