import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  Filter,
  Download
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

const data = [
  { name: 'Jan', students: 400, courses: 24, revenue: 2400 },
  { name: 'Feb', students: 300, courses: 13, revenue: 2210 },
  { name: 'Mar', students: 200, courses: 98, revenue: 2290 },
  { name: 'Apr', students: 278, courses: 39, revenue: 2000 },
  { name: 'May', students: 189, courses: 48, revenue: 2181 },
  { name: 'Jun', students: 239, courses: 38, revenue: 2500 },
  { name: 'Jul', students: 349, courses: 43, revenue: 3100 },
];

const dailyData = [
  { day: 'Mon', revenue: 450, signals: 12 },
  { day: 'Tue', revenue: 620, signals: 18 },
  { day: 'Wed', revenue: 580, signals: 15 },
  { day: 'Thu', revenue: 890, signals: 24 },
  { day: 'Fri', revenue: 1100, signals: 31 },
  { day: 'Sat', revenue: 950, signals: 28 },
  { day: 'Sun', revenue: 740, signals: 20 },
];

const COLORS = ['#4f46e5', '#6366f1', '#3b82f6', '#2563eb', '#1d4ed8', '#60a5fa'];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ courses: 0, students: 0, revenue: 15400 });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('Last 7 Days');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [coursesRes, studentsRes] = await Promise.all([
          api.get('/courses'),
          api.get('/students')
        ]);
        setStats({
          courses: coursesRes.data.count || 0,
          students: studentsRes.data.count || 0,
          revenue: 15400 // Mock revenue
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching admin stats', error);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handleDownload = (chartData, filename) => {
    try {
      if (!chartData || !chartData.length) return;
      
      // Generate CSV content
      const headers = Object.keys(chartData[0]).join(',');
      const rows = chartData.map(row => Object.values(row).map(v => 
        typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : v
      ).join(','));
      const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows.join("\n");
      
      // Create download link
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed', error);
      alert('Could not download data. Please try again.');
    }
  };

  const statCards = [
    { 
      title: 'Total Students', 
      value: stats.students, 
      change: '+12.5%', 
      isUp: true, 
      icon: <Users className="text-blue-600" />, 
      color: 'bg-blue-100 dark:bg-blue-900/30' 
    },
    { 
      title: 'Total Courses', 
      value: stats.courses, 
      change: '+3', 
      isUp: true, 
      icon: <BookOpen className="text-purple-600" />, 
      color: 'bg-purple-100 dark:bg-purple-900/30' 
    },
    { 
      title: 'Revenue', 
      value: stats?.revenue ? `$${stats.revenue.toLocaleString()}` : '$0', 
      change: '+8.2%', 
      isUp: true, 
      icon: <DollarSign className="text-emerald-600" />, 
      color: 'bg-emerald-100 dark:bg-emerald-900/30' 
    },
    { 
      title: 'Course Completion', 
      value: '78%', 
      change: '-2.4%', 
      isUp: false, 
      icon: <TrendingUp className="text-orange-600" />, 
      color: 'bg-orange-100 dark:bg-orange-900/30' 
    },
  ];

  const recentActivites = [
    { id: 1, user: 'Rahul Kumar', action: 'enrolled in', target: 'Full Stack Web Dev', time: '2 mins ago' },
    { id: 2, user: 'Admin', action: 'added a new lesson to', target: 'UI/UX Design Masterclass', time: '1 hour ago' },
    { id: 3, user: 'Sonia Sharma', action: 'completed', target: 'Digital Marketing 101', time: '3 hours ago' },
    { id: 4, user: 'Arjun Das', action: 'purchased', target: 'Python for Data Science', time: '5 hours ago' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main">Dashboard Overview</h1>
          <p className="text-text-muted dark:text-gray-400 mt-1 font-medium">
            Track your platform's growth and performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/admin/courses')}
            className="btn-outline text-sm shadow-sm flex items-center gap-2"
          >
            <Filter size={18} />
            Filter Courses
          </button>
          <button 
            onClick={() => navigate('/admin/courses')}
            className="btn-primary text-sm shadow-md active:scale-95 flex items-center gap-2"
          >
            <Plus size={18} />
            New Course
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-base p-6 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-2xl ${card.color}`}>
                {card.icon}
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${card.isUp ? 'text-emerald-500' : 'text-red-500'}`}>
                {card.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {card.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-text-muted text-sm font-medium">{card.title}</p>
              <h3 className="text-2xl font-bold mt-1">
                {loading ? '...' : card.value}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Growth Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-base p-6 border border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-text-main">Student Growth</h3>
              <p className="text-xs text-text-muted mt-1">Monthly enrollment trends</p>
            </div>
            <button 
              onClick={() => handleDownload(data, 'student_growth')}
              className="p-2 hover:bg-primary/10 rounded-lg transition-colors group"
              title="Download Data"
            >
              <Download size={18} className="text-text-muted group-hover:text-primary transition-colors" />
            </button>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  vertical={false} 
                  stroke={isDarkMode ? '#374151' : '#e5e7eb'}
                  opacity={0.5}
                />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }} 
                  width={40}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                  }}
                  labelStyle={{ color: isDarkMode ? '#f3f4f6' : '#111827' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="students" 
                  stroke="#4f46e5" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorStudents)"
                  isAnimationActive={true}
                  animationDuration={1000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="card-base p-6 border border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-text-main">Revenue Pulse</h3>
              <p className="text-xs text-text-muted mt-1">Income performance metrics</p>
            </div>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-bg-alt dark:bg-gray-800 text-sm text-white outline-none border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 hover:border-primary/50 transition-colors cursor-pointer"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  vertical={false} 
                  stroke={isDarkMode ? '#374151' : '#e5e7eb'}
                  opacity={0.5}
                />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 10 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 10 }} 
                  width={25}
                />
                <Tooltip 
                  cursor={{ 
                    fill: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
                    strokeWidth: 0
                  }}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backgroundColor: isDarkMode ? '#000000' : '#ffffff',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                  }}
                  labelStyle={{ color: isDarkMode ? '#f3f4f6' : '#111827' }}
                />
                <Bar 
                  dataKey="revenue" 
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={true}
                  animationDuration={1000}
                >
                  {dailyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8">
             <div className="flex items-center justify-between mb-4 px-2">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Daily Signal Performance</h4>
                <div className="h-0.5 flex-1 mx-4 bg-gray-100 dark:bg-gray-800 rounded-full opacity-50" />
             </div>
             <div className="grid grid-cols-7 gap-2">
                {dailyData.map((item) => (
                  <div key={item.day} className="flex flex-col items-center justify-center p-2 rounded-2xl bg-bg-alt/30 border border-gray-100/50 dark:border-gray-800/50 hover:bg-primary/5 transition-colors group">
                    <span className="text-[9px] font-bold text-text-muted uppercase mb-1">{item.day}</span>
                    <span className="text-sm font-black text-text-main group-hover:text-primary transition-colors">{item.signals}</span>
                    <div className="mt-1 w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all" />
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </div>

      {/* Activity and Courses */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card-base p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Activities</h3>
            <button 
              onClick={() => navigate('/admin/users')}
              className="text-sm font-medium text-primary hover:text-blue-600 transition-colors hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-6">
            {recentActivites.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-bg-alt flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-bold">{activity.user}</span> {activity.action} <span className="font-semibold text-primary">{activity.target}</span>
                  </p>
                  <p className="text-xs text-text-muted mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-base p-6">
          <h3 className="text-lg font-bold mb-6">Course Performance</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Web Development</span>
                <span className="text-primary">85%</span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>AI & Ethics</span>
                <span className="text-secondary">64%</span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[64%] shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Mobile App Design</span>
                <span>92%</span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%]" />
              </div>
            </div>
          </div>
          
          <div className="mt-10 p-4 bg-primary/5 rounded-2xl border border-primary/10">
            <h4 className="text-sm font-bold text-primary">Pro Tip!</h4>
            <p className="text-xs text-text-muted mt-1">Your 'Web Development' course segment has seen a 20% spike in retention this week.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
