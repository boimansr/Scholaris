import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  FileText,
  Send
} from 'lucide-react';
import { ASSIGNMENTS, COURSES } from '../constants';

export default function Assignments() {
  const [filter, setFilter] = React.useState<'all' | 'pending' | 'submitted' | 'graded'>('all');
  
  const filteredAssignments = ASSIGNMENTS.filter(a => filter === 'all' || a.status === filter);

  const getStatusStyles = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'submitted': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'graded': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const getPriorityStyles = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-amber-500';
      case 'low': return 'text-blue-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 font-display">Assignments</h2>
          <p className="text-gray-400">Track your tasks and submissions</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              className="pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-full md:w-64 shadow-sm"
            />
          </div>
          <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-500 hover:text-indigo-600 shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-100 pb-1">
        {['all', 'pending', 'submitted', 'graded'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab as any)}
            className={`px-6 py-3 text-sm font-bold capitalize transition-all relative ${
              filter === tab ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab}
            {filter === tab && (
              <motion.div 
                layoutId="activeTab" 
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment, idx) => {
          const course = COURSES.find(c => c.id === assignment.courseId);
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={assignment.id}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider"
                  style={{ backgroundColor: course?.color }}
                >
                  {course?.name}
                </div>
                <button className="text-gray-300 hover:text-gray-600">
                  <MoreVertical size={18} />
                </button>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2 font-display group-hover:text-indigo-600 transition-colors">
                {assignment.title}
              </h3>

              <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {assignment.dueDate}
                </div>
                <div className="flex items-center gap-1.5">
                  <AlertCircle size={14} className={getPriorityStyles(assignment.priority)} />
                  <span className="capitalize">{assignment.priority} Priority</span>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                <div className={`px-4 py-1.5 rounded-xl text-[11px] font-bold border capitalize ${getStatusStyles(assignment.status)}`}>
                  {assignment.status}
                </div>
                <button 
                  onClick={() => {
                    const message = `Hi ${course?.teacher}, I'm submitting my assignment for ${course?.name}: ${assignment.title}`;
                    window.open(`https://wa.me/${course?.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                  className="flex items-center gap-2 text-indigo-600 text-sm font-bold hover:gap-3 transition-all"
                >
                  <Send size={16} />
                  Submit
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
