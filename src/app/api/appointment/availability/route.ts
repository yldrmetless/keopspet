import { calendar } from "@/lib/google";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const dateByUser = searchParams.get("date"); // YYYY-MM-DD

    if (!dateByUser) {
        return NextResponse.json({ error: "Date is required" }, { status: 400 });
    }

    const calendarId = process.env.GOOGLE_CALENDAR_ID;
    if (!calendarId) {
        return NextResponse.json({ error: "Calendar ID not configured" }, { status: 500 });
    }

    // Set time range for the entire day in Istanbul time
    const timeMin = new Date(`${dateByUser}T00:00:00+03:00`).toISOString();
    const timeMax = new Date(`${dateByUser}T23:59:59+03:00`).toISOString();

    try {
        console.log("Fetching availability for Calendar ID:", calendarId);

        const response = await calendar.events.list({
            calendarId,
            timeMin,
            timeMax,
            singleEvents: true,
            orderBy: "startTime",
        });

        const events = response.data.items || [];

        // Extract busy times
        const busySlots = events.map(event => {
            // Assuming events are created with standard hourly slots
            // We just need the start time to mark as busy
            const start = event.start?.dateTime || event.start?.date;
            if (!start) return null;

            // Parse the start time to get the hour
            const dateObj = new Date(start);

            // Format to HH:00 in Istanbul time
            const hour = dateObj.toLocaleTimeString("tr-TR", {
                hour: '2-digit',
                minute: '2-digit',
                timeZone: "Europe/Istanbul"
            });

            // Ensure we return format like "09:00", "14:00"
            return hour;
        }).filter(Boolean);

        return NextResponse.json({ busySlots });

    } catch (error) {
        console.error("Error fetching calendar events:", error);
        return NextResponse.json({ error: "Failed to fetch availability" }, { status: 500 });
    }
}
