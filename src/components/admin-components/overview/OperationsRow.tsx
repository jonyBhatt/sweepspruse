
import { motion } from "framer-motion";
import { Users, Wrench, ArrowUpRight } from "lucide-react";
import { INITIAL_EQUIPMENT, INITIAL_STAFF } from "@/utils/overview.types";
import type {
  EquipmentConditionTier,
  EquipmentItem,
  OverviewModalId,
  StaffMember,
} from "@/utils/overview.types";

interface OperationsRowProps {
  staff?: StaffMember[];
  equipment?: EquipmentItem[];
  selectedCard: string | null;
  onOpenModal: (modalId: OverviewModalId, cardKey: string) => void;
}

export function OperationsRow({
  staff = INITIAL_STAFF,
  equipment = INITIAL_EQUIPMENT,
  selectedCard,
  onOpenModal,
}: OperationsRowProps) {
  const tiers: {
    tier: EquipmentConditionTier;
    badgeClass: string;
    dotClass: string;
    fallbackSummary: string;
  }[] = [
    {
      tier: "Good",
      badgeClass: "bg-[#2F6B48]/12 text-[#2F6B48] border-[#2F6B48]/25",
      dotClass: "bg-[#2F6B48]",
      fallbackSummary: "Ready for immediate dispatch.",
    },
    {
      tier: "Medium",
      badgeClass: "bg-amber-500/12 text-amber-900 border-amber-500/25",
      dotClass: "bg-amber-600",
      fallbackSummary: "Usable; inspection scheduled soon.",
    },
    {
      tier: "Bad",
      badgeClass: "bg-destructive/12 text-destructive border-destructive/25",
      dotClass: "bg-destructive",
      fallbackSummary: "Flagged for repair or replacement.",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Staff */}
      <motion.div
        whileHover={{ y: -2 }}
        onClick={() => onOpenModal("staff", "staff")}
        className={`lg:col-span-5 rounded-2xl border p-6 transition-all duration-200 cursor-pointer shadow-2xs space-y-4 ${
          selectedCard === "staff"
            ? "bg-[#FFFBEB] border-amber-400/70 ring-2 ring-amber-300/40"
            : "bg-[#FAF9F5] border-[#E6E4DA] hover:bg-white hover:border-[#2F6B48]/40"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#2F6B48]/12 text-[#2F6B48] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-sans font-semibold text-base text-[#1A2E22]">
                Staff
              </h3>
              <p className="text-xs text-[#5A655E]">
                {staff.length} team members
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-[#2F6B48] inline-flex items-center gap-0.5">
            <span>Edit crew</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="space-y-2.5">
          {staff.slice(0, 3).map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between rounded-xl bg-white/80 border border-[#E6E4DA] px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1A2E22] truncate">
                  {member.name}
                </p>
                <p className="text-xs text-[#5A655E] truncate">{member.role}</p>
              </div>
              <span
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ml-2 ${
                  member.status === "Off Duty"
                    ? "bg-[#EBECE4] text-[#5A655E]"
                    : "bg-[#2F6B48]/10 text-[#2F6B48]"
                }`}
              >
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Equipment Conditions (Good, Medium, Bad) */}
      <motion.div
        whileHover={{ y: -2 }}
        onClick={() => onOpenModal("equipment", "equipment")}
        className={`lg:col-span-7 rounded-2xl border p-6 transition-all duration-200 cursor-pointer shadow-2xs space-y-4 ${
          selectedCard === "equipment"
            ? "bg-[#FFFBEB] border-amber-400/70 ring-2 ring-amber-300/40"
            : "bg-[#FAF9F5] border-[#E6E4DA] hover:bg-white hover:border-[#2F6B48]/40"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#2F6B48]/12 text-[#2F6B48] flex items-center justify-center">
              <Wrench className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-sans font-semibold text-base text-[#1A2E22]">
                Equipment Conditions
              </h3>
              <p className="text-xs text-[#5A655E]">
                Condition breakdown: Good, Medium, Bad ({equipment.length} total)
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-[#2F6B48] inline-flex items-center gap-0.5">
            <span>Update gear</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {tiers.map((t) => {
            const matching = equipment.filter((e) => e.condition === t.tier);
            const latestNote = matching[0]
              ? `${matching[0].name}: ${matching[0].note}`
              : t.fallbackSummary;

            return (
              <div
                key={t.tier}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-2 ${t.badgeClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                    <span className={`w-2 h-2 rounded-full ${t.dotClass}`} />
                    {t.tier}
                  </span>
                  <span className="text-xl font-bold tabular-nums">
                    {matching.length}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed opacity-90 line-clamp-3">
                  {latestNote}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}