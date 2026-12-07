import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Hammer,
  Layers,
  Package,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  COST_COMPARISON_ROWS,
  DEPARTMENTAL_SUBTOTAL_ROI,
  ESTIMATE_SCHEDULES,
  FINANCIAL_DATA_STATUS,
  FINANCIAL_META,
  INVESTOR_PROFIT_SHARE_PCT,
  NEXT_MILESTONES,
  OPTION_SUMMARIES,
  OVERALL_CIVIL_EXTERIOR_WORK,
  OVERALL_ROI,
  OWNER_PROFIT_SHARE_PCT,
  SEGMENT_ROI_MAP,
  SHEET_TOTALS,
  SYNERGY_LOOP,
  formatInr,
  formatInrExact,
  formatLakhs,
  formatPct,
  getScheduleStats,
  type ComparisonViewMode,
  type EstimateSchedule,
  type RoiCadence,
  type RoiScenario,
  type SegmentPnlMetrics,
} from '../data/financials';
import { hud } from '../lib/hud';
import { EASE } from '../lib/motion';
import { Eyebrow, MaskLine, Reveal } from './Primitives';
import { SitePlan } from './SitePlan';

const BASE_ZONES = ['pool', 'cafe', 'salon', 'recovery', 'promenade', 'group-class', 'pilates', 'gym'];
const FULL_ZONES = [
  'pool',
  'cafe',
  'salon',
  'recovery',
  'promenade',
  'track',
  'group-class',
  'pilates',
  'gym',
];

function formatCashByCadence(
  metrics: SegmentPnlMetrics,
  who: 'investor' | 'owner' | 'combined' | 'rev',
  scenario: RoiScenario,
  cadence: RoiCadence,
): string {
  const pick = (branch: SegmentPnlMetrics['lower']) => {
    if (who === 'investor') {
      return cadence === 'monthly' ? branch.investorMonthlyInr : branch.investorAnnualInr;
    }
    if (who === 'owner') {
      return cadence === 'monthly' ? branch.ownerMonthlyInr : branch.ownerAnnualInr;
    }
    if (who === 'rev') {
      return cadence === 'monthly' ? branch.monthlyRevInr : branch.annualRevInr;
    }
    return cadence === 'monthly' ? branch.distributableMonthlyInr : branch.distributableAnnualInr;
  };

  if (scenario === 'lower') return formatLakhs(pick(metrics.lower));
  if (scenario === 'higher') return formatLakhs(pick(metrics.higher));
  return `${formatLakhs(pick(metrics.lower))} – ${formatLakhs(pick(metrics.higher))}`;
}

function formatRoiByScenario(
  lowPct: number,
  highPct: number,
  scenario: RoiScenario,
): string {
  if (scenario === 'lower') return formatPct(lowPct);
  if (scenario === 'higher') return formatPct(highPct);
  return `${formatPct(lowPct)} – ${formatPct(highPct)}`;
}

function formatPaybackByScenario(
  lowMonths: number,
  highMonths: number,
  scenario: RoiScenario,
): string {
  if (scenario === 'lower') return `${lowMonths.toFixed(1)} mos`;
  if (scenario === 'higher') return `${highMonths.toFixed(1)} mos`;
  return `${highMonths.toFixed(1)} – ${lowMonths.toFixed(1)} mos`;
}

