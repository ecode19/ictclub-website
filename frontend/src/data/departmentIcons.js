import { Code2, ShieldCheck, Network, Palette, FolderKanban } from 'lucide-react'

// Which Lucide icon goes with which department (names as the API returns them).
// A department that isn't listed here gets the folder icon.
const departmentIcons = {
  Programming: Code2,
  'Cyber Security': ShieldCheck,
  Networking: Network,
  'Graphics Designing': Palette,
}

export function iconForDepartment(name) {
  return departmentIcons[name] || FolderKanban
}
