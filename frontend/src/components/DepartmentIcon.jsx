import { createElement } from 'react'
import { iconForDepartment } from '../data/departmentIcons'

// Shows the right icon for a department: <DepartmentIcon name="Programming" size={20} />
function DepartmentIcon({ name, ...iconProps }) {
  return createElement(iconForDepartment(name), iconProps)
}

export default DepartmentIcon
