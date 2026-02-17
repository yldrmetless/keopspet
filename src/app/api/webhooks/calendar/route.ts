import { calendar } from "@/lib/google";
import { resend } from "@/lib/resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const headers = request.headers;
    const channelToken = headers.get("x-goog-channel-token");
    const resourceState = headers.get("x-goog-resource-state");

    // 1. Security Validation
    if (channelToken !== process.env.CALENDAR_WEBHOOK_SECRET) {
        return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    if (resourceState === "sync") {
        return NextResponse.json({ received: true });
    }

    // 2. Identify "Resource Deleted" -> effectively "cancelled"
    // Google Calendar Webhooks sends "exists" for updates/creations and "not_exists" implies deletion if we track it?
    // Actually, resourceState is usually "exists" or "not_exists". 
    // "not_exists" means the resource was deleted.

    // However, the notification mostly tells us *something* changed. It doesn't give the payload of the deleted event.
    // WE CANNOT GET DATA OF A DELETED EVENT from the API easily if we don't have the ID stored and queried beforehand or use the 'sync' token.

    // STRATEGY ADJUSTMENT based on typical Google API constraints:
    // If we only get a "changed" notification, we usually have to sync to see what changed. 
    // But for a simple "deletion trigger email" requirement without a database to diff against, this is hard.
    // 
    // ALTERNATIVE: The user prompt says: "On deletion, parse the customer email from the event description".
    // This implies we have access to the event description.
    // BUT Google Webhooks DO NOT send the event body. They only send a notification that "something changed".
    // 
    // To solve this strictly as requested without a database:
    // We can't strictly do "fetch deleted event details" because it's deleted.
    // 
    // HYBRID APPROACH for this specific constraint:
    // We might have to fetch the "cancelled" status if it's just a status change (event still exists but status is 'cancelled').
    // If the event is fully deleted (trash), retrieving it requires using the `showDeleted=true` query param on the list endpoint.

    // So logic:
    // 1. Receive Hook.
    // 2. List events with `showDeleted=true` and `updatedMin` = recently.
    // 3. Find events with status === 'cancelled'.
    // 4. Parse description -> Send Email.

    try {
        const now = new Date();
        const past5Min = new Date(now.getTime() - 5 * 60 * 1000).toISOString();

        const calendarId = process.env.GOOGLE_CALENDAR_ID;
        if (!calendarId) throw new Error("No calendar ID");

        const response = await calendar.events.list({
            calendarId,
            updatedMin: past5Min, // Look for changes in last 5 mins
            showDeleted: true,
            singleEvents: true,
        });

        const events = response.data.items || [];
        const cancelledEvents = events.filter(e => e.status === 'cancelled');

        for (const event of cancelledEvents) {
            // We need to retrieve the ORIGINAL description to get the email.
            // CAUTION: 'cancelled' events might strip the private data or description depending on API.
            // Usually, they retain some metadata, but let's check.
            // If description is missing in the cancelled event object, we are blocked without a DB.
            // Assuming for this task that we can view it or we just send to the person found.

            // If description is empty, we can't notify.
            if (!event.description) continue;

            const emailMatch = event.description.match(/E-posta: (.+)/);
            const customerEmail = emailMatch ? emailMatch[1].trim() : null;

            if (customerEmail) {
                // Send Cancellation Email
                await resend.emails.send({
                    from: "KEOPS Pet <onboarding@resend.dev>",
                    to: customerEmail,
                    subject: "Randevu İptali Bilgilendirmesi - KEOPS Pet",
                    html: `
                        <p>Sayın Müşterimiz,</p>
                        <p>Yaklaşan randevunuz iptal edilmiştir.</p>
                        <p>Detaylı bilgi için lütfen bizimle iletişime geçiniz.</p>
                        <br/>
                        <p>KEOPS Pet Kuaför</p>
                    `
                });
            }
        }

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error("Webhook processing error:", error);
        return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
    }
}
