"use client";

import { Phone } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { Conversation } from "@/components/Conversation";
import { mother } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function FamilyChat() {
  const s = useDemo();
  return (
    <>
      <AppHead title={mother.first} sub="Only the two of you see this">
        <a href={`tel:${mother.phone.replace(/\s/g, "")}`} className="iconbtn" aria-label={`Call ${mother.first}`}>
          <Phone size={20} aria-hidden="true" />
        </a>
      </AppHead>
      <Conversation messages={s.familyChat} me="family" onSend={(t) => demo.sendFamily("family", t)} placeholder={`Write to ${mother.first}`} scrollClass="app__scroll" />
    </>
  );
}
