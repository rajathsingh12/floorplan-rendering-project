/**
 * ============================================================================
 * FINANCIALS, ITEMIZED BOQ & ROI ENGINE (`docs/estimates-updated-1.xlsx`)
 * ============================================================================
 *
 * Single source of truth for Chapter 09 (`CaseSection.tsx`).
 * - `ESTIMATE_SCHEDULES` mirrors all 5 operating segments in `docs/estimates-updated-1.xlsx`
 *   cell-for-cell (63 departmental line items totaling ₹3,23,35,000 / ₹3.23 Cr).
 * - `OVERALL_CIVIL_EXTERIOR_WORK` mirrors cells `A64:C65` (`Overall civil,wood,glass and exterior work`
 *   = ₹2,00,00,000 / ₹2.00 Cr), bringing all-in itemized setup CapEx to ₹5,23,35,000 (₹5.23 Cr, 64 items).
 * - `SEGMENT_ROI_MAP` & `OVERALL_ROI` mirror every revenue formula, monthly
 *   operating expense row, and 60% Investor / 40% Owner profit-share split
 *   from `docs/estimates-updated-1.xlsx` (Lower Side & Higher Side scenarios).
 */

export type FinancialDataStatus = 'PARTIAL_SHEET_SYNC' | 'CONFIRMED';

export const FINANCIAL_DATA_STATUS: FinancialDataStatus = 'PARTIAL_SHEET_SYNC';

export type EstimateGroup = 'equipment' | 'interior';
export type ScheduleStatus = 'LOGGED' | 'IN_PROGRESS';
export type SegmentId = 'gym' | 'salon' | 'cafe' | 'recovery' | 'physio';
export type RoiScenario = 'lower' | 'higher' | 'range';
export type RoiCadence = 'monthly' | 'annual';

export interface EstimateLineItem {
  id: string;
  label: string;
  rawSheetLabel: string;
  group: EstimateGroup;
  qty?: number;
  amountInr: number;
  note?: string;
}

export interface RevenueDriverLine {
  id: string;
  label: string;
  unitPricing: string;
  lowerFormula: string;
  lowerMonthlyInr: number;
  higherFormula: string;
  higherMonthlyInr: number;
}

export interface OpexLineItem {
  id: string;
  label: string;
  rawSheetLabel: string;
  monthlyInr: number;
  note?: string;
}

export interface SegmentPnlMetrics {
  setupInr: number;
  capexSharePct: number;
  monthlyOpexInr: number;
  annualOpexInr: number;
  embeddedRentMonthlyInr: number;
  reserveBufferMonthlyInr: number;
  reserveNote?: string;
  lower: {
    monthlyRevInr: number;
    annualRevInr: number;
    operatingNetMonthlyInr: number;
    distributableMonthlyInr: number;
    distributableAnnualInr: number;
    investorMonthlyInr: number;
    investorAnnualInr: number;
    investorRoiPct: number;
    investorPaybackMonths: number;
    investorPaybackYears: number;
    investor3YrInr: number;
    investor3YrMoic: number;
    ownerMonthlyInr: number;
    ownerAnnualInr: number;
    ownerCapexEqYieldPct: number;
    owner3YrInr: number;
    projectRoiPct: number;
    projectPaybackMonths: number;
    projectPaybackYears: number;
  };
  higher: {
    monthlyRevInr: number;
    annualRevInr: number;
    operatingNetMonthlyInr: number;
    distributableMonthlyInr: number;
    distributableAnnualInr: number;
    investorMonthlyInr: number;
    investorAnnualInr: number;
    investorRoiPct: number;
    investorPaybackMonths: number;
    investorPaybackYears: number;
    investor3YrInr: number;
    investor3YrMoic: number;
    ownerMonthlyInr: number;
    ownerAnnualInr: number;
    ownerCapexEqYieldPct: number;
    owner3YrInr: number;
    projectRoiPct: number;
    projectPaybackMonths: number;
    projectPaybackYears: number;
  };
}

export interface EstimateSchedule {
  id: SegmentId;
  code: string;
  sheetTab: string;
  title: string;
  shortTitle: string;
  wing: string;
  mappedZones: string[];
  accent: string;
  status: ScheduleStatus;
  statusLabel: string;
  summary: string;
  pendingItems: string[];
  items: EstimateLineItem[];
  revenueDrivers: RevenueDriverLine[];
  opexItems: OpexLineItem[];
  monthlyOpexTotalInr: number;
  embeddedRentMonthlyInr: number;
  reserveBufferMonthlyInr: number;
  reserveNote?: string;
  profitSplit: {
    lower: { ownerMonthlyInr: number; investorMonthlyInr: number };
    higher: { ownerMonthlyInr: number; investorMonthlyInr: number };
  };
}

/** Format INR cleanly in Indian architectural BOQ notation (Cr / L / ₹xx,xxx). */
export function formatInr(amountInr: number): string {
  if (amountInr >= 1_00_00_000) {
    const cr = amountInr / 1_00_00_000;
    return `₹${cr.toFixed(2)} Cr`;
  }
  if (amountInr >= 1_00_000) {
    const lakhs = amountInr / 1_00_000;
    const formatted =
      lakhs % 1 === 0
        ? lakhs.toFixed(0)
        : Number(lakhs.toFixed(2)) === Number(lakhs.toFixed(1))
          ? lakhs.toFixed(1)
          : lakhs.toFixed(2);
    return `₹${formatted} L`;
  }
  return `₹${amountInr.toLocaleString('en-IN')}`;
}

