import { useState } from 'react';
import { Upload, CheckCircle2, AlertTriangle, FileSpreadsheet } from 'lucide-react';
import Modal from '../common/Modal';
import { parseImportFile } from '../../utils/importParser';

export default function ImportModal({ open, onClose, onImportSuccess }) {
  const [rows, setRows] = useState([]);
  const [parseError, setParseError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setParseError('');
    setRows([]);

    try {
      const validated = await parseImportFile(file);
      setRows(validated);
    } catch (err) {
      setParseError(err.message || 'Could not read file.');
    }
  };

  const validRows = rows.filter((r) => r.isValid);
  const invalidRows = rows.filter((r) => !r.isValid);

  const handleConfirmImport = async () => {
    if (validRows.length === 0 || invalidRows.length > 0) return;
    setSubmitting(true);
    setParseError('');
    try {
      const payload = validRows.map(({ customerName, item, address, phone, status }) => ({
        customerName,
        item,
        address,
        phone,
        status,
      }));
      await onImportSuccess(payload);
      setRows([]);
      onClose();
    } catch (err) {
      setParseError(err.message || 'Import failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} title="Import Orders (CSV / JSON)" onClose={onClose} maxWidth="max-w-2xl">
      <div className="space-y-4">
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          Required fields per record: <strong>customerName</strong>, <strong>item</strong>,{' '}
          <strong>address</strong>, <strong>phone</strong> (optional: <strong>status</strong>).
        </p>

        <label
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition hover:border-emerald-500"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <Upload className="mb-2 h-7 w-7 text-emerald-500" />
          <span className="text-sm font-semibold">Choose a .csv or .json file</span>
          <span className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Validated before saving to Firestore
          </span>
          <input
            type="file"
            accept=".csv,.json,application/json,text/csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {parseError && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
            {parseError}
          </div>
        )}

        {rows.length > 0 && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-500">
                <CheckCircle2 className="h-4 w-4" />
                Valid rows: {validRows.length}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-400">
                <AlertTriangle className="h-4 w-4" />
                Invalid rows: {invalidRows.length}
              </span>
            </div>

            {invalidRows.length > 0 && (
              <div className="max-h-32 overflow-y-auto rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                {invalidRows.map((r) =>
                  r.errors.map((errMsg, i) => (
                    <div key={`${r.rowNumber}-${i}`}>• {errMsg}</div>
                  ))
                )}
              </div>
            )}

            <div
              className="max-h-48 overflow-auto rounded-xl border text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <table className="w-full text-start">
                <thead style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <tr>
                    <th className="p-2.5">#</th>
                    <th className="p-2.5">Customer</th>
                    <th className="p-2.5">Item</th>
                    <th className="p-2.5">Phone</th>
                    <th className="p-2.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr
                      key={r.rowNumber}
                      className="border-t"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <td className="p-2.5">{r.rowNumber}</td>
                      <td className="p-2.5">{r.customerName || '—'}</td>
                      <td className="p-2.5">{r.item || '—'}</td>
                      <td className="p-2.5">{r.phone || '—'}</td>
                      <td className="p-2.5">
                        {r.isValid ? (
                          <span className="text-emerald-500">{r.status}</span>
                        ) : (
                          <span className="text-rose-400">Invalid</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border px-4 py-2 text-xs font-semibold"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={validRows.length === 0 || invalidRows.length > 0 || submitting}
            onClick={handleConfirmImport}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-45"
            style={{ backgroundColor: '#10b981' }}
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>
              {submitting ? 'Importing...' : `Import ${validRows.length} Orders`}
            </span>
          </button>
        </div>
      </div>
    </Modal>
  );
}