"use client";

// The demo's shared state. It lives in the browser only (localStorage), so the three
// portals react to each other: a kick counted in the mother app shows up for the family
// and the doctor, an SOS reaches both, a prescription sent by the doctor lands in her reports.
// A real backend replaces this file; the screens only use `useDemo()` and `demo.*`.

import { useSyncExternalStore } from "react";
import { seedFamilyChat, seedMessages, type Message } from "./data";

export type SentDoc = {
  id: string;
  kind: "Prescription" | "Report";
  title: string;
  lines: { label: string; value: string }[];
  note: string;
  at: string;
};

export type RxMed = { id: string; name: string; dose: string; when: string; time: string; duration: string; from: string };

export type DemoState = {
  kicks: number;
  kickTimes: string[];
  water: number;
  meds: Record<string, boolean>;
  sos: { active: boolean; at: string | null };
  messages: Message[];
  sent: SentDoc[];
  /** Medicines she added to her list from a prescription in My reports. */
  rxMeds: RxMed[];
  booking: { doctorId: string; slot: string } | null;
  onboarded: boolean;
  /** Mother and family talking to each other. */
  familyChat: Message[];
  /** Short notes and reminders a family member sent to her phone. */
  nudges: { id: string; from: string; text: string; at: string }[];
  /** Family members who have confirmed they saw the SOS. */
  sosAck: string[];
  /** The shared birth plan checklist, ticked by her or by family. */
  plan: Record<string, boolean>;
  /** Her health log for today. */
  mood: string | null;
  symptoms: string[];
  vitals: { bp: string; weight: string; sleep: string };
  /** What she lets her family see. */
  sharing: Record<string, boolean>;
  /** Family app: going with her to the next visit, and notification choices. */
  accompany: boolean;
  familyNotif: Record<string, boolean>;
  motherNotif: Record<string, boolean>;
  language: "English" | "Bangla";
  /** Doctor: clinical notes, alerts dealt with, visit states, risk changes, reports read, settings. */
  notes: { id: string; patientId: string; text: string; at: string }[];
  alertsDone: Record<string, boolean>;
  visits: Record<string, string>;
  risk: Record<string, "high" | "watch" | "normal">;
  reportsRead: Record<string, boolean>;
  doctorPrefs: Record<string, boolean>;
};

const KEY = "mmh-demo-v2";

const initial: DemoState = {
  kicks: 6,
  kickTimes: ["13:42", "13:47", "13:49", "13:55", "14:03", "14:08"],
  water: 5,
  meds: { iron: true, calcium: false, vitd: false },
  sos: { active: false, at: null },
  messages: seedMessages,
  sent: [],
  rxMeds: [],
  booking: null,
  onboarded: true,
  familyChat: seedFamilyChat,
  nudges: [],
  sosAck: [],
  plan: { hospital: true, transport: true, donor: false, money: false, bag: false, companion: true, papers: false },
  mood: null,
  symptoms: [],
  vitals: { bp: "", weight: "", sleep: "" },
  sharing: { kicks: true, water: true, medicine: true, visits: true, health: true, location: true },
  accompany: false,
  familyNotif: { sos: true, kicks: true, medicine: true, visits: true, daily: false },
  motherNotif: { medicine: true, kicks: true, water: false, visits: true, family: true },
  language: "English",
  notes: [{ id: "n0", patientId: "nusrat", text: "Haemoglobin 10.8 at week 26. Continue iron, recheck at week 32. Watch kick counts.", at: "21 Nov" }],
  alertsDone: {},
  visits: {},
  risk: {},
  reportsRead: {},
  doctorPrefs: { sos: true, lowKicks: true, highBp: true, missedMeds: true, sms: false, sat: true, sun: true, mon: true, tue: true, wed: true, thu: true, fri: false },
};

let state: DemoState = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...JSON.parse(raw) };
  } catch {
    state = initial;
  }
  // A link can open the demo in a given state: ?demo=sos shows the emergency, ?demo=fresh starts clean.
  const want = new URLSearchParams(window.location.search).get("demo");
  if (want === "fresh") state = initial;
  if (want === "sos") state = { ...state, sos: { active: true, at: "14:12" } };
}

function emit() {
  listeners.forEach((l) => l());
}

