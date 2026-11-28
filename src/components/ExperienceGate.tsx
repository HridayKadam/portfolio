"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { DeviceShell } from "@/components/DeviceShell";
import { LoadingShell } from "@/components/LoadingShell";
import { PlainPortfolio } from "@/components/plain/PlainPortfolio";
import { BlackboardPortfolio } from "@/components/blackboard/BlackboardPortfolio";
import { chalk } from "@/app/fonts";

function ExperienceGateInner() {
  const params = useSearchParams();
  const device = params.get("device");

  const showHridayOs = useMemo(
    () => device === "macos" || device === "ios" || device === "ipados",
    [device],
  );

  if (showHridayOs) {
    return (
      <div className="hridayos-shell">
        <DeviceShell />
      </div>
    );
  }

  if (params.get("view") === "plain") {
    return (
      <div className="plain-body min-h-screen">
        <PlainPortfolio />
      </div>
    );
  }

  return <BlackboardPortfolio chalkFont={chalk.style.fontFamily} />;
}

export function ExperienceGate() {
  return (
    <Suspense fallback={<LoadingShell />}>
      <ExperienceGateInner />
    </Suspense>
  );
}
