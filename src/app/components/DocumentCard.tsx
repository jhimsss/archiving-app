import React from 'react';
import { FileText, Download, Eye, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import type { Document } from '../types';
import { mockAreas, mockPrograms, mockUsers } from '../data/mockData';

interface DocumentCardProps {
  document: Document;
  onView?: (doc: Document) => void;
}

export function DocumentCard({ document, onView }: DocumentCardProps) {
  const area = mockAreas.find(a => a.id === document.areaId);
  const program = mockPrograms.find(p => p.id === document.programId);
  const uploader = mockUsers.find(u => u.id === document.uploadedBy);

  const statusConfig = {
    pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50', label: 'Pending Review' },
    approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', label: 'Approved' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', label: 'Rejected' },
    'revision-needed': { icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-50', label: 'Needs Revision' },
  };

  const status = statusConfig[document.status];
  const StatusIcon = status.icon;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-50 rounded-lg">
          <FileText className="w-5 h-5 text-blue-600" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 mb-1 truncate">{document.title}</h3>
          
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
              {area?.code}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-700">
              {program?.code}
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${status.bg} ${status.color}`}>
              <StatusIcon className="w-3 h-3" />
              {status.label}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>v{document.currentVersion}</span>
            <span>•</span>
            <span>{document.fileType}</span>
            <span>•</span>
            <span>{document.size} MB</span>
            <span>•</span>
            <span>{uploader?.name}</span>
          </div>

          <p className="text-xs text-gray-400 mt-1">
            Uploaded {document.uploadedAt.toLocaleDateString()}
          </p>
        </div>

        <div className="flex gap-1">
          <button
            onClick={() => onView?.(document)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
            title="View"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