function set(next: Partial<DemoState>) {
  state = { ...state, ...next };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be unavailable (private mode); the demo still works for this tab.
  }
  emit();
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY) return;
  try {
    state = e.newValue ? { ...initial, ...JSON.parse(e.newValue) } : initial;
  } catch {
    state = initial;
  }
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return state;
}

export function useDemo(): DemoState {
  return useSyncExternalStore(subscribe, getSnapshot, () => initial);
}

export function clock() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

const uid = () => Math.random().toString(36).slice(2, 9);

export const demo = {
  addKick() {
    set({ kicks: state.kicks + 1, kickTimes: [...state.kickTimes, clock()] });
  },
  resetKicks() {
    set({ kicks: 0, kickTimes: [] });
  },
  setWater(n: number) {
    set({ water: Math.max(0, Math.min(12, n)) });
  },
  addRxMeds(list: RxMed[]) {
    const have = new Set(state.rxMeds.map((m) => m.id));
    set({ rxMeds: [...state.rxMeds, ...list.filter((m) => !have.has(m.id))] });
  },
  removeRxMed(id: string) {
    set({ rxMeds: state.rxMeds.filter((m) => m.id !== id) });
  },
  toggleMed(id: string) {
    set({ meds: { ...state.meds, [id]: !state.meds[id] } });
  },
  triggerSos() {
    set({ sos: { active: true, at: clock() } });
  },
  clearSos() {
    set({ sos: { active: false, at: null }, sosAck: [] });
  },
  ackSos(name: string) {
    if (!state.sosAck.includes(name)) set({ sosAck: [...state.sosAck, name] });
  },
  sendFamily(from: Message["from"], text: string) {
    const t = text.trim();
    if (!t) return;
    set({ familyChat: [...state.familyChat, { id: uid(), from, text: t, at: clock(), day: "Today" }] });
  },
  nudge(from: string, text: string) {
    set({ nudges: [{ id: uid(), from, text, at: clock() }, ...state.nudges] });
  },
  dismissNudge(id: string) {
    set({ nudges: state.nudges.filter((n) => n.id !== id) });
  },
  togglePlan(id: string) {
    set({ plan: { ...state.plan, [id]: !state.plan[id] } });
  },
  setMood(mood: string) {
    set({ mood });
  },
  toggleSymptom(name: string) {
    set({ symptoms: state.symptoms.includes(name) ? state.symptoms.filter((x) => x !== name) : [...state.symptoms, name] });
  },
  setVitals(v: Partial<DemoState["vitals"]>) {
    set({ vitals: { ...state.vitals, ...v } });
  },
  toggle(group: "sharing" | "familyNotif" | "motherNotif" | "doctorPrefs" | "alertsDone" | "reportsRead", id: string) {
    set({ [group]: { ...state[group], [id]: !state[group][id] } } as Partial<DemoState>);
  },
  setAccompany(v: boolean) {
    set({ accompany: v });
  },
  setLanguage(language: DemoState["language"]) {
    set({ language });
  },
  addNote(patientId: string, text: string) {
    const t = text.trim();
    if (!t) return;
    set({ notes: [{ id: uid(), patientId, text: t, at: `Today, ${clock()}` }, ...state.notes] });
  },
  setVisit(id: string, st: string) {
    set({ visits: { ...state.visits, [id]: st } });
  },
  setRisk(patientId: string, r: "high" | "watch" | "normal") {
    set({ risk: { ...state.risk, [patientId]: r } });
  },
  send(from: Message["from"], text: string) {
    const t = text.trim();
    if (!t) return;
    set({ messages: [...state.messages, { id: uid(), from, text: t, at: clock(), day: "Today" }] });
  },
  sendDoc(doc: Omit<SentDoc, "id" | "at">) {
    set({ sent: [{ ...doc, id: uid(), at: clock() }, ...state.sent] });
  },
  book(doctorId: string, slot: string) {
    set({ booking: { doctorId, slot } });
  },
  cancelBooking() {
    set({ booking: null });
  },
  setOnboarded(v: boolean) {
    set({ onboarded: v });
  },
  reset() {
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      // Nothing to clear.
    }
    state = initial;
    emit();
  },
};

export function medsTakenCount(s: DemoState, ids: string[]) {
  return ids.filter((id) => s.meds[id]).length;
}
