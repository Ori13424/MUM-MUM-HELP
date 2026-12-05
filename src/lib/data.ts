// Sample data for the prototype. Every person, reading and date here is invented for the demo.
// The shapes mirror what a real API would return, so a backend can replace this file later.

export type Risk = "high" | "watch" | "normal";

export const TODAY = "Sat 5 Dec";
export const TODAY_LONG = "Saturday 5 December";

export const mother = {
  id: "nusrat",
  name: "Nusrat Jahan",
  first: "Nusrat",
  age: 26,
  week: 28,
  day: 3,
  dueDate: "27 Feb 2027",
  weeksLeft: 12,
  bloodGroup: "B+",
  phone: "01711 000 142",
  area: "Savar, Dhaka",
  address: "House 14, Road 3, Radio Colony, Savar",
  heightCm: 157,
  prePregnancyKg: 54,
  firstPregnancy: true,
  conditions: ["Mild anaemia"],
  allergies: ["Penicillin"],
  doctorId: "farhana",
};

export const baby = {
  week: 28,
  lengthCm: "about 37 cm",
  weight: "about 1 kg",
  headline: "Your baby can open her eyes now",
  note: "She sleeps and wakes in a pattern, and you may feel her hiccup.",
  thisWeek: [
    "Count kicks once a day, at the time she is usually active.",
    "Your third antenatal visit is at week 32.",
    "Keep taking iron after lunch and calcium after dinner.",
  ],
};

export type FamilyMember = { id: string; name: string; relation: string; place: string; phone: string; alerts: boolean };

export const family: FamilyMember[] = [
  { id: "tanvir", name: "Tanvir Ahmed", relation: "Husband", place: "Dubai", phone: "+971 50 000 0142", alerts: true },
  { id: "rokeya", name: "Rokeya Begum", relation: "Mother", place: "Tangail", phone: "01812 000 377", alerts: true },
  { id: "sadia", name: "Sadia Jahan", relation: "Sister", place: "Savar", phone: "01911 000 208", alerts: false },
];

export const viewer = family[0];

export type Doctor = {
  id: string;
  name: string;
  title: string;
  place: string;
  distance: string;
  nextSlot: string;
  slots: string[];
  days: string;
  fee: string;
};

export const doctors: Doctor[] = [
  {
    id: "farhana",
    name: "Dr. Farhana Rahman",
    title: "Obstetrics and gynaecology",
    place: "Savar Upazila Health Complex",
    distance: "1.2 km",
    nextSlot: "Mon 7 Dec, 10:30",
    slots: ["Mon 7 Dec, 10:30", "Mon 7 Dec, 12:00", "Wed 9 Dec, 09:30"],
    days: "Sat to Thu",
    fee: "Free at the health complex",
  },
  {
    id: "shirin",
    name: "Dr. Shirin Akter",
    title: "Obstetrics and gynaecology",
    place: "Enam Medical College Hospital",
    distance: "2.8 km",
    nextSlot: "Sun 6 Dec, 17:00",
    slots: ["Sun 6 Dec, 17:00", "Tue 8 Dec, 17:30"],
    days: "Sun, Tue, Thu",
    fee: "600 taka",
  },
  {
    id: "mahbub",
    name: "Dr. Mahbub Alam",
    title: "Medicine, diabetes in pregnancy",
    place: "Gonoshasthaya Samaj Vittik Hospital",
    distance: "4.5 km",
    nextSlot: "Tue 8 Dec, 11:00",
    slots: ["Tue 8 Dec, 11:00", "Thu 10 Dec, 11:30"],
    days: "Tue, Thu",
    fee: "400 taka",
  },
  {
    id: "nasima",
    name: "Nasima Khatun",
    title: "Senior midwife",
    place: "Ashulia Union Health Centre",
    distance: "6.1 km",
    nextSlot: "Sun 6 Dec, 09:00",
    slots: ["Sun 6 Dec, 09:00", "Sun 6 Dec, 11:00", "Mon 7 Dec, 09:00"],
    days: "Every day",
    fee: "Free",
  },
];

