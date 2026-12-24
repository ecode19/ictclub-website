import {
  BadgeCheck,
  Building2,
  CalendarDays,
  FileText,
  FolderKanban,
  Image,
  LayoutDashboard,
  MessageSquare,
  Printer,
  ShieldCheck,
  UserCog,
  UserPlus,
  Users,
  UsersRound,
  Wallet,
} from 'lucide-react'

// The admin sidebar menu, in groups.
// path    = the React page (frontend/src/App.jsx)
// How it works: docs/changes/014-react-admin-sidebar.md
export const adminMenu = [
  {
    title: 'Overview',
    links: [
      { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    ],
  },
  {
    title: 'Members',
    links: [
      { label: 'Member list', path: '/admin/members', icon: Users },
      { label: 'New member', path: '/admin/members/new', icon: UserPlus },
      { label: 'Department admins', path: '/admin/department-admins', icon: UserCog },
      { label: 'Roles', path: '/admin/roles', icon: ShieldCheck },
      { label: 'Verify numbers', path: '/admin/registration-numbers', icon: BadgeCheck },
    ],
  },
  {
    title: 'Club',
    links: [
      { label: 'Events', path: '/admin/events', icon: CalendarDays },
      { label: 'Projects', path: '/admin/projects', icon: FolderKanban },
      { label: 'Departments', path: '/admin/departments', icon: Building2 },
      { label: 'Resources', path: '/admin/resources', icon: FileText },
      { label: 'Messages', path: '/admin/messages', icon: MessageSquare },
      { label: 'Finance', path: '/admin/finance', icon: Wallet },
    ],
  },
  {
    title: 'Website',
    links: [
      { label: 'Team members', path: '/admin/team', icon: UsersRound },
      { label: 'Website settings', path: '/admin/settings', icon: Image },
      { label: 'Print documents', path: '/admin/print', icon: Printer },
    ],
  },
]
