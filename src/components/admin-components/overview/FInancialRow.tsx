
import { motion } from "framer-motion";
import { DollarSign, Receipt, ArrowUpRight } from "lucide-react";
import { EXPENSE_ENTRIES, type OverviewModalId } from "@/utils/overview.types";

interface FinancialsRowProps {
  selectedCard: string | null;
  onOpenModal: (modalId: OverviewModalId, cardKey: string) => void;
}

export function FinancialsRow({
  selectedCard,
  onOpenModal,
}: FinancialsRowProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Earnings in CAD */}
      <motion.div
        whileHover={{ y: -2 }}
        onClick={() => onOpenModal("earnings-cad", "earnings")}
        className={`rounded-2xl border p-6 transition-all duration-200 cursor-pointer shadow-2xs flex flex-col justify-between gap-4 ${
          selectedCard === "earnings"
            ? "bg-[#FFFBEB] border-amber-400/70 ring-2 ring-amber-300/40"
            : "bg-[#FAF9F5] border-[#E6E4DA] hover:bg-white hover:border-[#2F6B48]/40"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#2F6B48]/12 text-[#2F6B48] flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-sans font-semibold text-base text-[#1A2E22]">
                Earnings in CAD
              </h3>
              <p className="text-xs text-[#5A655E]">
                Gross bookings & completed services
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-[#2F6B48] inline-flex items-center gap-1">
            <span>Breakdown</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4 pt-2 border-t border-[#E6E4DA]">
          <div>
            <p className="text-3xl font-bold text-[#1A2E22] tabular-nums">
              $4,820.00{" "}
              <span className="text-sm font-semibold text-[#5A655E]">CAD</span>
            </p>
            <p className="text-xs text-[#2F6B48] mt-1 font-medium">
              +$4,414.50 CAD net after expenses
            </p>
          </div>
          <div className="text-right text-xs text-[#5A655E] space-y-0.5">
            <p>
              Snow & Lawn:{" "}
              <strong className="text-[#1A2E22]">$2,410 CAD</strong>
            </p>
            <p>
              Apartment & Junk:{" "}
              <strong className="text-[#1A2E22]">$2,410 CAD</strong>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Expense Details */}
      <motion.div
        whileHover={{ y: -2 }}
        onClick={() => onOpenModal("expenses", "expenses")}
        className={`rounded-2xl border p-6 transition-all duration-200 cursor-pointer shadow-2xs flex flex-col justify-between gap-4 ${
          selectedCard === "expenses"
            ? "bg-[#FFFBEB] border-amber-400/70 ring-2 ring-amber-300/40"
            : "bg-[#FAF9F5] border-[#E6E4DA] hover:bg-white hover:border-[#2F6B48]/40"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#EBECE4] text-[#1A2E22] flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-sans font-semibold text-base text-[#1A2E22]">
                Expense Details
              </h3>
              <p className="text-xs text-[#5A655E]">
                Hand tools, cleaning supplies & gear
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-[#2F6B48] inline-flex items-center gap-1">
            <span>View entries</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="space-y-2 pt-2 border-t border-[#E6E4DA]">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#1A2E22] tabular-nums">
              $405.50{" "}
              <span className="text-xs font-semibold text-[#5A655E]">CAD</span>
            </span>
            <span className="text-xs text-[#5A655E]">
              {EXPENSE_ENTRIES.length} entries
            </span>
          </div>
          <p className="text-xs text-[#5A655E] truncate">
            Latest: {EXPENSE_ENTRIES[0].label} ({EXPENSE_ENTRIES[0].amountCad})
          </p>
        </div>
      </motion.div>
    </div>
  );
}