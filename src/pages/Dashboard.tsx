import React, { useState,useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend, BarChart, Bar } from 'recharts';
import Card from '../components/UI/Card';
import { FileText, BarChart3, AlertTriangle } from 'lucide-react';
import Breadcrumb from '../components/UI/Breadcrumb';
// Removed API usage; using static data for dashboard and charts

const Dashboard: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  });
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [recentActivity, setRecentActivity] = useState<any>(null);

  useEffect(() => {
    // Populate static data whenever month changes
    fetchDashboardData();
    recentactivity();
    monthly_upload_reports();
  }, [selectedMonth]);

  const recentactivity = () => {
    // Static recent activity records - showing only 3 records
    const now = new Date();
    const recent = Array.from({ length: 3 }).map((_, idx) => ({
      session_id: `SESSION-${(1000 + idx).toString()}`,
      inserted_on: new Date(now.getTime() - idx * 3600 * 1000).toISOString(),
      escalation_status: idx % 5 === 0 ? 'yes' : 'no',
      status: idx % 3 === 0 ? 'processing' : 'completed'
    }));
    setRecentActivity({ recent_activity: recent });
  }


  const [monthlyChartData, setMonthlyChartData] = useState<any>(null);

  const monthly_upload_reports = () => {
    // Static monthly upload counts (last 12 days)
    const today = new Date();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthly_chart = Array.from({ length: 12 }).map((_, idx) => {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (11 - idx));
      const count = Math.max(0, Math.round(5 + 5 * Math.sin(idx / 2) + (idx % 4)));
      return {
        date: d.toISOString(),
        count,
        formattedDate: `${monthNames[d.getMonth()]}${d.getDate()}`
      };
    });
    setMonthlyChartData({ monthly_chart });
  }

  const fetchDashboardData = () => {
    // Static dashboard KPIs
    const total_documents = 1240;
    const success_count = 1087;
    const escalation_count = total_documents - success_count;
    setDashboardData({ total_documents, success_count, escalation_count });
  };

    const stats = [
    {
      title: 'Total Documents Processed',
      value: dashboardData?.total_documents?.toString() || '0',
      icon: FileText,
      color: 'text-[#0C4B43]'
    },
    
    {
      title: 'Success Rate',
      value: dashboardData?.success_count?.toString() || '0',
      icon: BarChart3,
      color: 'text-[#0C4B43]'
    },
    {
      title: 'Escalation Rate',
      value: dashboardData?.escalation_count?.toString() || '0',
      icon: AlertTriangle,
      color: 'text-[#0C4B43]'
    },
  
   
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Home', href: '/dashboard' }, { label: 'Dashboard' }]} />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <div className="mt-4 sm:mt-0">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => {
              console.log('Selected Month:', e.target.value);
              setSelectedMonth(e.target.value);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>  
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 bg-white shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
               
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                stat.title === 'Documents Processed' ? 'bg-[#0C4B43]' :
                stat.title === 'Success Rate' ? 'bg-[#0C4B43]' :
                'bg-[#0C4B43]' 
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.title === 'Documents Processed' ? 'text-white' :
                  stat.title === 'Success Rate' ? 'text-white' :
                  'text-white'
                }`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <Card className="p-6 h-[30vh] bg-white shadow-sm border border-gray-200"> 
 <h3 className="text-lg font-semibold text-gray-800 mb-4">Success vs Escalation Rate</h3>
 <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Success Rate', value: dashboardData?.success_count || 0, color: '#0c4a42' },
                  { name: 'Escalation Rate', value: dashboardData?.escalation_count || 0, color: '#f59e0b' }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                <Cell fill="#0C4B43" />
                <Cell fill="#4e6b62" />
              </Pie>
              <Tooltip 
                formatter={(value, name) => {
                  const total = (dashboardData?.success_count || 0) + (dashboardData?.escalation_count || 0);
                  const percentage = total > 0 ? ((value as number / total) * 100).toFixed(0) : 0;
                  return [`${percentage}%`, name];
                }}
              />
              <Legend 
                verticalAlign="middle" 
                align="right"
                layout="vertical"
                formatter={(value, entry) => {
                  const data = entry.payload;
                  const total = (dashboardData?.success_count || 0) + (dashboardData?.escalation_count || 0);
                  const percentage = total > 0 && data ? ((data.value / total) * 100).toFixed(0) : 0;
                  return `${value} ${percentage}%`;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
           </Card>
        
        {/* Total Alerts & Resolved Fields Bar Chart */}
        <Card className="p-6 h-[30vh] bg-white shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Alerts & Resolved Fields Overview</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={[
              { 
                name: 'Alerts Sent',
                fullName: 'Total Alerts Sent',
                value: 142,
                color: '#b7c9c7'
              },
              { 
                name: 'Resolved Fields',
                fullName: 'Total Resolved Fields',
                value: 385,
                color: '#4e6b62'
              }
            ]} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                interval={0}
                height={50}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                formatter={(value, name, props) => {
                  const fullName = props.payload?.fullName || name;
                  const unit = fullName === 'Total Alerts Sent' ? 'alerts' : 'fields';
                  return [`${value} ${unit}`, fullName];
                }}
                labelFormatter={(label, payload) => {
                  if (payload && payload[0] && payload[0].payload) {
                    return payload[0].payload.fullName;
                  }
                  return label;
                }}
               
                contentStyle={{ 
                  backgroundColor: '#f9fafb', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar 
                dataKey="value" 
                radius={[4, 4, 0, 0]}
              > <Cell fill="#49645b" />
                <Cell fill="#b7c9c7" />
               
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Activity Files */}
        <Card className="p-6 h-[30vh] bg-white shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity Files</h3>
          <div className="space-y-4 overflow-y-auto h-[20vh]">
            {recentActivity?.recent_activity?.map((activity: any) => (
              <div key={activity.session_id} className="flex items-center justify-between p-1 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#0C4B43] rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{activity.session_id}</p>
                    <p className="text-xs text-gray-500">Session • {new Date(activity.inserted_on).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.escalation_status === 'yes' ? 'bg-red-100 text-red-800' :
                    activity.escalation_status === 'no' ? 'bg-green-100 text-[#0C4B43]' :
                    activity.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {activity.escalation_status === 'yes' ? 'Escalated' : 
                     activity.escalation_status === 'no' ? 'Completed' :
                     activity.status === 'processing' ? 'Processing' : 'Unknown'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Document Types Distribution */}

        {/* Monthly Processing Accuracy Trend */}
        <Card className="p-6 lg:col-span-3 bg-white shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Upload Reports</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyChartData?.monthly_chart || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="formattedDate" 
                tick={{ fontSize: 12 }}
                interval={1}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Area type="monotone" dataKey="count" stroke="#0c4a42" fill="#0c4a42" fillOpacity={0.3} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;