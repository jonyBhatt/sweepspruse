
import { motion } from "framer-motion";
import { Clock, PlayCircle, PauseCircle, ArrowUpRight } from "lucide-react";
import { INITIAL_QUOTES } from "@/utils/overview.types";
import type { OverviewModalId, QuoteItem } from "@/utils/overview.types";

interface QuoteBucketsRowProps {
  quotes?: QuoteItem[];
  selectedCard: string | null;
  onOpenModal: (modalId: OverviewModalId, cardKey: string) => void;
}

export function QuoteBucketsRow({
  quotes = INITIAL_QUOTES,
  selectedCard,
  onOpenModal,
}: QuoteBucketsRowProps) {
  const pending = quotes.filter((q) => q.status === "pending");
  const ongoing = quotes.filter((q) => q.status === "ongoing");
  const onHold = quotes.filter((q) => q.status === "on-hold");

  const buckets = [
    {
      key: "pending",
      modalId: "pending-quotes" as OverviewModalId,
      label: "Pending Quotes",
      count: pending.length,
      tag: "Awaiting confirmation",
      preview: pending[0]
        ? `${pending[0].client} • ${pending[0].amountCad}`
        : "No pending quotes",
      icon: Clock,
      iconClass: "text-amber-700",
    },
    {
      key: "ongoing",
      modalId: "ongoing-quotes" as OverviewModalId,
      label: "Ongoing Quotes",
      count: ongoing.length,
      tag: "In progress",
      preview: ongoing[0]
        ? `${ongoing[0].client} • ${ongoing[0].schedule}`
        : "No ongoing quotes",
      icon: PlayCircle,
      iconClass: "text-[#2F6B48]",
    },
    {
      key: "on-hold",
      modalId: "on-hold-quotes" as OverviewModalId,
      label: "On-Hold Quotes",
      count: onHold.length,
      tag: "Paused / Access needed",
      preview: onHold[0]
        ? `${onHold[0].client} • ${onHold[0].schedule}`
        : "No quotes on hold",
      icon: PauseCircle,
      iconClass: "text-[#5A655E]",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {buckets.map((bucket) => {
        const Icon = bucket.icon;
        const isHighlighted = selectedCard === bucket.key;

        return (
          <motion.button
            key={bucket.key}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onOpenModal(bucket.modalId, bucket.key)}
            className={`text-left rounded-2xl border p-5 transition-all duration-200 cursor-pointer shadow-2xs ${
              isHighlighted
                ? "bg-[#FFFBEB] border-amber-400/70 ring-2 ring-amber-300/40"
                : "bg-[#FAF9F5] border-[#E6E4DA] hover:bg-white hover:border-[#2F6B48]/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A655E]">
                <Icon className={`w-4 h-4 ${bucket.iconClass}`} />
                <span>{bucket.label}</span>
              </span>
              <span className="text-[11px] font-medium text-[#2F6B48] inline-flex items-center gap-0.5">
                <span>Manage</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-bold text-[#1A2E22] tabular-nums">
                {bucket.count}
              </span>
              <span className="text-xs font-medium text-[#2F6B48]">
                {bucket.tag}
              </span>
            </div>

            <p className="mt-2 text-xs text-[#5A655E] truncate">
              {bucket.preview}
            </p>
          </motion.button>
        );
      })}
    </div>
  );
}