export const myDoctor = doctors[0];

export type AncVisit = {
  n: number;
  week: number;
  date: string;
  state: "done" | "next" | "later";
  checks: string[];
  result?: string;
};

// The four-visit antenatal schedule the product plan follows (weeks 12, 26, 32 and 36).
export const ancVisits: AncVisit[] = [
  {
    n: 1,
    week: 12,
    date: "15 Aug 2026",
    state: "done",
    checks: ["Blood group and haemoglobin", "Blood pressure and weight", "First tetanus dose"],
    result: "Blood group B+. Haemoglobin 10.6 g/dL, iron started.",
  },
  {
    n: 2,
    week: 26,
    date: "21 Nov 2026",
    state: "done",
    checks: ["Anomaly scan review", "Blood sugar test", "Second tetanus dose"],
    result: "Scan normal. Haemoglobin 10.8 g/dL, keep taking iron.",
  },
  {
    n: 3,
    week: 32,
    date: "2 Jan 2027",
    state: "next",
    checks: ["Baby's growth and position", "Blood pressure and urine", "Birth plan and hospital choice"],
  },
  {
    n: 4,
    week: 36,
    date: "30 Jan 2027",
    state: "later",
    checks: ["Baby's position for birth", "Haemoglobin again", "Danger signs and who to call"],
  },
];

export const nextAppointment = {
  title: "Third antenatal visit",
  doctor: myDoctor.name,
  place: myDoctor.place,
  date: "Sat 2 Jan 2027",
  time: "10:30",
  inDays: 28,
};

export const lastCheckup = {
  title: "Second antenatal visit",
  date: "21 Nov 2026",
  week: 26,
  doctor: myDoctor.name,
  place: myDoctor.place,
  readings: [
    { label: "Blood pressure", value: "118/76", unit: "mmHg", note: "Normal" },
    { label: "Weight", value: "61.2", unit: "kg", note: "Up 7.2 kg" },
    { label: "Haemoglobin", value: "10.8", unit: "g/dL", note: "A little low" },
    { label: "Blood sugar, fasting", value: "4.6", unit: "mmol/L", note: "Normal" },
    { label: "Baby's heartbeat", value: "142", unit: "per minute", note: "Normal" },
    { label: "Fundal height", value: "26", unit: "cm", note: "On track" },
  ],
  advice: [
    "Take one iron and folic acid tablet after lunch every day.",
    "Eat an egg, lentils or small fish with at least one meal.",
    "Rest on your left side for an hour in the afternoon.",
    "Come at once if you bleed, your vision blurs or the baby stops moving.",
  ],
};

export type Medicine = { id: string; name: string; dose: string; when: string; time: string; purpose: string; left: string };

export const medicines: Medicine[] = [
  { id: "iron", name: "Iron and folic acid", dose: "1 tablet", when: "After lunch", time: "13:30", purpose: "For mild anaemia", left: "24 tablets left" },
  { id: "calcium", name: "Calcium", dose: "500 mg", when: "After dinner", time: "21:00", purpose: "For the baby's bones", left: "18 tablets left" },
  { id: "vitd", name: "Vitamin D", dose: "1 capsule", when: "Fridays, after breakfast", time: "09:00", purpose: "Once a week", left: "3 capsules left" },
];

export type Report = {
  id: string;
  kind: "Scan" | "Lab test" | "Prescription";
  title: string;
  date: string;
  from: string;
  summary: string;
  lines: { label: string; value: string }[];
};

