import { User } from '../types';
import { AUTHORIZED_DOMAIN } from '../utils/validation';

export const MOCK_USER: User = {
  id: 'usr_hbplus_0918',
  email: `alex.morgan@${AUTHORIZED_DOMAIN}`,
  displayName: 'Alex Morgan',
  role: 'Admin',
  organization: 'HBPLUS Fitness & Health Corp.',
  domain: AUTHORIZED_DOMAIN,
  department: 'Identity & Access Management',
  lastLogin: 'Today at 09:42 AM',
  accountCreated: 'January 15, 2024',
};

export interface NavigationItem {
  id: string;
  label: string;
  iconName: string;
  badge?: string;
  active?: boolean;
}

export const MOCK_SIDEBAR_ITEMS: NavigationItem[] = [
  { id: 'dashboard', label: 'Overview', iconName: 'grid', active: true },
  { id: 'team', label: 'Organization Team', iconName: 'users', badge: '14' },
  { id: 'security', label: 'Security & Access', iconName: 'shield' },
  { id: 'audit', label: 'Audit Logs', iconName: 'file-text' },
  { id: 'settings', label: 'Preferences', iconName: 'settings' },
];

export const MOCK_ACCOUNT_DETAILS = [
  { label: 'Authorized Domain', value: `@${AUTHORIZED_DOMAIN}`, highlight: true },
  { label: 'Authentication Mode', value: 'Google Workspace (Phase 2 Preview)' },
  { label: 'Organization Tier', value: 'Enterprise SaaS' },
  { label: 'Multi-Factor Auth', value: 'Enforced via Google Identity' },
  { label: 'Session Type', value: 'Cross-Platform UI Demo' },
];
