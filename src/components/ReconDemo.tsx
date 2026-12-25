import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Play, RotateCcw, ShieldCheck } from 'lucide-react';

interface LedgerRow {
  ref: string;
  party: string;
  bankAmount: number;
  ledgerAmount: number;
  status: 'matched' | 'variance' | 'unmatched';
  note: string;
}

const SAMPLE_ROWS: LedgerRow[] = [
  {
    ref: 'TXN-8841',
    party: 'A.A. Rano Depot Transfer',
    bankAmount: 1450000,
    ledgerAmount: 1450000,
    status: 'matched',
    note: 'Exact ref & amount match',
  },
  {
    ref: 'TXN-8842',
    party: 'PAYE Remittance — Batch 04',
    bankAmount: 312450,
    ledgerAmount: 312450,
    status: 'matched',
    note: 'Verified tax schedule match',
  },
  {
    ref: 'TXN-8843',
    party: 'POS Settlement · Kano Hub',
    bankAmount: 689200,
    ledgerAmount: 690000,
    status: 'variance',
    note: '₦800 bank fee variance flagged',
  },
  {
    ref: 'TXN-8844',
    party: 'Vendor Clearing · Marine Supply',
    bankAmount: 215000,
    ledgerAmount: 0,
    status: 'unmatched',
    note: 'Pending ledger posting',
  },
];

function formatNaira(amount: number) {
  if (amount === 0) return '—';
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function ReconDemo() {
  const [ran, setRan] = useState(false);

  const matchedCount = SAMPLE_ROWS.filter((r) => r.status === 'matched').length;
  const flaggedCount = SAMPLE_ROWS.filter((r) => r.status !== 'matched').length;
  const bankTotal = SAMPLE_ROWS.reduce((acc, r) => acc + r.bankAmount, 0);

  return (
    <div className="border border-[#DEDCD3] dark:border-[#242C29] bg-white dark:bg-[#111614] chamfer-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#DEDCD3] dark:border-[#242C29] bg-[#F6F5F0]/80 dark:bg-[#0C0F0E]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-[#10B981]/12 text-[#059669] dark:text-[#10B981] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Offline Engine
          </span>
          <span className="font-mono text-xs text-[#4A5450] dark:text-[#9CA8A3] truncate">
            SALNERA Recon · sample_march_ledger.csv
          </span>
        </div>

        <div className="flex items-center gap-2">
          {ran ? (
            <button
              type="button"
              onClick={() => setRan(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider border border-[#DEDCD3] dark:border-[#2C3632] text-[#0C0F0E] dark:text-[#F6F5F0] hover:border-[#C8A24A] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRan(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono uppercase tracking-wider font-semibold bg-[#0C0F0E] text-[#F6F5F0] dark:bg-[#10B981] dark:text-[#0C0F0E] hover:opacity-90 transition-opacity chamfer-btn cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              Run Reconciliation
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-[#DEDCD3] dark:border-[#242C29] text-[11px] font-mono uppercase tracking-wider text-[#5A6661] dark:text-[#8A9691]">
              <th className="py-3 px-5">Ref</th>
              <th className="py-3 px-5">Description</th>
              <th className="py-3 px-5 text-right">Bank Stmt</th>
              <th className="py-3 px-5 text-right">Ledger</th>
              <th className="py-3 px-5">Status</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_ROWS.map((row) => (
              <tr
                key={row.ref}
                className="border-b border-[#ECEAE2] dark:border-[#1B221F] last:border-b-0 hover:bg-[#F6F5F0]/60 dark:hover:bg-[#161D1A] transition-colors"
              >
                <td className="py-3.5 px-5 font-mono text-xs text-[#4A5450] dark:text-[#9CA8A3]">
                  {row.ref}
                </td>
                <td className="py-3.5 px-5 font-medium text-[#0C0F0E] dark:text-[#F6F5F0]">
                  {row.party}
                </td>
                <td className="py-3.5 px-5 font-mono text-xs text-right tabular-nums">
                  {formatNaira(row.bankAmount)}
                </td>
                <td className="py-3.5 px-5 font-mono text-xs text-right tabular-nums">
                  {formatNaira(row.ledgerAmount)}
                </td>
                <td className="py-3.5 px-5">
                  {!ran ? (
                    <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-[#E9E7DF] dark:bg-[#1D2522] text-[#5A6661] dark:text-[#8C9893]">
                      Queued
                    </span>
                  ) : row.status === 'matched' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-[#10B981]/15 text-[#059669] dark:text-[#34D399] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Matched
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider bg-[#C8A24A]/18 text-[#967527] dark:text-[#DFBF6E] font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {row.status === 'variance' ? 'Variance' : 'Unmatched'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit Summary Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-t border-[#DEDCD3] dark:border-[#242C29] bg-[#F6F5F0]/60 dark:bg-[#0C0F0E]/80 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-5 text-[#4A5450] dark:text-[#9CA8A3]">
          <span>
            Volume: <strong className="text-[#0C0F0E] dark:text-[#F6F5F0]">{formatNaira(bankTotal)}</strong>
          </span>
          <span>
            Matched:{' '}
            <strong className={ran ? 'text-[#059669] dark:text-[#34D399]' : 'text-[#0C0F0E] dark:text-[#F6F5F0]'}>
              {ran ? `${matchedCount} / ${SAMPLE_ROWS.length}` : '—'}
            </strong>
          </span>
          <span>
            Exceptions:{' '}
            <strong className={ran ? 'text-[#967527] dark:text-[#DFBF6E]' : 'text-[#0C0F0E] dark:text-[#F6F5F0]'}>
              {ran ? `${flaggedCount} flagged (₦800 fee + 1 unposted)` : '—'}
            </strong>
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-wider text-[#059669] dark:text-[#10B981]">
          {ran ? 'Audit complete · 0 bytes uploaded' : 'Local sandbox ready'}
        </span>
      </div>
    </div>
  );
}
