"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import type {
  JobOpeningDetail,
  JobOpeningSummary,
  JobsFacets,
} from "@/lib/frappe";
import {
  formatOpeningDate,
  formatSalaryRange,
  sanitizeJobHtml,
  type SelectedJobOpening,
} from "./jobUtils";

interface OpenRolesSectionProps {
  selectedJobId?: string | null;
  onSelectJob: (job: SelectedJobOpening) => void;
}

const PAGE_SIZE = 9;

export function OpenRolesSkeleton() {
  return (
    <section
      id="open-roles"
      className="border-t border-border-default bg-surface-page py-20 md:py-24"
    >
      <Container>
        <div className="max-w-3xl">
          <Kicker index="03" label="Open Positions" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Current Openings Across{" "}
            <span className="font-semibold text-navy-900">Thrivera.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
            Explore active roles across our delivery, recruitment, payroll, and
            enterprise operations teams.
          </p>
        </div>

        <div className="mt-10 rounded-[20px] border border-border-default bg-surface-subtle p-4 md:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="h-11 animate-pulse rounded-[5px] bg-white md:col-span-4" />
            <div className="h-11 animate-pulse rounded-[5px] bg-white md:col-span-3" />
            <div className="h-11 animate-pulse rounded-[5px] bg-white md:col-span-3" />
            <div className="h-11 animate-pulse rounded-[5px] bg-white md:col-span-2" />
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="flex flex-col justify-between rounded-[24px] border border-border-default bg-white p-6 card-shadow-sm"
            >
              <div>
                <div className="flex gap-2">
                  <div className="h-6 w-24 animate-pulse rounded-full bg-surface-subtle" />
                  <div className="h-6 w-20 animate-pulse rounded-full bg-surface-subtle" />
                </div>
                <div className="mt-5 h-6 w-4/5 animate-pulse rounded bg-surface-subtle" />
                <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-surface-subtle" />
                <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-surface-subtle" />
              </div>
              <div className="mt-6 flex gap-3 border-t border-border-subtle pt-5">
                <div className="h-10 flex-1 animate-pulse rounded-[2px] bg-surface-subtle" />
                <div className="h-10 flex-1 animate-pulse rounded-[2px] bg-surface-subtle" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function OpenRolesSection({
  selectedJobId,
  onSelectJob,
}: OpenRolesSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [page, setPage] = useState(1);

  const [openings, setOpenings] = useState<JobOpeningSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [facets, setFacets] = useState<JobsFacets>({
    departments: [],
    locations: [],
    employment_types: [],
  });

  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  // Drawer state derived from URL `?role=<id-or-slug>`
  const drawerRoleId = searchParams.get("role");
  const [drawerState, setDrawerState] = useState<{
    roleId: string | null;
    loading: boolean;
    detail: JobOpeningDetail | null;
    error: string | null;
  }>({
    roleId: null,
    loading: false,
    detail: null,
    error: null,
  });
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isDrawerMatch = drawerRoleId !== null && drawerState.roleId === drawerRoleId;
  const drawerLoading = drawerRoleId !== null && (!isDrawerMatch || drawerState.loading);
  const drawerDetail = isDrawerMatch ? drawerState.detail : null;
  const drawerError = isDrawerMatch ? drawerState.error : null;

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch openings list
  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadJobs() {
      setLoading(true);
      setUnavailable(false);

      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (department) params.set("department", department);
      if (location) params.set("location", location);
      if (employmentType) params.set("employment_type", employmentType);
      params.set("page", String(page));
      params.set("page_size", String(PAGE_SIZE));

      try {
        const res = await fetch(`/api/jobs?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = await res.json().catch(() => null);

        if (!active) return;

        if (!res.ok || !data || data.ok === false) {
          setUnavailable(true);
          setOpenings([]);
          setTotal(0);
          return;
        }

        const list = Array.isArray(data.openings) ? data.openings : [];
        setOpenings(list);
        setTotal(typeof data.total === "number" ? data.total : list.length);

        if (data.facets && typeof data.facets === "object") {
          setFacets((prev) => ({
            departments:
              Array.isArray(data.facets.departments) && data.facets.departments.length > 0
                ? data.facets.departments
                : prev.departments,
            locations:
              Array.isArray(data.facets.locations) && data.facets.locations.length > 0
                ? data.facets.locations
                : prev.locations,
            employment_types:
              Array.isArray(data.facets.employment_types) &&
              data.facets.employment_types.length > 0
                ? data.facets.employment_types
                : prev.employment_types,
          }));
        }
      } catch (err) {
        if (!active) return;
        if (err instanceof Error && err.name === "AbortError") return;
        setUnavailable(true);
        setOpenings([]);
        setTotal(0);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadJobs();
    return () => {
      active = false;
      controller.abort();
    };
  }, [debouncedSearch, department, location, employmentType, page]);

  // Fetch job detail whenever drawerRoleId is active
  useEffect(() => {
    if (!drawerRoleId) {
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function loadDetail(idOrSlug: string) {
      setDrawerState({
        roleId: idOrSlug,
        loading: true,
        detail: null,
        error: null,
      });

      try {
        const res = await fetch(`/api/jobs/${encodeURIComponent(idOrSlug)}`, {
          signal: controller.signal,
        });
        const data = await res.json().catch(() => null);

        if (!active) return;

        if (!res.ok || !data || data.ok === false || !data.opening) {
          setDrawerState({
            roleId: idOrSlug,
            loading: false,
            detail: null,
            error:
              res.status === 404
                ? "This position is no longer active or could not be found."
                : data?.message || "Unable to load full role details right now.",
          });
          return;
        }

        setDrawerState({
          roleId: idOrSlug,
          loading: false,
          detail: data.opening as JobOpeningDetail,
          error: null,
        });
      } catch (err) {
        if (!active) return;
        if (err instanceof Error && err.name === "AbortError") return;
        setDrawerState({
          roleId: idOrSlug,
          loading: false,
          detail: null,
          error: "Unable to load full role details right now.",
        });
      }
    }

    loadDetail(drawerRoleId);
    return () => {
      active = false;
      controller.abort();
    };
  }, [drawerRoleId]);

  const updateRoleQuery = useCallback(
    (nextRole: string | null) => {
      const next = new URLSearchParams(searchParams.toString());
      if (nextRole) {
        next.set("role", nextRole);
      } else {
        next.delete("role");
      }
      const query = next.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const openDrawer = (opening: JobOpeningSummary) => {
    const key = opening.slug || opening.id;
    updateRoleQuery(key);
  };

  const closeDrawer = useCallback(() => {
    updateRoleQuery(null);
  }, [updateRoleQuery]);

  // Escape key & scroll lock for drawer
  useEffect(() => {
    if (!drawerRoleId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerRoleId, closeDrawer]);

  const hasActiveFilters = Boolean(
    debouncedSearch || department || location || employmentType
  );

  const clearFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setDepartment("");
    setLocation("");
    setEmploymentType("");
    setPage(1);
  };

  const scrollToApplyForm = () => {
    const el = document.getElementById("apply-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleApply = (job: SelectedJobOpening) => {
    onSelectJob(job);
    if (drawerRoleId) {
      closeDrawer();
    }
    setTimeout(scrollToApplyForm, 60);
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const departmentOptions = useMemo(() => {
    if (!department || facets.departments.includes(department)) {
      return facets.departments;
    }
    return [department, ...facets.departments];
  }, [department, facets.departments]);

  const locationOptions = useMemo(() => {
    if (!location || facets.locations.includes(location)) {
      return facets.locations;
    }
    return [location, ...facets.locations];
  }, [location, facets.locations]);

  const employmentOptions = useMemo(() => {
    if (!employmentType || facets.employment_types.includes(employmentType)) {
      return facets.employment_types;
    }
    return [employmentType, ...facets.employment_types];
  }, [employmentType, facets.employment_types]);

  return (
    <section
      id="open-roles"
      className="border-t border-border-default bg-surface-page py-20 md:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Kicker index="03" label="Open Positions" />
            <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              Current Openings Across{" "}
              <span className="font-semibold text-navy-900">Thrivera.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              Explore live opportunities or submit a general application below if
              you don&apos;t see an exact match yet.
            </p>
          </div>

          {!loading && !unavailable && total > 0 && (
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-border-default bg-surface-subtle px-4 py-2 text-xs font-semibold text-ink md:self-auto">
              <span className="h-2 w-2 rounded-full bg-accent-500" />
              <span className="tabular">
                {total} {total === 1 ? "open role" : "open roles"}
              </span>
            </div>
          )}
        </div>

        {/* Filter Toolbar */}
        <div className="mt-10 rounded-[20px] border border-border-default bg-surface-subtle p-4 md:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <label htmlFor="jobs-search" className="sr-only">
                Search open roles
              </label>
              <Icon.Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
              <input
                id="jobs-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by title or keyword…"
                className="h-11 w-full rounded-[5px] border border-border-default bg-white pl-10 pr-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="jobs-department" className="sr-only">
                Filter by department
              </label>
              <select
                id="jobs-department"
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setPage(1);
                }}
                className={`h-11 w-full rounded-[5px] border border-border-default bg-white px-3.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                  department ? "text-ink" : "text-ink-muted"
                }`}
              >
                <option value="">All Departments</option>
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="jobs-location" className="sr-only">
                Filter by location
              </label>
              <select
                id="jobs-location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
                className={`h-11 w-full rounded-[5px] border border-border-default bg-white px-3.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                  location ? "text-ink" : "text-ink-muted"
                }`}
              >
                <option value="">All Locations</option>
                {locationOptions.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="jobs-type" className="sr-only">
                Filter by employment type
              </label>
              <select
                id="jobs-type"
                value={employmentType}
                onChange={(e) => {
                  setEmploymentType(e.target.value);
                  setPage(1);
                }}
                className={`h-11 w-full rounded-[5px] border border-border-default bg-white px-3.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                  employmentType ? "text-ink" : "text-ink-muted"
                }`}
              >
                <option value="">All Types</option>
                {employmentOptions.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1">
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                title="Clear all filters"
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[5px] border border-border-default bg-white px-3 text-xs font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Icon.RotateCcw className="h-3.5 w-3.5" />
                <span className="md:hidden">Clear Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Body States */}
        {loading ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex flex-col justify-between rounded-[24px] border border-border-default bg-white p-6 card-shadow-sm"
              >
                <div>
                  <div className="flex gap-2">
                    <div className="h-6 w-24 animate-pulse rounded-full bg-surface-subtle" />
                    <div className="h-6 w-20 animate-pulse rounded-full bg-surface-subtle" />
                  </div>
                  <div className="mt-5 h-6 w-4/5 animate-pulse rounded bg-surface-subtle" />
                  <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-surface-subtle" />
                  <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-surface-subtle" />
                </div>
                <div className="mt-6 flex gap-3 border-t border-border-subtle pt-5">
                  <div className="h-10 flex-1 animate-pulse rounded-[2px] bg-surface-subtle" />
                  <div className="h-10 flex-1 animate-pulse rounded-[2px] bg-surface-subtle" />
                </div>
              </div>
            ))}
          </div>
        ) : openings.length > 0 ? (
          <>
            <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {openings.map((opening) => {
                const salaryText = formatSalaryRange(opening.salary);
                const closesText = formatOpeningDate(opening.closes_on);
                const postedText = formatOpeningDate(opening.posted_on);
                const isSelected = selectedJobId === opening.id;

                return (
                  <StaggerItem key={opening.id} className="flex">
                    <article
                      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[24px] border bg-white p-6 card-shadow-sm transition-all duration-200 hover:-translate-y-1 hover:card-shadow-md ${
                        isSelected
                          ? "border-accent-500 ring-2 ring-accent-500/20"
                          : "border-border-default hover:border-navy-900/30"
                      }`}
                    >
                      <div className="absolute inset-x-0 top-0 h-1 bg-navy-900" />

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {opening.department && (
                            <Badge variant="accent">{opening.department}</Badge>
                          )}
                          {opening.employment_type && (
                            <Badge variant="subtle">{opening.employment_type}</Badge>
                          )}
                        </div>

                        <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-ink">
                          {opening.title}
                        </h3>

                        <p className="tabular mt-1 text-xs font-medium text-ink-subtle">
                          {opening.id}
                        </p>

                        <dl className="mt-4 space-y-2 text-xs text-ink-muted">
                          {opening.location && (
                            <div className="flex items-center gap-2">
                              <Icon.MapPin className="h-3.5 w-3.5 shrink-0 text-accent-600" />
                              <span>{opening.location}</span>
                            </div>
                          )}

                          {salaryText && (
                            <div className="flex items-center gap-2 font-semibold text-ink">
                              <Icon.Briefcase className="h-3.5 w-3.5 shrink-0 text-navy-900" />
                              <span className="tabular">{salaryText}</span>
                            </div>
                          )}

                          {(closesText || postedText) && (
                            <div className="flex items-center gap-2">
                              <Icon.Clock className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
                              <span>
                                {closesText
                                  ? `Closes ${closesText}`
                                  : `Posted ${postedText}`}
                              </span>
                            </div>
                          )}
                        </dl>

                        {opening.applications_received !== null &&
                          opening.applications_received !== undefined && (
                            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-ink-muted">
                              <Icon.Users className="h-3 w-3 text-accent-600" />
                              <span className="tabular">
                                {opening.applications_received}{" "}
                                {opening.applications_received === 1
                                  ? "application"
                                  : "applications"}
                              </span>
                            </div>
                          )}
                      </div>

                      <div className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-5">
                        <button
                          type="button"
                          onClick={() => openDrawer(opening)}
                          className="inline-flex flex-1 items-center justify-center rounded-[2px] border border-border-default bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleApply({
                              id: opening.id,
                              title: opening.title,
                              location: opening.location,
                              department: opening.department,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[2px] bg-accent-500 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-600"
                        >
                          Apply Now
                          <Icon.ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-between border-t border-border-subtle pt-6">
                <p className="tabular text-xs font-medium text-ink-muted">
                  Page {page} of {totalPages}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-border-default bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-navy-900 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Icon.ChevronLeft className="h-3.5 w-3.5" />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-border-default bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-navy-900 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next
                    <Icon.ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : hasActiveFilters && !unavailable ? (
          <div className="mt-8 rounded-[24px] border border-border-default bg-surface-subtle p-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-navy-900 card-shadow-sm">
              <Icon.Search className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-ink">
              No matching roles found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
              Try adjusting your search keywords or clearing your active filters
              to see all open opportunities.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-[2px] bg-navy-900 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-navy-800"
            >
              <Icon.RotateCcw className="h-3.5 w-3.5" />
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 rounded-[24px] border border-border-default bg-surface-subtle p-8 md:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-default bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-navy-900">
                  <Icon.Briefcase className="h-3.5 w-3.5 text-accent-600" />
                  Talent Pool Open
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {unavailable
                    ? "Openings directory is syncing — submit a general application below."
                    : "No listed openings right now — we still want to hear from you."}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Our talent team hires year-round across recruitment, payroll,
                  HR operations, and enterprise client delivery. Share your resume in
                  the application form below and we&apos;ll reach out when a role
                  matches your profile.
                </p>
              </div>

              <button
                type="button"
                onClick={scrollToApplyForm}
                className="inline-flex shrink-0 items-center gap-2 rounded-[2px] bg-accent-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-600"
              >
                Submit General Application
                <Icon.ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </Container>

      {/* Slide-Over Job Detail Drawer */}
      <AnimatePresence>
        {drawerRoleId && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
              onClick={closeDrawer}
              aria-hidden="true"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
            >
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-default bg-surface-warm px-6 py-5 md:px-8">
              <div className="min-w-0">
                <p className="kicker text-[11px] text-accent-600">
                  Role Overview
                </p>
                <h3
                  id="job-drawer-title"
                  className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-ink md:text-2xl"
                >
                  {drawerLoading
                    ? "Loading position details…"
                    : drawerDetail?.title || "Position Details"}
                </h3>
                {drawerDetail && (
                  <p className="tabular mt-1 text-xs font-medium text-ink-subtle">
                    {drawerDetail.id}
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close job details"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-[5px] border border-border-default bg-white text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
              >
                <Icon.X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">
              {drawerLoading ? (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="h-6 w-28 animate-pulse rounded-full bg-surface-subtle" />
                    <div className="h-6 w-24 animate-pulse rounded-full bg-surface-subtle" />
                  </div>
                  <div className="h-24 animate-pulse rounded-[16px] bg-surface-subtle" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-surface-subtle" />
                  <div className="h-4 w-full animate-pulse rounded bg-surface-subtle" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-surface-subtle" />
                </div>
              ) : drawerError ? (
                <div className="rounded-[16px] border border-border-default bg-surface-subtle p-6">
                  <div className="flex items-start gap-3">
                    <Icon.AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                    <div>
                      <h4 className="text-base font-bold text-ink">
                        Role details unavailable
                      </h4>
                      <p className="mt-1 text-sm text-ink-muted">
                        {drawerError}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          closeDrawer();
                          setTimeout(scrollToApplyForm, 60);
                        }}
                        className="mt-4 inline-flex items-center gap-2 rounded-[2px] bg-accent-500 px-4 py-2 text-xs font-bold text-white hover:bg-accent-600"
                      >
                        Submit General Application
                        <Icon.ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : drawerDetail ? (
                <>
                  <div className="flex flex-wrap gap-2">
                    {drawerDetail.department && (
                      <Badge variant="accent">{drawerDetail.department}</Badge>
                    )}
                    {drawerDetail.employment_type && (
                      <Badge variant="subtle">
                        {drawerDetail.employment_type}
                      </Badge>
                    )}
                    {drawerDetail.applications_received !== null &&
                      drawerDetail.applications_received !== undefined && (
                        <Badge variant="outline">
                          <span className="tabular">
                            {drawerDetail.applications_received}{" "}
                            {drawerDetail.applications_received === 1
                              ? "application"
                              : "applications"}
                          </span>
                        </Badge>
                      )}
                  </div>

                  <dl className="mt-6 grid gap-3 rounded-[16px] border border-border-default bg-surface-subtle p-4 sm:grid-cols-2">
                    {drawerDetail.location && (
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Location
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-ink">
                          {drawerDetail.location}
                        </dd>
                      </div>
                    )}

                    {formatSalaryRange(drawerDetail.salary) && (
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Compensation
                        </dt>
                        <dd className="tabular mt-1 text-sm font-semibold text-ink">
                          {formatSalaryRange(drawerDetail.salary)}
                        </dd>
                      </div>
                    )}

                    {formatOpeningDate(drawerDetail.posted_on) && (
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Posted On
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-ink">
                          {formatOpeningDate(drawerDetail.posted_on)}
                        </dd>
                      </div>
                    )}

                    {formatOpeningDate(drawerDetail.closes_on) && (
                      <div>
                        <dt className="kicker text-[10px] text-ink-subtle">
                          Application Deadline
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-ink">
                          {formatOpeningDate(drawerDetail.closes_on)}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {drawerDetail.description_html ? (
                    <div
                      className="job-description-html mt-6"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeJobHtml(drawerDetail.description_html),
                      }}
                    />
                  ) : (
                    <p className="mt-6 text-sm text-ink-muted">
                      Full role description will be discussed with shortlisted
                      candidates during the initial screening call.
                    </p>
                  )}
                </>
              ) : null}
            </div>

            {/* Sticky Drawer Footer */}
            {drawerDetail && !drawerLoading && !drawerError && (
              <div className="flex items-center justify-between gap-3 border-t border-border-default bg-white px-6 py-4 md:px-8">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-[2px] border border-border-default px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleApply({
                      id: drawerDetail.id,
                      title: drawerDetail.title,
                      location: drawerDetail.location,
                      department: drawerDetail.department,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-[2px] bg-accent-500 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-600"
                >
                  Apply for This Role
                  <Icon.ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
