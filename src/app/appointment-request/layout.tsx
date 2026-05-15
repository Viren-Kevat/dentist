import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appointment Request",
  description:
    "Request an appointment at Kumar Dental PA in Philadelphia, PA. Fill out our online form and our team will confirm your visit within one business day.",
};

export default function AppointmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
