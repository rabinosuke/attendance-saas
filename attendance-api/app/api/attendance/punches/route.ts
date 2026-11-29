export function POST(): Response {
  return Response.json(
    { message: "打刻の保存は準備中です。" },
    { status: 501 },
  );
}
