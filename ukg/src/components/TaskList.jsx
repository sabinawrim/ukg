import React from "react";

function TaskList({ tasks, toggleStatus }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h4 className="mb-3">Task List</h4>

        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Task</th>
              <th>Subject</th>
              <th>Deadline</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  No tasks yet
                </td>
              </tr>
            )}

            {tasks.map((task, index) => (
              <tr key={index}>
                <td>{task.name}</td>
                <td>{task.subject}</td>
                <td>{task.deadline}</td>
                <td>
                  <button className={`btn w-100 ${task.status === "Pending" ? "btn-warning" : "btn-success text-white"}`} onClick={() => toggleStatus(index)}>
                    {task.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TaskList;
