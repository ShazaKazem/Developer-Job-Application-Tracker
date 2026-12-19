import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import useCurrentUser from "../../hooks/useCurrentUser";
import useDebounce from "../../hooks/useDebounce";
import useFetch from "../../hooks/useFetch";
import {
  createApplication,
  deleteApplication,
  getApplications,
  getErrorMessage,
  updateApplication,
} from "../../services/applicationService";
import StatusBadge from "../../components/applications/StatusBadge";
import ConfirmModal from "../../components/applications/ConfirmModal";
import ToastContainer, { useToast } from "../../components/applications/Toast";
import { APPLICATION_ROUTES } from "../../components/applications/constants";
import { STAGES } from "../../constants/applicationOptions";

const PAGE_SIZE = 6;

const dateOf = (app) => app.applicationDate || app.createdAt || "";

const SORTS = {
  newest: { label: "Newest first", fn: (a, b) => dateOf(b).localeCompare(dateOf(a)) },
  oldest: { label: "Oldest first", fn: (a, b) => dateOf(a).localeCompare(dateOf(b)) },
  company: { label: "Company (A–Z)", fn: (a, b) => a.company.localeCompare(b.company) },
  stage: { label: "Stage", fn: (a, b) => STAGES.indexOf(a.stage) - STAGES.indexOf(b.stage) },
};

const isTemp = (app) => String(app.id).startsWith("temp-");

