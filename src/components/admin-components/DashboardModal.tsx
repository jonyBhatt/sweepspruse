import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Sparkles, X } from 'lucide-react'
import { EXPENSE_ENTRIES } from '@/utils/overview.types'
import type {
  EquipmentItem,
  OverviewModalId,
  QuoteItem,
  QuoteStatus,
  StaffMember,
} from '@/utils/overview.types'
import { EquipmentCrud } from './dashboard-crud/EquipmentCrud'
import { QuoteCrud } from './dashboard-crud/QuoteCrud'
import { StaffCrud } from './dashboard-crud/StaffCrud'

interface DashboardModalProps {
  modalId: OverviewModalId
  onClose: () => void
  quotes: QuoteItem[]
  onAddQuote: (quote: Omit<QuoteItem, 'id'>) => void
  onUpdateQuote: (id: string, updates: Partial<QuoteItem>) => void
  onDeleteQuote: (id: string) => void
  staff: StaffMember[]
  onAddStaff: (member: Omit<StaffMember, 'id'>) => void
  onUpdateStaff: (id: string, updates: Partial<StaffMember>) => void
  onDeleteStaff: (id: string) => void
  equipment: EquipmentItem[]
  onAddEquipment: (item: Omit<EquipmentItem, 'id'>) => void
  onUpdateEquipment: (id: string, updates: Partial<EquipmentItem>) => void
  onDeleteEquipment: (id: string) => void
}

const modalTitles: Record<Exclude<OverviewModalId, null>, string> = {
  'pending-quotes': 'Manage Pending Quotes',
  'ongoing-quotes': 'Manage Ongoing Quotes',
  'on-hold-quotes': 'Manage On-Hold Quotes',
  'earnings-cad': 'Earnings in CAD',
  expenses: 'Expense Details (CAD)',
  staff: 'Manage Staff & Shift Status',
  equipment: 'Manage Equipment Conditions (Good • Medium • Bad)',
}

export function DashboardModal({
  modalId,
  onClose,
  quotes,
  onAddQuote,
  onUpdateQuote,
  onDeleteQuote,
  staff,
  onAddStaff,
  onUpdateStaff,
  onDeleteStaff,
  equipment,
  onAddEquipment,
  onUpdateEquipment,
  onDeleteEquipment,
}: DashboardModalProps) {
  useEffect(() => {
    if (!modalId) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalId, onClose])

  const activeQuoteStatus: QuoteStatus | null =
    modalId === 'pending-quotes'
      ? 'pending'
      : modalId === 'ongoing-quotes'
        ? 'ongoing'
        : modalId === 'on-hold-quotes'
          ? 'on-hold'
          : null

  return (
    <AnimatePresence>
      {modalId && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-[#F5F4ED]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.5 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'bottom left' }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#FAF9F5] border border-[#E6E4DA] p-6 sm:p-7 shadow-[0_20px_50px_rgba(26,46,34,0.14)] space-y-5"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6E4DA]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F6B48]">
                  SWEEP SPRUSE OPERATIONS
                </span>
                <h3 className="font-sans text-xl font-bold text-[#1A2E22] mt-0.5">
                  {modalTitles[modalId]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-xl bg-white border border-[#E6E4DA] text-[#5A655E] hover:text-[#1A2E22] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeQuoteStatus && (
              <QuoteCrud
                quotes={quotes.filter(
                  (quote) => quote.status === activeQuoteStatus,
                )}
                status={activeQuoteStatus}
                onAdd={onAddQuote}
                onUpdate={onUpdateQuote}
                onDelete={onDeleteQuote}
              />
            )}

            {modalId === 'staff' && (
              <StaffCrud
                staff={staff}
                onAdd={onAddStaff}
                onUpdate={onUpdateStaff}
                onDelete={onDeleteStaff}
              />
            )}

            {modalId === 'equipment' && (
              <EquipmentCrud
                equipment={equipment}
                onAdd={onAddEquipment}
                onUpdate={onUpdateEquipment}
                onDelete={onDeleteEquipment}
              />
            )}

            {modalId === 'earnings-cad' && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#1F3A28] text-white p-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/70">
                      Total Earnings (CAD)
                    </p>
                    <p className="text-3xl font-bold tabular-nums mt-1">
                      $4,820.00 CAD
                    </p>
                  </div>
                  <Sparkles className="w-6 h-6 text-white/80" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-white border border-[#E6E4DA] p-4 space-y-1">
                    <p className="text-[#5A655E]">
                      Snow Clearing &amp; Grass Mowing
                    </p>
                    <p className="text-lg font-bold text-[#1A2E22] tabular-nums">
                      $2,410.00 CAD
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#E6E4DA] p-4 space-y-1">
                    <p className="text-[#5A655E]">
                      Apartment Cleaning &amp; Junk
                    </p>
                    <p className="text-lg font-bold text-[#1A2E22] tabular-nums">
                      $2,410.00 CAD
                    </p>
                  </div>
                </div>
              </div>
            )}

            {modalId === 'expenses' && (
              <div className="space-y-3">
                {EXPENSE_ENTRIES.map((expense) => (
                  <div
                    key={expense.id}
                    className="rounded-xl bg-white border border-[#E6E4DA] p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <FileText className="w-4 h-4 text-[#2F6B48] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-[#1A2E22]">
                          {expense.label}
                        </p>
                        <p className="text-xs text-[#5A655E]">
                          {expense.category} • {expense.date}
                        </p>
                      </div>
                    </div>
                    <span className="font-sans font-bold text-sm text-[#1A2E22] tabular-nums shrink-0">
                      {expense.amountCad}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
