// Type definitions for the Accreditation System

export type UserRole = 'dean' | 'program-chair' | 'faculty';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  program?: string;
}

export interface Program {
  id: string;
  name: string;
  code: string;
  chairId: string;
  complianceScore: number;
}

export interface AccreditationArea {
  id: string;
  name: string;
  code: string;
  description: string;
  assignedTo?: string[];
}

export interface Document {
  id: string;
  title: string;
  areaId: string;
  programId: string;
  uploadedBy: string;
  uploadedAt: Date;
  status: 'pending' | 'approved' | 'rejected' | 'revision-needed';
  academicYear: string;
  fileType: string;
  size: number;
  currentVersion: number;
}

export interface DocumentVersion {
  id: string;
  documentId: string;
  version: number;
  uploadedBy: string;
  uploadedAt: Date;
  changes: string;
  fileUrl: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: Date;
}

export interface ComplianceScore {
  areaId: string;
  programId: string;
  score: number;
  lastUpdated: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: Date;
  details: string;
}

export interface SubmissionSchedule {
  id: string;
  areaId: string;
  programId: string;
  deadline: Date;
  status: 'upcoming' | 'due' | 'overdue' | 'completed';
}
