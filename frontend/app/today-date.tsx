"use client";

import { useSyncExternalStore } from "react";

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long",
});

function readToday() {
  return dateFormatter.format(new Date());
}

function subscribeToDate(refresh: () => void) {
  const timer = window.setInterval(refresh, 1000);
  document.addEventListener("visibilitychange", refresh);

  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export default function TodayDate() {
  const today = useSyncExternalStore(subscribeToDate, readToday, () => "");
  return <p className="text-sm text-[#55645b]">{today}</p>;
}
