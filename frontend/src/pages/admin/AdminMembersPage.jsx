import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { CircleAlert, CircleCheck, LoaderCircle, Search, Trash2, UserPlus, Users } from 'lucide-react'
import ConfirmDialog from '../../components/admin/ConfirmDialog'

// The tabs above the table
const statusTabs = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
]

// "2026-12-24" -> "24 Dec 2026"
function niceDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// "Erick Manyasi" -> "EM"
function initials(name) {
  return name
    .split(' ')
    .filter((word) => word !== '')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// Every account in the club, with search, filters and delete.
// The data comes from Laravel: GET /admin-api/members (docs/changes/016-react-member-list.md)
function AdminMembersPage() {
  const user = useOutletContext()

  // Only the Super Club Admin may delete. Supervisors and treasurers may only look.
  const canChange = user.role === 'super-admin'

  const [members, setMembers] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // What the admin picked above the table
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [department, setDepartment] = useState('all')

  // The member waiting for "Are you sure?", and whether the delete is running
  const [memberToDelete, setMemberToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    document.title = 'Member list | Admin | MWECAU ICT Club'

    fetch('/admin-api/members', { headers: { Accept: 'application/json' } })
      .then((response) => {
        // Not logged in, or a role without access: show the error below
        if (!response.ok) throw new Error('Not allowed')
        return response.json()
      })
      .then((json) => setMembers(json))
      .catch(() => setError('We could not load the members. Please refresh the page.'))
  }, [])

  async function deleteMember() {
    setIsDeleting(true)
    setError('')
    setMessage('')

    try {
      // Laravel only accepts the delete together with a security token
      const tokenResponse = await fetch('/auth/csrf-token', { headers: { Accept: 'application/json' } })
      const { token } = await tokenResponse.json()

      const response = await fetch(`/admin-api/members/${memberToDelete.id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json', 'X-CSRF-TOKEN': token },
      })
      const data = await response.json()

      if (response.ok) {
        // Take the member out of the list on the page too
        setMembers(members.filter((member) => member.id !== memberToDelete.id))
        setMessage(data.message)
      } else {
        setError(data.message || 'The member could not be deleted.')
      }
    } catch {
      setError('The member could not be deleted. Please try again.')
    }

    setIsDeleting(false)
    setMemberToDelete(null)
  }

  if (!members && !error) {
    return (
      <div className="flex justify-center py-20">
        <LoaderCircle className="animate-spin text-navy-800" size={32} />
      </div>
    )
  }

  const allMembers = members || []

  // The departments for the filter, each name once
  const departments = []
  for (const member of allMembers) {
    if (member.department && !departments.includes(member.department)) {
      departments.push(member.department)
    }
  }
  departments.sort()

  // Count per tab, for the small numbers next to "Active" and "Inactive"
  function countFor(value) {
    if (value === 'all') return allMembers.length
    return allMembers.filter((member) => member.payment_status === value).length
  }

  // The members that match the search and filters
  const text = search.trim().toLowerCase()
  const shownMembers = allMembers.filter((member) => {
    const matchesSearch =
      text === '' ||
      member.fullname.toLowerCase().includes(text) ||
      member.registration_number.toLowerCase().includes(text) ||
      (member.email || '').toLowerCase().includes(text)
    const matchesStatus = status === 'all' || member.payment_status === status
    const matchesDepartment = department === 'all' || member.department === department

    return matchesSearch && matchesStatus && matchesDepartment
  })

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Title and "Add member" */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-navy-950">Club members</h2>
          <p className="mt-1 text-slate-500">Everyone with an account: members, admins and staff.</p>
        </div>
        {canChange && (
          <Link
            to="/admin/members/new"
            className="inline-flex items-center gap-2 self-start rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-sm transition hover:bg-gold-500"
          >
            <UserPlus size={18} /> Add member
          </Link>
        )}
      </div>

      {/* Messages after a delete */}
      {message && (
        <p className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
          <CircleCheck size={18} /> {message}
        </p>
      )}
      {error && (
        <p className="flex items-center gap-2 rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700">
          <CircleAlert size={18} /> {error}
        </p>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Search and filters */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-1 rounded-full bg-slate-100 p-1">
            {statusTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setStatus(tab.value)}
                className={
                  status === tab.value
                    ? 'rounded-full bg-navy-950 px-4 py-1.5 text-sm font-semibold text-white shadow'
                    : 'rounded-full px-4 py-1.5 text-sm font-medium text-slate-600 hover:text-navy-950'
                }
              >
                {tab.label}
                <span className={status === tab.value ? 'ml-1.5 text-gold-400' : 'ml-1.5 text-slate-400'}>
                  {countFor(tab.value)}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            >
              <option value="all">All departments</option>
              {departments.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, reg. number, email"
                className="w-full rounded-full border border-slate-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30 sm:w-72"
              />
            </div>
          </div>
        </div>

        {/* The table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Member</th>
                <th className="px-5 py-3 font-medium">Reg. number</th>
                <th className="px-5 py-3 font-medium">Department</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="hidden px-5 py-3 font-medium xl:table-cell">Joined</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shownMembers.map((member) => (
                <tr key={member.id} className="border-t border-slate-100 transition hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-bold text-gold-400">
                        {initials(member.fullname)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-navy-950">{member.fullname}</p>
                        <p className="truncate text-xs text-slate-400">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3">
                    <p className="text-slate-600">{member.registration_number}</p>
                    <p className="text-xs text-slate-400">{member.course}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-500">{member.department || '-'}</td>
                  <td className="px-5 py-3">
                    {member.role === 'member' ? (
                      <span className="text-slate-500">{member.role_label}</span>
                    ) : (
                      <span className="whitespace-nowrap rounded-full bg-navy-950/5 px-2.5 py-1 text-xs font-semibold text-navy-800">
                        {member.role_label}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {member.payment_status === 'active' ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Active</span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Inactive</span>
                    )}
                  </td>
                  <td className="hidden whitespace-nowrap px-5 py-3 text-slate-500 xl:table-cell">
                    {member.joined ? niceDate(member.joined) : '-'}
                  </td>
                  <td className="px-5 py-3">
                    {canChange && (
                      <div className="flex justify-end gap-1">
                        {member.id !== user.id && (
                          <button
                            onClick={() => setMemberToDelete(member)}
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                            title="Delete"
                            aria-label={`Delete ${member.fullname}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Nothing matches */}
          {shownMembers.length === 0 && (
            <div className="p-12 text-center">
              <Users size={32} className="mx-auto text-slate-300" />
              <p className="mt-3 font-medium text-slate-600">No members found</p>
              <p className="text-sm text-slate-400">Try another search or filter.</p>
            </div>
          )}
        </div>

        <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
          Showing {shownMembers.length} of {allMembers.length}
        </p>
      </section>

      {memberToDelete && (
        <ConfirmDialog
          title={`Delete ${memberToDelete.fullname}?`}
          message="Their account and everything linked to it are removed for good. This can't be undone."
          confirmLabel="Delete member"
          isBusy={isDeleting}
          onConfirm={deleteMember}
          onCancel={() => setMemberToDelete(null)}
        />
      )}
    </div>
  )
}

export default AdminMembersPage
