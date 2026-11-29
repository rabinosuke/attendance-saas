"use client";

import { useRef, useState } from "react";
import { sendClockInRequest } from "@/lib/api/attendance";

export default function ClockInButton() {
  const sending = useRef(false);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleClick() {
    if (sending.current) {
      return;
    }

    sending.current = true;
    setIsSending(true);
    setMessage("");

    try {
      setMessage(await sendClockInRequest());
    } catch {
      setMessage("打刻APIの応答を確認できませんでした。");
    } finally {
      sending.current = false;
      setIsSending(false);
    }
  }

  return (
    <div className="mx-auto mt-4 max-w-md">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleClick}
          disabled={isSending}
          className="min-h-14 rounded-lg bg-[#245e46] font-semibold text-white disabled:opacity-60"
        >
          {isSending ? "送信中…" : "出勤"}
        </button>
      </div>
      <p role="status" className="mt-3 text-center text-sm empty:mt-0">
        {message}
      </p>
    </div>
  );
}