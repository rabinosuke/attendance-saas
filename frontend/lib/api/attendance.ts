// 出勤のPOSTを送り、APIから返ってきたメッセージを画面に渡す。
export async function sendClockInRequest(): Promise<string> {
  const response = await fetch("/api/attendance/punches", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ punchType: "clock_in" }),
  });

  // 501の応答でも、本文にあるメッセージを読み取る。
  const data: unknown = await response.json();
  if (
    typeof data !== "object" ||
    data === null ||
    !("message" in data) ||
    typeof data.message !== "string"
  ) {
    throw new Error("打刻APIの応答形式が正しくありません。");
  }

  return data.message;
}