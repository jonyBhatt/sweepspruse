import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import type { QuoteItem, QuoteStatus } from '@/utils/overview.types'

interface QuoteCrudProps {
  quotes: QuoteItem[]
  status: QuoteStatus
  onAdd: (quote: Omit<QuoteItem, 'id'>) => void
  onUpdate: (id: string, updates: Partial<QuoteItem>) => void
  onDelete: (id: string) => void
}

// Inputs and selects share a short focus/blur transition for clear feedback.
const inputClass =
  'rounded-lg bg-[#FAF9F5] border border-[#E6E4DA] px-3 py-2 text-xs text-[#1A2E22] transition-all duration-200 focus:outline-none focus:border-[#2F6B48] focus:ring-2 focus:ring-[#2F6B48]/20 focus:scale-[1.01]'

const quoteStatusOptions: { value: QuoteStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'on-hold', label: 'On-Hold' },
]

export function QuoteCrud({
  quotes,
  status,
  onAdd,
  onUpdate,
  onDelete,
}: QuoteCrudProps) {
  const [newClient, setNewClient] = useState('')
  const [newService, setNewService] = useState('')
  const [newLocation, setNewLocation] = useState('')
  const [newAmount, setNewAmount] = useState('')
  const [newSchedule, setNewSchedule] = useState('')
  const [editingQuote, setEditingQuote] = useState<QuoteItem | null>(null)

  const handleCreate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newClient.trim() || !newService.trim()) return

    onAdd({
      client: newClient.trim(),
      service: newService.trim(),
      location: newLocation.trim() || 'Montréal',
      amountCad: newAmount.trim() || 'Custom Quote',
      schedule: newSchedule.trim() || 'Flexible',
      status,
    })
    setNewClient('')
    setNewService('')
    setNewLocation('')
    setNewAmount('')
    setNewSchedule('')
  }

  const updateEditingQuote = (field: keyof QuoteItem, value: string) => {
    setEditingQuote((current) =>
      current ? { ...current, [field]: value } : current,
    )
  }

  const saveEditingQuote = () => {
    if (!editingQuote?.client.trim() || !editingQuote.service.trim()) return

    onUpdate(editingQuote.id, {
      client: editingQuote.client.trim(),
      service: editingQuote.service.trim(),
      location: editingQuote.location.trim(),
      amountCad: editingQuote.amountCad.trim(),
      schedule: editingQuote.schedule.trim(),
      status: editingQuote.status,
    })
    setEditingQuote(null)
  }

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleCreate}
        className="rounded-xl bg-white border border-[#E6E4DA] p-4 space-y-3"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5A655E]">
          + Add Quote to {status.replace('-', ' ')}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="text"
            required
            placeholder="Client name *"
            value={newClient}
            onChange={(event) => setNewClient(event.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            required
            placeholder="Service and tier *"
            value={newService}
            onChange={(event) => setNewService(event.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Location"
            value={newLocation}
            onChange={(event) => setNewLocation(event.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Price (CAD)"
            value={newAmount}
            onChange={(event) => setNewAmount(event.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Schedule"
            value={newSchedule}
            onChange={(event) => setNewSchedule(event.target.value)}
            className={inputClass}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#2F6B48] text-white text-xs font-medium px-3.5 py-2 hover:bg-[#25573A] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Quote</span>
          </button>
        </div>
      </form>

      <div className="space-y-2.5">
        {/* Exit presence keeps deleted quote cards mounted until they fade away. */}
        <AnimatePresence initial={false}>
          {quotes.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-[#5A655E] text-center py-6"
            >
              No quotes in this bucket right now.
            </motion.p>
          ) : (
            quotes.map((quote) => (
              <motion.div
                key={quote.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, scale: 0.96, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                style={{ overflow: 'hidden' }}
                className="rounded-xl bg-white border border-[#E6E4DA] p-4 space-y-3"
              >
                {/* Keep the editor mounted during its exit transition on save or cancel. */}
                <AnimatePresence mode="wait" initial={false}>
                  {editingQuote?.id === quote.id ? (
                    <motion.div
                      key="edit"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          aria-label="Client name"
                          value={editingQuote.client}
                          onChange={(event) =>
                            updateEditingQuote('client', event.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          aria-label="Service"
                          value={editingQuote.service}
                          onChange={(event) =>
                            updateEditingQuote('service', event.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          aria-label="Location"
                          value={editingQuote.location}
                          onChange={(event) =>
                            updateEditingQuote('location', event.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          aria-label="Price"
                          value={editingQuote.amountCad}
                          onChange={(event) =>
                            updateEditingQuote('amountCad', event.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          aria-label="Schedule"
                          value={editingQuote.schedule}
                          onChange={(event) =>
                            updateEditingQuote('schedule', event.target.value)
                          }
                          className={inputClass}
                        />
                        <select
                          aria-label="Quote status"
                          value={editingQuote.status}
                          onChange={(event) =>
                            updateEditingQuote('status', event.target.value)
                          }
                          className={inputClass}
                        >
                          {quoteStatusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingQuote(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E6E4DA] px-3 py-1.5 text-xs text-[#5A655E] transition-colors hover:bg-[#F5F4ED] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={saveEditingQuote}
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
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#2F6B48]">
                            {quote.id}
                          </span>
                          <span className="font-sans font-semibold text-sm text-[#1A2E22] truncate">
                            {quote.client}
                          </span>
                        </div>
                        <p className="text-xs text-[#4A554E]">
                          {quote.service}
                        </p>
                        <p className="text-[11px] text-[#5A655E]">
                          {quote.location} • {quote.schedule}
                        </p>
                        <p className="text-xs font-semibold text-[#1A2E22]">
                          {quote.amountCad}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingQuote({ ...quote })}
                          aria-label={`Edit quote for ${quote.client}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#F5F4ED] hover:bg-[#EBECE4] px-2.5 py-1.5 text-xs text-[#1A2E22] cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(quote.id)}
                          aria-label={`Delete quote for ${quote.client}`}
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