export default function MyApplications() {
  const user = useCurrentUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { toasts, showToast, dismissToast } = useToast();

  /* ---------- 1. Load data ---------- */
  const { data, setData, loading, error, refetch } = useFetch(
    (signal) => getApplications(user.id, { signal }),
    [user?.id],
    { enabled: Boolean(user?.id) }
  );

  /* ---------- 2. State stored in the URL ---------- */
  const q = searchParams.get("q") || "";
  const stage = searchParams.get("stage") || "all";
  const sort = SORTS[searchParams.get("sort")] ? searchParams.get("sort") : "newest";
  const page = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);

  const updateParams = useCallback(
    (changes) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(changes).forEach(([key, value]) => {
            const isDefault =
              value === "" ||
              value == null ||
              value === "all" ||
              (key === "sort" && value === "newest") ||
              (key === "page" && Number(value) === 1);
            if (isDefault) next.delete(key);
            else next.set(key, String(value));
          });
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  // Search box: type fast locally, update the URL only after a pause.
  const [searchInput, setSearchInput] = useState(q);
  const debouncedSearch = useDebounce(searchInput, 400);
  useEffect(() => {
    if (debouncedSearch !== q) updateParams({ q: debouncedSearch, page: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  /* ---------- 3. Optimistic Add / Edit / Delete ---------- */
  const handledAction = useRef(null);

  // The Add and Edit pages send an "action" through router state.
  useEffect(() => {
    const action = location.state?.action;
    if (!action || !data || handledAction.current === action.id) return;
    handledAction.current = action.id;

    // Clear the router state so a refresh doesn't repeat the action.
    navigate({ pathname: location.pathname, search: location.search }, { replace: true, state: null });

    if (action.type === "create") optimisticCreate(action.payload);
    if (action.type === "update") optimisticUpdate(action.appId, action.payload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state, data]);

  async function optimisticCreate(payload) {
    const tempId = `temp-${Date.now()}`;
    setData((prev) => [{ ...payload, id: tempId }, ...prev]); // show instantly
    try {
      const saved = await createApplication(payload);
      setData((prev) => prev.map((a) => (a.id === tempId ? saved : a)));
      showToast("Application added successfully.");
    } catch (err) {
      setData((prev) => prev.filter((a) => a.id !== tempId)); // rollback
      showToast(`Could not add application. ${getErrorMessage(err)}`, "error");
    }
  }

  async function optimisticUpdate(appId, payload) {
    const same = (a) => String(a.id) === String(appId);
    const original = data.find(same);
    setData((prev) => prev.map((a) => (same(a) ? { ...a, ...payload } : a)));
    try {
      const saved = await updateApplication(appId, payload);
      setData((prev) => prev.map((a) => (same(a) ? saved : a)));
      showToast("Application updated successfully.");
    } catch (err) {
      if (original) setData((prev) => prev.map((a) => (same(a) ? original : a))); // rollback
      showToast(`Could not update application. ${getErrorMessage(err)}`, "error");
    }
  }

  const [deleteTarget, setDeleteTarget] = useState(null);

  async function confirmDelete() {
    const target = deleteTarget;
    setDeleteTarget(null);
    setData((prev) => prev.filter((a) => a.id !== target.id)); // remove instantly
    try {
      await deleteApplication(target.id);
      showToast("Application deleted.");
    } catch (err) {
      setData((prev) => [...prev, target]); // rollback
      showToast(`Could not delete application. ${getErrorMessage(err)}`, "error");
    }
  }

  /* ---------- 4. Filter + sort + paginate ---------- */
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (data || [])
      .filter((a) => stage === "all" || a.stage === stage)
      .filter(
        (a) =>
          !term ||
          (a.company || "").toLowerCase().includes(term) ||
          (a.jobTitle || "").toLowerCase().includes(term) ||
          (a.workArrangement || "").toLowerCase().includes(term)
      )
      .sort(SORTS[sort].fn);
  }, [data, q, stage, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const selectClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-100";
  const outlineBtn =
    "rounded-lg border px-3 py-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

  /* ---------- 5. Render ---------- */
  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900">My Applications</h1>
        <Link
          to={APPLICATION_ROUTES.add}
          className="rounded-lg bg-blue-700 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          + Add Application
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="search" className="sr-only">Search applications</label>
          <input
            id="search"
            type="search"
            placeholder="Search company or job title"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className={selectClass}
          />
        </div>
        <div>
          <label htmlFor="stage-filter" className="sr-only">Filter by stage</label>
          <select
            id="stage-filter"
            value={stage}
            onChange={(e) => updateParams({ stage: e.target.value, page: 1 })}
            className={selectClass}
          >
            <option value="all">All stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort" className="sr-only">Sort applications</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value, page: 1 })}
            className={selectClass}
          >
            {Object.entries(SORTS).map(([key, s]) => (
              <option key={key} value={key}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-3" aria-busy="true" aria-label="Loading applications">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-xl bg-slate-200" />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-6 text-center">
          <p className="text-red-800">{getErrorMessage(error)}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-white hover:bg-red-800"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty: nothing saved yet */}
      {!loading && !error && data && data.length === 0 && (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-lg text-slate-800">You haven't tracked any applications yet.</p>
          <Link to={APPLICATION_ROUTES.add} className="mt-3 inline-block text-blue-700 underline">
            Add your first application
          </Link>
        </div>
      )}

      {/* Empty: filters found nothing */}
      {!loading && !error && data && data.length > 0 && filtered.length === 0 && (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <p className="text-slate-800">No applications match your search or filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              setSearchParams({}, { replace: true });
            }}
            className="mt-3 text-blue-700 underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* List */}
      {!loading && !error && visible.length > 0 && (
        <ul className="space-y-3">
          {visible.map((app) => (
            <li
              key={app.id}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold text-slate-900">{app.jobTitle}</h2>
                <p className="text-slate-700">
                  {app.company}
                  {app.workArrangement && ` • ${app.workArrangement}`}
                  {app.employmentType && ` • ${app.employmentType}`}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {app.applicationDate && `Applied: ${app.applicationDate}`}
                  {app.followUpDate && ` • Follow-up: ${app.followUpDate}`}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge stage={app.stage} />
                {isTemp(app) ? (
                  <span className="text-sm text-slate-600">Saving…</span>
                ) : (
                  <>
                    <Link
                      to={APPLICATION_ROUTES.edit(app.id)}
                      aria-label={`Edit ${app.jobTitle} at ${app.company}`}
                      className={`${outlineBtn} border-slate-200 text-slate-700 hover:bg-slate-100`}
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(app)}
                      aria-label={`Delete ${app.jobTitle} at ${app.company}`}
                      className={`${outlineBtn} border-red-300 text-red-700 hover:bg-red-50`}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => updateParams({ page: currentPage - 1 })}
            className="rounded-lg border border-slate-200 px-4 py-2 text-slate-800 hover:bg-slate-100 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-slate-800">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => updateParams({ page: currentPage + 1 })}
            className="rounded-lg border border-slate-200 px-4 py-2 text-slate-800 hover:bg-slate-100 disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete application?"
        message={
          deleteTarget
            ? `This will permanently delete your application for "${deleteTarget.jobTitle}" at ${deleteTarget.company}.`
            : ""
        }
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </main>
  );
}