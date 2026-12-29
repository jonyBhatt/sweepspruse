import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import type {
  EquipmentConditionTier,
  EquipmentItem,
} from '@/utils/overview.types'

interface EquipmentCrudProps {
  equipment: EquipmentItem[]
  onAdd: (item: Omit<EquipmentItem, 'id'>) => void
  onUpdate: (id: string, updates: Partial<EquipmentItem>) => void
  onDelete: (id: string) => void
}

// Inputs and selects share a short focus/blur transition for clear feedback.
const inputClass =
  'rounded-lg bg-[#FAF9F5] border border-[#E6E4DA] px-3 py-2 text-xs text-[#1A2E22] transition-all duration-200 focus:outline-none focus:border-[#2F6B48] focus:ring-2 focus:ring-[#2F6B48]/20 focus:scale-[1.01]'

const categories: EquipmentItem['category'][] = [
  'Snow Gear',
  'Cleaning Gear',
  'Junk & Lawn Gear',
]

const conditions: EquipmentConditionTier[] = ['Good', 'Medium', 'Bad']

export function EquipmentCrud({
  equipment,
  onAdd,
  onUpdate,
  onDelete,
}: EquipmentCrudProps) {
  const [newName, setNewName] = useState('')
  const [newCategory, setNewCategory] =
    useState<EquipmentItem['category']>('Snow Gear')
  const [newCondition, setNewCondition] =
    useState<EquipmentConditionTier>('Good')
  const [newNote, setNewNote] = useState('')
  const [editingItem, setEditingItem] = useState<EquipmentItem | null>(null)

  const handleCreate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newName.trim()) return

    onAdd({
      name: newName.trim(),
      category: newCategory,
      condition: newCondition,
      note: newNote.trim() || 'Inspected by admin',
    })
    setNewName('')
    setNewCategory('Snow Gear')
    setNewCondition('Good')
    setNewNote('')
  }

  const updateEditingItem = (field: keyof EquipmentItem, value: string) => {
    setEditingItem((current) =>
      current ? { ...current, [field]: value } : current,
    )
  }

  const saveEditingItem = () => {
    if (!editingItem?.name.trim()) return

    onUpdate(editingItem.id, {
      name: editingItem.name.trim(),
      category: editingItem.category,
      condition: editingItem.condition,
      note: editingItem.note.trim(),
    })
    setEditingItem(null)
  }

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleCreate}
        className="rounded-xl bg-white border border-[#E6E4DA] p-4 space-y-3"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5A655E]">
          + Log Equipment Item
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            required
            placeholder="Equipment name *"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            className={inputClass}
          />
          <div className="flex gap-2">
            <select
              aria-label="Equipment category"
              value={newCategory}
              onChange={(event) =>
                setNewCategory(event.target.value as EquipmentItem['category'])
              }
              className={`w-full ${inputClass}`}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <select
              aria-label="Equipment condition"
              value={newCondition}
              onChange={(event) =>
                setNewCondition(event.target.value as EquipmentConditionTier)
              }
              className={`w-full ${inputClass}`}
            >
              {conditions.map((condition) => (
                <option key={condition} value={condition}>
                  {condition}
                </option>
              ))}
            </select>
          </div>
          <input
            placeholder="Condition note"
            value={newNote}
            onChange={(event) => setNewNote(event.target.value)}
            className={inputClass}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#2F6B48] text-white text-xs font-medium px-3.5 py-2 hover:bg-[#25573A] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Equipment
          </button>
        </div>
      </form>

      <div className="space-y-2.5">
        {/* Exit presence keeps deleted equipment cards mounted until they fade away. */}
        <AnimatePresence initial={false}>
          {equipment.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-[#5A655E] text-center py-6"
            >
              No equipment has been added.
            </motion.p>
          ) : (
            equipment.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, scale: 0.96, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                style={{ overflow: 'hidden' }}
                className="rounded-xl bg-white border border-[#E6E4DA] p-4"
              >
                {/* AnimatePresence keeps the edit form available for its save/cancel exit animation. */}
                <AnimatePresence mode="wait" initial={false}>
                  {editingItem?.id === item.id ? (
                    <motion.div
                      key="edit"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          aria-label="Equipment name"
                          value={editingItem.name}
                          onChange={(event) =>
                            updateEditingItem('name', event.target.value)
                          }
                          className={inputClass}
                        />
                        <select
                          aria-label="Equipment category"
                          value={editingItem.category}
                          onChange={(event) =>
                            updateEditingItem('category', event.target.value)
                          }
                          className={inputClass}
                        >
                          {categories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                        <select
                          aria-label="Equipment condition"
                          value={editingItem.condition}
                          onChange={(event) =>
                            updateEditingItem('condition', event.target.value)
                          }
                          className={inputClass}
                        >
                          {conditions.map((condition) => (
                            <option key={condition} value={condition}>
                              {condition}
                            </option>
                          ))}
                        </select>
                        <input
                          aria-label="Condition note"
                          value={editingItem.note}
                          onChange={(event) =>
                            updateEditingItem('note', event.target.value)
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="flex justify-end gap-2 mt-3">
                        <button
                          type="button"
                          onClick={() => setEditingItem(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DA] px-3 py-1.5 text-xs text-[#5A655E] transition-colors hover:bg-[#F5F4ED] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={saveEditingItem}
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
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-semibold text-[#1A2E22]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5A655E]">
                          {item.category} • {item.condition}
                        </p>
                        <p className="text-xs text-[#5A655E]">{item.note}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingItem({ ...item })}
                          aria-label={`Edit ${item.name}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#F5F4ED] hover:bg-[#EBECE4] px-2.5 py-1.5 text-xs text-[#1A2E22] cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          aria-label={`Delete ${item.name}`}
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
