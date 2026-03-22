import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import axios from 'axios';
import { ChevronLeft, ChevronRight, Plus, Trash2, Sparkles, ArrowLeft } from 'lucide-react';
import 'react-calendar/dist/Calendar.css';
import './App.css';

function App() {
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState("");

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = () => {
    axios.get('http://127.0.0.1:5000/api/events')
      .then(res => setEvents(res.data))
      .catch(err => console.error("Error loading events:", err));
  };

  const handleDateClick = (selectedDate) => {
    setDate(selectedDate);
    setShowModal(true);
  };

  const handleAddEvent = () => {
    if (newEventTitle.trim()) {
      axios.post('http://127.0.0.1:5000/api/events', { 
        title: newEventTitle, 
        start: date 
      })
      .then(res => {
        setEvents([...events, res.data]);
        setShowModal(false);
        setNewEventTitle("");
      })
      .catch(err => console.error(err));
    }
  };

  const deleteEvent = (id) => {
    axios.delete(`http://127.0.0.1:5000/api/events/${id}`)
      .then(() => setEvents(events.filter(e => e._id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div className="dashboard">
      <div className="background-blobs">
        <div className="blob one"></div>
        <div className="blob two"></div>
        <div className="blob three"></div>
      </div>

      <div className="main-card animate-in">
        <header className="header">
          <div className="brand">
            <div className="logo-glow">
              <Sparkles size={24} color="#fff" />
            </div>
            <h1>Smart Calender</h1>
          </div>
          <button className="today-btn" onClick={() => setDate(new Date())}>Today</button>
        </header>
        
        <div className="content-grid">
          <div className="calendar-pane">
            <Calendar 
              onChange={setDate} 
              onClickDay={handleDateClick} 
              value={date} 
              className="styled-calendar"
              prevLabel={<div className="nav-arrow"><ChevronLeft size={18} /></div>}
              nextLabel={<div className="nav-arrow"><ChevronRight size={18} /></div>}
              prev2Label={null}
              next2Label={null}
            />
          </div>

          <div className="events-pane">
            <div className="pane-header">
              <div className="date-display">
                <span className="day-num">{date.getDate()}</span>
                <span className="month-name">{date.toLocaleDateString('en-US', { month: 'short' })}</span>
              </div>
              <span className="count-badge">
                {events.filter(e => new Date(e.start).toDateString() === date.toDateString()).length} Events
              </span>
            </div>

            <div className="event-scroller">
              {events
                .filter(e => new Date(e.start).toDateString() === date.toDateString())
                .map((e) => (
                  <div key={e._id} className="event-card animate-in">
                    <div className="event-tag"></div>
                    <div className="event-info">
                      <strong>{e.title}</strong>
                      <p>Priority Task</p>
                    </div>
                    
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-effect">
            <button className="modal-back-btn" onClick={() => setShowModal(false)}>
              <ArrowLeft size={20} />
            </button>
            <div className="modal-icon-wrapper"><Plus size={32} /></div>
            <h3>Quick Schedule</h3>
            <p>{date.toDateString()}</p>
            <input 
              type="text" 
              placeholder="What's the plan?" 
              value={newEventTitle}
              onChange={(e) => setNewEventTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddEvent()}
              autoFocus
            />
            <div className="modal-actions">
              <button className="btn-save full-width" onClick={handleAddEvent}>Confirm Entry</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;