export const reports: Report[] = [
  {
    id: "rx-0312",
    kind: "Prescription",
    title: "Prescription for cough and heartburn",
    date: "3 Dec 2026",
    from: myDoctor.name,
    summary: "Short courses, safe in pregnancy. Come back if the cough lasts more than a week.",
    lines: [
      { label: "Antacid syrup", value: "2 spoons after dinner for 14 days" },
      { label: "Paracetamol 500 mg", value: "1 tablet in the morning for 3 days" },
      { label: "Vitamin C", value: "1 tablet after breakfast for 10 days" },
      { label: "Review", value: "If the cough lasts a week" },
    ],
  },
  {
    id: "rx-2111",
    kind: "Prescription",
    title: "Prescription after second visit",
    date: "21 Nov 2026",
    from: myDoctor.name,
    summary: "Iron and calcium to continue until delivery.",
    lines: [
      { label: "Iron and folic acid", value: "1 tablet after lunch" },
      { label: "Calcium 500 mg", value: "1 tablet after dinner" },
      { label: "Vitamin D", value: "1 capsule every Friday" },
      { label: "Next visit", value: "2 Jan 2027" },
    ],
  },
  {
    id: "lab-2111",
    kind: "Lab test",
    title: "Blood count and sugar",
    date: "21 Nov 2026",
    from: "Savar Upazila Health Complex laboratory",
    summary: "Haemoglobin a little low. Sugar normal.",
    lines: [
      { label: "Haemoglobin", value: "10.8 g/dL" },
      { label: "Fasting blood sugar", value: "4.6 mmol/L" },
      { label: "Platelets", value: "228,000 per µL" },
      { label: "Urine protein", value: "None" },
    ],
  },
  {
    id: "scan-1211",
    kind: "Scan",
    title: "Anomaly scan, week 24",
    date: "12 Nov 2026",
    from: "Enam Medical College Hospital",
    summary: "One baby, growing normally. Placenta high.",
    lines: [
      { label: "Estimated weight", value: "680 g" },
      { label: "Heartbeat", value: "148 per minute" },
      { label: "Placenta", value: "Posterior, high" },
      { label: "Fluid", value: "Normal" },
    ],
  },
  {
    id: "lab-1508",
    kind: "Lab test",
    title: "First visit blood tests",
    date: "15 Aug 2026",
    from: "Savar Upazila Health Complex laboratory",
    summary: "Blood group B positive. Iron started.",
    lines: [
      { label: "Blood group", value: "B positive" },
      { label: "Haemoglobin", value: "10.6 g/dL" },
      { label: "Hepatitis B", value: "Negative" },
      { label: "Syphilis test", value: "Negative" },
    ],
  },
];

export type DayLog = {
  day: string;
  kicks: number;
  kickMinutes: number;
  water: number;
  medsTaken: number;
  medsDue: number;
  bp: string;
  weightKg: number;
  sleepHours: number;
  note: string;
};

// Nusrat's last six days. Today's row comes from the live demo state.
export const nusratLog: DayLog[] = [
  { day: "Sun 29 Nov", kicks: 12, kickMinutes: 38, water: 8, medsTaken: 2, medsDue: 2, bp: "116/74", weightKg: 61.0, sleepHours: 7.5, note: "Felt well" },
  { day: "Mon 30 Nov", kicks: 11, kickMinutes: 44, water: 7, medsTaken: 2, medsDue: 2, bp: "118/76", weightKg: 61.1, sleepHours: 7, note: "Back ache in the evening" },
  { day: "Tue 1 Dec", kicks: 13, kickMinutes: 31, water: 8, medsTaken: 2, medsDue: 2, bp: "117/75", weightKg: 61.2, sleepHours: 8, note: "Felt well" },
  { day: "Wed 2 Dec", kicks: 10, kickMinutes: 52, water: 6, medsTaken: 1, medsDue: 2, bp: "120/78", weightKg: 61.3, sleepHours: 6, note: "Missed calcium. Tired" },
  { day: "Thu 3 Dec", kicks: 12, kickMinutes: 40, water: 8, medsTaken: 2, medsDue: 2, bp: "118/76", weightKg: 61.4, sleepHours: 7.5, note: "Felt well" },
  { day: "Fri 4 Dec", kicks: 9, kickMinutes: 58, water: 7, medsTaken: 3, medsDue: 3, bp: "119/77", weightKg: 61.5, sleepHours: 7, note: "Baby quieter than usual" },
];

export type Patient = {
  id: string;
  name: string;
  age: number;
  week: number;
  risk: Risk;
  reason: string;
  bp: string;
  bloodGroup: string;
  area: string;
  phone: string;
  lat: number;
  lng: number;
  lastSeen: string;
  dueDate: string;
};

