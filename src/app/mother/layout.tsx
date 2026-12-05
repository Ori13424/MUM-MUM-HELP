import { Home, MessageCircle, Sparkles, Stethoscope, User } from "lucide-react";
import type { ReactNode } from "react";
import { Stage } from "@/components/Stage";

const screens = [
  { href: "/mother/onboarding", label: "Set up (first run)" },
  { href: "/mother", label: "Home" },
  { href: "/mother/kicks", label: "Kick counter" },
  { href: "/mother/health", label: "Health log" },
  { href: "/mother/learn", label: "Learn" },
  { href: "/mother/community", label: "Mothers circle (anonymous)" },
  { href: "/mother/notifications", label: "Notifications" },
  { href: "/mother/sos", label: "SOS" },
  { href: "/mother/chat", label: "Ask the assistant" },
  { href: "/mother/care", label: "Care centre" },
  { href: "/mother/care/anc", label: "Antenatal visits" },
  { href: "/mother/care/doctors", label: "Find a doctor" },
  { href: "/mother/care/checkup", label: "Last check up" },
  { href: "/mother/care/medicine", label: "Medicine" },
  { href: "/mother/care/reports", label: "My reports" },
  { href: "/mother/plan", label: "Birth plan" },
  { href: "/mother/messages", label: "Messages with the doctor" },
  { href: "/mother/family", label: "Family and sharing" },
  { href: "/mother/family-chat", label: "Chat with family" },
  { href: "/mother/profile", label: "Profile" },
  { href: "/mother/settings", label: "Settings" },
];

const tabs = [
  { href: "/mother", label: "Home", icon: <Home size={22} aria-hidden="true" />, also: ["/mother/kicks", "/mother/health", "/mother/learn", "/mother/notifications", "/mother/community"] },
  { href: "/mother/care", label: "Care", icon: <Stethoscope size={22} aria-hidden="true" />, also: ["/mother/plan"] },
  { href: "/mother/chat", label: "Ask", icon: <Sparkles size={22} aria-hidden="true" /> },
  { href: "/mother/messages", label: "Doctor", icon: <MessageCircle size={22} aria-hidden="true" /> },
  { href: "/mother/profile", label: "Profile", icon: <User size={22} aria-hidden="true" />, also: ["/mother/family", "/mother/family-chat", "/mother/settings"] },
];

const others = [
  { href: "/family", label: "Family app" },
  { href: "/doctor", label: "Doctor dashboard" },
  { href: "/", label: "Start page" },
];

export default function MotherLayout({ children }: { children: ReactNode }) {
  return (
    <Stage
      root="/mother"
      title="Mother app"
      blurb="Nusrat is 28 weeks pregnant. This is the app on her phone."
      screens={screens}
      tabs={tabs}
      noTabs={["/mother/onboarding", "/mother/sos"]}
      others={others}
    >
      {children}
    </Stage>
  );
}
