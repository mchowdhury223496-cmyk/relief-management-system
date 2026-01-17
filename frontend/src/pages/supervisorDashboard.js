import { useEffect, useState } from 'react';
import API from '../services/api';

export default function SupervisorDashboard() {
  const [events, setEvents] = useState([]);
  const [donations, setDonations] = useState([]);
  const [newEvent, setNewEvent] = useState({ name: '', date: '', description: '' });

  const fetch = async () => {
    try {
      const ev = await API.get('/supervisor/events');
      setEvents(ev.data.events || []);
      const d = await API.get('/supervisor/donations');
      setDonations(d.data.donations || []);
    } catch (err) {}
  };

  useEffect(() => { fetch(); }, []);

  const createEvent = async (e) => {
    e.preventDefault();
    try {
      await API.post('/supervisor/events', newEvent);
      setNewEvent({ name: '', date: '', description: '' });
      fetch();
    } catch (err) {}
  };

  const allocate = async (donationId) => {
    try {
      await API.post('/supervisor/allocate-donation', { donation_id: donationId });
      fetch();
    } catch (err) {}
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Supervisor Dashboard</h2>
      <section style={{ marginBottom: 16 }}>
        <h3>Create Event</h3>
        <form onSubmit={createEvent}>
          <input placeholder="Name" value={newEvent.name} onChange={e=>setNewEvent(s=>({...s,name:e.target.value}))} />
          <input placeholder="Date" value={newEvent.date} onChange={e=>setNewEvent(s=>({...s,date:e.target.value}))} />
          <input placeholder="Description" value={newEvent.description} onChange={e=>setNewEvent(s=>({...s,description:e.target.value}))} />
          <button type="submit">Create</button>
        </form>
      </section>

      <section>
        <h3>Donations</h3>
        <ul>
          {donations.map(d => (
            <li key={d.id}>{d.type} — {d.amount} by {d.user_name} {d.event_name ? ` (event ${d.event_name})` : ''}
              <button onClick={()=>allocate(d.id)} style={{ marginLeft: 8 }}>Allocate</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
