import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Dashboard = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [taskRes, noteRes] = await Promise.all([
          api.get("/dashboard/tasks"),
          api.get("/notes")
        ]);

        setTasks(taskRes.data.data || []);
        setNotes(noteRes.data.data || []);
      } catch (error) {
        alert("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="container">
          <h2>Loading dashboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Productivity Dashboard</h1>
          <button onClick={handleLogout}>Logout</button>
        </div>

        <h2 className="section-title">Tasks</h2>
        {tasks.length === 0 ? (
          <p className="empty-text">No tasks found.</p>
        ) : (
          <div className="card-grid">
            {tasks.map((task) => (
              <div className="card" key={task._id}>
                <h3>{task.title}</h3>
                <p>{task.description || "No description"}</p>
                <span className="badge">{task.status}</span>
                <span className="badge">{task.priority}</span>
              </div>
            ))}
          </div>
        )}

        <h2 className="section-title">Notes</h2>
        {notes.length === 0 ? (
          <p className="empty-text">No notes found.</p>
        ) : (
          <div className="card-grid">
            {notes.map((note) => (
              <div className="card" key={note._id}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                {note.tags?.map((tag, index) => (
                  <span className="badge" key={index}>
                    {tag}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;