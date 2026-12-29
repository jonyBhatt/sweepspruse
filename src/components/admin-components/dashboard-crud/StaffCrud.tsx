import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import type { StaffMember, StaffStatus } from '@/utils/overview.types'

interface StaffCrudProps {
  staff: StaffMember[]
  onAdd: (member: Omit<StaffMember, 'id'>) => void
  onUpdate: (id: string, updates: Partial<StaffMember>) => void
  onDelete: (id: string) => void
}

// Inputs and selects share a short focus/blur transition for clear feedback.
const inputClass =
  'rounded-lg bg-[#FAF9F5] border border-[#E6E4DA] px-3 py-2 text-xs text-[#1A2E22] transition-all duration-200 focus:outline-none focus:border-[#2F6B48] focus:ring-2 focus:ring-[#2F6B48]/20 focus:scale-[1.01]'

const staffStatusOptions: StaffStatus[] = [
  'On Shift',
  'Active',
  'Available',
  'Off Duty',
]

export function StaffCrud({
  staff,
  onAdd,
  onUpdate,
  onDelete,
}: StaffCrudProps) {
  const [newName, setNewName] = useState('')
  const [newRole, setNewRole] = useState('')
  const [newAssignment, setNewAssignment] = useState('')
  const [editingMember, setEditingMember] = useState<StaffMember | null>(null)

  const handleCreate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newName.trim() || !newRole.trim()) return

    onAdd({
      name: newName.trim(),
      role: newRole.trim(),
      status: 'Available',
      assigned: newAssignment.trim() || 'Unassigned',
    })
    setNewName('')
    setNewRole('')
    setNewAssignment('')
  }

  const updateEditingMember = (field: keyof StaffMember, value: string) => {
    setEditingMember((current) =>
      current ? { ...current, [field]: value } : current,
    )
  }

  const saveEditingMember = () => {
    if (!editingMember?.name.trim() || !editingMember.role.trim()) return

    onUpdate(editingMember.id, {
      name: editingMember.name.trim(),
      role: editingMember.role.trim(),
      assigned: editingMember.assigned.trim() || 'Unassigned',
      status: editingMember.status,
    })
    setEditingMember(null)
  }

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleCreate}
        className="rounded-xl bg-white border border-[#E6E4DA] p-4 space-y-3"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5A655E]">
          + Add Crew Member
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            required
            placeholder="Full name *"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            className={inputClass}
          />
          <input
            required
            placeholder="Role *"
            value={newRole}
            onChange={(event) => setNewRole(event.target.value)}
            className={inputClass}
          />
          <div className="flex gap-2">
            <input
              placeholder="Assignment"
              value={newAssignment}
              onChange={(event) => setNewAssignment(event.target.value)}
              className={`w-full ${inputClass}`}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-[#2F6B48] text-white text-xs font-medium px-3 py-2 hover:bg-[#25573A] shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-2.5">
        {/* Exit presence keeps deleted staff cards mounted until they fade away. */}
        <AnimatePresence initial={false}>
          {staff.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-[#5A655E] text-center py-6"
            >
              No crew members have been added.
            </motion.p>
          ) : (
            staff.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, scale: 0.96, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                style={{ overflow: 'hidden' }}
                className="rounded-xl bg-white border border-[#E6E4DA] p-4"
              >
                {/* AnimatePresence lets save and cancel fade the editor out before unmounting it. */}
                <AnimatePresence mode="wait" initial={false}>
                  {editingMember?.id === member.id ? (
                    <motion.div
                      key="edit"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          aria-label="Name"
                          value={editingMember.name}
                          onChange={(event) =>
                            updateEditingMember('name', event.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          aria-label="Role"
                          value={editingMember.role}
                          onChange={(event) =>
                            updateEditingMember('role', event.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          aria-label="Assignment"
                          value={editingMember.assigned}
                          onChange={(event) =>
                            updateEditingMember('assigned', event.target.value)
                          }
                          className={inputClass}
                        />
                        <select
                          aria-label="Shift status"
                          value={editingMember.status}
                          onChange={(event) =>
                            updateEditingMember('status', event.target.value)
                          }
                          className={inputClass}
                        >
                          {staffStatusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex justify-end gap-2 mt-3">
                        <button
                          type="button"
                          onClick={() => setEditingMember(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DA] px-3 py-1.5 text-xs text-[#5A655E] transition-colors hover:bg-[#F5F4ED] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={saveEditingMember}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#2F6B48] px-3 py-1.5 text-xs text-white transition-colors hover:bg-[#25573A] cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Save
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="display"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#1A2E22]">
                          {member.name}
                        </p>
                        <p className="text-xs text-[#5A655E]">{member.role}</p>
                        <p className="text-xs text-[#5A655E]">
                          {member.assigned}
                        </p>
                        <p className="text-xs font-semibold text-[#2F6B48]">
                          {member.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingMember({ ...member })}
                          aria-label={`Edit ${member.name}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#F5F4ED] hover:bg-[#EBECE4] px-2.5 py-1.5 text-xs text-[#1A2E22] cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(member.id)}
                          aria-label={`Remove ${member.name}`}
                          className="p-1.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
