"use client";

import { AppHead } from "@/components/AppBits";
import { BirthPlan } from "@/components/BirthPlan";

export default function MotherPlan() {
  return (
    <>
      <AppHead title="Birth plan" sub="Ready before week 36" back="/mother/care" sos />
      <div className="app__scroll">
        <BirthPlan intro="Your doctor will go through this at the week 32 visit. Your family sees the same list and can tick what they arrange." />
      </div>
    </>
  );
}
