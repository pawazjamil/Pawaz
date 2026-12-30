import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Bookmark,
  Check,
  Monitor,
  Plus,
  RefreshCw,
  Search,
  Send,
  Smartphone,
  Trash2,
} from 'lucide-react';
import type { ProjectModule } from '../data/portfolioData';

type SandboxTab = 'tutors' | 'requests' | 'cache';
type TeachingMode = 'All' | 'Online' | 'In-person';
type PreviewWidth = 'desktop' | 'mobile';

interface DemoTutor {
  id: string;
  name: string;
  subject: string;
  area: string;
  mode: Exclude<TeachingMode, 'All'>;
  rate: string;
  experience: string;
  availability: string;
}

interface TuitionRequest {
  id: string;
  tutorId?: string;
  subject: string;
  level: string;
  mode: Exclude<TeachingMode, 'All'>;
  status: 'Open' | 'Matched';
  createdAt: string;
}

const DEMO_TUTORS: DemoTutor[] = [
  {
    id: 't1',
    name: 'Nusrat Rahman',
    subject: 'Mathematics',
    area: 'Dhanmondi',
    mode: 'In-person',
    rate: '600 / hr',
    experience: '3 yrs',
    availability: 'Sun – Thu',
  },
  {
    id: 't2',
    name: 'Tanvir Ahmed',
    subject: 'Programming',
    area: 'Mirpur',
    mode: 'Online',
    rate: '750 / hr',
    experience: '4 yrs',
    availability: 'Evenings',
  },
  {
    id: 't3',
    name: 'Farhana Kabir',
    subject: 'Physics',
    area: 'Uttara',
    mode: 'In-person',
    rate: '650 / hr',
    experience: '2 yrs',
    availability: 'Weekends',
  },
  {
    id: 't4',
    name: 'Mehedi Hasan',
    subject: 'English',
    area: 'Banani',
    mode: 'Online',
    rate: '550 / hr',
    experience: '5 yrs',
    availability: 'Flexible',
  },
  {
    id: 't5',
    name: 'Sadia Islam',
    subject: 'Mathematics',
    area: 'Mohammadpur',
    mode: 'Online',
    rate: '500 / hr',
    experience: '2 yrs',
    availability: 'Mon – Wed',
  },
  {
    id: 't6',
    name: 'Rafiqul Chowdhury',
    subject: 'Programming',
    area: 'Bashundhara',
    mode: 'In-person',
    rate: '800 / hr',
    experience: '3 yrs',
    availability: 'Fri – Sat',
  },
];

const INITIAL_REQUESTS: TuitionRequest[] = [
  {
    id: 'r1',
    subject: 'Mathematics',
    level: 'HSC 1st Year',
    mode: 'In-person',
    status: 'Open',
    createdAt: '2 mins ago',
  },
  {
    id: 'r2',
    subject: 'Programming',
    level: 'Undergraduate',
    mode: 'Online',
    status: 'Matched',
    createdAt: '1 hr ago',
  },
];

const SUBJECT_OPTIONS = ['All', 'Mathematics', 'Physics', 'Programming', 'English'] as const;
const MODE_OPTIONS: TeachingMode[] = ['All', 'Online', 'In-person'];

function initialTabForModule(variant: ProjectModule['artworkVariant']): SandboxTab {
  if (variant === 'backend') return 'requests';
  if (variant === 'sync') return 'cache';
  return 'tutors';
}

interface PrototypeSandboxProps {
  variant: ProjectModule['artworkVariant'];
}

