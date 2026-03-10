import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  BookOpen,
  Newspaper,
  ArrowUpRight,
  LineChart as LineChartIcon,
  Sparkles,
  X,
  Rocket,
  Shield,
  Zap
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { MOCK_STUDENT, ASSIGNMENTS, COURSES, GRADE_HISTORY, NEWS, SCHOOL_MEMBERS } from '../constants';
import { useSettings } from '../contexts/SettingsContext';

const YEARLY_DATA: Record<string, { name: string, hours: number }[]> = {
  '2024': [
    { name: 'Jan', hours: 120 }, { name: 'Feb', hours: 145 }, { name: 'Mar', hours: 132 },
    { name: 'Apr', hours: 160 }, { name: 'May', hours: 185 }, { name: 'Jun', hours: 150 },
    { name: 'Jul', hours: 140 }, { name: 'Aug', hours: 125 }, { name: 'Sep', hours: 175 },
    { name: 'Oct', hours: 190 }, { name: 'Nov', hours: 165 }, { name: 'Dec', hours: 180 },
  ],
  '2023': [
    { name: 'Jan', hours: 100 }, { name: 'Feb', hours: 110 }, { name: 'Mar', hours: 125 },
    { name: 'Apr', hours: 130 }, { name: 'May', hours: 140 }, { name: 'Jun', hours: 135 },
    { name: 'Jul', hours: 120 }, { name: 'Aug', hours: 115 }, { name: 'Sep', hours: 150 },
    { name: 'Oct', hours: 160 }, { name: 'Nov', hours: 155 }, { name: 'Dec', hours: 170 },
  ]
};

const UPCOMING_FEATURES = [
  { 
    title: 'AI Study Assistant', 
    description: 'Personalized learning paths and automated study summaries using Gemini AI.',
    icon: Sparkles,
    status: 'In Development',
    date: 'Q2 2024'
  },
  { 
    title: 'Collaborative Quizzes', 
    description: 'Real-time group study sessions with competitive leaderboards.',
    icon: Zap,
    status: 'Planned',
    date: 'Q3 2024'
  },
  { 
    title: 'Parent Portal 2.0', 
    description: 'Enhanced communication tools and real-time attendance tracking for parents.',
    icon: Shield,
    status: 'Planned',
    date: 'Q4 2024'
  },
  { 
    title: 'Virtual Lab Tours', 
    description: 'Immersive VR experiences for science and history classes.',
    icon: Rocket,
    status: 'Researching',
    date: '2025'
  }
];

