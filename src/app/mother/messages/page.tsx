"use client";

import { Phone } from "lucide-react";
import { AppHead } from "@/components/AppBits";
import { Conversation } from "@/components/Conversation";
import { myDoctor } from "@/lib/data";
import { demo, useDemo } from "@/lib/store";

export default function Messages() {
  const { messages } = useDemo();
  return (
    <>
      <AppHead title={myDoctor.name} sub={myDoctor.place} sos>
        <a href="tel:0277710000" className="iconbtn" aria-label={`Call ${myDoctor.name}`}>
          <Phone size={20} aria-hidden="true" />
        </a>
      </AppHead>
      <Conversation scrollClass="app__scroll" messages={messages} me="mother" onSend={(t) => demo.send("mother", t)} placeholder="Write to your doctor" />
    </>
  );
}
