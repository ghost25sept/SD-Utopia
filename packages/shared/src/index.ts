export type UserRole = 'ADMIN' | 'PRINCIPAL' | 'TEACHER' | 'STUDENT' | 'PARENT';

export type ApiHealth = {
  status: 'ok';
  service: string;
  environment: string;
  timestamp: string;
};