export default function Dashboard() {
  const { t } = useSettings();
  const [communityFilter, setCommunityFilter] = React.useState<'All' | 'Teacher' | 'Student' | 'Staff'>('All');
  const [selectedYear, setSelectedYear] = React.useState('2024');
  const [isRoadmapOpen, setIsRoadmapOpen] = React.useState(false);
  const pendingAssignments = ASSIGNMENTS.filter(a => a.status === 'pending');

  const featuredMembers = SCHOOL_MEMBERS.filter(member => 
    communityFilter === 'All' || member.role === communityFilter
  );

  // Totals logic as requested (300 students)
  const stats = {
    Teacher: SCHOOL_MEMBERS.filter(m => m.role === 'Teacher').length,
    Staff: SCHOOL_MEMBERS.filter(m => m.role === 'Staff').length,
    Employee: SCHOOL_MEMBERS.filter(m => m.role === 'Employee').length,
    Student: 300, // Hardcoded as requested
  };

  const totalMembers = stats.Teacher + stats.Staff + stats.Employee + stats.Student;
  const displayCount = communityFilter === 'All' ? totalMembers : stats[communityFilter as keyof typeof stats] || featuredMembers.length;

  return (
    <div className="space-y-8">
      {/* Hero / News Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 font-display">School Highlights</h3>
          <button className="text-indigo-600 text-sm font-bold hover:underline flex items-center gap-1">
            Browse News <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={item.id}
              className="group bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-indigo-600 uppercase tracking-wider shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-400 font-bold mb-2">{item.date}</p>
                <h4 className="text-lg font-bold text-gray-900 mb-2 font-display line-clamp-1 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* School Members Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 font-display">School Community</h3>
          <div className="flex gap-2">
            {['All', 'Teacher', 'Student', 'Staff'].map(filter => (
              <button 
                key={filter} 
                onClick={() => setCommunityFilter(filter as any)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold border transition-all",
                  communityFilter === filter 
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100" 
                    : "border-gray-100 text-gray-500 hover:bg-gray-50"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Community "Page" below buttons */}
        <motion.div 
          key={communityFilter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/50 rounded-[40px] p-8 border border-gray-100 mb-6"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-2xl font-bold text-gray-900 font-display">{communityFilter} Directory</h4>
              <p className="text-sm text-gray-400">Showing all registered {communityFilter.toLowerCase()}s</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-indigo-600 font-display">{displayCount}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Members</p>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {featuredMembers.map((member, i) => (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                key={member.id}
                className="flex-shrink-0 w-48 bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all text-center group"
              >
                <div className="relative mb-4 inline-block">
                  <img 
                    src={member.avatar} 
                    alt={member.name} 
                    className="w-20 h-20 rounded-3xl object-cover border-4 border-gray-50 group-hover:border-indigo-50 transition-colors"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-50">
                    <div className={`w-2.5 h-2.5 rounded-full ${member.role === 'Teacher' ? 'bg-indigo-500' : member.role === 'Student' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  </div>
                </div>
                <h4 className="text-sm font-bold text-gray-900 line-clamp-1 mb-1">{member.name}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{member.role}</p>
                <p className="text-[10px] text-indigo-600 font-medium mt-2">{member.department}</p>
              </motion.div>
            ))}
            {communityFilter === 'Student' && (
              <div className="flex-shrink-0 w-48 bg-gray-50 p-6 rounded-[32px] border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
                <p className="text-xl font-bold text-gray-400 font-display">+{stats.Student - featuredMembers.filter(m => m.role === 'Student').length}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">More Students</p>
                <p className="text-[9px] text-gray-400 mt-2 italic">Privacy Protected</p>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'GPA', value: MOCK_STUDENT.gpa, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Attendance', value: `${MOCK_STUDENT.attendance}%`, icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Assignments', value: pendingAssignments.length, icon: BookOpen, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Credits', value: '24/30', icon: CheckCircle2, color: 'text-violet-600', bg: 'bg-violet-50' },
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-2xl", stat.bg)}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t(stat.label.toLowerCase() as any)}</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 font-display">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-display">Study Activity</h3>
              <p className="text-sm text-gray-400">Hours spent on learning this year</p>
            </div>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-gray-50 border-none rounded-xl text-sm font-medium px-4 py-2 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {selectedYear === '2024' ? (
                <LineChart data={YEARLY_DATA[selectedYear]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#6366f1" 
                    strokeWidth={4}
                    dot={{ r: 6, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                    animationDuration={1500}
                  />
                </LineChart>
              ) : (
                <BarChart data={YEARLY_DATA[selectedYear]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar 
                    dataKey="hours" 
                    fill="#6366f1" 
                    radius={[6, 6, 0, 0]}
                    barSize={30}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Upcoming Tasks */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 font-display">{t('upcomingClasses')}</h3>
            <button 
              onClick={() => setIsRoadmapOpen(true)}
              className="text-indigo-600 text-sm font-bold hover:underline flex items-center gap-1"
            >
              View Roadmap <Sparkles size={14} />
            </button>
          </div>
          <div className="space-y-4 flex-1">
            {pendingAssignments.slice(0, 4).map((task) => {
              const course = COURSES.find(c => c.id === task.courseId);
              return (
                <div key={task.id} className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                  <div 
                    className="w-2 h-10 rounded-full" 
                    style={{ backgroundColor: course?.color }}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900 line-clamp-1">{task.title}</p>
                    <p className="text-xs text-gray-400">{course?.name} • Due {task.dueDate}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
                </div>
              );
            })}
          </div>
          <div className="mt-6 p-4 bg-indigo-600 rounded-2xl text-white">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle size={18} />
              <span className="text-sm font-bold">Pro Tip</span>
            </div>
            <p className="text-xs opacity-90 leading-relaxed">
              You have a Physics exam in 3 days. Start reviewing Chapter 4 today!
            </p>
          </div>
        </motion.div>
      </div>

      {/* Roadmap Modal */}
      {isRoadmapOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsRoadmapOpen(false)}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-indigo-50/50">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 font-display">Product Roadmap</h3>
                <p className="text-sm text-gray-500">Exciting new features coming soon!</p>
              </div>
              <button 
                onClick={() => setIsRoadmapOpen(false)}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <X size={24} className="text-gray-400" />
              </button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto space-y-6">
              {UPCOMING_FEATURES.map((feature, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={feature.title}
                  className="flex gap-6 p-6 rounded-3xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all group"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-white rounded-2xl border border-gray-100 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <feature.icon className="text-indigo-600" size={28} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-900">{feature.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-1 bg-white border border-gray-100 rounded-full text-indigo-600 uppercase tracking-wider">
                        {feature.date}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed mb-3">
                      {feature.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                      <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
                        {feature.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="p-8 bg-gray-50 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-400">
                Have a feature request? <button className="text-indigo-600 font-bold hover:underline">Let us know!</button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// Helper for class names since we defined it in Layout.tsx but might need it here
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