export const patients: Patient[] = [
  { id: "sharmin", name: "Sharmin Sultana", age: 31, week: 34, risk: "high", reason: "Blood pressure 146/94 this morning", bp: "146/94", bloodGroup: "O+", area: "Ashulia", phone: "01715 000 611", lat: 23.8985, lng: 90.3205, lastSeen: "28 Nov", dueDate: "16 Jan 2027" },
  { id: "taslima", name: "Taslima Khatun", age: 35, week: 37, risk: "high", reason: "Gestational diabetes, sugar 8.9 after food", bp: "128/82", bloodGroup: "A+", area: "Hemayetpur", phone: "01819 000 254", lat: 23.7932, lng: 90.2718, lastSeen: "1 Dec", dueDate: "26 Dec 2026" },
  { id: "nusrat", name: "Nusrat Jahan", age: 26, week: 28, risk: "watch", reason: "Fewer kicks yesterday, 9 in 58 minutes", bp: "118/76", bloodGroup: "B+", area: "Savar", phone: "01711 000 142", lat: 23.8583, lng: 90.2667, lastSeen: "21 Nov", dueDate: "27 Feb 2027" },
  { id: "mitu", name: "Mitu Akter", age: 19, week: 20, risk: "watch", reason: "Missed iron for three days", bp: "108/70", bloodGroup: "B+", area: "Savar", phone: "01912 000 873", lat: 23.8472, lng: 90.2541, lastSeen: "14 Nov", dueDate: "24 Apr 2027" },
  { id: "shapla", name: "Shapla Rani Das", age: 24, week: 39, risk: "watch", reason: "Due this week", bp: "122/80", bloodGroup: "AB+", area: "Savar", phone: "01716 000 390", lat: 23.8661, lng: 90.2794, lastSeen: "3 Dec", dueDate: "12 Dec 2026" },
  { id: "rumana", name: "Rumana Parvin", age: 22, week: 12, risk: "normal", reason: "All readings normal", bp: "110/70", bloodGroup: "O+", area: "Dhamrai", phone: "01817 000 529", lat: 23.9147, lng: 90.2118, lastSeen: "30 Nov", dueDate: "19 Jun 2027" },
  { id: "farzana", name: "Farzana Yasmin", age: 28, week: 30, risk: "normal", reason: "All readings normal", bp: "114/72", bloodGroup: "A-", area: "Birulia", phone: "01913 000 047", lat: 23.8329, lng: 90.3312, lastSeen: "24 Nov", dueDate: "13 Feb 2027" },
  { id: "jesmin", name: "Jesmin Ara", age: 30, week: 16, risk: "normal", reason: "All readings normal", bp: "112/74", bloodGroup: "B-", area: "Ashulia", phone: "01718 000 766", lat: 23.8891, lng: 90.3046, lastSeen: "19 Nov", dueDate: "22 May 2027" },
];

export const facility = { name: "Savar Upazila Health Complex", lat: 23.8516, lng: 90.2601 };

export function patientById(id: string) {
  return patients.find((p) => p.id === id);
}

const DAYS = ["Sun 29 Nov", "Mon 30 Nov", "Tue 1 Dec", "Wed 2 Dec", "Thu 3 Dec", "Fri 4 Dec"];
const NOTES = ["Felt well", "Felt well", "Tired in the afternoon", "Felt well", "Swelling in the feet", "Felt well"];

// A plausible week for the other sample patients, derived from their own numbers.
export function logFor(p: Patient): DayLog[] {
  if (p.id === "nusrat") return nusratLog;
  const seed = p.name.length + p.age;
  const [sys, dia] = p.bp.split("/").map(Number);
  return DAYS.map((day, i) => {
    const wobble = ((seed + i * 7) % 5) - 2;
    const missed = p.id === "mitu" && i > 2;
    return {
      day,
      kicks: p.week < 24 ? 0 : 10 + ((seed + i * 3) % 4),
      kickMinutes: p.week < 24 ? 0 : 30 + ((seed + i * 11) % 25),
      water: 6 + ((seed + i) % 3),
      medsTaken: missed ? 0 : 2,
      medsDue: 2,
      bp: `${sys - 4 + wobble + i}/${dia - 3 + wobble + Math.floor(i / 2)}`,
      weightKg: Math.round((52 + p.week * 0.35 + i * 0.1) * 10) / 10,
      sleepHours: 6.5 + ((seed + i) % 3) * 0.5,
      note: missed ? "Iron not taken" : NOTES[(seed + i) % NOTES.length],
    };
  });
}