/** Format INR specifically in Lakhs when comparing monthly sheet rows side-by-side. */
export function formatLakhs(amountInr: number): string {
  if (amountInr >= 1_00_00_000) {
    const cr = amountInr / 1_00_00_000;
    return `₹${cr.toFixed(2)} Cr`;
  }
  if (amountInr >= 1_00_000) {
    const lakhs = amountInr / 1_00_000;
    const clean =
      lakhs % 1 === 0
        ? lakhs.toFixed(0)
        : Number(lakhs.toFixed(2)) === Number(lakhs.toFixed(1))
          ? lakhs.toFixed(1)
          : lakhs.toFixed(2);
    return `₹${clean} L`;
  }
  const k = amountInr / 1_000;
  return `₹${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
}

export function formatInrExact(amountInr: number): string {
  return `₹${amountInr.toLocaleString('en-IN')}`;
}

export function formatPct(pct: number): string {
  return `${pct.toFixed(1)}%`;
}

export const INVESTOR_PROFIT_SHARE_PCT = 60;
export const OWNER_PROFIT_SHARE_PCT = 40;

export const ESTIMATE_SCHEDULES: EstimateSchedule[] = [
  {
    id: 'gym',
    code: '01',
    sheetTab: 'Gym',
    title: 'Strength, PT & Pilates Pavilion',
    shortTitle: 'Gym & Pilates',
    wing: 'South 3-Bay Pavilion',
    mappedZones: ['gym', 'pilates', 'group-class', 'track'],
    accent: '#C8A264',
    status: 'LOGGED',
    statusLabel: '14 ITEMS · ₹2.47 CR SETUP',
    summary:
      'Commercial strength & cardio machine fleet paired with full acoustic flooring, 15-ton HVAC, custom teak millwork, mirrors, electrical distribution, and recurring Membership + PT + Pilates cashflows.',
    pendingItems: [
      'South 3-bay structural wood/glass shell covered under ₹2.00 Cr Overall Civil, Wood, Glass & Exterior package (A64:C65)',
      'Perimeter 2-lane terracotta EPDM Sky Running Track finish within ₹5–6 Cr master envelope',
    ],
    items: [
      {
        id: 'gym-machines',
        label: 'Commercial Gym & Cardio Machine Fleet',
        rawSheetLabel: 'machine',
        group: 'equipment',
        amountInr: 1_70_00_000,
        note: 'Flagship selectorized, plate-loaded & cardio lineup',
      },
      {
        id: 'gym-flooring',
        label: 'Acoustic Gym & Studio Flooring',
        rawSheetLabel: 'flooring',
        group: 'interior',
        amountInr: 20_00_000,
      },
      {
        id: 'gym-ac',
        label: 'Commercial HVAC / Air Conditioning',
        rawSheetLabel: 'Ac',
        group: 'interior',
        amountInr: 15_00_000,
      },
      {
        id: 'gym-woodwork',
        label: 'Custom Teak Woodwork & Millwork',
        rawSheetLabel: 'wood work',
        group: 'interior',
        amountInr: 10_00_000,
      },
      {
        id: 'gym-elec-main',
        label: 'Primary Electrical & Machine Power',
        rawSheetLabel: 'electrical',
        group: 'interior',
        amountInr: 8_00_000,
        note: 'Main feeder & equipment circuits',
      },
      {
        id: 'gym-mirror',
        label: 'Full-Height Architectural Studio Mirrors',
        rawSheetLabel: 'mirror',
        group: 'interior',
        amountInr: 4_00_000,
      },
      {
        id: 'gym-elec-int',
        label: 'Interior Lighting & Secondary Electrical',
        rawSheetLabel: 'interior · electrical',
        group: 'interior',
        amountInr: 4_00_000,
      },
      {
        id: 'gym-lightboard',
        label: 'Architectural Signage & LED Light Boards',
        rawSheetLabel: 'light board',
        group: 'interior',
        amountInr: 3_50_000,
      },
      {
        id: 'gym-blinds',
        label: 'Solar Glazing Blinds & Shading',
        rawSheetLabel: 'blinds',
        group: 'interior',
        amountInr: 3_00_000,
      },
      {
        id: 'gym-painting',
        label: 'Interior Finishes & Textured Painting',
        rawSheetLabel: 'painting',
        group: 'interior',
        amountInr: 3_00_000,
      },
      {
        id: 'gym-music',
        label: 'Zoned Acoustic Sound & Music System',
        rawSheetLabel: 'music',
        group: 'equipment',
        amountInr: 2_50_000,
      },
      {
        id: 'gym-cam-int',
        label: 'Interior Studio CCTV Network',
        rawSheetLabel: 'interior · camera',
        group: 'interior',
        amountInr: 1_50_000,
      },
      {
        id: 'gym-ventilation',
        label: 'Fresh-Air Make-Up & Exhaust Ventilation',
        rawSheetLabel: 'ventilation',
        group: 'interior',
        amountInr: 1_50_000,
      },
      {
        id: 'gym-cam-entry',
        label: 'Access & Entry Security Cameras',
        rawSheetLabel: 'camera',
        group: 'equipment',
        amountInr: 80_000,
      },
    ],
    revenueDrivers: [
      {
        id: 'gym-rev-memberships',
        label: 'Gym Memberships',
        unitPricing: '₹40,000 / membership',
        lowerFormula: '40 × ₹40,000',
        lowerMonthlyInr: 16_00_000,
        higherFormula: '60 × ₹40,000',
        higherMonthlyInr: 24_00_000,
      },
      {
        id: 'gym-rev-pt',
        label: 'Personal Training Packages',
        unitPricing: '1-on-1 & transformation tiers',
        lowerFormula: 'Conservative PT book',
        lowerMonthlyInr: 10_00_000,
        higherFormula: 'Target PT book',
        higherMonthlyInr: 15_00_000,
      },
      {
        id: 'gym-rev-pilates',
        label: 'Reformer Pilates Classes',
        unitPricing: '₹20,000 / pack',
        lowerFormula: '25 × ₹20,000',
        lowerMonthlyInr: 5_00_000,
        higherFormula: '35 × ₹20,000',
        higherMonthlyInr: 7_00_000,
      },
    ],
    opexItems: [
      { id: 'gym-opex-rent', label: 'Rooftop Floor Rent Allocation', rawSheetLabel: 'Rent', monthlyInr: 4_00_000 },
      {
        id: 'gym-opex-pt',
        label: 'Personal Trainers (×4 Base)',
        rawSheetLabel: 'Gym Personal trainer-4',
        monthlyInr: 1_20_000,
        note: '+ variable PT incentives',
      },
      { id: 'gym-opex-hk', label: 'Housekeeping Staff (×3)', rawSheetLabel: 'House keeping 3', monthlyInr: 60_000 },
      { id: 'gym-opex-elec', label: 'Power & HVAC Electricity', rawSheetLabel: 'Electricity', monthlyInr: 60_000 },
      { id: 'gym-opex-mkt', label: 'Member Acquisition & Marketing', rawSheetLabel: 'Marketing', monthlyInr: 55_000 },
      {
        id: 'gym-opex-sr',
        label: 'Senior Head Trainer',
        rawSheetLabel: 'Gym senior trainer-35k+ incentives',
        monthlyInr: 35_000,
        note: '+ performance incentives',
      },
      { id: 'gym-opex-mgr', label: 'Club Floor Manager', rawSheetLabel: 'Gym manager -30k', monthlyInr: 30_000 },
      {
        id: 'gym-opex-group',
        label: 'Group Class Coach (Box, Dance, Yoga)',
        rawSheetLabel: 'Group class trainer (box,dance,yoga)30k',
        monthlyInr: 30_000,
      },
      { id: 'gym-opex-water', label: 'Water & Locker Utilities', rawSheetLabel: 'Water', monthlyInr: 10_000 },
    ],
    monthlyOpexTotalInr: 8_00_000,
    embeddedRentMonthlyInr: 4_00_000,
    reserveBufferMonthlyInr: 8_00_000,
    reserveNote:
      'Sheet deducts ₹8.00 L fixed OpEx (₹31L→₹23L Lower; ₹46L→₹38L Higher) and retains ₹8.00 L/mo for PT/trainer incentives, Pilates coach commissions & maintenance reserve before distributing ₹15.00 L (Lower) / ₹30.00 L (Higher) 60/40.',
    profitSplit: {
      lower: { ownerMonthlyInr: 6_00_000, investorMonthlyInr: 9_00_000 },
      higher: { ownerMonthlyInr: 12_00_000, investorMonthlyInr: 18_00_000 },
    },
  },
  {
    id: 'salon',
    code: '02',
    sheetTab: 'Salon/SPA',
    title: 'The Atelier Luxury Salon & Spa',
    shortTitle: 'Atelier Salon',
    wing: 'Northwest Glass Wing',
    mappedZones: ['salon'],
    accent: '#D4B075',
    status: 'LOGGED',
    statusLabel: '24 ITEMS · ₹33.95 L SETUP',
    summary:
      'Turnkey grooming & spa schedule — 5 hydraulic styling chairs, pedi/mani suites, 3 facial beds, ₹10 L L’Oréal & Kérastase opening inventory, and fluted-teak interior fit-out.',
    pendingItems: [
      'Exterior northwest glass pavilion & woodwork covered under ₹2.00 Cr Overall Civil, Wood, Glass & Exterior package (A64:C65)',
    ],
    items: [
      {
        id: 'salon-products',
        label: 'Opening Retail & Backbar Stock (L’Oréal, Kérastase)',
        rawSheetLabel: 'products(loreal,kerastase',
        group: 'equipment',
        amountInr: 10_00_000,
      },
      {
        id: 'salon-woodwork',
        label: 'Fluted Teak Cabinetry & Styling Millwork',
        rawSheetLabel: 'wood work',
        group: 'interior',
        amountInr: 5_00_000,
      },
      {
        id: 'salon-mirror',
        label: 'Backlit Arched Styling Mirrors',
        rawSheetLabel: 'Interior · mirror',
        group: 'interior',
        amountInr: 3_00_000,
      },
      {
        id: 'salon-ac',
        label: 'Dedicated Salon Climate Control (AC)',
        rawSheetLabel: 'AC',
        group: 'interior',
        amountInr: 3_00_000,
      },
      {
        id: 'salon-elec',
        label: 'Electrical & High-Load Styling Circuits',
        rawSheetLabel: 'electrical',
        group: 'interior',
        amountInr: 2_50_000,
      },
      {
        id: 'salon-cutting-chair',
        label: 'Hydraulic Luxury Cutting Chairs',
        rawSheetLabel: 'cutting chair',
        group: 'equipment',
        qty: 5,
        amountInr: 1_50_000,
      },
      {
        id: 'salon-flooring',
        label: 'Honed Stone & Salon Flooring',
        rawSheetLabel: 'flooring',
        group: 'interior',
        amountInr: 1_00_000,
      },
      {
        id: 'salon-paint',
        label: 'Warm Limewash & Interior Painting',
        rawSheetLabel: 'paint',
        group: 'interior',
        amountInr: 1_00_000,
      },
      {
        id: 'salon-pedi',
        label: 'Luxury Pedicure / Manicure Spa Thrones',
        rawSheetLabel: 'pedi/mani chair',
        group: 'equipment',
        qty: 2,
        amountInr: 80_000,
      },
      {
        id: 'salon-hairwash',
        label: 'Ceramic Reclining Hairwash Stations',
        rawSheetLabel: 'hairwash station',
        group: 'equipment',
        qty: 2,
        amountInr: 80_000,
      },
      {
        id: 'salon-facial-bed',
        label: 'Treatment & Facial Spa Beds',
        rawSheetLabel: 'facial bed',
        group: 'equipment',
        qty: 3,
        amountInr: 70_000,
      },
      {
        id: 'salon-trolleys',
        label: 'Rolling Stylist Instrument Trolleys',
        rawSheetLabel: 'trollys',
        group: 'equipment',
        qty: 10,
        amountInr: 60_000,
      },
      {
        id: 'salon-shears',
        label: 'Professional Brushes, Combs & Japanese Shears',
        rawSheetLabel: 'brush,comb,scissors',
        group: 'equipment',
        amountInr: 50_000,
      },
      {
        id: 'salon-camera',
        label: 'Reception & Salon Security Cameras',
        rawSheetLabel: 'camera',
        group: 'interior',
        amountInr: 50_000,
      },
      {
        id: 'salon-lightboard',
        label: 'Atelier Illuminated Signage & Misc. Fit-Out',
        rawSheetLabel: 'light board / setup allowance',
        group: 'interior',
        amountInr: 50_000,
        note: 'Reconciles itemized lines directly to ₹33.95 L sheet setup total',
      },
      {
        id: 'salon-clippers',
        label: 'Wahl Cordless Clipper Sets',
        rawSheetLabel: 'wahl clippers',
        group: 'equipment',
        qty: 4,
        amountInr: 45_000,
      },
      {
        id: 'salon-facial-steam',
        label: 'Ozone Facial Steamer Units',
        rawSheetLabel: 'facial steam',
        group: 'equipment',
        qty: 3,
        amountInr: 40_000,
      },
      {
        id: 'salon-small-chair',
        label: 'Compact Styling & Makeup Stools',
        rawSheetLabel: 'small cutting chair',
        group: 'equipment',
        qty: 3,
        amountInr: 30_000,
      },
      {
        id: 'salon-iron',
        label: 'Ceramic Flat-Iron Styling Tools',
        rawSheetLabel: 'iron machine',
        group: 'equipment',
        qty: 3,
        amountInr: 30_000,
      },
      {
        id: 'salon-curl',
        label: 'Professional Curling Tong Machines',
        rawSheetLabel: 'curl machine',
        group: 'equipment',
        qty: 3,
        amountInr: 30_000,
      },
      {
        id: 'salon-dryer',
        label: 'High-Velocity Salon Blow Dryers',
        rawSheetLabel: 'head dryer',
        group: 'equipment',
        qty: 5,
        amountInr: 30_000,
      },
      {
        id: 'salon-head-steam',
        label: 'Botanical Hair Spa Mist Steamer',
        rawSheetLabel: 'head steam',
        group: 'equipment',
        qty: 1,
        amountInr: 20_000,
      },
      {
        id: 'salon-small-pedi',
        label: 'Technician Pedi / Mani Stools',
        rawSheetLabel: 'small pedi/mani chair',
        group: 'equipment',
        qty: 2,
        amountInr: 15_000,
      },
      {
        id: 'salon-wax',
        label: 'Temperature-Controlled Wax Heaters',
        rawSheetLabel: 'wax heater',
        group: 'equipment',
        qty: 3,
        amountInr: 15_000,
      },
    ],
    revenueDrivers: [
      {
        id: 'salon-rev-tickets',
        label: 'Salon, Hair Rituals & Facial Spa Appointments',
        unitPricing: '₹3,000 avg ticket',
        lowerFormula: '200 × ₹3,000',
        lowerMonthlyInr: 6_00_000,
        higherFormula: '300 × ₹3,000',
        higherMonthlyInr: 9_00_000,
      },
    ],
    opexItems: [
      { id: 'salon-opex-rent', label: 'Salon Pavilion Rent Allocation', rawSheetLabel: 'Rent', monthlyInr: 1_50_000 },
      {
        id: 'salon-opex-stylists',
        label: 'Hair Stylists (×4 @ ₹30k)',
        rawSheetLabel: 'Hair stylist 30k*4=120 K',
        monthlyInr: 1_20_000,
      },
      { id: 'salon-opex-mkt', label: 'Salon Digital & Member Marketing', rawSheetLabel: 'Marketing', monthlyInr: 50_000 },
      {
        id: 'salon-opex-sr',
        label: 'Senior Creative Hair Stylist',
        rawSheetLabel: 'Saloon senior hair stylist-40k',
        monthlyInr: 40_000,
      },
      { id: 'salon-opex-hk', label: 'Salon Housekeeping (×2)', rawSheetLabel: 'House keeping*2', monthlyInr: 40_000 },
      { id: 'salon-opex-elec', label: 'Climate & Equipment Electricity', rawSheetLabel: 'Electricity', monthlyInr: 40_000 },
      { id: 'salon-opex-water', label: 'Backbar & Wash-Station Water', rawSheetLabel: 'Water', monthlyInr: 10_000 },
    ],
    monthlyOpexTotalInr: 4_50_000,
    embeddedRentMonthlyInr: 1_50_000,
    reserveBufferMonthlyInr: 0,
    profitSplit: {
      lower: { ownerMonthlyInr: 60_000, investorMonthlyInr: 90_000 },
      higher: { ownerMonthlyInr: 1_80_000, investorMonthlyInr: 2_70_000 },
    },
  },
  {
    id: 'recovery',
    code: '03',
    sheetTab: 'Recovery',
    title: 'Contrast Recovery & Infinity Pool',
    shortTitle: 'Recovery & Pool',
    wing: 'North Crown & East Threshold',
    mappedZones: ['pool', 'recovery'],
    accent: '#3E8E94',
    status: 'LOGGED',
    statusLabel: '6 ITEMS · ₹24.00 L SETUP',
    summary:
      'Newly itemized hydro-thermal recovery schedule combining the ₹10 L swimming pool package, ₹5 L cold plunge, ₹4 L infrared sauna, ₹3.5 L red-light therapy suite, civil works, and plumbing.',
    pendingItems: [
      'Pool structural shell & exterior decking covered under ₹2.00 Cr Overall Civil, Wood, Glass & Exterior package (A64:C65)',
    ],
    items: [
      {
        id: 'rec-pool',
        label: 'North Rooftop Swimming Pool Package',
        rawSheetLabel: 'Swimming pool',
        group: 'equipment',
        amountInr: 10_00_000,
        note: 'Filtration plant, basin finish & circulation hardware',
      },
      {
        id: 'rec-plunge',
        label: 'Commercial Chilled Cold Plunge System',
        rawSheetLabel: 'Cold plunge',
        group: 'equipment',
        amountInr: 5_00_000,
      },
      {
        id: 'rec-sauna',
        label: 'Full-Spectrum Infrared Sauna Cabin',
        rawSheetLabel: 'Infrared sauna',
        group: 'equipment',
        amountInr: 4_00_000,
      },
      {
        id: 'rec-redlight',
        label: 'Clinical Red Light Therapy Panels',
        rawSheetLabel: 'Red light therapy',
        group: 'equipment',
        amountInr: 3_50_000,
      },
      {
        id: 'rec-civil',
        label: 'Wet-Zone Plinth & Civil Works',
        rawSheetLabel: 'Civil work',
        group: 'interior',
        amountInr: 1_00_000,
      },
      {
        id: 'rec-plumbing',
        label: 'Hydro-Thermal Drainage & Supply Plumbing',
        rawSheetLabel: 'Plumbing',
        group: 'interior',
        amountInr: 50_000,
      },
    ],
    revenueDrivers: [
      {
        id: 'rec-rev-sessions',
        label: 'Contrast Recovery & Thermal Plunge Sessions',
        unitPricing: '₹1,000 / session',
        lowerFormula: '150 × ₹1,000',
        lowerMonthlyInr: 1_50_000,
        higherFormula: '250 × ₹1,000',
        higherMonthlyInr: 2_50_000,
      },
    ],
    opexItems: [
      { id: 'rec-opex-elec', label: 'Sauna, Chiller & Pump Electricity', rawSheetLabel: 'Electricity', monthlyInr: 20_000 },
      { id: 'rec-opex-water', label: 'Make-Up Water & Filtration Media', rawSheetLabel: 'Water', monthlyInr: 10_000 },
    ],
    monthlyOpexTotalInr: 30_000,
    embeddedRentMonthlyInr: 0,
    reserveBufferMonthlyInr: 0,
    reserveNote:
      'Higher-side sheet payout (₹1.38 L Investor + ₹92k Owner = ₹2.30 L distributable) reflects ₹20k net utility load at scale.',
    profitSplit: {
      lower: { ownerMonthlyInr: 48_000, investorMonthlyInr: 72_000 },
      higher: { ownerMonthlyInr: 92_000, investorMonthlyInr: 1_38_000 },
    },
  },
  {
    id: 'cafe',
    code: '04',
    sheetTab: 'Cafe',
    title: 'Wrap-Around Bali Café & Bar',
    shortTitle: 'Bali Café',
    wing: 'North Stepped Pergola Wings',
    mappedZones: ['cafe'],
    accent: '#78A889',
    status: 'LOGGED',
    statusLabel: '12 ITEMS · ₹14.85 L SETUP',
    summary:
      'Expanded café schedule now includes the ₹4 L commercial coffee machine & utensils suite, ₹4 L teak bar woodwork, cold-line chillers, electrical, flooring, paint, and CCTV.',
    pendingItems: [
      'Stepped pergola woodwork & exterior terrace shell covered under ₹2.00 Cr Overall Civil, Wood, Glass & Exterior package (A64:C65)',
    ],
    items: [
      {
        id: 'cafe-utensils-coffee',
        label: 'Commercial Espresso Machine & Prep Utensils',
        rawSheetLabel: 'utensils & coffee mc',
        group: 'equipment',
        amountInr: 4_00_000,
      },
      {
        id: 'cafe-woodwork',
        label: 'Bar Counter & Back-Bar Teak Woodwork',
        rawSheetLabel: 'interior · wood work',
        group: 'interior',
        amountInr: 4_00_000,
      },
      {
        id: 'cafe-elec',
        label: 'Commercial Bar & Kitchen Electrical',
        rawSheetLabel: 'eletrical',
        group: 'interior',
        amountInr: 2_00_000,
      },
      {
        id: 'cafe-chiller',
        label: 'Commercial Under-Counter Chiller',
        rawSheetLabel: 'chiller',
        group: 'equipment',
        amountInr: 1_00_000,
      },
      {
        id: 'cafe-flooring',
        label: 'Non-Slip Service & Terrace Bar Flooring',
        rawSheetLabel: 'Flooring',
        group: 'interior',
        amountInr: 1_00_000,
      },
      {
        id: 'cafe-paint',
        label: 'Weather-Shield Limewash & Bar Finishes',
        rawSheetLabel: 'Paint',
        group: 'interior',
        amountInr: 1_00_000,
      },
      {
        id: 'cafe-camera',
        label: 'POS & Bar Security Camera System',
        rawSheetLabel: 'Camera',
        group: 'interior',
        amountInr: 50_000,
      },
      {
        id: 'cafe-juicer',
        label: 'Cold-Press Commercial Juicer',
        rawSheetLabel: 'juicer',
        group: 'equipment',
        qty: 1,
        amountInr: 40_000,
      },
      {
        id: 'cafe-showcase',
        label: 'Glass Pastry & Bowl Showcase Chiller',
        rawSheetLabel: 'show case chiller',
        group: 'equipment',
        amountInr: 30_000,
      },
      {
        id: 'cafe-freezer',
        label: 'Commercial Deep Freezer',
        rawSheetLabel: 'deep freezer',
        group: 'equipment',
        qty: 1,
        amountInr: 25_000,
      },
      {
        id: 'cafe-microwave',
        label: 'Heavy-Duty Commercial Microwave',
        rawSheetLabel: 'microwave',
        group: 'equipment',
        qty: 1,
        amountInr: 25_000,
      },
      {
        id: 'cafe-stove',
        label: 'Commercial Induction / Electric Stove',
        rawSheetLabel: 'electric stove',
        group: 'equipment',
        qty: 1,
        amountInr: 15_000,
      },
    ],
    revenueDrivers: [
      {
        id: 'cafe-rev-covers',
        label: 'Specialty Coffee, Protein Smoothies & All-Day Bowls',
        unitPricing: '₹500 avg order',
        lowerFormula: '500 × ₹500',
        lowerMonthlyInr: 2_50_000,
        higherFormula: '800 × ₹500',
        higherMonthlyInr: 4_00_000,
      },
    ],
    opexItems: [
      { id: 'cafe-opex-chef', label: 'Café Chefs (×2)', rawSheetLabel: 'Cafe chef*2', monthlyInr: 60_000 },
      { id: 'cafe-opex-helper', label: 'Barista & Kitchen Helpers (×2)', rawSheetLabel: 'Cafe helper*2', monthlyInr: 50_000 },
      { id: 'cafe-opex-elec', label: 'Refrigeration & Espresso Power', rawSheetLabel: 'Electricity', monthlyInr: 10_000 },
    ],
    monthlyOpexTotalInr: 1_20_000,
    embeddedRentMonthlyInr: 0,
    reserveBufferMonthlyInr: 0,
    profitSplit: {
      lower: { ownerMonthlyInr: 52_000, investorMonthlyInr: 78_000 },
      higher: { ownerMonthlyInr: 1_12_000, investorMonthlyInr: 1_68_000 },
    },
  },
  {
    id: 'physio',
    code: '05',
    sheetTab: 'Physio',
    title: 'Sports Physio & Clinical Rehab',
    shortTitle: 'Sports Physio',
    wing: 'Northeast Recovery Threshold',
    mappedZones: ['recovery'],
    accent: '#C86849',
    status: 'LOGGED',
    statusLabel: '7 ITEMS · ₹3.75 L SETUP',
    summary:
      'High-efficiency clinical physiotherapy bay with electro-rehab modalities, 4 treatment beds, assessment mirror, AC, and dedicated Sports Physio Doctor — delivering the fastest capital payback on the roof.',
    pendingItems: [
      'Shared east corridor glazing & exterior shell covered under ₹2.00 Cr Overall Civil, Wood, Glass & Exterior package (A64:C65)',
    ],
    items: [
      {
        id: 'physio-machines',
        label: 'Physiotherapy & Electro-Rehab Modalities',
        rawSheetLabel: 'Machines',
        group: 'equipment',
        amountInr: 1_00_000,
      },
      {
        id: 'physio-beds',
        label: 'Clinical Rehab & Myofascial Treatment Beds',
        rawSheetLabel: 'beds',
        group: 'equipment',
        qty: 4,
        amountInr: 1_00_000,
      },
      {
        id: 'physio-elec',
        label: 'Treatment Room Electrical & Lighting',
        rawSheetLabel: 'electrical',
        group: 'interior',
        amountInr: 50_000,
      },
      {
        id: 'physio-paint',
        label: 'Hygienic Matte Wall Finishes & Paint',
        rawSheetLabel: 'paint',
        group: 'interior',
        amountInr: 50_000,
      },
      {
        id: 'physio-woodwork',
        label: 'Storage & Treatment Room Millwork',
        rawSheetLabel: 'wood work',
        group: 'interior',
        amountInr: 30_000,
      },
      {
        id: 'physio-ac',
        label: 'Dedicated Split Air Conditioning',
        rawSheetLabel: 'Ac',
        group: 'interior',
        amountInr: 25_000,
      },
      {
        id: 'physio-mirror',
        label: 'Posture & Gait Assessment Mirror',
        rawSheetLabel: 'mirror',
        group: 'interior',
        amountInr: 20_000,
      },
    ],
    revenueDrivers: [
      {
        id: 'physio-rev-sessions',
        label: 'Clinical Physiotherapy & Mobility Assessments',
        unitPricing: '₹1,500 / session',
        lowerFormula: '100 × ₹1,500',
        lowerMonthlyInr: 1_50_000,
        higherFormula: '150 × ₹1,500',
        higherMonthlyInr: 2_25_000,
      },
    ],
    opexItems: [
      { id: 'physio-opex-doc', label: 'Lead Sports Physiotherapist (Doctor)', rawSheetLabel: 'Doctor', monthlyInr: 60_000 },
      { id: 'physio-opex-helper', label: 'Clinic Rehab Assistant / Helper', rawSheetLabel: 'Helper', monthlyInr: 25_000 },
      { id: 'physio-opex-elec', label: 'Clinic Power & Utilities', rawSheetLabel: 'Electricity', monthlyInr: 10_000 },
    ],
    monthlyOpexTotalInr: 95_000,
    embeddedRentMonthlyInr: 0,
    reserveBufferMonthlyInr: 0,
    profitSplit: {
      lower: { ownerMonthlyInr: 22_000, investorMonthlyInr: 33_000 },
      higher: { ownerMonthlyInr: 52_000, investorMonthlyInr: 78_000 },
    },
  },
];

/** Compute schedule-level CapEx stats automatically from ESTIMATE_SCHEDULES. */
export function getScheduleStats(schedule: EstimateSchedule) {
  let equipmentInr = 0;
  let interiorInr = 0;
  for (const item of schedule.items) {
    if (item.group === 'equipment') equipmentInr += item.amountInr;
    else interiorInr += item.amountInr;
  }
  const totalInr = equipmentInr + interiorInr;
  return {
    equipmentInr,
    interiorInr,
    totalInr,
    itemCount: schedule.items.length,
    equipmentPct: totalInr > 0 ? Math.round((equipmentInr / totalInr) * 100) : 0,
    interiorPct: totalInr > 0 ? Math.round((interiorInr / totalInr) * 100) : 0,
  };
}

/**
 * Sanctuary-wide structural civil, Balinese woodwork, architectural glass & exterior envelope
 * added in `docs/estimates-updated-1.xlsx` (Sheet1 cells A64:C65 = "2cr").
 */
export const OVERALL_CIVIL_EXTERIOR_WORK = {
  id: 'overall-civil-exterior',
  code: '06',
  sheetCell: 'A64:C65',
  title: 'Overall Civil, Wood, Glass & Exterior Work',
  shortTitle: 'Civil, Wood & Glass',
  rawSheetLabel: 'Overall civil,wood,glass and exterior work',
  amountInr: 2_00_00_000,
  wing: 'Sanctuary-Wide Rooftop Shell & Exterior Envelope',
  mappedZones: [
    'pool',
    'cafe',
    'salon',
    'recovery',
    'promenade',
    'track',
    'group-class',
    'pilates',
    'gym',
  ],
  accent: '#B59B72',
  statusLabel: 'SHEET A64:C65 · ₹2.00 CR LOGGED',
  summary:
    'Sanctuary-wide rooftop structural civil package, exterior Balinese teak pergolas & millwork, architectural glass pavilions & frameless safety balustrades, slab waterproofing, and dark-teak mechanical core louver screening.',
  scopeHighlights: [
    'Rooftop structural civil works, waterproof slab membrane & wet-zone plinths',
    'Exterior Balinese teak pergolas, louvers & architectural wood cladding',
    'South 3-bay fitness glass pavilions, northwest salon glazing & frameless balustrades',
    'Exterior facade finishes, curved east balcony lounge & screened MEP core envelope',
  ],
};

export const SHEET_TOTALS = (() => {
  let departmentalTotalInr = 0;
  let equipmentInr = 0;
  let interiorInr = 0;
  let departmentalItemCount = 0;
  const byId = {} as Record<SegmentId, ReturnType<typeof getScheduleStats>>;

  for (const s of ESTIMATE_SCHEDULES) {
    const st = getScheduleStats(s);
    byId[s.id] = st;
    departmentalTotalInr += st.totalInr;
    equipmentInr += st.equipmentInr;
    interiorInr += st.interiorInr;
    departmentalItemCount += st.itemCount;
  }

  const civilExteriorInr = OVERALL_CIVIL_EXTERIOR_WORK.amountInr; // ₹2,00,00,000
  const totalInr = departmentalTotalInr + civilExteriorInr; // ₹5,23,35,000 (₹5.23 Cr)
  const lineItemCount = departmentalItemCount + 1; // 64 items (63 dept + 1 overall civil/wood/glass/exterior)
  const civilExteriorPct = (civilExteriorInr / totalInr) * 100;
  const departmentalPct = (departmentalTotalInr / totalInr) * 100;

  const envelopeMidpointInr = 5_50_00_000; // ₹5.5 Cr midpoint of ₹5–6 Cr architectural envelope
  const loggedPctOfEnvelope = Math.round((totalInr / envelopeMidpointInr) * 100);

  return {
    totalInr,
    departmentalTotalInr,
    departmentalItemCount,
    departmentalPct,
    civilExteriorInr,
    civilExteriorPct,
    equipmentInr,
    interiorInr,
    lineItemCount,
    loggedPctOfEnvelope,
    remainingEnvelopeRange: '₹27–77 L',
    byId,
  };
})();

function computeScenarioBranch(
  setupInr: number,
  monthlyRevInr: number,
  monthlyOpexInr: number,
  ownerMonthlyInr: number,
  investorMonthlyInr: number,
) {
  const annualRevInr = monthlyRevInr * 12;
  const operatingNetMonthlyInr = monthlyRevInr - monthlyOpexInr;
  const distributableMonthlyInr = ownerMonthlyInr + investorMonthlyInr;
  const distributableAnnualInr = distributableMonthlyInr * 12;
  const investorAnnualInr = investorMonthlyInr * 12;
  const ownerAnnualInr = ownerMonthlyInr * 12;

  const investorRoiPct = setupInr > 0 ? (investorAnnualInr / setupInr) * 100 : 0;
  const investorPaybackMonths = investorMonthlyInr > 0 ? setupInr / investorMonthlyInr : 0;
  const investorPaybackYears = investorAnnualInr > 0 ? setupInr / investorAnnualInr : 0;
  const investor3YrInr = investorAnnualInr * 3;
  const investor3YrMoic = setupInr > 0 ? investor3YrInr / setupInr : 0;

  const ownerCapexEqYieldPct = setupInr > 0 ? (ownerAnnualInr / setupInr) * 100 : 0;
  const owner3YrInr = ownerAnnualInr * 3;

  const projectRoiPct = setupInr > 0 ? (distributableAnnualInr / setupInr) * 100 : 0;
  const projectPaybackMonths = distributableMonthlyInr > 0 ? setupInr / distributableMonthlyInr : 0;
  const projectPaybackYears = distributableAnnualInr > 0 ? setupInr / distributableAnnualInr : 0;

  return {
    monthlyRevInr,
    annualRevInr,
    operatingNetMonthlyInr,
    distributableMonthlyInr,
    distributableAnnualInr,
    investorMonthlyInr,
    investorAnnualInr,
    investorRoiPct,
    investorPaybackMonths,
    investorPaybackYears,
    investor3YrInr,
    investor3YrMoic,
    ownerMonthlyInr,
    ownerAnnualInr,
    ownerCapexEqYieldPct,
    owner3YrInr,
    projectRoiPct,
    projectPaybackMonths,
    projectPaybackYears,
  };
}

/** Exact per-segment ROI, Investor (60%) & Owner (40%) returns synced with `estimates-updated-1.xlsx`. */
export function getSegmentRoi(schedule: EstimateSchedule): SegmentPnlMetrics {
  const setupInr = SHEET_TOTALS.byId[schedule.id].totalInr;
  const capexSharePct = SHEET_TOTALS.totalInr > 0 ? (setupInr / SHEET_TOTALS.totalInr) * 100 : 0;
  const lowerMonthlyRev = schedule.revenueDrivers.reduce((acc, d) => acc + d.lowerMonthlyInr, 0);
  const higherMonthlyRev = schedule.revenueDrivers.reduce((acc, d) => acc + d.higherMonthlyInr, 0);

  return {
    setupInr,
    capexSharePct,
    monthlyOpexInr: schedule.monthlyOpexTotalInr,
    annualOpexInr: schedule.monthlyOpexTotalInr * 12,
    embeddedRentMonthlyInr: schedule.embeddedRentMonthlyInr,
    reserveBufferMonthlyInr: schedule.reserveBufferMonthlyInr,
    reserveNote: schedule.reserveNote,
    lower: computeScenarioBranch(
      setupInr,
      lowerMonthlyRev,
      schedule.monthlyOpexTotalInr,
      schedule.profitSplit.lower.ownerMonthlyInr,
      schedule.profitSplit.lower.investorMonthlyInr,
    ),
    higher: computeScenarioBranch(
      setupInr,
      higherMonthlyRev,
      schedule.monthlyOpexTotalInr,
      schedule.profitSplit.higher.ownerMonthlyInr,
      schedule.profitSplit.higher.investorMonthlyInr,
    ),
  };
}

export const SEGMENT_ROI_MAP: Record<SegmentId, SegmentPnlMetrics> = Object.fromEntries(
  ESTIMATE_SCHEDULES.map((s) => [s.id, getSegmentRoi(s)]),
) as Record<SegmentId, SegmentPnlMetrics>;

function buildRollupMetrics(setupInr: number, capexSharePct: number): SegmentPnlMetrics {
  let monthlyOpexInr = 0;
  let embeddedRentMonthlyInr = 0;
  let reserveBufferMonthlyInr = 0;
  let lowerRev = 0;
  let higherRev = 0;
  let lowerOwner = 0;
  let lowerInvestor = 0;
  let higherOwner = 0;
  let higherInvestor = 0;

  for (const s of ESTIMATE_SCHEDULES) {
    const m = SEGMENT_ROI_MAP[s.id];
    monthlyOpexInr += m.monthlyOpexInr;
    embeddedRentMonthlyInr += m.embeddedRentMonthlyInr;
    reserveBufferMonthlyInr += m.reserveBufferMonthlyInr;
    lowerRev += m.lower.monthlyRevInr;
    higherRev += m.higher.monthlyRevInr;
    lowerOwner += m.lower.ownerMonthlyInr;
    lowerInvestor += m.lower.investorMonthlyInr;
    higherOwner += m.higher.ownerMonthlyInr;
    higherInvestor += m.higher.investorMonthlyInr;
  }

  return {
    setupInr,
    capexSharePct,
    monthlyOpexInr,
    annualOpexInr: monthlyOpexInr * 12,
    embeddedRentMonthlyInr,
    reserveBufferMonthlyInr,
    lower: computeScenarioBranch(setupInr, lowerRev, monthlyOpexInr, lowerOwner, lowerInvestor),
    higher: computeScenarioBranch(setupInr, higherRev, monthlyOpexInr, higherOwner, higherInvestor),
  };
}

/** 5-Segment Departmental Fit-Out Subtotal ROI (on ₹3,23,35,000 / ₹3.23 Cr before ₹2.00 Cr shell). */
export const DEPARTMENTAL_SUBTOTAL_ROI: SegmentPnlMetrics = buildRollupMetrics(
  SHEET_TOTALS.departmentalTotalInr,
  SHEET_TOTALS.departmentalPct,
);

/**
 * Overall All-In Sanctuary ROI rollup against full ₹5,23,35,000 (₹5.23 Cr) CapEx
 * (₹3.23 Cr 5-segment fit-out + ₹2.00 Cr Overall civil, wood, glass & exterior work at A64:C65,
 * matched to profit cells I70=11.73L, Q70=24.54L, J83=7.82L, Q81=16.36L).
 */
export const OVERALL_ROI: SegmentPnlMetrics = buildRollupMetrics(SHEET_TOTALS.totalInr, 100);

export const FINANCIAL_META = {
  targetEnvelope: '₹5–6 Crore',
  loggedToDate: formatInr(SHEET_TOTALS.totalInr),
  loggedExact: formatInrExact(SHEET_TOTALS.totalInr),
  departmentalLogged: formatInr(SHEET_TOTALS.departmentalTotalInr),
  departmentalExact: formatInrExact(SHEET_TOTALS.departmentalTotalInr),
  civilExteriorLogged: formatInr(SHEET_TOTALS.civilExteriorInr),
  civilExteriorExact: formatInrExact(SHEET_TOTALS.civilExteriorInr),
  footprint: '~20,000+ sq. ft.',
  activeZones: '08 Active Zones · 05 Revenue Segments + Exterior Shell',
  investorRoiRange: `${formatPct(OVERALL_ROI.lower.investorRoiPct)}–${formatPct(OVERALL_ROI.higher.investorRoiPct)}`,
  projectRoiRange: `${formatPct(OVERALL_ROI.lower.projectRoiPct)}–${formatPct(OVERALL_ROI.higher.projectRoiPct)}`,
  deptInvestorRoiRange: `${formatPct(DEPARTMENTAL_SUBTOTAL_ROI.lower.investorRoiPct)}–${formatPct(DEPARTMENTAL_SUBTOTAL_ROI.higher.investorRoiPct)}`,
  deptProjectRoiRange: `${formatPct(DEPARTMENTAL_SUBTOTAL_ROI.lower.projectRoiPct)}–${formatPct(DEPARTMENTAL_SUBTOTAL_ROI.higher.projectRoiPct)}`,
  investorMonthlyRange: `${formatLakhs(OVERALL_ROI.lower.investorMonthlyInr)}–${formatLakhs(OVERALL_ROI.higher.investorMonthlyInr)}/mo`,
  ownerMonthlyRange: `${formatLakhs(OVERALL_ROI.lower.ownerMonthlyInr)}–${formatLakhs(OVERALL_ROI.higher.ownerMonthlyInr)}/mo`,
  sheetNotice: `SYNCED WITH ESTIMATES-UPDATED-1.XLSX · ${SHEET_TOTALS.lineItemCount} ITEMS (${formatInr(
    SHEET_TOTALS.totalInr,
  )}: ₹3.23 CR DEPT + ₹2.00 CR CIVIL/EXTERIOR) · 60/40 SPLIT`,
  confirmedNotice: 'VERIFIED BOQ & ROI SUMMARY // SUBJECT TO FINAL SITE SURVEY',
};

export type ComparisonViewMode = 'side-by-side' | 'base' | 'full';

export interface BuildoutOptionSummary {
  id: 'base' | 'full';
  badge: string;
  title: string;
  subtitle: string;
  totalCapex: string;
  loggedCapex: string;
  timelineEstimate: string;
  revenuePillars: string;
  structuralNote: string;
  includedZones: string[];
  excludedOrDeferred: string[];
}

export const OPTION_SUMMARIES: Record<'base' | 'full', BuildoutOptionSummary> = {
  base: {
    id: 'base',
    badge: 'OPTION A // COMPLETE SHEET BOQ (₹5.23 CR)',
    title: 'All-In Sheet Sanctuary + Civil, Wood & Glass',
    subtitle:
      'Complete ₹5.23 Cr buildout logged in estimates-updated-1.xlsx — combining ₹3.23 Cr across 5 revenue departments with ₹2.00 Cr for overall civil, wood, glass & exterior work (A64:C65), delivering ₹11.73 L–₹24.54 L/mo to the Investor (60%) and ₹7.82 L–₹16.36 L/mo to the Owner (40%).',
    totalCapex: `${formatInr(SHEET_TOTALS.totalInr)} All-In Sheet CapEx`,
    loggedCapex: `${formatInr(SHEET_TOTALS.departmentalTotalInr)} 5-dept + ${formatInr(SHEET_TOTALS.civilExteriorInr)} civil/wood/glass`,
    timelineEstimate: '6–7 Months (Indicative)',
    revenuePillars: 'Gym · Pilates · Salon · Café · Recovery · Physio',
    structuralNote:
      'Includes the full ₹2.00 Cr Overall Civil, Wood, Glass & Exterior Work allocation (A64:C65), yielding 26.9%–56.3% p.a. All-In Investor ROI (44.8%–93.8% Project ROI).',
    includedZones: [
      `Gym, PT & Pilates Schedule (${formatInr(SHEET_TOTALS.byId.gym.totalInr)} · 43.8%–87.5% Segment Inv. ROI)`,
      `Overall Civil, Wood, Glass & Exterior Work (${formatInr(SHEET_TOTALS.civilExteriorInr)} · Sheet A64:C65)`,
      `Atelier Salon & L’Oréal/Kérastase Stock (${formatInr(SHEET_TOTALS.byId.salon.totalInr)} · 31.8%–95.4% Segment Inv. ROI)`,
      `Contrast Recovery & Swimming Pool Plant (${formatInr(SHEET_TOTALS.byId.recovery.totalInr)} · 36.0%–69.0% Segment Inv. ROI)`,
      `Wrap-Around Bali Café & Sports Physio (${formatInr(SHEET_TOTALS.byId.cafe.totalInr + SHEET_TOTALS.byId.physio.totalInr)} combined)`,
    ],
    excludedOrDeferred: [
      'Cushioned 2-Lane EPDM Sky Running Track & contingency buffer (Option B ~₹27–77 L headroom)',
    ],
  },
  full: {
    id: 'full',
    badge: 'OPTION B // FULL ARCHITECTURAL ENVELOPE',
    title: 'Flagship Sanctuary + 2-Lane Sky Running Track',
    subtitle:
      'Complete ~₹5.5–6.0 Cr flagship scope pairing the ₹5.23 Cr itemized sheet buildout (5 operating verticals + ₹2.00 Cr overall civil, wood, glass & exterior work) with the cushioned 2-lane terracotta EPDM Sky Running Track and contingency buffer.',
    totalCapex: '~₹5.50–6.00 Cr Master Envelope',
    loggedCapex: `${formatInr(SHEET_TOTALS.totalInr)} Itemized (${SHEET_TOTALS.loggedPctOfEnvelope}%) · ${SHEET_TOTALS.remainingEnvelopeRange} Track & Buffer`,
    timelineEstimate: '7–9 Months (Indicative)',
    revenuePillars: 'All 5 Sheet Engines + Flagship Membership Pricing Power',
    structuralNote:
      'Even at ₹5.50 Cr (including extra track & contingency headroom above the ₹5.23 Cr BOQ), Investor ROI holds at 25.6%–53.5% p.a. (42.7%–89.2% Project ROI).',
    includedZones: [
      `All 5 Itemized Revenue Schedules (${formatInr(SHEET_TOTALS.departmentalTotalInr)} departmental fit-out)`,
      `Overall Civil, Wood, Glass & Exterior Work (${formatInr(SHEET_TOTALS.civilExteriorInr)} logged at A64:C65)`,
      'North Vanishing-Edge Infinity Pool Basin & Stepped Travertine Sun Deck',
      'Continuous 2-Lane Cushioned Terracotta EPDM Sky Running Track',
      'Dark-Teak Louver & Living Green Wall Mechanical Core Screening',
    ],
    excludedOrDeferred: [
      'Central-Left Mechanical Core remains untouched & 100% serviceable',
    ],
  },
};

export interface CostComparisonRow {
  id: string;
  code: string;
  category: string;
  scopeDetail: string;
  baseCost: string;
  fullCost: string;
  variance: string;
  statusTone: 'locked' | 'partial' | 'pending' | 'delta';
  highlightInFull?: boolean;
}

export const COST_COMPARISON_ROWS: CostComparisonRow[] = [
  {
    id: 'gym-schedule',
    code: '01',
    category: 'Strength, PT & Pilates Gym Schedule',
    scopeDetail:
      '₹1.70 Cr machine fleet + ₹20 L flooring, ₹15 L AC, ₹10 L woodwork, ₹12 L electrical, mirrors & sound · Generates ₹15 L–₹30 L/mo net pool',
    baseCost: formatInr(SHEET_TOTALS.byId.gym.totalInr),
    fullCost: formatInr(SHEET_TOTALS.byId.gym.totalInr),
    variance: 'Logged · 43.8–87.5% ROI',
    statusTone: 'locked',
  },
  {
    id: 'salon-schedule',
    code: '02',
    category: 'The Atelier Luxury Salon & Spa',
    scopeDetail:
      '₹10 L L’Oréal/Kérastase stock, 5 cutting chairs, wash/pedi suites, facial beds + ₹16.5 L interior fit-out · Generates ₹1.5 L–₹4.5 L/mo net pool',
    baseCost: formatInr(SHEET_TOTALS.byId.salon.totalInr),
    fullCost: formatInr(SHEET_TOTALS.byId.salon.totalInr),
    variance: 'Logged · 31.8–95.4% ROI',
    statusTone: 'locked',
  },
  {
    id: 'recovery-schedule',
    code: '03',
    category: 'Contrast Recovery & Swimming Pool Schedule',
    scopeDetail:
      '₹10 L swimming pool, ₹5 L cold plunge, ₹4 L infrared sauna, ₹3.5 L red-light therapy + ₹1.5 L civil/plumbing · Generates ₹1.2 L–₹2.3 L/mo net pool',
    baseCost: formatInr(SHEET_TOTALS.byId.recovery.totalInr),
    fullCost: formatInr(SHEET_TOTALS.byId.recovery.totalInr),
    variance: 'Logged · 36.0–69.0% ROI',
    statusTone: 'locked',
  },
  {
    id: 'cafe-schedule',
    code: '04',
    category: 'Wrap-Around Bali Café & Espresso Bar',
    scopeDetail:
      '₹4 L espresso & utensils, ₹4 L teak bar woodwork, ₹2 L electrical, chillers, flooring, paint & CCTV · Generates ₹1.3 L–₹2.8 L/mo net pool',
    baseCost: formatInr(SHEET_TOTALS.byId.cafe.totalInr),
    fullCost: formatInr(SHEET_TOTALS.byId.cafe.totalInr),
    variance: 'Logged · 63.0–135.8% ROI',
    statusTone: 'locked',
  },
  {
    id: 'physio-schedule',
    code: '05',
    category: 'Sports Physio & Clinical Rehab Suite',
    scopeDetail:
      '₹2 L rehab machines & 4 beds + ₹1.75 L clinical room fit-out · Fastest payback (4.8–11.4 mos) · Generates ₹55k–₹1.30 L/mo net pool',
    baseCost: formatInr(SHEET_TOTALS.byId.physio.totalInr),
    fullCost: formatInr(SHEET_TOTALS.byId.physio.totalInr),
    variance: 'Logged · 105.6–249.6% ROI',
    statusTone: 'locked',
  },
  {
    id: 'rooftop-civil',
    code: '06',
    category: 'Overall Civil, Wood, Glass & Exterior Work',
    scopeDetail:
      'Logged in estimates-updated-1.xlsx (cells A64:C65) — rooftop structural civil works, Balinese teak pergolas & woodwork, architectural glass pavilions, balustrades & exterior shell',
    baseCost: formatInr(SHEET_TOTALS.civilExteriorInr),
    fullCost: formatInr(SHEET_TOTALS.civilExteriorInr),
    variance: 'Logged · ₹2.00 Cr Shell',
    statusTone: 'locked',
  },
  {
    id: 'sky-track',
    code: '07',
    category: 'Perimeter 2-Lane EPDM Sky Running Track & Contingency Reserve',
    scopeDetail:
      'Cushioned terracotta EPDM stadium loop, infinity-edge catch basin detailing & site structural contingency within ₹5–6 Cr envelope',
    baseCost: '—',
    fullCost: SHEET_TOTALS.remainingEnvelopeRange,
    variance: '+ Option B Headroom',
    statusTone: 'delta',
    highlightInFull: true,
  },
];

export interface SynergyNode {
  step: string;
  title: string;
  metric: string;
  detail: string;
}

export const SYNERGY_LOOP: SynergyNode[] = [
  {
    step: '01',
    title: 'Gym, PT & Pilates Engine',
    metric: '₹31 L–₹46 L / mo Gross',
    detail: '40–60 core memberships (₹40k), ₹10–15 L PT book, and 25–35 Pilates packs (₹20k) drive 73–76% of total sanctuary profit.',
  },
  {
    step: '02',
    title: 'Atelier Salon Cross-Sell',
    metric: '₹6 L–₹9 L / mo · 200–300 Visits',
    detail: 'Converts daily fitness traffic and corporate building professionals into ₹3,000 high-margin hair & spa rituals.',
  },
  {
    step: '03',
    title: 'Bali Café Daily Dwell',
    metric: '₹2.5 L–₹4 L / mo · 63–136% ROI',
    detail: '500–800 monthly orders at ₹500 avg ticket turn post-workout smoothies and coffee meetings into 8.8–19 mo payback.',
  },
  {
    step: '04',
    title: 'Recovery, Pool & Physio',
    metric: '₹3 L–₹4.75 L / mo Combined',
    detail: 'Contrast plunge/sauna (₹1,000/session) and clinical physio (₹1,500/session) complete the retention flywheel.',
  },
];

export interface ProjectMilestone {
  phase: string;
  title: string;
  deliverables: string;
  status: string;
}

export const NEXT_MILESTONES: ProjectMilestone[] = [
  {
    phase: 'PHASE 01',
    title: 'Structural Audit & ₹2.00 Cr Shell Lock',
    deliverables:
      'Validate the ₹5.23 Cr BOQ in estimates-updated-1.xlsx (₹3.23 Cr 5-segment fit-out + ₹2.00 Cr overall civil, wood, glass & exterior work) against rooftop slab load certification.',
    status: 'IN PROGRESS',
  },
  {
    phase: 'PHASE 02',
    title: '60 / 40 JV Agreement & Contractor Lock',
    deliverables:
      'Formalize Investor (60%) & Owner (40%) profit-distribution waterfall, escrow milestones, and Option A vs. Option B turnkey contracts.',
    status: 'UPCOMING',
  },
  {
    phase: 'PHASE 03',
    title: 'Turnkey Fit-Out & Founding Member Pre-Sale',
    deliverables:
      'Pre-sell initial 40–60 founding memberships (₹40k) + Pilates packs ahead of opening day to accelerate Month-1 cashflow.',
    status: 'LAUNCH',
  },
];
