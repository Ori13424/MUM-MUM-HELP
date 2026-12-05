"use client";

import { AppHead } from "@/components/AppBits";
import { BirthPlan } from "@/components/BirthPlan";
import { mother } from "@/lib/data";

export default function FamilyPlan() {
  return (
    <>
      <AppHead title="Birth plan" sub={`Shared with ${mother.first}`} back="/family/more" />
      <div className="app__scroll">
        <BirthPlan intro={`You and ${mother.first} keep one list. Tick what you have arranged from where you are.`} />
      </div>
    </>
  );
}