export type Appointment = {
  id: string;
  time: string;
  day: "Today" | "Tomorrow" | "Mon 7 Dec";
  patientId: string;
  type: string;
  state: "Seen" | "Waiting" | "Booked" | "Missed";
};

export const appointments: Appointment[] = [
  { id: "a1", time: "09:00", day: "Today", patientId: "rumana", type: "First antenatal visit", state: "Seen" },
  { id: "a2", time: "09:30", day: "Today", patientId: "jesmin", type: "Follow up", state: "Seen" },
  { id: "a3", time: "10:00", day: "Today", patientId: "mitu", type: "Iron follow up", state: "Missed" },
  { id: "a4", time: "10:30", day: "Today", patientId: "sharmin", type: "Blood pressure review", state: "Waiting" },
  { id: "a5", time: "11:00", day: "Today", patientId: "shapla", type: "Fourth antenatal visit", state: "Waiting" },
  { id: "a6", time: "11:30", day: "Today", patientId: "taslima", type: "Sugar review", state: "Booked" },
  { id: "a7", time: "12:00", day: "Today", patientId: "farzana", type: "Third antenatal visit", state: "Booked" },
  { id: "b1", time: "09:00", day: "Tomorrow", patientId: "taslima", type: "Growth scan review", state: "Booked" },
  { id: "b2", time: "09:30", day: "Tomorrow", patientId: "sharmin", type: "Blood pressure check", state: "Booked" },
  { id: "b3", time: "10:30", day: "Tomorrow", patientId: "jesmin", type: "Lab results", state: "Booked" },
  { id: "c1", time: "09:30", day: "Mon 7 Dec", patientId: "rumana", type: "Scan booking", state: "Booked" },
  { id: "c2", time: "10:30", day: "Mon 7 Dec", patientId: "nusrat", type: "Kick count follow up", state: "Booked" },
  { id: "c3", time: "11:00", day: "Mon 7 Dec", patientId: "farzana", type: "Follow up", state: "Booked" },
  { id: "c4", time: "12:00", day: "Mon 7 Dec", patientId: "shapla", type: "Birth plan", state: "Booked" },
];

export type Message = { id: string; from: "doctor" | "mother" | "family"; text: string; at: string; day: string };

export const seedMessages: Message[] = [
  { id: "m1", from: "doctor", text: "Nusrat, your haemoglobin is 10.8. A little low, so please keep taking the iron tablet after lunch.", at: "16:20", day: "21 Nov" },
  { id: "m2", from: "mother", text: "Yes apa, I take it every day. It makes me feel a bit sick sometimes.", at: "16:41", day: "21 Nov" },
  { id: "m3", from: "doctor", text: "Take it right after food, not on an empty stomach. That usually helps.", at: "16:45", day: "21 Nov" },
  { id: "m4", from: "doctor", text: "I saw the baby was quieter yesterday. How are the kicks today? Count for an hour after lunch and tell me.", at: "08:52", day: "Today" },
];

export const otherThreads = [
  { patientId: "sharmin", last: "Please come at 10:30 today. Do not wait if the headache returns.", at: "07:40", unread: 0 },
  { patientId: "taslima", last: "My sugar after dinner was 8.9, is that too high?", at: "Yesterday", unread: 1 },
  { patientId: "mitu", last: "You missed today's visit. Can you come tomorrow morning?", at: "10:25", unread: 0 },
  { patientId: "shapla", last: "The pains come and go, about every twenty minutes.", at: "06:12", unread: 2 },
];

