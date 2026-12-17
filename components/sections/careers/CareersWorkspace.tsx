"use client";

import { Suspense, useState } from "react";
import { OpenRolesSection, OpenRolesSkeleton } from "./OpenRolesSection";
import { ApplySection } from "./ApplySection";
import type { SelectedJobOpening } from "./jobUtils";

export function CareersWorkspace() {
  const [selectedJob, setSelectedJob] = useState<SelectedJobOpening | null>(
    null
  );

  return (
    <>
      <Suspense fallback={<OpenRolesSkeleton />}>
        <OpenRolesSection
          selectedJobId={selectedJob?.id ?? null}
          onSelectJob={setSelectedJob}
        />
      </Suspense>
      <ApplySection
        selectedJob={selectedJob}
        onClearSelectedJob={() => setSelectedJob(null)}
      />
    </>
  );
}
