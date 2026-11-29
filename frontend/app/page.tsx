import TodayDate from "./today-date";
import ClockInButton from "./clock-in-button";

export default function Home() {
  return (
    <main lang="ja" className="min-h-screen bg-[#f6f7f2] px-4 py-8 text-[#192821]">
      <div className="mx-auto max-w-3xl">
        <header className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold">今日の打刻</h1>
          <TodayDate />
        </header>

        <section aria-label="今日の勤務状態" className="rounded-xl border border-[#d8e3d6] bg-[#edf2e9] p-6">
          <p className="text-center font-semibold">出勤前</p>
          <ClockInButton />
        </section>
      </div>
    </main>
  );
}