export const doctorReports = [
  { id: "d1", patientId: "sharmin", title: "Urine protein and kidney function", kind: "Lab test", date: "5 Dec", state: "New" },
  { id: "d2", patientId: "taslima", title: "Growth scan, week 36", kind: "Scan", date: "4 Dec", state: "New" },
  { id: "d3", patientId: "nusrat", title: "Blood count and sugar", kind: "Lab test", date: "21 Nov", state: "Reviewed" },
  { id: "d4", patientId: "nusrat", title: "Anomaly scan, week 24", kind: "Scan", date: "12 Nov", state: "Reviewed" },
  { id: "d5", patientId: "rumana", title: "First visit blood tests", kind: "Lab test", date: "30 Nov", state: "Reviewed" },
  { id: "d6", patientId: "farzana", title: "Blood sugar test", kind: "Lab test", date: "24 Nov", state: "Reviewed" },
];

export const dangerSigns = [
  "Bleeding",
  "Severe headache or blurred vision",
  "Fits or fainting",
  "Baby not moving",
  "Waters breaking early",
  "High fever",
];

export const HOTLINE = "16263";

export type ChatTurn = { q: string; a: string; link?: { href: string; label: string } };

// Scripted answers for the assistant. The real product will answer from clinical guidance.
export const chatScript: ChatTurn[] = [
  {
    q: "Is it normal that my feet are swollen?",
    a: "Some swelling in the feet is common at 28 weeks, more so in the evening. Rest with your feet up and drink water. If your face or hands swell, or you have a headache with it, tell your doctor today.",
    link: { href: "/mother/messages/", label: "Message Dr. Farhana" },
  },
  {
    q: "What should I eat for low iron?",
    a: "Eat lentils, spinach, eggs, small fish or liver with your meals, and add lemon or guava because vitamin C helps your body take in iron. Keep taking your iron tablet after lunch, and avoid tea for an hour after it.",
    link: { href: "/mother/care/medicine/", label: "See today's medicine" },
  },
  {
    q: "How do I count kicks?",
    a: "Pick the time of day your baby is usually active. Lie on your left side and tap the counter each time you feel a movement. Ten movements within two hours is the usual sign that she is well.",
    link: { href: "/mother/kicks/", label: "Open the kick counter" },
  },
  {
    q: "When is my next check up?",
    a: "Your third antenatal visit is on Saturday 2 January at 10:30 with Dr. Farhana Rahman at Savar Upazila Health Complex. That is in 28 days.",
    link: { href: "/mother/care/anc/", label: "See all four visits" },
  },
];

export const dangerWords = ["bleed", "blood", "fit", "faint", "blur", "not moving", "no movement", "water broke", "waters broke", "convuls", "severe pain"];

// ---------- Family and mother: talking, planning, learning ----------

export const seedFamilyChat: Message[] = [
  { id: "f1", from: "family", text: "Did you eat lunch? Do not skip the iron tablet.", at: "13:10", day: "Yesterday" },
  { id: "f2", from: "mother", text: "Yes, rice and small fish. Tablet taken. The baby is quiet today.", at: "13:32", day: "Yesterday" },
  { id: "f3", from: "family", text: "Rest then. I will call after my shift, around nine your time.", at: "13:40", day: "Yesterday" },
];

export const quickNotes = ["Thinking of you both today", "Did you drink water?", "Rest now, I will call at nine", "Proud of you"];
export const reminderNotes = ["Please take your calcium after dinner", "Time to count the kicks", "Drink a glass of water", "Lie on your left side for a while"];

export type PlanItem = { id: string; title: string; detail: string };

// The birth plan the third antenatal visit asks for. Shared between her app and the family app.
export const birthPlan: PlanItem[] = [
  { id: "hospital", title: "Place of birth chosen", detail: "Savar Upazila Health Complex, 1.2 km from home" },
  { id: "transport", title: "Transport arranged", detail: "Rafiq's CNG, day or night, 01719 000 455" },
  { id: "companion", title: "Who goes with her", detail: "Sadia, her sister, who lives in Savar" },
  { id: "donor", title: "Two blood donors ready", detail: "Group B+. Sadia is one; one more is needed" },
  { id: "money", title: "Money set aside", detail: "8,000 taka for transport, medicine and food" },
  { id: "bag", title: "Hospital bag packed", detail: "Clean cloths, baby clothes, soap, her health card" },
  { id: "papers", title: "Health card and reports together", detail: "The antenatal card, scan and blood reports" },
];

