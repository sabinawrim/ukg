import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addTask({
      name,
      subject,
      deadline,
      status: "Pending",
    });

    setName("");
    setSubject("");
    setDeadline("");
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h4 className="mb-3">Add Task</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Task Name</label>
            <input type="text" className="form-control" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="mb-3">
            <label className="form-label">Subject</label>
            <input type="text" className="form-control" required value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>

          <div className="mb-3">
            <label className="form-label">Deadline</label>
            <input type="date" className="form-control" required value={deadline} onChange={(e) => setDeadline(e.target.value)} />
          </div>

          <button className="btn btn-secondary w-100">Add Task</button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
