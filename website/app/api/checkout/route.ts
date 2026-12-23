// The former Cloud waitlist endpoint is intentionally retired. Reject stale
// clients and direct requests without parsing input or sending notifications.
export async function POST() {
  return Response.json(
    { ok: false, message: "Cloud signups are currently closed." },
    { status: 410 },
  );
}
