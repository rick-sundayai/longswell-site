import { draft } from "./draft";

// Book a call. The call terms and the three-working-day promise come from the spec
// (sections 4 and 7). The booking address itself is a setting (lib/booking.ts).

export const book = {
  meta: {
    title: "Book a free intro call",
    description: "A free 20 to 30 minute call with Rick. No pitch. Usually within three working days.",
  },
  hero: {
    label: "Book a call",
    heading: "Book a free intro call.",
  },
  terms: ["20 to 30 minutes", "Free", "With Rick", "No pitch"],
  promise: "Usually within three working days.",
  intro: draft(
    "Pick a time below. Tell us what's taking up too much of your team's time, and Rick will come to the call ready to talk about it.",
  ),
  calendarTitle: "Booking calendar",
  fallback: {
    heading: "Calendar not loading?",
    direct: "Open the booking page directly",
    noCalendar: "Online booking is not open yet. Write to us and Rick will find a time.",
  },
  write: {
    heading: "Rather write?",
    body: "Email us and Rick will reply.",
  },
} as const;