export const donors = [
  { name: "Sadia Jahan", relation: "Sister", group: "B+", phone: "01911 000 208", ready: true },
  { name: "Imran Hossain", relation: "Cousin", group: "B+", phone: "01716 000 912", ready: false },
];

export type Article = { id: string; topic: string; title: string; minutes: number; body: string[] };

export const articles: Article[] = [
  { id: "food", topic: "Food", title: "Eating for iron at week 28", minutes: 3, body: ["Lentils, spinach, eggs, small fish and liver all carry iron.", "Add lemon or guava to the meal. Vitamin C helps your body take the iron in.", "Leave an hour between your iron tablet and tea."] },
  { id: "kicks", topic: "Baby", title: "What kick counts tell you", minutes: 2, body: ["Count at the time of day she is usually active, lying on your left side.", "Ten movements within two hours is the usual sign that she is well.", "Fewer than usual for a whole day is a reason to message your doctor, not to wait."] },
  { id: "danger", topic: "Safety", title: "Six danger signs to act on", minutes: 2, body: ["Bleeding, a severe headache or blurred vision, fits or fainting.", "The baby not moving, waters breaking early, or a high fever.", "For any of these press SOS or call 16263. Do not wait for the next visit."] },
  { id: "sleep", topic: "Rest", title: "Sleeping in the third trimester", minutes: 2, body: ["Lie on your left side with a pillow between your knees.", "A short rest after lunch helps if the nights are broken.", "Swelling in the feet eases when you raise them for twenty minutes."] },
  { id: "birth", topic: "Birth", title: "Getting ready for the birth", minutes: 4, body: ["Choose where you will give birth and how you will get there, day or night.", "Find two people with your blood group who agree to donate if needed.", "Pack a bag by week 36 and keep your health card inside it."] },
];

// What a husband or parent can do this week. Shown in the family app.
export const partnerGuide = [
  { title: "Ask about the kicks, every day", body: "At week 28 the baby moves in a pattern. If she says the baby is quiet, tell her to count and to message the doctor." },
  { title: "Take one task off her", body: "Carrying water and standing to cook for a long time are the hardest now. Arrange help at home for those." },
  { title: "Set the money aside", body: "Transport, medicine and food for the birth need about 8,000 taka. Send it before week 36, not during labour." },
  { title: "Know the danger signs", body: "Bleeding, a severe headache, blurred vision, fits, fever or a baby who stops moving. Any one of them means hospital now." },
];

export const symptomList = ["Headache", "Swollen feet", "Back pain", "Nausea", "Dizziness", "Heartburn", "Trouble sleeping", "Blurred vision"];
export const moods = ["Good", "Tired", "Worried", "Unwell"];
// Symptoms that should reach the doctor at once, alone or together.
export const redFlagSymptoms = ["Headache", "Blurred vision", "Dizziness"];

export const motherNotices = [
  { id: "n1", when: "13:30", title: "Iron and folic acid", body: "One tablet, after lunch.", href: "/mother/care/medicine" },
  { id: "n2", when: "08:52", title: "Dr. Farhana Rahman wrote to you", body: "How are the kicks today?", href: "/mother/messages" },
  { id: "n3", when: "Yesterday", title: "Fewer kicks than usual", body: "9 movements in 58 minutes. Count again today.", href: "/mother/kicks" },
  { id: "n4", when: "2 Jan", title: "Third antenatal visit", body: "10:30 at Savar Upazila Health Complex.", href: "/mother/care/anc" },
];

// ---------- Doctor: triage feed and caseload ----------

export type ClinicAlert = { id: string; patientId: string; kind: string; text: string; at: string; level: Risk };

