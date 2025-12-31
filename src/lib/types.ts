export enum Role {
  TEAMMATE = 'TEAMMATE',
  LEAD = 'LEAD',
  SUPERVISOR = 'SUPERVISOR',
  HR = 'HR',
  ADMIN = 'ADMIN',
}

export enum CallOutReason {
  SICK = 'SICK',
  FAMILY_EMERGENCY = 'FAMILY_EMERGENCY',
  CAR_TROUBLE = 'CAR_TROUBLE',
  MEDICAL_APPOINTMENT = 'MEDICAL_APPOINTMENT',
  PERSONAL = 'PERSONAL',
  WEATHER = 'WEATHER',
  OTHER = 'OTHER',
}

export enum CallOutStatus {
  SUBMITTED = 'SUBMITTED',
  ACKNOWLEDGED = 'ACKNOWLEDGED',
  EXCUSED = 'EXCUSED',
  UNEXCUSED = 'UNEXCUSED',
  RECLASSIFIED = 'RECLASSIFIED',
}

export enum InfractionType {
  LATE_ARRIVAL = 'LATE_ARRIVAL',
  NO_CALL_NO_SHOW = 'NO_CALL_NO_SHOW',
  LEFT_EARLY = 'LEFT_EARLY',
  IMPROPER_CALLOFF = 'IMPROPER_CALLOFF',
  UNPROFESSIONAL_BEHAVIOR = 'UNPROFESSIONAL_BEHAVIOR',
  CELL_PHONE_USE = 'CELL_PHONE_USE',
  APPEARANCE_ISSUE = 'APPEARANCE_ISSUE',
  INSUBORDINATION = 'INSUBORDINATION',
  WALK_OFF = 'WALK_OFF',
  OTHER = 'OTHER',
}

export enum InfractionStatus {
  PENDING = 'PENDING',
  CAF_CREATED = 'CAF_CREATED',
  RESOLVED = 'RESOLVED',
  DISMISSED = 'DISMISSED',
}

export enum CAFSubject {
  ATTENDANCE_NO_CALL_NO_SHOW = 'ATTENDANCE_NO_CALL_NO_SHOW',
  ATTENDANCE_LATE_ARRIVAL = 'ATTENDANCE_LATE_ARRIVAL',
  ATTENDANCE_LEAVING_EARLY = 'ATTENDANCE_LEAVING_EARLY',
  ATTENDANCE_IMPROPER_CALLOFF = 'ATTENDANCE_IMPROPER_CALLOFF',
  UNPROFESSIONAL_BEHAVIOR = 'UNPROFESSIONAL_BEHAVIOR',
  CELL_PHONE_DEVICES = 'CELL_PHONE_DEVICES',
  APPEARANCE_GROOMING = 'APPEARANCE_GROOMING',
  OTHER = 'OTHER',
}

export enum CAFStatus {
  DRAFT = 'DRAFT',
  PENDING_SUPERVISOR_SIG = 'PENDING_SUPERVISOR_SIG',
  PENDING_ASSOCIATE_SIG = 'PENDING_ASSOCIATE_SIG',
  COMPLETED = 'COMPLETED',
  PENDING_WITNESS = 'PENDING_WITNESS',
  REFUSED = 'REFUSED',
}

export enum RecognitionCategory {
  QUALITY_EXCELLENCE = 'Quality Excellence',
  CUSTOMER_STORE_RELATIONS = 'Customer/Store Relations',
  TEAMWORK_COLLABORATION = 'Teamwork & Collaboration',
  ATTENDANCE_RELIABILITY = 'Attendance & Reliability',
  PROBLEM_SOLVING = 'Problem Solving',
  SAFETY_COMPLIANCE = 'Safety & Compliance',
  LEADERSHIP_INITIATIVE = 'Leadership & Initiative',
  TRAINING_MENTORING = 'Training & Mentoring',
  EFFICIENCY_PRODUCTIVITY = 'Efficiency & Productivity',
  OTHER = 'Other',
}

export enum RecognitionTier {
  VERBAL = 'Verbal Recognition',
  WRITTEN = 'Written Recognition',
  AWARD_NOMINATION = 'Award Nomination',
  PERFORMANCE_BONUS = 'Performance Bonus',
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  supervisorId?: string;
  program?: string;
  location?: string;
  hireDate?: Date;
  isActive: boolean;
  avatarUrl: string;
}

export interface CallOut {
  id: string;
  employeeId: string;
  employeeName: string;
  shiftDate: Date;
  reason: CallOutReason;
  details: string;
  status: CallOutStatus;
  submittedAt: Date;
  acknowledgedById?: string;
  acknowledgedAt?: Date;
}

export interface Infraction {
  id: string;
  employeeId: string;
  employeeName: string;
  reportedById: string;
  reportedByName: string;
  type: InfractionType;
  occurredAt: Date;
  location: string;
  details: string;
  status: InfractionStatus;
  cafId?: string;
  reportedAt: Date;
}

export interface CorrectiveAction {
  id: string;
  employeeId: string;
  employeeName: string;
  discussionDate: Date;
  supervisorId: string;
  supervisorName: string;
  location: string;
  subject: CAFSubject;
  specificDetails: string;
  requiredImprovement: string;
  policyExpectations: string;
  associateComments?: string;
  status: CAFStatus;
  supervisorSignedAt?: Date;
  associateSignedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Recognition {
  id: string;
  employeeId: string;
  employeeName: string;
  submittedById: string;
  submittedByName: string;
  recognitionDate: Date;
  location: string;
  category: RecognitionCategory;
  description: string;
  impactStatement?: string;
  tier: RecognitionTier;
  pending: boolean;
  supervisorApprovedAt?: Date;
  createdAt: Date;
}
