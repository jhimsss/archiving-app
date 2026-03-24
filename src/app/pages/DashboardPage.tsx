import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Layout } from '../components/Layout';
import { StatCard } from '../components/StatCard';
import { 
  FolderOpen, 
  FileText, 
  BarChart3, 
  Clock,
  TrendingUp,
  Users,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  mockPrograms, 
  mockAreas, 
  mockDocuments, 
  mockComplianceScores,
  mockSchedules
} from '../data/mockData';

export function DashboardPage() {
  const { user } = useAuth();

  // Calculate statistics
  const totalPrograms = mockPrograms.length;
  const totalAreas = mockAreas.length;
  const pendingDocs = mockDocuments.filter(d => d.status === 'pending').length;
  const avgCompliance = Math.round(
    mockPrograms.reduce((acc, p) => acc + p.complianceScore, 0) / mockPrograms.length
  );

  // Compliance data for charts
  const complianceByArea = mockAreas.slice(0, 5).map(area => {
    const scores = mockComplianceScores.filter(cs => cs.areaId === area.id);
    const avgScore = scores.length > 0
      ? Math.round(scores.reduce((acc, s) => acc + s.score, 0) / scores.length)
      : 0;
    return {
      name: area.code,
      score: avgScore,
    };
  });

  const submissionTrend = [
    { month: 'Oct', submissions: 45 },
    { month: 'Nov', submissions: 52 },
    { month: 'Dec', submissions: 48 },
    { month: 'Jan', submissions: 61 },
    { month: 'Feb', submissions: 55 },
    { month: 'Mar', submissions: 68 },
  ];

  const documentStatus = [
    { name: 'Approved', value: mockDocuments.filter(d => d.status === 'approved').length, color: '#10b981' },
    { name: 'Pending', value: mockDocuments.filter(d => d.status === 'pending').length, color: '#f59e0b' },
    { name: 'Revision', value: mockDocuments.filter(d => d.status === 'revision-needed').length, color: '#ef4444' },
  ];

  const upcomingDeadlines = mockSchedules
    .filter(s => s.status !== 'completed')
    .slice(0, 3);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600 mt-1">
            {user?.role === 'dean' && 'Manage accreditation across all programs'}
            {user?.role === 'program-chair' && 'Monitor your program\'s compliance status'}
            {user?.role === 'faculty' && 'Track your document submissions and assignments'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {user?.role === 'dean' && (
            <>
              <StatCard
                title="Total Programs"
                value={totalPrograms}
                icon={FolderOpen}
                color="blue"
                trend={{ value: 8, isPositive: true }}
              />
              <StatCard
                title="Accreditation Areas"
                value={totalAreas}
                icon={FileText}
                color="purple"
              />
              <StatCard
                title="Avg. Compliance"
                value={`${avgCompliance}%`}
                icon={BarChart3}
                color="green"
                trend={{ value: 5, isPositive: true }}
              />
              <StatCard
                title="Pending Reviews"
                value={pendingDocs}
                icon={Clock}
                color="yellow"
              />
            </>
          )}

          {user?.role === 'program-chair' && (
            <>
              <StatCard
                title="Program Compliance"
                value="85%"
                icon={TrendingUp}
                color="green"
                trend={{ value: 3, isPositive: true }}
              />
              <StatCard
                title="Total Documents"
                value={mockDocuments.filter(d => d.programId === 'prog-1').length}
                icon={FileText}
                color="blue"
              />
              <StatCard
                title="Pending Submissions"
                value={mockDocuments.filter(d => d.programId === 'prog-1' && d.status === 'pending').length}
                icon={Clock}
                color="yellow"
              />
              <StatCard
                title="Faculty Members"
                value={12}
                icon={Users}
                color="purple"
              />
            </>
          )}

          {user?.role === 'faculty' && (
            <>
              <StatCard
                title="Assigned Areas"
                value={mockAreas.filter(a => a.assignedTo?.includes(user.id)).length}
                icon={FolderOpen}
                color="blue"
              />
              <StatCard
                title="My Documents"
                value={mockDocuments.filter(d => d.uploadedBy === user.id).length}
                icon={FileText}
                color="purple"
              />
              <StatCard
                title="Approved"
                value={mockDocuments.filter(d => d.uploadedBy === user.id && d.status === 'approved').length}
                icon={CheckCircle}
                color="green"
              />
              <StatCard
                title="Pending/Revision"
                value={mockDocuments.filter(d => d.uploadedBy === user.id && d.status !== 'approved').length}
                icon={AlertCircle}
                color="yellow"
              />
            </>
          )}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Compliance by Area Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Compliance Score by Area</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={complianceByArea}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="score" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Submission Trends */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Submission Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={submissionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="submissions" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  dot={{ fill: '#2563eb', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Document Status Distribution */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Document Status</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={documentStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {documentStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {documentStatus.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity / Upcoming Deadlines */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Upcoming Deadlines</h3>
            <div className="space-y-3">
              {upcomingDeadlines.map((schedule) => {
                const area = mockAreas.find(a => a.id === schedule.areaId);
                const program = mockPrograms.find(p => p.id === schedule.programId);
                const daysUntil = Math.ceil(
                  (schedule.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                );
                
                return (
                  <div key={schedule.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-lg ${
                      schedule.status === 'overdue' ? 'bg-red-100' : 
                      schedule.status === 'due' ? 'bg-yellow-100' : 'bg-blue-100'
                    }`}>
                      <Clock className={`w-5 h-5 ${
                        schedule.status === 'overdue' ? 'text-red-600' : 
                        schedule.status === 'due' ? 'text-yellow-600' : 'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{area?.name}</p>
                      <p className="text-sm text-gray-600">{program?.code} - {program?.name}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${
                        schedule.status === 'overdue' ? 'text-red-600' : 
                        schedule.status === 'due' ? 'text-yellow-600' : 'text-blue-600'
                      }`}>
                        {schedule.status === 'overdue' 
                          ? `${Math.abs(daysUntil)} days overdue`
                          : `${daysUntil} days left`
                        }
                      </p>
                      <p className="text-xs text-gray-500">
                        {schedule.deadline.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                );
              })}
              {upcomingDeadlines.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                  <p>All deadlines met! Great work!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        {user?.role === 'dean' && (
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Users className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-medium text-gray-900 text-sm">Manage Users</p>
              </button>
              <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-medium text-gray-900 text-sm">Review Documents</p>
              </button>
              <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <BarChart3 className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-medium text-gray-900 text-sm">Export Reports</p>
              </button>
              <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Clock className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-medium text-gray-900 text-sm">Set Deadlines</p>
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