export function PrototypeSandbox({ variant }: PrototypeSandboxProps) {
  const [activeTab, setActiveTab] = useState<SandboxTab>(() => initialTabForModule(variant));
  const [previewWidth, setPreviewWidth] = useState<PreviewWidth>('desktop');

  // Discovery filters
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState<string>('All');
  const [mode, setMode] = useState<TeachingMode>('All');

  // Interactive simulated records
  const [savedIds, setSavedIds] = useState<string[]>(['t2']);
  const [requestedIds, setRequestedIds] = useState<string[]>([]);
  const [requests, setRequests] = useState<TuitionRequest[]>(INITIAL_REQUESTS);

  // Add request form state
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newLevel, setNewLevel] = useState('');
  const [newMode, setNewMode] = useState<Exclude<TeachingMode, 'All'>>('Online');
  const [formError, setFormError] = useState('');

  // Simulated TanStack Query cache state
  const [isRefetching, setIsRefetching] = useState(false);
  const [cacheVersion, setCacheVersion] = useState(1);
  const [lastSyncedAt, setLastSyncedAt] = useState('Just now');
  const [syncCount, setSyncCount] = useState(1);
  const refetchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (refetchTimerRef.current !== null) {
        window.clearTimeout(refetchTimerRef.current);
      }
    };
  }, []);

  const filteredTutors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_TUTORS.filter((tutor) => {
      const matchQuery =
        !q ||
        tutor.name.toLowerCase().includes(q) ||
        tutor.subject.toLowerCase().includes(q) ||
        tutor.area.toLowerCase().includes(q);
      const matchSubject = subject === 'All' || tutor.subject === subject;
      const matchMode = mode === 'All' || tutor.mode === mode;
      return matchQuery && matchSubject && matchMode;
    });
  }, [query, subject, mode]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRequestTutor = (tutor: DemoTutor) => {
    const alreadyRequested = requestedIds.includes(tutor.id);
    if (alreadyRequested) {
      setRequestedIds((prev) => prev.filter((item) => item !== tutor.id));
      setRequests((current) => current.filter((req) => req.tutorId !== tutor.id));
      setCacheVersion((v) => v + 1);
      return;
    }

    setRequestedIds((prev) => [...prev, tutor.id]);
    setRequests((current) => [
      {
        id: `req-${Date.now()}`,
        tutorId: tutor.id,
        subject: tutor.subject,
        level: `Tutor: ${tutor.name}`,
        mode: tutor.mode,
        status: 'Open',
        createdAt: 'Just now',
      },
      ...current,
    ]);
    setCacheVersion((v) => v + 1);
  };

  const handleCreateRequest = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = newLevel.trim();
    if (!trimmed) {
      setFormError('Please enter a class level or learning goal.');
      return;
    }

    setRequests((current) => [
      {
        id: `req-${Date.now()}`,
        subject: newSubject,
        level: trimmed,
        mode: newMode,
        status: 'Open',
        createdAt: 'Just now',
      },
      ...current,
    ]);
    setNewLevel('');
    setFormError('');
    setShowRequestForm(false);
    setCacheVersion((v) => v + 1);
  };

  const toggleRequestStatus = (id: string) => {
    setRequests((current) =>
      current.map((req) =>
        req.id === id
          ? { ...req, status: req.status === 'Open' ? 'Matched' : 'Open' }
          : req
      )
    );
    setCacheVersion((v) => v + 1);
  };

  const deleteRequest = (id: string) => {
    const removed = requests.find((req) => req.id === id);
    if (removed?.tutorId) {
      setRequestedIds((prev) => prev.filter((item) => item !== removed.tutorId));
    }
    setRequests((current) => current.filter((req) => req.id !== id));
    setCacheVersion((v) => v + 1);
  };

  const triggerRefetch = () => {
    if (isRefetching) return;
    setIsRefetching(true);
    refetchTimerRef.current = window.setTimeout(() => {
      const now = new Date();
      setLastSyncedAt(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
      setSyncCount((c) => c + 1);
      setIsRefetching(false);
      refetchTimerRef.current = null;
    }, 480);
  };

  return (
    <div className="filter-card-enter space-y-5">
      {/* Honest prototype notice */}
      <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-muted">
          Interactive client-side simulation using sample records to demonstrate{' '}
          <span className="font-semibold text-ink">Tutor Finding Platform</span> workflows.
        </p>

        {/* Responsive preview width switcher */}
        <div
          role="group"
          aria-label="Preview viewport width"
          className="inline-flex shrink-0 items-center self-start rounded-[2px] bg-surface p-0.5 sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={previewWidth === 'desktop'}
            onClick={() => setPreviewWidth('desktop')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] px-2.5 text-xs font-medium transition-colors ${
              previewWidth === 'desktop'
                ? 'bg-white text-ink shadow-[0_1px_4px_-2px_rgba(17,17,19,0.2)]'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            aria-pressed={previewWidth === 'mobile'}
            onClick={() => setPreviewWidth('mobile')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] px-2.5 text-xs font-medium transition-colors ${
              previewWidth === 'mobile'
                ? 'bg-white text-ink shadow-[0_1px_4px_-2px_rgba(17,17,19,0.2)]'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Simulated application viewport frame */}
      <div
        className={`mx-auto rounded-[2px] border border-hairline bg-surface transition-[max-width] duration-300 ${
          previewWidth === 'mobile' ? 'max-w-[360px]' : 'max-w-full'
        }`}
      >
        {/* Simulated dashboard header bar + summary counts */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
            <span>
              <strong className="font-mono tabular-nums text-ink">{DEMO_TUTORS.length}</strong>{' '}
              Tutors
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-mono tabular-nums text-ink">{savedIds.length}</strong>{' '}
              Saved
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-mono tabular-nums text-ink">{requests.length}</strong>{' '}
              Requests
            </span>
          </div>

          <button
            type="button"
            onClick={triggerRefetch}
            disabled={isRefetching}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] border border-hairline bg-white px-3 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isRefetching ? 'animate-spin text-accent' : ''}`}
              aria-hidden="true"
            />
            <span>{isRefetching ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* Sub-tabs inside dashboard prototype */}
        <div
          role="tablist"
          aria-label="Simulated dashboard views"
          className="flex border-b border-hairline bg-white px-2 sm:px-4"
        >
          {[
            { id: 'tutors' as const, label: 'Find Tutors' },
            { id: 'requests' as const, label: `Requests (${requests.length})` },
            { id: 'cache' as const, label: 'Query State' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[42px] px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-4 ${
                  active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-[2px] bg-accent transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* View Content */}
        <div className="p-4">
          {activeTab === 'tutors' && (
            <div className="space-y-4">
              {/* Search & mode filters */}
              <div
                className={`grid gap-2.5 ${
                  previewWidth === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                <div className="relative sm:col-span-2">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search tutor, subject, or area..."
                    aria-label="Search tutors"
                    className="min-h-[40px] w-full rounded-[2px] border border-hairline bg-white pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                  />
                </div>

                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as TeachingMode)}
                  aria-label="Filter by teaching mode"
                  className="min-h-[40px] w-full rounded-[2px] border border-hairline bg-white px-3 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {MODE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      Mode: {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject selector */}
              <div className="flex flex-wrap gap-1.5">
                {SUBJECT_OPTIONS.map((option) => {
                  const active = subject === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSubject(option)}
                      className={`min-h-[34px] rounded-[2px] border px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'border-accent bg-accent text-white'
                          : 'border-hairline bg-white text-ink-muted hover:border-accent/50 hover:text-ink'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Tutor grid */}
              {filteredTutors.length > 0 ? (
                <div
                  className={`grid gap-3 ${
                    previewWidth === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {filteredTutors.map((tutor) => {
                    const isSaved = savedIds.includes(tutor.id);
                    const isRequested = requestedIds.includes(tutor.id);
                    return (
                      <article
                        key={tutor.id}
                        className="interactive-card flex flex-col justify-between rounded-[2px] border border-hairline bg-white p-3.5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h5 className="truncate text-sm font-semibold text-ink">
                                {tutor.name}
                              </h5>
                              <p className="mt-0.5 text-xs text-ink-muted">
                                {tutor.subject} <span aria-hidden="true">·</span> {tutor.mode}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSave(tutor.id)}
                              aria-label={isSaved ? `Remove ${tutor.name} from saved` : `Save ${tutor.name}`}
                              aria-pressed={isSaved}
                              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                                isSaved
                                  ? 'border-accent bg-surface-lavender text-accent'
                                  : 'border-hairline text-ink-subtle hover:border-accent hover:text-accent'
                              }`}
                            >
                              <Bookmark
                                className="h-4 w-4"
                                fill={isSaved ? 'currentColor' : 'none'}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          <p className="mt-2.5 text-xs text-ink-subtle">
                            {tutor.area} <span aria-hidden="true">·</span> {tutor.experience}{' '}
                            <span aria-hidden="true">·</span> {tutor.availability}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-hairline/80 pt-3">
                          <span className="font-mono text-xs font-medium tabular-nums text-ink">
                            BDT {tutor.rate}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleRequestTutor(tutor)}
                            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] px-3 text-xs font-semibold transition-colors ${
                              isRequested
                                ? 'bg-surface-lavender text-accent'
                                : 'bg-ink text-white hover:bg-accent'
                            }`}
                          >
                            {isRequested ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Requested</span>
                              </>
                            ) : (
                              <>
                                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Request</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-[2px] border border-hairline bg-white px-4 py-8 text-center">
                  <p className="text-sm font-medium text-ink">No sample tutors match that filter.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSubject('All');
                      setMode('All');
                    }}
                    className="mt-3 text-xs font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    Clear search filters
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-ink-muted">
                  Simulated MongoDB-backed request queue
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowRequestForm((prev) => !prev);
                    setFormError('');
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[2px] bg-ink px-3.5 text-xs font-semibold text-white transition-colors hover:bg-accent"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showRequestForm ? 'Cancel' : 'New Request'}</span>
                </button>
              </div>

              {showRequestForm && (
                <form
                  onSubmit={handleCreateRequest}
                  className="space-y-3 rounded-[2px] border border-accent/35 bg-white p-4"
                >
                  <div
                    className={`grid gap-3 ${
                      previewWidth === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                    }`}
                  >
                    <label className="block text-xs font-medium text-ink">
                      Subject
                      <select
                        value={newSubject}
                        onChange={(e) => setNewSubject(e.target.value)}
                        className="mt-1 min-h-[38px] w-full rounded-[2px] border border-hairline bg-white px-2.5 text-sm font-normal text-ink focus:border-accent focus:outline-none"
                      >
                        {SUBJECT_OPTIONS.filter((s) => s !== 'All').map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-xs font-medium text-ink">
                      Mode
                      <select
                        value={newMode}
                        onChange={(e) =>
                          setNewMode(e.target.value as Exclude<TeachingMode, 'All'>)
                        }
                        className="mt-1 min-h-[38px] w-full rounded-[2px] border border-hairline bg-white px-2.5 text-sm font-normal text-ink focus:border-accent focus:outline-none"
                      >
                        <option value="Online">Online</option>
                        <option value="In-person">In-person</option>
                      </select>
                    </label>

                    <label className="block text-xs font-medium text-ink">
                      Class / Goal
                      <input
                        type="text"
                        value={newLevel}
                        onChange={(e) => {
                          setNewLevel(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="e.g. SSC Science"
                        className="mt-1 min-h-[38px] w-full rounded-[2px] border border-hairline bg-white px-2.5 text-sm font-normal text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                      />
                    </label>
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-rose-700" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="min-h-[38px] rounded-[2px] bg-accent px-4 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                    >
                      Save Request
                    </button>
                  </div>
                </form>
              )}

              {requests.length > 0 ? (
                <ul className="divide-y divide-hairline rounded-[2px] border border-hairline bg-white">
                  {requests.map((req) => (
                    <li
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {req.subject} <span aria-hidden="true">·</span>{' '}
                          <span className="font-normal text-ink-muted">{req.level}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-ink-subtle">
                          {req.mode} <span aria-hidden="true">·</span> {req.status}{' '}
                          <span aria-hidden="true">·</span> {req.createdAt}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleRequestStatus(req.id)}
                          className={`min-h-[34px] rounded-[2px] border px-2.5 text-xs font-medium transition-colors ${
                            req.status === 'Matched'
                              ? 'border-accent/40 bg-surface-lavender text-accent'
                              : 'border-hairline bg-white text-ink hover:border-accent hover:text-accent'
                          }`}
                        >
                          {req.status === 'Matched' ? 'Reopen' : 'Mark Matched'}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteRequest(req.id)}
                          aria-label={`Remove ${req.subject} request`}
                          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[2px] border border-hairline text-ink-subtle transition-colors hover:border-rose-300 hover:text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-[2px] border border-hairline bg-white px-4 py-8 text-center text-sm text-ink-muted">
                  No open requests right now. Use &ldquo;New Request&rdquo; above to add one.
                </div>
              )}
            </div>
          )}

          {activeTab === 'cache' && (
            <div className="space-y-4">
              <div
                className={`grid gap-3 ${
                  previewWidth === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                <div className="rounded-[2px] border border-hairline bg-white p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Cache Revision
                  </p>
                  <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-ink">
                    v{cacheVersion}
                  </p>
                </div>
                <div className="rounded-[2px] border border-hairline bg-white p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Sync Cycles
                  </p>
                  <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-ink">
                    {syncCount}
                  </p>
                </div>
                <div className="rounded-[2px] border border-hairline bg-white p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Last Synced
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-medium tabular-nums text-accent">
                    {lastSyncedAt}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-hairline rounded-[2px] border border-hairline bg-white text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <span className="font-mono text-ink">[&quot;tutors&quot;, &quot;{subject}&quot;, &quot;{mode}&quot;]</span>
                  <span className="text-ink-muted">
                    {isRefetching ? 'Fetching' : 'Cached'} · {filteredTutors.length} items
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <span className="font-mono text-ink">[&quot;requests&quot;]</span>
                  <span className="text-ink-muted">
                    {isRefetching ? 'Fetching' : 'Cached'} · {requests.length} items
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <span className="font-mono text-ink">[&quot;shortlist&quot;]</span>
                  <span className="text-ink-muted">
                    Local state · {savedIds.length} saved
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-ink-muted">
                Creating or updating a request bumps the cache revision automatically. Click{' '}
                <strong className="text-ink">Refresh</strong> above to simulate a TanStack Query refetch cycle.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
