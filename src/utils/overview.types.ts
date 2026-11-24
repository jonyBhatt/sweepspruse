export type OverviewModalId =
  | "pending-quotes"
  | "ongoing-quotes"
  | "on-hold-quotes"
  | "earnings-cad"
  | "expenses"
  | "staff"
  | "equipment"
  | null;

export type QuoteStatus = "pending" | "ongoing" | "on-hold";
export type StaffStatus = "On Shift" | "Active" | "Available" | "Off Duty";
export type EquipmentConditionTier = "Good" | "Medium" | "Bad";

export interface QuoteItem {
  id: string;
  client: string;
  service: string;
  location: string;
  amountCad: string;
  schedule: string;
  status: QuoteStatus;
}

export interface ExpenseEntry {
  id: string;
  label: string;
  category: string;
  amountCad: string;
  date: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  status: StaffStatus;
  assigned: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: "Snow Gear" | "Cleaning Gear" | "Junk & Lawn Gear";
  condition: EquipmentConditionTier;
  note: string;
}

export const INITIAL_QUOTES: QuoteItem[] = [
  {
    id: "Q-1042",
    client: "Claire Tremblay",
    service: "Snow Clearing • Seasonal Contract (Medium driveway)",
    location: "Plateau, Montréal",
    amountCad: "$650",
    schedule: "Auto-dispatch > 1.5 in",
    status: "pending",
  },
  {
    id: "Q-1043",
    client: "David Patel",
    service: "Junk Removal • Photo attached (Hand-carried)",
    location: "NDG, Montréal",
    amountCad: "Custom Quote",
    schedule: "Tomorrow, Morning",
    status: "pending",
  },
  {
    id: "Q-1044",
    client: "Hannah Kowalski",
    service: "Apartment Cleaning • 2-Bedroom • Deep Clean",
    location: "Griffintown",
    amountCad: "$160",
    schedule: "Nov 25, Afternoon",
    status: "pending",
  },
  {
    id: "Q-1038",
    client: "Marc-Antoine Roy",
    service: "Apartment Cleaning • 1-Bedroom • Bi-Weekly",
    location: "Mile End",
    amountCad: "$120 CAD",
    schedule: "In progress • Crew B",
    status: "ongoing",
  },
  {
    id: "Q-1039",
    client: "Sofia Benali",
    service: "Grass Mowing • Large lawn",
    location: "Westmount",
    amountCad: "$110 CAD",
    schedule: "Active visit • Crew A",
    status: "ongoing",
  },
  {
    id: "Q-1031",
    client: "Liam O'Connor",
    service: "Junk Removal • Small load description",
    location: "Verdun",
    amountCad: "Pending Review",
    schedule: "Awaiting lockbox code",
    status: "on-hold",
  },
  {
    id: "Q-1034",
    client: "Nadia Chen",
    service: "Apartment Cleaning • 3-Bedroom • Move In/Out",
    location: "Rosemont",
    amountCad: "$180 CAD",
    schedule: "Tenant move-out delayed",
    status: "on-hold",
  },
];

export const EXPENSE_ENTRIES: ExpenseEntry[] = [
  {
    id: "EXP-21",
    label: "Hand shovels, push scrapers & ice melt supplies",
    category: "Snow Gear",
    amountCad: "$185.00 CAD",
    date: "Nov 21, 2026",
  },
  {
    id: "EXP-22",
    label: "Eco-friendly apartment & turnover cleaning kit refill",
    category: "Cleaning Supplies",
    amountCad: "$142.50 CAD",
    date: "Nov 19, 2026",
  },
  {
    id: "EXP-23",
    label: "Heavy-duty yard bags, gloves & hand-cart straps",
    category: "Junk & Lawn Gear",
    amountCad: "$78.00 CAD",
    date: "Nov 16, 2026",
  },
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: "STF-1",
    name: "Samir Haddad",
    role: "Lead Field Operator • Snow & Lawn",
    status: "On Shift",
    assigned: "2 jobs today",
  },
  {
    id: "STF-2",
    name: "Chloe Gagnon",
    role: "Apartment Turnover Specialist",
    status: "Active",
    assigned: "2 cleanings today",
  },
  {
    id: "STF-3",
    name: "Tariq Mansour",
    role: "Hand-Carry Junk & Property Prep",
    status: "Available",
    assigned: "1 pickup scheduled",
  },
];

export const INITIAL_EQUIPMENT: EquipmentItem[] = [
  {
    id: "EQ-01",
    name: "Ergonomic Snow Pusher #1",
    category: "Snow Gear",
    condition: "Good",
    note: "Ready for immediate dispatch",
  },
  {
    id: "EQ-02",
    name: "Commercial HEPA Vacuum #1",
    category: "Cleaning Gear",
    condition: "Good",
    note: "Filter replaced this week",
  },
  {
    id: "EQ-03",
    name: "Manual Push Reel Mower #2",
    category: "Junk & Lawn Gear",
    condition: "Good",
    note: "Blades sharpened",
  },
  {
    id: "EQ-04",
    name: "Aluminum Stair Shovel #3",
    category: "Snow Gear",
    condition: "Medium",
    note: "Minor wear strip scuff; safe for standard duty",
  },
  {
    id: "EQ-05",
    name: "Heavy-Duty Folding Hand Dolly",
    category: "Junk & Lawn Gear",
    condition: "Medium",
    note: "Tire pressure topped up; check axle next week",
  },
  {
    id: "EQ-06",
    name: "Poly Snow Scoop #4",
    category: "Snow Gear",
    condition: "Bad",
    note: "Cracked scoop edge — flagged for replacement",
  },
];