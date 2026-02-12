import React, { useRef, useState } from 'react'

const App = () => {
  const [toDo, setTodo] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [filter, setFilter] = useState("all");

  const inputRef = useRef(null);
  const selectRef = useRef(null);

  const handleTask = (e) => {
    e.preventDefault();
    let taskName = inputRef.current.value;
    let priority = selectRef.current.value;

    if (taskName.trim() === "" || priority.trim() === "") {
      alert("Please Fill All Details....");
      return;
    }

    if (isEdit && editIdx) {
      const updatedTodo = toDo.map((t) => {
        if (t.id === editIdx) {
          return { id: t.id, taskName, priority };
        }
        return t;
      });

      setTodo(updatedTodo);
      setIsEdit(false);
      setEditIdx(null);
    } else {
      let taskObj = { id: Date.now(), taskName, priority };
      setTodo([...toDo, taskObj]);
    }

    inputRef.current.value = "";
    selectRef.current.value = "";
  }

  const handleDeleteTask = (id) => {
    setTodo(toDo.filter((task) => task.id !== id));
  }

  const handleUpdateTask = (id) => {
    const task = toDo.find((t) => t.id === id);
    inputRef.current.value = task.taskName;
    selectRef.current.value = task.priority;
    setIsEdit(true);
    setEditIdx(id);
  }

  const filteredTasks =
    filter === "all"
      ? toDo
      : toDo.filter((task) => task.priority === filter);

  return (
    <div className="container">
      <h1 className='text-center mt-5'>To Do List</h1>

      <form onSubmit={handleTask}>
        <div className='row justify-content-center'>
          <div className="col-xl-6 col-lg-7 col-md-9 col-12">

            <div className='glass-effect rounded-3 p-sm-4 p-3 my-5'>
              <div className='row gy-3'>

                <div className="col-12">
                  <input type="text" className='py-3 form-control' placeholder='Enter Task' ref={inputRef} />
                </div>

                <div className="col-12">
                  <select className='form-select py-3' ref={selectRef}>
                    <option value="">Select Priority</option>
                    <option value="1">High</option>
                    <option value="2">Medium</option>
                    <option value="3">Low</option>
                  </select>
                </div>

                <div className="col-12">
                  <button className='py-3 btn btn-dark w-100'>
                    {isEdit ? "Update" : "Add"}
                  </button>
                </div>

                <div className="col-12">
                  <div className="mt-3 d-flex justify-content-end">
                    <select className="form-select w-50" onChange={(e) => setFilter(e.target.value)}>
                      <option value="all">All Tasks</option>
                      <option value="1">High Priority</option>
                      <option value="2">Medium Priority</option>
                      <option value="3">Low Priority</option>
                    </select>
                  </div>
                </div>
                <div className="col-12">
                  {
                    filteredTasks.length === 0 ? (
                      <div className="clr p-4 low-black rounded-2 text-center mt-3">
                        <h5>No Task Available</h5>
                      </div>
                    ) : (
                      filteredTasks.map((task) => {
                        return (
                          <div key={task.id} className='my-3 clr p-3 rounded-2 text-center'>
                            <h5 className='mb-3 fs-5'>{task.taskName}</h5>

                            <div className='d-flex justify-content-center align-items-center gap-3 flex-wrap'>
                              <p className={`py-2 px-4 m-0 text-light bg-${task.priority === "1" ? "success"
                                : task.priority === "2" ? "warning" : "danger"} rounded-2`}>
                                {task.priority === "1" ? "High"
                                  : task.priority === "2" ? "Medium" : "Low"}
                              </p>

                              <button type="button" className='btn bg-danger bg-gradient bg-opacity-75 py-2 px-3 m-0' onClick={() => handleDeleteTask(task.id)}>
                                Delete
                              </button>

                              <button type="button" className='btn bg-warning bg-gradient bg-opacity-75 py-2 px-3 m-0' onClick={() => handleUpdateTask(task.id)}>
                                Edit
                              </button>
                            </div>
                          </div>
                        )
                      })
                    )
                  }
                </div>

              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default App;