export const clinicAlerts: ClinicAlert[] = [
  { id: "al1", patientId: "sharmin", kind: "Blood pressure", text: "146/94 logged at home, above the 140/90 threshold", at: "Today, 07:35", level: "high" },
  { id: "al2", patientId: "shapla", kind: "Labour", text: "Reports pains every twenty minutes at week 39", at: "Today, 06:12", level: "high" },
  { id: "al3", patientId: "taslima", kind: "Blood sugar", text: "8.9 mmol/L two hours after dinner", at: "Yesterday, 21:40", level: "high" },
  { id: "al4", patientId: "nusrat", kind: "Kick count", text: "9 movements in 58 minutes, below her usual 11 to 13", at: "Yesterday, 21:10", level: "watch" },
  { id: "al5", patientId: "mitu", kind: "Medicine", text: "Iron not taken for three days in a row", at: "Yesterday, 22:00", level: "watch" },
  { id: "al6", patientId: "mitu", kind: "Missed visit", text: "Did not come to the 10:00 iron follow up", at: "Today, 10:20", level: "watch" },
];

// How many of the four antenatal visits each sample mother has completed.
export const ancDone: Record<string, number> = { sharmin: 3, taslima: 4, nusrat: 2, mitu: 1, shapla: 4, rumana: 1, farzana: 2, jesmin: 1 };

export const doctorProfile = {
  name: "Dr. Farhana Rahman",
  initials: "FR",
  title: "Consultant, obstetrics and gynaecology",
  place: "Savar Upazila Health Complex",
  reg: "Registration number shown here (sample)",
  phone: "01700 000 301",
  hours: "09:00 to 13:00",
};

// ---------- Mothers' circle (anonymous community) ----------

export type CircleReply = { id: string; who: string; text: string; at: string };
export type CirclePost = { id: string; who: string; topic: string; text: string; at: string; meToo: number; replies: CircleReply[] };

export const circleTopics = ["Body", "Food", "Feelings", "Family", "Birth"];

export const circlePosts: CirclePost[] = [
  {
    id: "c1",
    who: "A mum, week 31",
    topic: "Feelings",
    text: "My husband works abroad and the nights feel very long. I get scared when the baby is quiet. Does anyone else feel this?",
    at: "2 hours ago",
    meToo: 14,
    replies: [
      { id: "c1a", who: "A mum, week 36", text: "Every night for me too. Counting kicks after dinner helped me sleep. You are not alone.", at: "1 hour ago" },
      { id: "c1b", who: "A mum of two", text: "It passes. Call him before you sleep, and keep your phone near for the count.", at: "40 minutes ago" },
    ],
  },
  {
    id: "c2",
    who: "A mum, week 24",
    topic: "Food",
    text: "The iron tablet makes me feel sick in the morning. When do you take yours?",
    at: "5 hours ago",
    meToo: 9,
    replies: [{ id: "c2a", who: "A mum, week 29", text: "After lunch with a little lemon water. My doctor said never with tea.", at: "4 hours ago" }],
  },
  {
    id: "c3",
    who: "A mum, week 37",
    topic: "Birth",
    text: "My in-laws want the birth at home. I want to go to the health complex. How did you talk to your family about it?",
    at: "Yesterday",
    meToo: 21,
    replies: [
      { id: "c3a", who: "A mum of one", text: "I asked my doctor to explain it to my mother-in-law at a visit. Hearing it from her changed everything.", at: "Yesterday" },
    ],
  },
  {
    id: "c4",
    who: "A mum, week 19",
    topic: "Body",
    text: "My back hurts when I cook standing up. What helped you?",
    at: "Yesterday",
    meToo: 6,
    replies: [],
  },
  {
    id: "c5",
    who: "A mum, week 33",
    topic: "Family",
    text: "I do not have money of my own and I am shy to ask for the scan fee. Has anyone been through this?",
    at: "2 days ago",
    meToo: 17,
    replies: [{ id: "c5a", who: "A mum, week 38", text: "I saved a little each week from the bazaar money. Small amounts added up by the eighth month.", at: "2 days ago" }],
  },
];
