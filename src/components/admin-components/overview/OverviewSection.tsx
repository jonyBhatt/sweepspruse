import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  INITIAL_EQUIPMENT,
  INITIAL_QUOTES,
  INITIAL_STAFF,
} from '@/utils/overview.types'
import type {
  EquipmentItem,
  OverviewModalId,
  QuoteItem,
  StaffMember,
} from '@/utils/overview.types'
import { QuoteBucketsRow } from './QuoteBucketsRow'
import { FinancialsRow } from './FInancialRow'
import { OperationsRow } from './OperationsRow'
import { DashboardModal } from '../DashboardModal'

export function OverviewSection() {
  const [activeModal, setActiveModal] = useState<OverviewModalId>(null)
  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  const [quotes, setQuotes] = useState(INITIAL_QUOTES)
  const [staff, setStaff] = useState(INITIAL_STAFF)
  const [equipment, setEquipment] = useState(INITIAL_EQUIPMENT)

  const handleOpenModal = (modalId: OverviewModalId, cardKey: string) => {
    setSelectedCard(cardKey)
    setActiveModal(modalId)
  }

  const handleAddQuote = (quote: Omit<QuoteItem, 'id'>) => {
    setQuotes((current) => [
      ...current,
      { ...quote, id: `Q-${crypto.randomUUID()}` },
    ])
  }

  const handleAddStaff = (member: Omit<StaffMember, 'id'>) => {
    setStaff((current) => [
      ...current,
      { ...member, id: `STF-${crypto.randomUUID()}` },
    ])
  }

  const handleAddEquipment = (item: Omit<EquipmentItem, 'id'>) => {
    setEquipment((current) => [
      ...current,
      { ...item, id: `EQ-${crypto.randomUUID()}` },
    ])
  }

  return (
    <section className="bg-[#F5F4ED] text-[#1A2E22] px-4 sm:px-8 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-1"
        >
          <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2E22]">
            Welcome back,{' '}
            <span className="bg-[#E6EFE9] text-[#2F6B48] px-2 py-0.5 rounded-lg">
              Sweep Spruse
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5A655E]">
            Live overview of quotes, CAD earnings, expenses, staff, and
            equipment conditions.
          </p>
        </motion.div>

        <QuoteBucketsRow
          quotes={quotes}
          selectedCard={selectedCard}
          onOpenModal={handleOpenModal}
        />

        <FinancialsRow
          selectedCard={selectedCard}
          onOpenModal={handleOpenModal}
        />

        <OperationsRow
          staff={staff}
          equipment={equipment}
          selectedCard={selectedCard}
          onOpenModal={handleOpenModal}
        />
      </div>

      <DashboardModal
        modalId={activeModal}
        onClose={() => setActiveModal(null)}
        quotes={quotes}
        onAddQuote={handleAddQuote}
        onUpdateQuote={(id, updates) =>
          setQuotes((current) =>
            current.map((quote) =>
              quote.id === id ? { ...quote, ...updates } : quote,
            ),
          )
        }
        onDeleteQuote={(id) =>
          setQuotes((current) => current.filter((quote) => quote.id !== id))
        }
        staff={staff}
        onAddStaff={handleAddStaff}
        onUpdateStaff={(id, updates) =>
          setStaff((current) =>
            current.map((member) =>
              member.id === id ? { ...member, ...updates } : member,
            ),
          )
        }
        onDeleteStaff={(id) =>
          setStaff((current) => current.filter((member) => member.id !== id))
        }
        equipment={equipment}
        onAddEquipment={handleAddEquipment}
        onUpdateEquipment={(id, updates) =>
          setEquipment((current) =>
            current.map((item) =>
              item.id === id ? { ...item, ...updates } : item,
            ),
          )
        }
        onDeleteEquipment={(id) =>
          setEquipment((current) => current.filter((item) => item.id !== id))
        }
      />
    </section>
  )
}
