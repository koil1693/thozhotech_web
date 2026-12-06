import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Download,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

type InquiryStatus = 'new' | 'in_progress' | 'replied' | 'archived';

interface InquiryRow {
  id: number;
  reference_code: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  project_type: string;
  stage: string;
  message: string;
  status: InquiryStatus;
  email_status: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

interface StatusCounts {
  all: number;
  new: number;
  in_progress: number;
  replied: number;
  archived: number;
}

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New',
  in_progress: 'In Progress',
  replied: 'Replied',
  archived: 'Archived',
};

const STATUS_BADGES: Record<InquiryStatus, string> = {
  new: 'bg-[#EBF4FD] text-[#0062C3] border-[#BFDBFA]',
  in_progress: 'bg-sky-50 text-[#0A3C6D] border-sky-200',
  replied: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [counts, setCounts] = useState<StatusCounts>({
    all: 0,
    new: 0,
    in_progress: 0,
    replied: 0,
    archived: 0,
  });
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<InquiryStatus>('new');
  const [loadingList, setLoadingList] = useState(false);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [actionMsg, setActionMsg] = useState('');

  const loadInquiries = useCallback(async (filter: string, q: string) => {
    setLoadingList(true);
    try {
      const params = new URLSearchParams();
      if (filter && filter !== 'all') params.set('status', filter);
      if (q.trim()) params.set('q', q.trim());

      const res = await fetch(`/api/admin/inquiries?${params.toString()}`);
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { inquiries: InquiryRow[]; counts: StatusCounts };
      setInquiries(data.inquiries);
      setCounts(data.counts);
      if (data.inquiries.length > 0) {
        setSelectedId((prev) => {
          const found = data.inquiries.find((r) => r.id === prev);
          const active = found ?? data.inquiries[0];
          setNotesDraft(active.admin_notes);
          setStatusDraft(active.status);
          return active.id;
        });
      } else {
        setSelectedId(null);
      }
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/admin/me')
      .then(async (res) => {
        if (res.ok) {
          const info = (await res.json()) as { smtpConfigured?: boolean };
          setAuthenticated(true);
          setSmtpConfigured(Boolean(info.smtpConfigured));
          await loadInquiries('all', '');
        }
      })
      .finally(() => setAuthChecked(true));
  }, [loadInquiries]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error || 'Login failed.');
        return;
      }
      setPassword('');
      setAuthenticated(true);
      await loadInquiries(statusFilter, searchQuery);
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    setAuthenticated(false);
    setInquiries([]);
  }

  function handleSelectRow(row: InquiryRow) {
    setSelectedId(row.id);
    setStatusDraft(row.status);
    setNotesDraft(row.admin_notes);
    setActionMsg('');
  }

  async function handleSaveUpdate() {
    if (!selectedId) return;
    setSavingId(selectedId);
    setActionMsg('');
    try {
      const res = await fetch(`/api/admin/inquiries/${selectedId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({ status: statusDraft, adminNotes: notesDraft }),
      });
      if (!res.ok) {
        setActionMsg('Failed to update inquiry.');
        return;
      }
      setActionMsg('Saved changes.');
      await loadInquiries(statusFilter, searchQuery);
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Permanently delete this inquiry?')) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    if (res.ok) {
      await loadInquiries(statusFilter, searchQuery);
    }
  }

  const selectedRow = inquiries.find((r) => r.id === selectedId) ?? null;

  return (
    <>
      <PageHeader
        eyebrow="Admin Portal"
        title="Inquiry Inbox"
        description="Private administrative console to track, respond to, and export website contact submissions."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!authChecked ? (
            <div className="py-12 text-center text-sm text-[#4C4C4A]">Checking session...</div>
          ) : !authenticated ? (
            <div className="mx-auto max-w-md rounded-2xl border border-[#BFDBFA] bg-[#F9FBFE] p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#0A3C6D]">
                <Lock className="h-5 w-5 text-[#0062C3]" />
                <h2 className="text-xl font-bold text-slate-950">Admin Sign In</h2>
              </div>
              <p className="mt-2 text-sm text-[#4C4C4A]">
                Enter the administrator password to access submitted inquiries.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                {authError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {authError}
                  </p>
                )}
                <div>
                  <label htmlFor="admin-password" className="block text-sm font-medium text-slate-800">
                    Admin Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0062C3] focus:ring-2 focus:ring-[#0062C3]/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full rounded-lg bg-[#0062C3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A3C6D] disabled:opacity-60"
                >
                  {loggingIn ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="flex flex-wrap gap-2">
                  {(['all', 'new', 'in_progress', 'replied', 'archived'] as const).map((st) => {
                    const active = statusFilter === st;
                    const label = st === 'all' ? 'All' : STATUS_LABELS[st];
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setStatusFilter(st);
                          void loadInquiries(st, searchQuery);
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#0062C3] text-white'
                            : 'border border-slate-200 bg-[#F6F9FD] text-[#4C4C4A] hover:bg-[#EBF4FD]'
                        }`}
                      >
                        {label} ({counts[st]})
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      smtpConfigured
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    Email Alerts: {smtpConfigured ? 'Active' : 'DB Only (SMTP off)'}
                  </span>
                  <a
                    href={`/api/admin/inquiries/export.csv?status=${encodeURIComponent(statusFilter)}&q=${encodeURIComponent(searchQuery)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFA] bg-white px-3 py-1.5 text-xs font-semibold text-[#0062C3] hover:bg-[#EBF4FD]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </a>
                  <button
                    type="button"
                    onClick={() => void loadInquiries(statusFilter, searchQuery)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#4C4C4A] hover:bg-slate-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void loadInquiries(statusFilter, searchQuery);
                }}
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, email, organization, reference code, or message..."
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-[#0062C3]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-[#0062C3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0A3C6D]"
                >
                  Search
                </button>
              </form>

              {/* Master-Detail View */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-2.5 lg:col-span-5">
                  {inquiries.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-[#4C4C4A]">
                      No inquiries found for this filter.
                    </div>
                  ) : (
                    inquiries.map((row) => {
                      const selected = row.id === selectedId;
                      return (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() => handleSelectRow(row)}
                          className={`w-full rounded-xl border p-4 text-left transition-all ${
                            selected
                              ? 'border-[#0062C3] bg-[#F2F7FD] ring-1 ring-[#BFDBFA]'
                              : 'border-slate-200 bg-white hover:border-[#BFDBFA]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-[#0062C3]">
                              {row.reference_code}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${STATUS_BADGES[row.status]}`}
                            >
                              {STATUS_LABELS[row.status]}
                            </span>
                          </div>
                          <p className="mt-1.5 font-bold text-slate-950">{row.name}</p>
                          <p className="text-xs text-[#4C4C4A]">
                            {row.project_type} {row.organization ? `· ${row.organization}` : ''}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{row.message}</p>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="lg:col-span-7">
                  {selectedRow ? (
                    <div className="rounded-2xl border border-slate-200 bg-[#F9FBFE] p-6 shadow-2xs">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                        <div>
                          <span className="font-mono text-xs font-semibold text-[#0062C3]">
                            {selectedRow.reference_code} ·{' '}
                            {new Date(selectedRow.created_at).toLocaleString()}
                          </span>
                          <h3 className="mt-1 text-xl font-bold text-slate-950">
                            {selectedRow.name}
                          </h3>
                          {selectedRow.organization && (
                            <p className="text-sm font-medium text-[#4C4C4A]">
                              {selectedRow.organization}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDelete(selectedRow.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>

                      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                        <a
                          href={`mailto:${selectedRow.email}`}
                          className="inline-flex items-center gap-2 font-medium text-[#0062C3] hover:underline"
                        >
                          <Mail className="h-4 w-4" />
                          {selectedRow.email}
                        </a>
                        {selectedRow.phone && (
                          <a
                            href={`tel:${selectedRow.phone}`}
                            className="inline-flex items-center gap-2 font-medium text-slate-800"
                          >
                            <Phone className="h-4 w-4 text-[#0062C3]" />
                            {selectedRow.phone}
                          </a>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs">
                        <span className="rounded-md border border-[#D6E6F7] bg-white px-2.5 py-1 font-semibold text-[#0A3C6D]">
                          Service: {selectedRow.project_type}
                        </span>
                        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[#4C4C4A]">
                          Stage: {selectedRow.stage}
                        </span>
                        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[#4C4C4A]">
                          Email alert: {selectedRow.email_status}
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Message
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                          {selectedRow.message}
                        </p>
                      </div>

                      <div className="mt-5 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="admin-status" className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                            Status
                          </label>
                          <select
                            id="admin-status"
                            value={statusDraft}
                            onChange={(e) => setStatusDraft(e.target.value as InquiryStatus)}
                            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                          >
                            {Object.entries(STATUS_LABELS).map(([val, lbl]) => (
                              <option key={val} value={val}>
                                {lbl}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="admin-notes" className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                            Internal Admin Notes
                          </label>
                          <textarea
                            id="admin-notes"
                            rows={3}
                            maxLength={1000}
                            value={notesDraft}
                            onChange={(e) => setNotesDraft(e.target.value)}
                            placeholder="Add follow-up notes, call summary, or proposal status..."
                            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          disabled={savingId === selectedRow.id}
                          onClick={() => void handleSaveUpdate()}
                          className="rounded-lg bg-[#0062C3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0A3C6D] disabled:opacity-60"
                        >
                          {savingId === selectedRow.id ? 'Saving...' : 'Save Update'}
                        </button>
                        {actionMsg && (
                          <span className="text-xs font-semibold text-emerald-700">{actionMsg}</span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-[#4C4C4A]">
                      Select an inquiry from the left to view details and manage status.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
