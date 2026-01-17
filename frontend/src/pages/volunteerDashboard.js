import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function VolunteerDashboard() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await API.get('/volunteer/tasks');
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Mark a task as done
  const markDone = async (id) => {
    try {
      await API.put(`/volunteer/tasks/${id}`, { status: 'done' });
      fetchTasks(); // refresh tasks
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Volunteer Dashboard</h2>

      <section>
        <h3>Your Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks assigned yet.</p>
        ) : (
          <ul>
            {tasks.map((t) => (
              <li key={t.id} style={{ marginBottom: '10px' }}>
                {t.description} — <strong>{t.status}</strong>
                {t.event_name ? ` (event ${t.event_name})` : ''}
                {t.status !== 'done' && (
                  <button
                    onClick={() => markDone(t.id)}
                    style={{ marginLeft: '8px', padding: '4px 8px', cursor: 'pointer' }}
                  >
                    Mark Done
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
