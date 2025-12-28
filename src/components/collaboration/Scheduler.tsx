import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface Meeting {
  id: number;
  date: string;
  title: string;
  time: string;
}

const Scheduler: React.FC = () => {
  const [date, setDate] = useState<any>(new Date()); 
  const [meetings, setMeetings] = useState<Meeting[]>([
    { id: 1, date: new Date().toDateString(), title: "Investor Intro", time: "10:00 AM" }
  ]);
  const [newMeeting, setNewMeeting] = useState("");

  const handleAddMeeting = () => {
    if (!newMeeting) return;
    const meeting: Meeting = {
      id: meetings.length + 1,
      date: date.toDateString(),
      title: newMeeting,
      time: "2:00 PM"
    };
    setMeetings([...meetings, meeting]);
    setNewMeeting("");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Meeting Scheduling</h2>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <Calendar onChange={setDate} value={date} className="border-0 rounded-lg text-black" />
        </div>

        <div className="flex-1 bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Schedule for {date.toDateString()}</h3>
          <div className="flex gap-2 mb-6">
            <input 
              type="text" 
              value={newMeeting}
              onChange={(e) => setNewMeeting(e.target.value)}
              placeholder="Meeting Title..."
              className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
            />
            <button 
              onClick={handleAddMeeting}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add Slot
            </button>
          </div>

          <div className="space-y-3">
            {meetings.filter(m => m.date === date.toDateString()).length > 0 ? (
              meetings
                .filter(m => m.date === date.toDateString())
                .map((m) => (
                  <div key={m.id} className="p-3 bg-blue-50 text-blue-800 rounded-lg flex justify-between border border-blue-100">
                    <span className="font-medium">{m.title}</span>
                    <span className="font-mono text-sm">{m.time}</span>
                  </div>
                ))
            ) : (
              <p className="text-gray-400 italic">No meetings scheduled.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scheduler;