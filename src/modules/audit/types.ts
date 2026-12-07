export interface AuditLogItem {
  id: string;
  actor_email: string;
  action: string;
  entity: string;
  summary: string;
  created_at: string;
}
