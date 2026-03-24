import React from 'react';
import { Layout } from '../components/Layout';
import { Download, FileText, Calendar, TrendingUp } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from 'recharts';
import { mockComplianceScores, mockAreas, mockPrograms } from '../data/mockData';

export function ReportsPage() {
  // Prepare compliance data
  const complianceData = mockAreas.slice(0, 8).map(area => {
    const scores = mockComplianceScores.filter(cs => cs.areaId === area.id);
    const avgScore = scores.length > 0
      ? Math.round(scores.reduce((acc, s) => acc + s.score, 0) / scores.length)
      : 0;
    return {
      area: area.code,
      score: avgScore,
      fullMark: 100,
    };
  });

  const programComparison = mockPrograms.map(program => ({
    name: program.code,
    compliance: program.complianceScore,
  }));

  const reportTypes = [
    {
      title: 'Compliance Summary Report',
      description: 'Overall compliance scores across all areas and programs',
      icon: BarChart,
      color: 'blue',
    },
    {
      title: 'Program Performance Report',
      description: 'Detailed analysis of individual program performance',
      icon: TrendingUp,
      color: 'green',
    },
    {
      title: 'Document Status Report',
      description: 'Current status of all submitted documents',
      icon: FileText,
      color: 'purple',
    },
    {
      title: 'Timeline Report',
      description: 'Submission trends and deadline compliance',
      icon: Calendar,
      color: 'yellow',
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">
            Comprehensive reports and data visualization
          </p>
        </div>

        {/* Quick Export Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportTypes.map((report, index) => {
            const Icon = report.icon;
            const colorClasses = {
              blue: 'bg-blue-50 text-blue-600',
              green: 'bg-green-50 text-green-600',
              purple: 'bg-purple-50 text-purple-600',
              yellow: 'bg-yellow-50 text-yellow-600',
            };
            
            return (
              <div key={index} className="bg-white rounded-xl p-4 border border-gray-200">
                <div className={`w-10 h-10 rounded-lg ${colorClasses[report.color as keyof typeof colorClasses]} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{report.title}</h3>
                <p className="text-xs text-gray-600 mb-3">{report.description}</p>
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors">
                  <Download className="w-4 h-4" />
                  Export PDF
                </button>
              </div>
            );
          })}
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart - Area Compliance */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Compliance by Area</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="area" stroke="#6b7280" />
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

          {/* Radar Chart - Overall Performance */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Area Performance Radar</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Export
              </button>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={complianceData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="area" stroke="#6b7280" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
                <Radar 
                  name="Compliance Score" 
                  dataKey="score" 
                  stroke="#2563eb" 
                  fill="#2563eb" 
                  fillOpacity={0.6} 
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Program Comparison */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Program Compliance Comparison</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={programComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" domain={[0, 100]} stroke="#6b7280" />
              <YAxis type="category" dataKey="name" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="compliance" fill="#10b981" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm text-gray-600 mb-2">Overall Compliance Rate</h3>
            <p className="text-3xl font-semibold text-gray-900 mb-1">
              {Math.round(mockPrograms.reduce((acc, p) => acc + p.complianceScore, 0) / mockPrograms.length)}%
            </p>
            <p className="text-xs text-green-600">↑ 5% from last quarter</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm text-gray-600 mb-2">Areas Above Target (80%)</h3>
            <p className="text-3xl font-semibold text-gray-900 mb-1">
              {complianceData.filter(d => d.score >= 80).length} / {complianceData.length}
            </p>
            <p className="text-xs text-blue-600">Target compliance achieved</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm text-gray-600 mb-2">Areas Needing Attention</h3>
            <p className="text-3xl font-semibold text-gray-900 mb-1">
              {complianceData.filter(d => d.score < 75).length}
            </p>
            <p className="text-xs text-yellow-600">Below 75% threshold</p>
          </div>
        </div>

        {/* Detailed Area Breakdown */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-4">Detailed Area Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Area</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Code</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Compliance</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {complianceData.map((item, index) => {
                  const area = mockAreas.find(a => a.code === item.area);
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{area?.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.area}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[120px]">
                            <div 
                              className={`h-2 rounded-full ${
                                item.score >= 80 ? 'bg-green-500' : 
                                item.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${item.score}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{item.score}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                          item.score >= 80 ? 'bg-green-100 text-green-700' :
                          item.score >= 60 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.score >= 80 ? 'On Track' : item.score >= 60 ? 'Needs Work' : 'Critical'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
