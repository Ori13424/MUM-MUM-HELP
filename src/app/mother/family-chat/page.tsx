"use client";

import { AppHead } from "@/components/AppBits";
import { Conversation } from "@/components/Conversation";
import { demo, useDemo } from "@/lib/store";

export default function MotherFamilyChat() {
  const s = useDemo();
  return (
    <>
      <AppHead title="Tanvir" sub="Your husband, in Dubai" back="/mother/family" />
      <Conversation messages={s.familyChat} me="mother" onSend={(t) => demo.sendFamily("mother", t)} placeholder="Write to Tanvir" scrollClass="app__scroll" />
    </>
  );
}
