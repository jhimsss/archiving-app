import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Search, Filter, Clock, FileText, CheckCircle, XCircle, Edit } from 'lucide-react';
import { mockAuditLogs, mockUsers } from '../data/mockData';

export function AuditPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAction, setSelectedAction] = useState('all');

  const filteredLogs = mockAuditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = selectedAction === 'all' || log.action.toLowerCase().includes(selectedAction.toLowerCase());
    return matchesSearch && matchesAction;
  });

  const actionIcons = {
    'Approved Document': CheckCircle,
    'Uploaded Document': FileText,
    'Requested Revision': Edit,
    'Rejected Document': XCircle,
  };

  const actionColors = {
    'Approved Document': 'text-green-600 bg-green-50',
    'Uploaded Document': 'text-blue-600 bg-blue-50',
    'Requested Revision': 'text-yellow-600 bg-yellow-50',
    'Rejected Document': 'text-red-600 bg-red-50',
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Audit Logs</h1>
          <p className="text-gray-600 mt-1">
            Track all system activities and changes
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search audit logs..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="all">All Actions</option>
              <option value="approved">Approved</option>
              <option value="uploaded">Uploaded</option>
              <option value="revision">Revision</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-6">Activity Timeline</h2>
          
          <div className="space-y-6">
            {filteredLogs.map((log, index) => {
              const user = mockUsers.find(u => u.id === log.userId);
              const Icon = actionIcons[log.action as keyof typeof actionIcons] || Clock;
              const colorClass = actionColors[log.action as keyof typeof actionColors] || 'text-gray-600 bg-gray-50';
              
              return (
                <div key={log.id} className="flex gap-4">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {index < filteredLogs.length - 1 && (
                      <div className="flex-1 w-0.5 bg-gray-200 min-h-[40px] my-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{log.action}</p>
                          <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                        </div>
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                          {log.timestamp.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-blue-600">
                            {user?.name?.charAt(0)}
                          </span>
                        </div>
                        <span>{user?.name}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-xs capitalize">{user?.role?.replace('-', ' ')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">No logs found</h3>
              <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Actions</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">
                  {mockAuditLogs.length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">
                  {mockAuditLogs.filter(l => l.action.includes('Approved')).length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Uploaded</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">
                  {mockAuditLogs.filter(l => l.action.includes('Uploaded')).length}
                </p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Revisions</p>
                <p className="text-xl font-semibold text-gray-900 mt-1">
                  {mockAuditLogs.filter(l => l.action.includes('Revision')).length}
                </p>
              </div>
              <Edit className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