export function CaseSection() {
  const [activeScheduleId, setActiveScheduleId] = useState<EstimateSchedule['id']>('gym');
  const [groupFilter, setGroupFilter] = useState<'all' | 'equipment' | 'interior'>('all');
  const [expandAllRows, setExpandAllRows] = useState<boolean>(false);
  const [scenario, setScenario] = useState<RoiScenario>('range');
  const [cadence, setCadence] = useState<RoiCadence>('monthly');
  const [viewMode, setViewMode] = useState<ComparisonViewMode>('side-by-side');
  const [activeOption, setActiveOption] = useState<'base' | 'full'>('full');
  const [soloCase] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).has('soloCase');
    }
    return false;
  });

  const activeSchedule =
    ESTIMATE_SCHEDULES.find((s) => s.id === activeScheduleId) ?? ESTIMATE_SCHEDULES[0];
  const activeStats = getScheduleStats(activeSchedule);
  const activeRoi = SEGMENT_ROI_MAP[activeSchedule.id];
  const maxItemInSchedule = Math.max(...activeSchedule.items.map((i) => i.amountInr), 1);

  const visibleItems = activeSchedule.items.filter((item) =>
    groupFilter === 'all' ? true : item.group === groupFilter,
  );

  const selectSchedule = (s: EstimateSchedule) => {
    setActiveScheduleId(s.id);
    setGroupFilter('all');
    hud.setFocus('case', s.mappedZones);
  };

  const switchOption = (opt: 'base' | 'full') => {
    setActiveOption(opt);
    hud.setFocus('case', opt === 'full' ? FULL_ZONES : BASE_ZONES);
  };

  const optSummary = OPTION_SUMMARIES[activeOption];
  const equipPctGlobal = Math.round((SHEET_TOTALS.equipmentInr / SHEET_TOTALS.totalInr) * 100);
  const interiorPctGlobal = Math.round((SHEET_TOTALS.interiorInr / SHEET_TOTALS.totalInr) * 100);
  const civilExteriorPctGlobal = 100 - equipPctGlobal - interiorPctGlobal;
  const cadenceSuffix = cadence === 'monthly' ? '/ mo' : '/ yr';
  const altCadenceSuffix = cadence === 'monthly' ? '/ yr' : '/ mo';
  const altCadence: RoiCadence = cadence === 'monthly' ? 'annual' : 'monthly';

  // Full-envelope stress test at ₹5.50 Cr midpoint
  const fullEnvelopeInr = 5_50_00_000;
  const fullEnvInvRoiLow = (OVERALL_ROI.lower.investorAnnualInr / fullEnvelopeInr) * 100;
  const fullEnvInvRoiHigh = (OVERALL_ROI.higher.investorAnnualInr / fullEnvelopeInr) * 100;

  return (
    <section
      id="case"
      data-chapter="case"
      className={
        soloCase
          ? 'fixed inset-0 z-[90] overflow-y-auto bg-obsidian px-5 py-12 text-travertine md:px-10'
          : 'relative border-t hairline bg-obsidian px-5 py-28 text-travertine md:px-10 md:py-40'
      }
    >
      <div className="mx-auto max-w-[1440px]">
        {/* =================================================================== */}
        {/* CHAPTER HEADER + 4 EXECUTIVE ANCHOR CALLOUTS                        */}
        {/* =================================================================== */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index="09" className="text-brass">
              The Investment Case // Segment ROI · Investor &amp; Owner Returns · BOQ
            </Eyebrow>
            <h2 className="display mt-4 text-[clamp(2.9rem,6.4vw,7rem)]">
              <MaskLine>Disciplined CapEx.</MaskLine>
              <MaskLine delay={0.1} className="italic text-brass">
                Compounding returns.
              </MaskLine>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone">
              Synced cell-for-cell with{' '}
              <code className="font-mono text-xs text-travertine">
                docs/estimates-updated-1.xlsx
              </code>
              : five itemized operating verticals (
              <span className="text-travertine">{FINANCIAL_META.departmentalLogged}</span>) plus
              overall civil, wood, glass &amp; exterior work (
              <span className="text-travertine">{FINANCIAL_META.civilExteriorLogged}</span>)
              totaling <span className="text-brass">{FINANCIAL_META.loggedToDate}</span> (
              {FINANCIAL_META.loggedExact}), paired with a{' '}
              <span className="text-brass">60% Investor / 40% Owner</span> profit split.
            </p>
          </div>

          <Reveal className="lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {/* KPI 1: Investor ROI */}
              <div className="rounded-[6px] border border-brass/50 bg-charcoal p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="eyebrow text-[9.5px] text-brass">Investor ROI (60% Share)</p>
                  <span className="rounded-full bg-brass/15 px-2 py-0.5 font-mono text-[9.5px] text-brass">
                    {OVERALL_ROI.higher.investorPaybackMonths.toFixed(1)}–
                    {OVERALL_ROI.lower.investorPaybackMonths.toFixed(1)} mo payback
                  </span>
                </div>
                <p className="display mt-1.5 text-4xl text-travertine md:text-[40px]">
                  {FINANCIAL_META.investorRoiRange}{' '}
                  <span className="font-mono text-xs uppercase tracking-wider text-brass">p.a.</span>
                </p>
                <p className="mt-1.5 font-mono text-[10.5px] text-stone">
                  {FINANCIAL_META.investorMonthlyRange} ·{' '}
                  {formatInr(OVERALL_ROI.lower.investorAnnualInr)}–
                  {formatInr(OVERALL_ROI.higher.investorAnnualInr)}/yr
                </p>
              </div>

              {/* KPI 2: Owner Return */}
              <div className="rounded-[6px] border border-palm/45 bg-charcoal p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="eyebrow text-[9.5px] text-palm">Owner Return (40% Share)</p>
                  <span className="rounded-full bg-palm/20 px-2 py-0.5 font-mono text-[9.5px] text-[#96C7A8]">
                    + ₹5.5 L/mo rent
                  </span>
                </div>
                <p className="display mt-1.5 text-4xl text-travertine md:text-[40px]">
                  {FINANCIAL_META.ownerMonthlyRange}
                </p>
                <p className="mt-1.5 font-mono text-[10.5px] text-stone">
                  {formatLakhs(OVERALL_ROI.lower.ownerAnnualInr)}–
                  {formatInr(OVERALL_ROI.higher.ownerAnnualInr)}/yr ·{' '}
                  {formatPct(OVERALL_ROI.lower.ownerCapexEqYieldPct)}–
                  {formatPct(OVERALL_ROI.higher.ownerCapexEqYieldPct)} CapEx-eq.
                </p>
              </div>

              {/* KPI 3: Overall Project ROI */}
              <div className="rounded-[6px] border hairline bg-basalt p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="eyebrow text-[9.5px] text-stone">Overall Sanctuary ROI (100%)</p>
                  <span className="font-mono text-[9.5px] text-brass">
                    {OVERALL_ROI.higher.projectPaybackMonths.toFixed(1)}–
                    {OVERALL_ROI.lower.projectPaybackMonths.toFixed(1)} mo payback
                  </span>
                </div>
                <p className="display mt-1.5 text-4xl text-brass md:text-[40px]">
                  {FINANCIAL_META.projectRoiRange}{' '}
                  <span className="font-mono text-xs uppercase tracking-wider text-stone">p.a.</span>
                </p>
                <p className="mt-1.5 font-mono text-[10.5px] text-stone">
                  {formatLakhs(OVERALL_ROI.lower.distributableMonthlyInr)}–
                  {formatLakhs(OVERALL_ROI.higher.distributableMonthlyInr)}/mo net distributable pool
                </p>
              </div>

              {/* KPI 4: Itemized CapEx */}
              <div className="rounded-[6px] border hairline bg-basalt p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="eyebrow text-[9.5px] text-stone">All-In Itemized CapEx</p>
                  <span className="font-mono text-[9.5px] text-brass">
                    {SHEET_TOTALS.lineItemCount} BOQ rows
                  </span>
                </div>
                <p className="display mt-1.5 text-4xl text-travertine md:text-[40px]">
                  {FINANCIAL_META.loggedToDate}
                </p>
                <p className="mt-1.5 font-mono text-[10.5px] text-stone">
                  {FINANCIAL_META.departmentalLogged} 5-dept + {FINANCIAL_META.civilExteriorLogged}{' '}
                  civil, wood &amp; glass
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* =================================================================== */}
        {/* 01 // INVESTOR & OWNER RETURN ARCHITECTURE                          */}
        {/* =================================================================== */}
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">
                01 // STAKEHOLDER RETURN ARCHITECTURE (60% INVESTOR · 40% OWNER)
              </p>
              <h3 className="display mt-1.5 text-4xl md:text-5xl">
                What the <em className="text-brass">Investor</em> &amp;{' '}
                <em className="text-palm">Owner</em> receive.
              </h3>
            </div>

            {/* Interactive Scenario & Cadence Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="tablist"
                aria-label="Projection scenario selector"
                className="inline-flex rounded-full border hairline bg-basalt p-1"
              >
                {(
                  [
                    { id: 'range', label: 'Range (Low → High)' },
                    { id: 'lower', label: 'Lower Side' },
                    { id: 'higher', label: 'Higher Side' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={scenario === s.id}
                    onClick={() => setScenario(s.id)}
                    className={`rounded-full px-3.5 py-1.5 eyebrow text-[9px] transition-colors ${
                      scenario === s.id
                        ? 'bg-brass text-obsidian font-medium'
                        : 'text-stone hover:text-travertine'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div
                role="tablist"
                aria-label="Cashflow cadence selector"
                className="inline-flex rounded-full border hairline bg-basalt p-1"
              >
                {(
                  [
                    { id: 'monthly', label: 'Monthly' },
                    { id: 'annual', label: 'Annual (×12)' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={cadence === c.id}
                    onClick={() => setCadence(c.id)}
                    className={`rounded-full px-3.5 py-1.5 eyebrow text-[9px] transition-colors ${
                      cadence === c.id
                        ? 'bg-travertine text-obsidian font-medium'
                        : 'text-stone hover:text-travertine'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Side-by-Side Investor (60%) & Owner (40%) Monumental Cards */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* INVESTOR 60% PANEL */}
            <div className="flex flex-col justify-between rounded-[6px] border border-brass/45 bg-charcoal p-6 md:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brass/20 text-brass">
                      <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="eyebrow text-[10px] text-brass">
                        CAPITAL PARTNER // {INVESTOR_PROFIT_SHARE_PCT}% PROFIT SHARE
                      </p>
                      <p className="text-xs text-stone">
                        Calculated against {FINANCIAL_META.loggedToDate} ({FINANCIAL_META.loggedExact}) setup CapEx
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-brass px-3 py-1 font-mono text-[10px] font-semibold text-obsidian">
                    60% NET POOL
                  </span>
                </div>

                {/* Primary Cash Return & ROI Row */}
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-[9.5px] text-stone">
                      Investor Net Payout ({cadence === 'monthly' ? 'Monthly' : 'Annual'})
                    </p>
                    <p className="display mt-1.5 text-4xl text-travertine md:text-5xl">
                      {formatCashByCadence(OVERALL_ROI, 'investor', scenario, cadence)}
                      <span className="ml-1.5 font-mono text-xs text-brass">{cadenceSuffix}</span>
                    </p>
                    <p className="mt-1 font-mono text-xs text-stone">
                      Equiv. {formatCashByCadence(OVERALL_ROI, 'investor', scenario, altCadence)}{' '}
                      {altCadenceSuffix}
                    </p>
                  </div>

                  <div className="rounded-[5px] border border-brass/30 bg-obsidian/70 p-4">
                    <p className="eyebrow text-[9.5px] text-brass">Annual Investor ROI</p>
                    <p className="display mt-1 text-4xl text-brass md:text-[42px]">
                      {formatRoiByScenario(
                        OVERALL_ROI.lower.investorRoiPct,
                        OVERALL_ROI.higher.investorRoiPct,
                        scenario,
                      )}
                      <span className="ml-1 font-mono text-xs text-stone">p.a.</span>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-travertine/85">
                      Payback:{' '}
                      <span className="text-brass">
                        {formatPaybackByScenario(
                          OVERALL_ROI.lower.investorPaybackMonths,
                          OVERALL_ROI.higher.investorPaybackMonths,
                          scenario,
                        )}
                      </span>{' '}
                      ({OVERALL_ROI.higher.investorPaybackYears.toFixed(1)}–
                      {OVERALL_ROI.lower.investorPaybackYears.toFixed(1)} yrs)
                    </p>
                  </div>
                </div>

                {/* Per-Segment Investor Cashflow Breakdown (Matches Sheet Rows 64-70) */}
                <div className="mt-6">
                  <div className="flex items-center justify-between eyebrow text-[9.5px] text-stone">
                    <span>INVESTOR PAYOUT BY SEGMENT (SHEET ROWS 64–70)</span>
                    <span className="text-brass">60% OF EACH VERTICAL</span>
                  </div>

                  <div className="mt-3 space-y-2">
                    {ESTIMATE_SCHEDULES.map((s) => {
                      const m = SEGMENT_ROI_MAP[s.id];
                      const sharePct =
                        (m.higher.investorMonthlyInr / OVERALL_ROI.higher.investorMonthlyInr) * 100;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => selectSchedule(s)}
                          className="group w-full rounded-[4px] border border-travertine/8 bg-obsidian/55 px-3.5 py-2 text-left transition-colors hover:border-brass/40"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span
                                style={{ backgroundColor: s.accent }}
                                className="h-2 w-2 rounded-full"
                              />
                              <span className="font-medium text-travertine group-hover:text-brass">
                                {s.shortTitle}
                              </span>
                              <span className="font-mono text-[10px] text-stone">
                                ({formatRoiByScenario(m.lower.investorRoiPct, m.higher.investorRoiPct, scenario)} ROI)
                              </span>
                            </div>
                            <span className="font-mono text-xs font-medium text-brass">
                              {formatCashByCadence(m, 'investor', scenario, cadence)} {cadenceSuffix}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-basalt">
                            <div
                              style={{ width: `${Math.max(4, sharePct)}%`, backgroundColor: s.accent }}
                              className="h-full rounded-full"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3-Year Cumulative Investor Multiple Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4 font-mono text-xs">
                <span className="text-stone">36-Month Cumulative Investor Distributions:</span>
                <span className="font-semibold text-travertine">
                  {scenario === 'lower'
                    ? `${formatInr(OVERALL_ROI.lower.investor3YrInr)} (${OVERALL_ROI.lower.investor3YrMoic.toFixed(2)}× CapEx)`
                    : scenario === 'higher'
                      ? `${formatInr(OVERALL_ROI.higher.investor3YrInr)} (${OVERALL_ROI.higher.investor3YrMoic.toFixed(2)}× CapEx)`
                      : `${formatInr(OVERALL_ROI.lower.investor3YrInr)} – ${formatInr(OVERALL_ROI.higher.investor3YrInr)} (${OVERALL_ROI.lower.investor3YrMoic.toFixed(2)}×–${OVERALL_ROI.higher.investor3YrMoic.toFixed(2)}×)`}
                </span>
              </div>
            </div>

            {/* OWNER 40% PANEL */}
            <div className="flex flex-col justify-between rounded-[6px] border border-palm/45 bg-charcoal p-6 md:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-palm/20 text-[#96C7A8]">
                      <Building2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="eyebrow text-[10px] text-[#96C7A8]">
                        ROOFTOP &amp; OPERATING OWNER // {OWNER_PROFIT_SHARE_PCT}% PROFIT SHARE
                      </p>
                      <p className="text-xs text-stone">
                        Sweat, brand &amp; rooftop equity share — plus embedded monthly rent in OpEx
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-palm px-3 py-1 font-mono text-[10px] font-semibold text-obsidian">
                    40% NET POOL
                  </span>
                </div>

                {/* Primary Cash Return & Yield Row */}
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-[9.5px] text-stone">
                      Owner Profit Share ({cadence === 'monthly' ? 'Monthly' : 'Annual'})
                    </p>
                    <p className="display mt-1.5 text-4xl text-travertine md:text-5xl">
                      {formatCashByCadence(OVERALL_ROI, 'owner', scenario, cadence)}
                      <span className="ml-1.5 font-mono text-xs text-[#96C7A8]">{cadenceSuffix}</span>
                    </p>
                    <p className="mt-1 font-mono text-xs text-stone">
                      Equiv. {formatCashByCadence(OVERALL_ROI, 'owner', scenario, altCadence)}{' '}
                      {altCadenceSuffix}
                    </p>
                  </div>

                  <div className="rounded-[5px] border border-palm/35 bg-obsidian/70 p-4">
                    <p className="eyebrow text-[9.5px] text-[#96C7A8]">
                      Owner Return on Project CapEx
                    </p>
                    <p className="display mt-1 text-4xl text-[#96C7A8] md:text-[42px]">
                      {formatRoiByScenario(
                        OVERALL_ROI.lower.ownerCapexEqYieldPct,
                        OVERALL_ROI.higher.ownerCapexEqYieldPct,
                        scenario,
                      )}
                      <span className="ml-1 font-mono text-xs text-stone">eq. p.a.</span>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-travertine/85">
                      ₹0 CapEx outlay (or{' '}
                      <span className="text-[#96C7A8]">{FINANCIAL_META.projectRoiRange}</span> ROI if co-funded 60/40)
                    </p>
                  </div>
                </div>

                {/* Per-Segment Owner Cashflow Breakdown (Matches Sheet Rows 75-83) */}
                <div className="mt-6">
                  <div className="flex items-center justify-between eyebrow text-[9.5px] text-stone">
                    <span>OWNER PAYOUT BY SEGMENT (SHEET ROWS 75–83)</span>
                    <span className="text-[#96C7A8]">40% OF EACH VERTICAL</span>
                  </div>

                  <div className="mt-3 space-y-2">
                    {ESTIMATE_SCHEDULES.map((s) => {
                      const m = SEGMENT_ROI_MAP[s.id];
                      const sharePct =
                        (m.higher.ownerMonthlyInr / OVERALL_ROI.higher.ownerMonthlyInr) * 100;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => selectSchedule(s)}
                          className="group w-full rounded-[4px] border border-travertine/8 bg-obsidian/55 px-3.5 py-2 text-left transition-colors hover:border-palm/50"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span
                                style={{ backgroundColor: s.accent }}
                                className="h-2 w-2 rounded-full"
                              />
                              <span className="font-medium text-travertine group-hover:text-[#96C7A8]">
                                {s.shortTitle}
                              </span>
                              <span className="font-mono text-[10px] text-stone">
                                ({formatRoiByScenario(m.lower.ownerCapexEqYieldPct, m.higher.ownerCapexEqYieldPct, scenario)} eq.)
                              </span>
                            </div>
                            <span className="font-mono text-xs font-medium text-[#96C7A8]">
                              {formatCashByCadence(m, 'owner', scenario, cadence)} {cadenceSuffix}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-basalt">
                            <div
                              style={{ width: `${Math.max(4, sharePct)}%` }}
                              className="h-full rounded-full bg-palm"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Embedded Landlord Rent + 3-Year Cumulative Footer */}
              <div className="mt-6 space-y-2 border-t hairline pt-4 font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-stone">
                    + Embedded Building Rent in OpEx (Gym ₹4L + Salon ₹1.5L):
                  </span>
                  <span className="text-[#96C7A8]">
                    {cadence === 'monthly'
                      ? `${formatLakhs(OVERALL_ROI.embeddedRentMonthlyInr)} / mo`
                      : `${formatLakhs(OVERALL_ROI.embeddedRentMonthlyInr * 12)} / yr`}{' '}
                    prior to split
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-stone">36-Month Cumulative Owner Profit Share:</span>
                  <span className="font-semibold text-travertine">
                    {scenario === 'lower'
                      ? formatInr(OVERALL_ROI.lower.owner3YrInr)
                      : scenario === 'higher'
                        ? formatInr(OVERALL_ROI.higher.owner3YrInr)
                        : `${formatInr(OVERALL_ROI.lower.owner3YrInr)} – ${formatInr(OVERALL_ROI.higher.owner3YrInr)}`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Unified 100% Sanctuary Return & Envelope Stress-Test Strip */}
          <div className="mt-5 rounded-[6px] border hairline bg-basalt p-5 md:p-6">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 eyebrow text-[10px] text-brass">
                  <Users className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>OVERALL SANCTUARY CASHFLOW WATERFALL (100% COMBINED POOL)</span>
                </div>
                <div className="mt-3 grid gap-4 sm:grid-cols-4">
                  <div>
                    <p className="eyebrow text-[9px] text-stone">Gross Revenue</p>
                    <p className="mt-1 font-mono text-sm font-medium text-travertine">
                      {formatCashByCadence(OVERALL_ROI, 'rev', scenario, cadence)} {cadenceSuffix}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-[9px] text-stone">Listed Fixed OpEx</p>
                    <p className="mt-1 font-mono text-sm text-stone">
                      {cadence === 'monthly'
                        ? `${formatLakhs(OVERALL_ROI.monthlyOpexInr)} / mo`
                        : `${formatInr(OVERALL_ROI.annualOpexInr)} / yr`}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-[9px] text-stone">Net Distributable (100%)</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-brass">
                      {formatCashByCadence(OVERALL_ROI, 'combined', scenario, cadence)}{' '}
                      {cadenceSuffix}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-[9px] text-stone">Overall Project ROI</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#96C7A8]">
                      {formatRoiByScenario(
                        OVERALL_ROI.lower.projectRoiPct,
                        OVERALL_ROI.higher.projectRoiPct,
                        scenario,
                      )}{' '}
                      p.a. ({formatPaybackByScenario(OVERALL_ROI.lower.projectPaybackMonths, OVERALL_ROI.higher.projectPaybackMonths, scenario)})
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[5px] border border-brass/25 bg-obsidian/70 p-4 lg:col-span-4">
                <p className="eyebrow text-[9px] text-brass">
                  CAPEX RECONCILIATION // ₹3.23 CR + ₹2.00 CR SHELL = ₹5.23 CR
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">
                  5-dept fit-out alone yields{' '}
                  <span className="font-mono text-travertine">
                    {FINANCIAL_META.deptInvestorRoiRange} Inv. ROI
                  </span>
                  ; adding <span className="font-mono text-brass">₹2.00 Cr</span> civil, wood, glass
                  &amp; exterior work (A64:C65) gives{' '}
                  <span className="font-mono text-travertine">
                    {FINANCIAL_META.investorRoiRange} Inv. ROI
                  </span>{' '}
                  ({formatPct(fullEnvInvRoiLow)}–{formatPct(fullEnvInvRoiHigh)} at ₹5.50 Cr).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 02 // PER-SEGMENT ROI → OVERALL ROI ARCHITECTURAL MATRIX            */}
        {/* =================================================================== */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">
                02 // PER-SEGMENT ROI &amp; OVERALL SANCTUARY ROLLUP
              </p>
              <h3 className="display mt-1.5 text-4xl md:text-5xl">
                Segment-by-segment <em className="text-brass">ROI</em> ledger.
              </h3>
            </div>
            <p className="font-mono text-xs text-stone">
              Click any segment row to inspect its unit formulas, OpEx &amp; BOQ below
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-[6px] border hairline bg-basalt">
            <table className="w-full min-w-[960px] border-collapse text-left">
              <thead>
                <tr className="border-b hairline bg-charcoal eyebrow text-[9.5px] text-stone">
                  <th className="py-3.5 pl-5 pr-3">Segment</th>
                  <th className="px-3 py-3.5">Setup CapEx</th>
                  <th className="px-3 py-3.5">Gross Rev ({cadenceSuffix})</th>
                  <th className="px-3 py-3.5">Fixed OpEx ({cadenceSuffix})</th>
                  <th className="px-3 py-3.5 text-brass">Investor Return (60%) &amp; ROI</th>
                  <th className="px-3 py-3.5 text-[#96C7A8]">Owner Return (40%) &amp; Yield</th>
                  <th className="py-3.5 pl-3 pr-5 text-right">Overall Segment ROI (100%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-travertine/10 text-xs">
                {ESTIMATE_SCHEDULES.map((s) => {
                  const m = SEGMENT_ROI_MAP[s.id];
                  const isSelected = s.id === activeSchedule.id;
                  const barScale = Math.min(100, Math.round((m.higher.projectRoiPct / 420) * 100));
                  return (
                    <tr
                      key={s.id}
                      onClick={() => selectSchedule(s)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-brass/[0.11]' : 'hover:bg-charcoal/70'
                      }`}
                    >
                      <td className="py-4 pl-5 pr-3 align-top">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10.5px] text-brass">{s.code}</span>
                          <span className="text-sm font-medium text-travertine">{s.title}</span>
                          <ArrowUpRight
                            className={`h-3.5 w-3.5 transition-opacity ${
                              isSelected ? 'text-brass opacity-100' : 'text-stone opacity-40'
                            }`}
                            strokeWidth={1.5}
                          />
                        </div>
                        <p className="mt-0.5 pl-6 text-[11px] text-stone">{s.wing}</p>
                      </td>

                      <td className="px-3 py-4 align-top font-mono">
                        <p className="text-xs font-semibold text-travertine">
                          {formatInr(m.setupInr)}
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone">
                          {m.capexSharePct.toFixed(1)}% of CapEx
                        </p>
                      </td>

                      <td className="px-3 py-4 align-top font-mono">
                        <p className="text-xs text-travertine">
                          {formatCashByCadence(m, 'rev', scenario, cadence)}
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone">
                          {s.revenueDrivers.length === 1
                            ? s.revenueDrivers[0].unitPricing
                            : 'Memberships + PT + Pilates'}
                        </p>
                      </td>

                      <td className="px-3 py-4 align-top font-mono">
                        <p className="text-xs text-stone">
                          {cadence === 'monthly'
                            ? formatLakhs(m.monthlyOpexInr)
                            : formatInr(m.annualOpexInr)}
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone/80">
                          {m.reserveBufferMonthlyInr > 0
                            ? '+ ₹8 L/mo incentives/res.'
                            : `${s.opexItems.length} sheet lines`}
                        </p>
                      </td>

                      <td className="px-3 py-4 align-top font-mono">
                        <p className="text-xs font-semibold text-brass">
                          {formatCashByCadence(m, 'investor', scenario, cadence)} {cadenceSuffix}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-travertine/90">
                          {formatRoiByScenario(m.lower.investorRoiPct, m.higher.investorRoiPct, scenario)}{' '}
                          p.a. ·{' '}
                          <span className="text-stone">
                            {formatPaybackByScenario(
                              m.lower.investorPaybackMonths,
                              m.higher.investorPaybackMonths,
                              scenario,
                            )}
                          </span>
                        </p>
                      </td>

                      <td className="px-3 py-4 align-top font-mono">
                        <p className="text-xs font-semibold text-[#96C7A8]">
                          {formatCashByCadence(m, 'owner', scenario, cadence)} {cadenceSuffix}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-stone">
                          {formatRoiByScenario(
                            m.lower.ownerCapexEqYieldPct,
                            m.higher.ownerCapexEqYieldPct,
                            scenario,
                          )}{' '}
                          CapEx-eq.
                        </p>
                      </td>

                      <td className="py-4 pl-3 pr-5 text-right align-top font-mono">
                        <p className="text-xs font-semibold text-travertine">
                          {formatRoiByScenario(
                            m.lower.projectRoiPct,
                            m.higher.projectRoiPct,
                            scenario,
                          )}{' '}
                          <span className="text-[10px] text-brass">p.a.</span>
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone">
                          Pool: {formatCashByCadence(m, 'combined', scenario, cadence)} {cadenceSuffix}
                        </p>
                        <div className="ml-auto mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-obsidian">
                          <div
                            style={{ width: `${Math.max(10, barScale)}%`, backgroundColor: s.accent }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {/* ROW 06: OVERALL CIVIL, WOOD, GLASS & EXTERIOR WORK (SHEET A64:C65 = ₹2.00 CR) */}
                <tr className="bg-charcoal/45">
                  <td className="py-4 pl-5 pr-3 align-top">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10.5px] text-brass">
                        {OVERALL_CIVIL_EXTERIOR_WORK.code}
                      </span>
                      <span className="text-sm font-medium text-travertine">
                        {OVERALL_CIVIL_EXTERIOR_WORK.title}
                      </span>
                      <span className="rounded-full border border-brass/40 bg-brass/10 px-2 py-0.5 font-mono text-[9px] text-brass">
                        SHEET {OVERALL_CIVIL_EXTERIOR_WORK.sheetCell}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-6 text-[11px] text-stone">
                      {OVERALL_CIVIL_EXTERIOR_WORK.wing}
                    </p>
                  </td>

                  <td className="px-3 py-4 align-top font-mono">
                    <p className="text-xs font-semibold text-brass">
                      {formatInr(OVERALL_CIVIL_EXTERIOR_WORK.amountInr)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-stone">
                      {SHEET_TOTALS.civilExteriorPct.toFixed(1)}% of CapEx
                    </p>
                  </td>

                  <td colSpan={2} className="px-3 py-4 align-top font-mono">
                    <p className="text-xs text-travertine/90">Shared Architectural Envelope</p>
                    <p className="mt-0.5 text-[10px] text-stone">
                      Rooftop civil, Balinese woodwork, glass pavilions &amp; exterior shell
                    </p>
                  </td>

                  <td colSpan={3} className="py-4 pl-3 pr-5 text-right align-top font-mono">
                    <p className="text-xs text-stone">
                      5-Dept Fit-Out Subtotal ({FINANCIAL_META.departmentalLogged}):{' '}
                      <span className="text-brass">
                        {formatRoiByScenario(
                          DEPARTMENTAL_SUBTOTAL_ROI.lower.investorRoiPct,
                          DEPARTMENTAL_SUBTOTAL_ROI.higher.investorRoiPct,
                          scenario,
                        )}{' '}
                        Inv. ROI
                      </span>{' '}
                      ·{' '}
                      <span className="text-travertine">
                        {formatRoiByScenario(
                          DEPARTMENTAL_SUBTOTAL_ROI.lower.projectRoiPct,
                          DEPARTMENTAL_SUBTOTAL_ROI.higher.projectRoiPct,
                          scenario,
                        )}{' '}
                        Dept. ROI
                      </span>
                    </p>
                    <p className="mt-0.5 text-[10px] text-stone">
                      Included in all-in ₹5.23 Cr denominator below
                    </p>
                  </td>
                </tr>
              </tbody>

              {/* OVERALL SANCTUARY Σ FOOTER ROW */}
              <tfoot>
                <tr className="border-t-2 border-brass/50 bg-charcoal font-mono text-xs">
                  <td className="py-4 pl-5 pr-3 align-top">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-brass px-1.5 py-0.5 text-[10px] font-bold text-obsidian">
                        Σ
                      </span>
                      <span className="font-sans text-sm font-semibold text-travertine">
                        Overall All-In Sanctuary ROI (5 Segments + ₹2.00 Cr Shell)
                      </span>
                    </div>
                    <p className="mt-0.5 pl-7 font-sans text-[11px] text-stone">
                      ₹3.23 Cr 5-dept + ₹2.00 Cr civil/wood/glass/exterior · Sheet rows 62–83
                      (₹11.73L–₹24.54L Inv · ₹7.82L–₹16.36L Owner)
                    </p>
                  </td>

                  <td className="px-3 py-4 align-top">
                    <p className="font-semibold text-travertine">{FINANCIAL_META.loggedToDate}</p>
                    <p className="mt-0.5 text-[10px] text-stone">100% ({FINANCIAL_META.loggedExact})</p>
                  </td>

                  <td className="px-3 py-4 align-top">
                    <p className="text-travertine">
                      {formatCashByCadence(OVERALL_ROI, 'rev', scenario, cadence)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-stone">5 active engines</p>
                  </td>

                  <td className="px-3 py-4 align-top">
                    <p className="text-stone">
                      {cadence === 'monthly'
                        ? formatLakhs(OVERALL_ROI.monthlyOpexInr)
                        : formatInr(OVERALL_ROI.annualOpexInr)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-stone">Incl. ₹5.5 L/mo rent</p>
                  </td>

                  <td className="px-3 py-4 align-top">
                    <p className="text-sm font-semibold text-brass">
                      {formatCashByCadence(OVERALL_ROI, 'investor', scenario, cadence)} {cadenceSuffix}
                    </p>
                    <p className="mt-0.5 text-[11px] text-brass">
                      {formatRoiByScenario(
                        OVERALL_ROI.lower.investorRoiPct,
                        OVERALL_ROI.higher.investorRoiPct,
                        scenario,
                      )}{' '}
                      ROI ·{' '}
                      {formatPaybackByScenario(
                        OVERALL_ROI.lower.investorPaybackMonths,
                        OVERALL_ROI.higher.investorPaybackMonths,
                        scenario,
                      )}
                    </p>
                  </td>

                  <td className="px-3 py-4 align-top">
                    <p className="text-sm font-semibold text-[#96C7A8]">
                      {formatCashByCadence(OVERALL_ROI, 'owner', scenario, cadence)} {cadenceSuffix}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#96C7A8]">
                      {formatRoiByScenario(
                        OVERALL_ROI.lower.ownerCapexEqYieldPct,
                        OVERALL_ROI.higher.ownerCapexEqYieldPct,
                        scenario,
                      )}{' '}
                      CapEx-eq.
                    </p>
                  </td>

                  <td className="py-4 pl-3 pr-5 text-right align-top">
                    <p className="text-sm font-semibold text-travertine">
                      {formatRoiByScenario(
                        OVERALL_ROI.lower.projectRoiPct,
                        OVERALL_ROI.higher.projectRoiPct,
                        scenario,
                      )}{' '}
                      <span className="text-brass">p.a.</span>
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-brass">
                      {formatCashByCadence(OVERALL_ROI, 'combined', scenario, cadence)} {cadenceSuffix}
                    </p>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 03 // DEPARTMENTAL UNIT ECONOMICS, OPEX & ITEMIZED BOQ EXPLORER     */}
        {/* =================================================================== */}
        <div className="mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">
                03 // DEPARTMENTAL UNIT ECONOMICS, OPEX &amp; CAPEX BOQ
              </p>
              <h3 className="display mt-1.5 text-4xl md:text-5xl">
                Itemized <em className="text-brass">estimates-updated-1.xlsx</em> explorer.
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-brass/35 bg-charcoal px-3.5 py-1.5 eyebrow text-[9px] text-brass">
              <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} />
              <span>
                {SHEET_TOTALS.lineItemCount} CAPEX ITEMS · 5 P&amp;L SCHEDULES + ₹2.00 CR SHELL
              </span>
            </div>
          </div>

          {/* Stacked CapEx Envelope Progress Meter */}
          <div className="mt-6 rounded-[6px] border hairline bg-basalt p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2 eyebrow text-[10px] text-travertine">
                <span>ALL-IN ITEMIZED CAPEX AGAINST ₹5–6 CR MASTER ENVELOPE</span>
              </div>
              <span className="font-mono text-xs text-brass">
                ~{SHEET_TOTALS.loggedPctOfEnvelope}% ITEMIZED ({FINANCIAL_META.loggedExact})
              </span>
            </div>

            <div className="mt-3 flex h-3.5 w-full overflow-hidden rounded-full border hairline bg-obsidian p-0.5">
              {ESTIMATE_SCHEDULES.map((s) => {
                const st = SHEET_TOTALS.byId[s.id];
                const widthPct = Math.max(1.2, (st.totalInr / 5_50_00_000) * 100);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectSchedule(s)}
                    style={{ width: `${widthPct}%`, backgroundColor: s.accent }}
                    title={`${s.title}: ${formatInr(st.totalInr)}`}
                    className="h-full first:rounded-l-full transition-opacity hover:opacity-85"
                  />
                );
              })}
              <div
                style={{
                  width: `${(SHEET_TOTALS.civilExteriorInr / 5_50_00_000) * 100}%`,
                  backgroundColor: OVERALL_CIVIL_EXTERIOR_WORK.accent,
                }}
                title={`${OVERALL_CIVIL_EXTERIOR_WORK.title}: ${formatInr(SHEET_TOTALS.civilExteriorInr)}`}
                className="h-full border-l border-obsidian/60 transition-opacity hover:opacity-85"
              />
              <div
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(135deg, rgba(200,162,100,0.18) 0px, rgba(200,162,100,0.18) 6px, transparent 6px, transparent 12px)',
                }}
                className="h-full flex-1 rounded-r-full"
                title="Remaining headroom for 2-Lane Sky Track & Contingency"
              />
            </div>

            <div className="mt-4 grid gap-4 border-t hairline pt-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="eyebrow text-[9px] text-stone">Machines, Pool, Modalities &amp; Stock</p>
                <p className="mt-1 font-mono text-sm text-travertine">
                  {formatInr(SHEET_TOTALS.equipmentInr)}{' '}
                  <span className="text-xs text-brass">({equipPctGlobal}% of CapEx)</span>
                </p>
              </div>
              <div>
                <p className="eyebrow text-[9px] text-stone">Dept. Interior, Flooring, HVAC &amp; MEP</p>
                <p className="mt-1 font-mono text-sm text-travertine">
                  {formatInr(SHEET_TOTALS.interiorInr)}{' '}
                  <span className="text-xs text-stone">({interiorPctGlobal}% of CapEx)</span>
                </p>
              </div>
              <div>
                <p className="eyebrow text-[9px] text-brass">
                  Overall Civil, Wood, Glass &amp; Exterior
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-brass">
                  {formatInr(SHEET_TOTALS.civilExteriorInr)}{' '}
                  <span className="text-xs text-stone">
                    ({civilExteriorPctGlobal}% · A64:C65)
                  </span>
                </p>
              </div>
              <div>
                <p className="eyebrow text-[9px] text-stone">Sky Track &amp; Buffer Headroom</p>
                <p className="mt-1 font-mono text-sm text-travertine">
                  {SHEET_TOTALS.remainingEnvelopeRange}{' '}
                  <span className="text-xs text-stone">(to ₹5.5–6 Cr)</span>
                </p>
              </div>
            </div>
          </div>

          {/* 06 // SANCTUARY-WIDE CIVIL, WOOD, GLASS & EXTERIOR PACKAGE BANNER (A64:C65 = ₹2.00 CR) */}
          <div className="mt-5 rounded-[6px] border border-brass/40 bg-charcoal p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] text-brass">
                    {OVERALL_CIVIL_EXTERIOR_WORK.code} // SANCTUARY SHELL &amp; EXTERIOR PACKAGE
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-palm/25 px-2.5 py-0.5 font-mono text-[9px] text-[#8BC49E]">
                    <CheckCircle2 className="h-2.5 w-2.5" strokeWidth={1.5} />
                    {OVERALL_CIVIL_EXTERIOR_WORK.statusLabel}
                  </span>
                </div>
                <h4 className="display mt-2 text-2xl text-travertine md:text-3xl">
                  {OVERALL_CIVIL_EXTERIOR_WORK.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">
                  {OVERALL_CIVIL_EXTERIOR_WORK.summary}
                </p>
              </div>

              <div className="rounded-[5px] border border-brass/35 bg-obsidian/75 px-4 py-3 text-right font-mono">
                <p className="eyebrow text-[9px] text-stone">Logged Amount (A64:C65)</p>
                <p className="display mt-1 text-3xl text-brass">
                  {formatInr(OVERALL_CIVIL_EXTERIOR_WORK.amountInr)}
                </p>
                <p className="mt-0.5 text-[10px] text-stone">
                  {formatInrExact(OVERALL_CIVIL_EXTERIOR_WORK.amountInr)} ·{' '}
                  {SHEET_TOTALS.civilExteriorPct.toFixed(1)}% of ₹5.23 Cr
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-2.5 border-t hairline pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {OVERALL_CIVIL_EXTERIOR_WORK.scopeHighlights.map((hl) => (
                <div
                  key={hl}
                  className="flex items-start gap-2 rounded-[4px] border border-travertine/8 bg-obsidian/55 px-3 py-2 text-xs text-travertine/85"
                >
                  <Hammer className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass" strokeWidth={1.25} />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Interactive Department Selector Cards */}
          <div
            role="tablist"
            aria-label="Estimate schedules from spreadsheet"
            className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            {ESTIMATE_SCHEDULES.map((s) => {
              const st = SHEET_TOTALS.byId[s.id];
              const m = SEGMENT_ROI_MAP[s.id];
              const active = s.id === activeSchedule.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectSchedule(s)}
                  className={`group flex flex-col justify-between rounded-[6px] border p-4 text-left transition-all ${
                    active
                      ? 'border-brass bg-charcoal shadow-xl ring-1 ring-brass/50'
                      : 'border-travertine/12 bg-basalt/75 hover:border-brass/45 hover:bg-charcoal/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-brass">
                        {s.code} // {s.sheetTab.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-palm/25 px-2 py-0.5 font-mono text-[8.5px] text-[#8BC49E]">
                        <CheckCircle2 className="h-2.5 w-2.5" strokeWidth={1.5} />
                        SYNCED
                      </span>
                    </div>

                    <h4 className="display mt-2 text-2xl text-travertine">{s.shortTitle}</h4>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t hairline pt-3 font-mono">
                    <div className="flex items-baseline justify-between">
                      <span className="text-base font-medium text-travertine">
                        {formatInr(st.totalInr)}
                      </span>
                      <span className="text-[10px] text-stone">{st.itemCount} items</span>
                    </div>
                    <div className="flex items-baseline justify-between text-[10px]">
                      <span className="text-brass">
                        Inv: {formatPct(m.lower.investorRoiPct)}–{formatPct(m.higher.investorRoiPct)}
                      </span>
                      <span className="text-[#96C7A8]">
                        {formatLakhs(m.lower.ownerMonthlyInr)}–{formatLakhs(m.higher.ownerMonthlyInr)} Own
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Department Deep-Dive: Left (Unit Economics + OpEx + Split) & Right (Itemized CapEx) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSchedule.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: EASE }}
              className="mt-5 grid gap-6 lg:grid-cols-12"
            >
              {/* Left Column (5 cols): Segment ROI, Revenue Formulas & Monthly OpEx */}
              <div className="flex flex-col justify-between gap-5 rounded-[6px] border hairline bg-charcoal p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between eyebrow text-[9.5px] text-stone">
                    <span className="text-brass">SHEET COLUMN: {activeSchedule.sheetTab}</span>
                    <span>{activeSchedule.wing}</span>
                  </div>

                  <h4 className="display mt-2 text-3xl text-travertine md:text-4xl">
                    {activeSchedule.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-stone">
                    {activeSchedule.summary}
                  </p>

                  {/* Segment Stakeholder Return Box */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[5px] border border-brass/35 bg-obsidian/75 p-3.5">
                      <p className="eyebrow text-[8.5px] text-brass">Investor (60% Share)</p>
                      <p className="mt-1 font-mono text-sm font-semibold text-travertine">
                        {formatCashByCadence(activeRoi, 'investor', scenario, cadence)}{' '}
                        {cadenceSuffix}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] text-brass">
                        {formatRoiByScenario(
                          activeRoi.lower.investorRoiPct,
                          activeRoi.higher.investorRoiPct,
                          scenario,
                        )}{' '}
                        ROI ·{' '}
                        {formatPaybackByScenario(
                          activeRoi.lower.investorPaybackMonths,
                          activeRoi.higher.investorPaybackMonths,
                          scenario,
                        )}
                      </p>
                    </div>

                    <div className="rounded-[5px] border border-palm/35 bg-obsidian/75 p-3.5">
                      <p className="eyebrow text-[8.5px] text-[#96C7A8]">Owner (40% Share)</p>
                      <p className="mt-1 font-mono text-sm font-semibold text-travertine">
                        {formatCashByCadence(activeRoi, 'owner', scenario, cadence)}{' '}
                        {cadenceSuffix}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] text-[#96C7A8]">
                        {formatRoiByScenario(
                          activeRoi.lower.ownerCapexEqYieldPct,
                          activeRoi.higher.ownerCapexEqYieldPct,
                          scenario,
                        )}{' '}
                        CapEx-eq. yield
                      </p>
                    </div>
                  </div>

                  {/* Unit Revenue Drivers from Excel */}
                  <div className="mt-5 rounded-[5px] border hairline bg-obsidian/65 p-4">
                    <div className="flex items-center justify-between eyebrow text-[9px] text-brass">
                      <span>MONTHLY REVENUE FORMULAS (SHEET)</span>
                      <span>
                        {formatLakhs(activeRoi.lower.monthlyRevInr)} →{' '}
                        {formatLakhs(activeRoi.higher.monthlyRevInr)}/mo
                      </span>
                    </div>
                    <div className="mt-2.5 divide-y divide-travertine/10">
                      {activeSchedule.revenueDrivers.map((d) => (
                        <div key={d.id} className="py-2 first:pt-0 last:pb-0">
                          <div className="flex items-baseline justify-between gap-2 text-xs">
                            <span className="font-medium text-travertine">{d.label}</span>
                            <span className="font-mono text-[11px] text-brass">
                              {formatLakhs(d.lowerMonthlyInr)} → {formatLakhs(d.higherMonthlyInr)}
                            </span>
                          </div>
                          <div className="mt-0.5 flex flex-wrap justify-between gap-2 font-mono text-[10px] text-stone">
                            <span>Low: {d.lowerFormula}</span>
                            <span>High: {d.higherFormula}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Monthly OpEx Ledger from Excel */}
                  <div className="mt-4 rounded-[5px] border hairline bg-obsidian/65 p-4">
                    <div className="flex items-center justify-between eyebrow text-[9px] text-stone">
                      <span>MONTHLY OPERATING EXPENSES</span>
                      <span className="text-travertine">
                        {formatLakhs(activeRoi.monthlyOpexInr)} / mo
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-1.5">
                      {activeSchedule.opexItems.map((op) => (
                        <div
                          key={op.id}
                          className="flex items-baseline justify-between gap-2 text-xs"
                        >
                          <span className="text-stone">
                            {op.label}
                            {op.note ? (
                              <span className="ml-1 text-[10px] text-brass/80">({op.note})</span>
                            ) : null}
                          </span>
                          <span className="font-mono text-[11px] text-travertine/90">
                            {formatLakhs(op.monthlyInr)}
                          </span>
                        </div>
                      ))}
                    </div>
                    {activeSchedule.reserveNote && (
                      <p className="mt-3 border-t hairline pt-2.5 text-[11px] leading-relaxed text-stone">
                        <strong className="text-brass">Waterfall Note:</strong>{' '}
                        {activeSchedule.reserveNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Separate Civil / Pending Scope Note */}
                <div className="rounded-[5px] border border-brass/30 bg-basalt/90 p-4">
                  <div className="flex items-center gap-2 eyebrow text-[9px] text-brass">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} />
                    <span>SEPARATE CIVIL / ARCHITECTURAL SCOPE</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-travertine/80">
                    {activeSchedule.pendingItems.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column (7 cols): Itemized Setup CapEx Line Items */}
              <div className="rounded-[6px] border hairline bg-basalt p-5 md:p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
                  <div>
                    <p className="eyebrow text-[10px] text-brass">
                      SETUP CAPEX SCHEDULE // {formatInr(activeStats.totalInr)} (
                      {formatInrExact(activeStats.totalInr)})
                    </p>
                    <p className="mt-0.5 text-xs text-stone">
                      Equip: {formatInr(activeStats.equipmentInr)} ({activeStats.equipmentPct}%) ·
                      Interior: {formatInr(activeStats.interiorInr)} ({activeStats.interiorPct}%)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-full border hairline bg-obsidian p-1">
                      {(
                        [
                          { id: 'all', label: `All (${activeSchedule.items.length})` },
                          {
                            id: 'equipment',
                            label: `Equip (${
                              activeSchedule.items.filter((i) => i.group === 'equipment').length
                            })`,
                          },
                          {
                            id: 'interior',
                            label: `Interior (${
                              activeSchedule.items.filter((i) => i.group === 'interior').length
                            })`,
                          },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setGroupFilter(tab.id)}
                          className={`rounded-full px-3 py-1 eyebrow text-[9px] transition-colors ${
                            groupFilter === tab.id
                              ? 'bg-brass text-obsidian'
                              : 'text-stone hover:text-travertine'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {visibleItems.length > 8 && (
                      <button
                        type="button"
                        onClick={() => setExpandAllRows((v) => !v)}
                        className="rounded-full border hairline bg-obsidian px-3 py-1.5 eyebrow text-[9px] text-brass transition-colors hover:border-brass"
                      >
                        {expandAllRows ? 'Compact List' : `Expand All (${visibleItems.length})`}
                      </button>
                    )}
                  </div>
                </div>

                <div
                  data-lenis-prevent
                  className={`mt-4 space-y-2 pr-1 print:max-h-none print:overflow-visible ${
                    expandAllRows ? '' : 'max-h-[560px] overflow-y-auto'
                  }`}
                >
                  {visibleItems.map((item, idx) => {
                    const barWidth = Math.max(
                      3,
                      Math.round((item.amountInr / maxItemInSchedule) * 100),
                    );
                    return (
                      <div
                        key={item.id}
                        className="rounded-[4px] border border-travertine/8 bg-obsidian/65 px-3.5 py-2.5 transition-colors hover:border-brass/35"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] text-stone">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="text-xs font-medium text-travertine sm:text-sm">
                                {item.label}
                              </span>
                              {item.qty !== undefined && (
                                <span className="rounded-full border border-brass/40 bg-brass/10 px-2 py-0.5 font-mono text-[9.5px] text-brass">
                                  QTY ×{item.qty}
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 eyebrow text-[8.5px] ${
                                  item.group === 'equipment'
                                    ? 'bg-charcoal text-travertine/75'
                                    : 'bg-[#2F4838]/40 text-[#96C7A8]'
                                }`}
                              >
                                {item.group === 'equipment' ? (
                                  <Package className="h-2.5 w-2.5" strokeWidth={1.25} />
                                ) : (
                                  <Hammer className="h-2.5 w-2.5" strokeWidth={1.25} />
                                )}
                                {item.group === 'equipment' ? 'Equip / Stock' : 'Interior / MEP'}
                              </span>
                            </div>
                            {item.note && (
                              <p className="mt-0.5 pl-6 text-[11px] text-stone">{item.note}</p>
                            )}
                          </div>

                          <div className="shrink-0 text-right">
                            <p className="font-mono text-xs font-semibold text-brass sm:text-sm">
                              {formatInr(item.amountInr)}
                            </p>
                            {item.amountInr >= 1_00_000 && (
                              <p className="font-mono text-[9.5px] text-stone">
                                {formatInrExact(item.amountInr)}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-charcoal">
                          <div
                            style={{ width: `${barWidth}%` }}
                            className={`h-full rounded-full ${
                              item.group === 'equipment' ? 'bg-brass/80' : 'bg-[#78A889]/80'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* =================================================================== */}
        {/* 04 // MODULAR OPTION COMPARISON (SHEET MODEL VS. MASTER ENVELOPE)   */}
        {/* =================================================================== */}
        <div className="mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">04 // MODULAR SCOPE &amp; ENVELOPE OPTIONS</p>
              <h3 className="display mt-1.5 text-4xl md:text-5xl">
                Itemized ₹5.23 Cr BOQ vs. <em className="text-brass">Master Architectural Envelope</em>
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Buildout option toggle"
              className="inline-flex rounded-full border hairline bg-basalt p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeOption === 'base'}
                onClick={() => switchOption('base')}
                className={`rounded-full px-4 py-2 eyebrow text-[10px] transition-colors ${
                  activeOption === 'base'
                    ? 'bg-brass text-obsidian'
                    : 'text-stone hover:text-travertine'
                }`}
              >
                Option A · Sheet Model
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeOption === 'full'}
                onClick={() => switchOption('full')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 eyebrow text-[10px] transition-colors ${
                  activeOption === 'full'
                    ? 'bg-brass text-obsidian'
                    : 'text-stone hover:text-travertine'
                }`}
              >
                <Sparkles className="h-3 w-3" strokeWidth={1.25} />
                Option B · + Civil &amp; Track
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[6px] border hairline bg-charcoal p-6 md:p-9 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-brass px-3 py-1 eyebrow text-[9px] text-obsidian">
                  {optSummary.badge}
                </span>
                <span className="font-mono text-xs text-stone">{optSummary.timelineEstimate}</span>
              </div>

              <h4 className="display mt-4 text-4xl text-travertine md:text-5xl">
                {optSummary.title}
              </h4>
              <p className="mt-2 text-sm text-stone">{optSummary.subtitle}</p>

              <div className="mt-5 grid gap-4 border-y hairline py-4 sm:grid-cols-3">
                <div>
                  <p className="eyebrow text-[9px] text-stone">CapEx Posture</p>
                  <p className="mt-1 font-mono text-sm text-brass">{optSummary.totalCapex}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-stone">
                    {optSummary.loggedCapex}
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-[9px] text-stone">Build Timeline</p>
                  <p className="mt-1 font-mono text-sm text-travertine">
                    {optSummary.timelineEstimate}
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-[9px] text-stone">Revenue Pillars</p>
                  <p className="mt-1 font-mono text-xs text-palm">{optSummary.revenuePillars}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="eyebrow text-[10px] text-travertine">Included Scope &amp; Segment ROIs</p>
                  <ul className="mt-2.5 space-y-2 text-xs text-travertine/85">
                    {optSummary.includedZones.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass"
                          strokeWidth={1.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="eyebrow text-[10px] text-stone">Deferred &amp; Envelope Note</p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-stone">
                    {optSummary.excludedOrDeferred.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-[4px] border hairline bg-obsidian/60 p-3 text-xs text-stone">
                    <strong className="text-brass">ROI Note:</strong> {optSummary.structuralNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between rounded-[6px] border hairline bg-basalt p-6 lg:col-span-4">
              <div className="flex w-full items-center justify-between eyebrow text-[10px] text-stone">
                <span className="text-brass">ACTIVE FOOTPRINT</span>
                <span>{activeOption === 'full' ? 'ALL ZONES + TRACK' : '08 CORE ZONES'}</span>
              </div>
              <SitePlan
                active={activeOption === 'full' ? FULL_ZONES : BASE_ZONES}
                className="my-4 h-[260px] w-auto"
              />
              <p className="text-center font-mono text-[10px] text-stone">
                {activeOption === 'full'
                  ? 'Full Architectural Scope (Civil Shell + Sky Track Active)'
                  : 'Itemized 5-Segment Sanctuary Scope'}
              </p>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 05 // MASTER SANCTUARY ROLLUP & OPTION DELTA TABLE                  */}
        {/* =================================================================== */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-stone">05 // MASTER WORK-PACKAGE ROLLUP</p>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-brass/40 bg-charcoal px-3.5 py-1 eyebrow text-[9px] text-brass">
                <Clock className="h-3 w-3" strokeWidth={1.25} />
                {FINANCIAL_DATA_STATUS === 'PARTIAL_SHEET_SYNC'
                  ? FINANCIAL_META.sheetNotice
                  : FINANCIAL_META.confirmedNotice}
              </div>
            </div>

            <div className="inline-flex rounded-full border hairline bg-basalt p-1">
              {(['side-by-side', 'base', 'full'] as ComparisonViewMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  className={`rounded-full px-3.5 py-1.5 eyebrow text-[9px] transition-colors ${
                    viewMode === m ? 'bg-brass text-obsidian' : 'text-stone hover:text-travertine'
                  }`}
                >
                  {m === 'side-by-side' ? 'Side-by-Side' : m === 'base' ? 'Option A' : 'Option B'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-[6px] border hairline bg-basalt">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b hairline bg-charcoal eyebrow text-[10px] text-stone">
                  <th className="py-3.5 pl-5 pr-3">#</th>
                  <th className="px-3 py-3.5">Work Package</th>
                  {(viewMode === 'side-by-side' || viewMode === 'base') && (
                    <th className="px-4 py-3.5">Option A (Sheet BOQ)</th>
                  )}
                  {(viewMode === 'side-by-side' || viewMode === 'full') && (
                    <th className="px-4 py-3.5">Option B (Flagship)</th>
                  )}
                  <th className="py-3.5 pl-3 pr-5 text-right">Status &amp; Inv. ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-travertine/10 text-sm">
                {COST_COMPARISON_ROWS.map((row) => {
                  const pillClass =
                    row.statusTone === 'locked'
                      ? 'bg-palm/25 text-[#90C9A4] border border-palm/50'
                      : row.statusTone === 'partial'
                        ? 'bg-brass/15 text-brass border border-brass/40'
                        : row.statusTone === 'delta'
                          ? 'bg-brass text-obsidian font-semibold'
                          : 'border hairline bg-obsidian text-stone';

                  return (
                    <tr
                      key={row.id}
                      className={row.highlightInFull ? 'bg-brass/[0.08]' : 'hover:bg-charcoal/60'}
                    >
                      <td className="py-3.5 pl-5 pr-3 align-top font-mono text-xs text-brass">
                        {row.code}
                      </td>
                      <td className="px-3 py-3.5 align-top">
                        <p className="font-medium text-travertine">{row.category}</p>
                        <p className="mt-0.5 text-xs text-stone">{row.scopeDetail}</p>
                      </td>
                      {(viewMode === 'side-by-side' || viewMode === 'base') && (
                        <td className="px-4 py-3.5 align-top font-mono text-xs text-travertine/90">
                          {row.baseCost}
                        </td>
                      )}
                      {(viewMode === 'side-by-side' || viewMode === 'full') && (
                        <td className="px-4 py-3.5 align-top font-mono text-xs text-brass">
                          {row.fullCost}
                        </td>
                      )}
                      <td className="py-3.5 pl-3 pr-5 text-right align-top font-mono text-xs">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] ${pillClass}`}
                        >
                          {row.variance}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-brass/35 bg-charcoal/90 font-mono text-xs">
                  <td className="py-4 pl-5 pr-3 text-brass">Σ</td>
                  <td className="px-3 py-4">
                    <p className="font-sans text-sm font-semibold text-travertine">
                      Cumulative Sanctuary CapEx &amp; Return Rollup
                    </p>
                    <p className="mt-0.5 font-sans text-xs text-stone">
                      {SHEET_TOTALS.lineItemCount} itemized rows ({FINANCIAL_META.loggedExact}) ·{' '}
                      Investor {FINANCIAL_META.investorMonthlyRange} · Owner{' '}
                      {FINANCIAL_META.ownerMonthlyRange}
                    </p>
                  </td>
                  {(viewMode === 'side-by-side' || viewMode === 'base') && (
                    <td className="px-4 py-4 text-travertine">
                      {FINANCIAL_META.loggedToDate} All-In
                    </td>
                  )}
                  {(viewMode === 'side-by-side' || viewMode === 'full') && (
                    <td className="px-4 py-4 font-semibold text-brass">
                      {FINANCIAL_META.loggedToDate} → ~₹5.5–6 Cr
                    </td>
                  )}
                  <td className="py-4 pl-3 pr-5 text-right text-[10px] text-brass">
                    {FINANCIAL_META.investorRoiRange} INV. ROI
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 06 // ECOSYSTEM SYNERGY LOOP & EXECUTION ROADMAP                    */}
        {/* =================================================================== */}
        <div className="mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="eyebrow text-stone">06 // CROSS-SEGMENT REVENUE FLYWHEEL</p>
            <p className="eyebrow text-[10px] text-brass">
              ₹42.50 L – ₹63.75 L / MO GROSS ACROSS 5 ENGINES
            </p>
          </div>
          <div className="mt-5 grid border-t hairline sm:grid-cols-2 lg:grid-cols-4">
            {SYNERGY_LOOP.map((node, i) => (
              <div
                key={node.step}
                className={`border-b hairline py-7 ${i > 0 ? 'lg:border-l lg:pl-7' : ''} ${
                  i < 3 ? 'lg:pr-7' : ''
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-brass">STEP {node.step}</span>
                  <span className="text-stone">→</span>
                </div>
                <h3 className="display mt-3 text-3xl text-travertine md:text-4xl">{node.title}</h3>
                <p className="mt-1.5 eyebrow text-[10px] text-palm">{node.metric}</p>
                <p className="mt-2 text-xs leading-relaxed text-stone">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-stone">07 // EXECUTION ROADMAP</p>
            <Layers className="h-4 w-4 text-brass" strokeWidth={1.25} />
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {NEXT_MILESTONES.map((m) => (
              <div key={m.phase} className="rounded-[6px] border hairline bg-charcoal p-6">
                <div className="flex items-center justify-between eyebrow text-[10px]">
                  <span className="text-brass">{m.phase}</span>
                  <span className="rounded-full border hairline bg-obsidian px-2.5 py-0.5 text-travertine">
                    {m.status}
                  </span>
                </div>
                <h4 className="display mt-3 text-3xl text-travertine">{m.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-stone">{m.deliverables}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
