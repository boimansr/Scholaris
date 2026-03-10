import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { SCHEDULE, COURSES } from '../constants';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function Schedule() {
  const [selectedDay, setSelectedDay] = React.useState(new Date().getDay() || 1);

  const daySchedule = SCHEDULE.filter(s => s.day === selectedDay).sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 font-display">Class Schedule</h2>
          <p className="text-gray-400">Stay on track with your weekly classes</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto no-scrollbar">
          {DAYS.map((day, dayIdx) => {
            const isActive = selectedDay === dayIdx;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(dayIdx)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {day.substring(0, 3)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        {daySchedule.length > 0 ? (
          <div className="space-y-6">
            {daySchedule.map((item, idx) => {
              const course = COURSES.find(c => c.id === item.courseId);
              return (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item.id}
                  className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center gap-6 group hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col items-center justify-center bg-gray-50 rounded-2xl px-6 py-4 min-w-[120px]">
                    <span className="text-lg font-bold text-gray-900">{item.startTime}</span>
                    <span className="text-xs text-gray-400 font-medium">{item.endTime}</span>
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <span 
                        className="px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider"
                        style={{ backgroundColor: course?.color }}
                      >
                        {course?.code}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 font-display">{course?.name}</h3>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <User size={16} className="text-gray-400" />
                        {course?.teacher}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={16} className="text-gray-400" />
                        {course?.room}
                      </div>
                    </div>
                  </div>

                  <button className="md:opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-50 text-indigo-600 px-6 py-3 rounded-2xl font-bold text-sm">
                    View Details
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6">
              <Clock size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 font-display">No Classes Today</h3>
            <p className="text-gray-400 max-w-xs mt-2">Enjoy your free time or catch up on some self-study!</p>
          </div>
        )}
      </div>
    </div>
  );
}
