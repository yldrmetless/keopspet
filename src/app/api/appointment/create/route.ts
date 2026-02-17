import { calendar } from "@/lib/google";
import { resend } from "@/lib/resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, phone, email, petType, service, date, time } = body;

        // Basic Validation
        if (!name || !phone || !email || !petType || !service || !date || !time) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }

        const calendarId = process.env.GOOGLE_CALENDAR_ID;
        const resendEmailTo = process.env.RESEND_EMAIL_TO;

        if (!calendarId || !resendEmailTo) {
            throw new Error("Missing environment configuration");
        }

        // construct DateTime strings
        // time is like "09:00"
        // date is Date object string or YYYY-MM-DD

        const startDate = new Date(date);
        const [hours, minutes] = time.split(':');

        // Create a new date object for the specific slot in Istanbul time
        // Note: The incoming date usually has T00:00:00.000Z. 
        // We strictly force the timezone to Europe/Istanbul.

        // ISO string for start time: YYYY-MM-DDTHH:mm:00+03:00
        const startDateTime = `${formatDate(startDate)}T${hours}:${minutes}:00+03:00`;

        // End time is start time + 1 hour (default duration)
        const endDateTime = calculateEndTime(startDateTime);

        // 1. Create Google Calendar Event
        const event = {
            summary: `${name} - ${service}`,
            description: `
        Müşteri: ${name}
        Telefon: ${phone}
        E-posta: ${email}
        Pet Türü: ${petType}
        Hizmet: ${service}
      `,
            start: {
                dateTime: startDateTime,
                timeZone: "Europe/Istanbul",
            },
            end: {
                dateTime: endDateTime,
                timeZone: "Europe/Istanbul",
            },
        };

        console.log("Targeting Calendar ID:", calendarId);

        const calendarResponse = await calendar.events.insert({
            calendarId,
            requestBody: event,
        });

        if (!calendarResponse.data) {
            throw new Error("Failed to create calendar event");
        }

        // 2. Send Confirmation Emails via Resend

        // Email to Business
        await resend.emails.send({
            from: "KEOPS Pet <onboarding@resend.dev>", // Verify domain later
            to: resendEmailTo,
            subject: `Yeni Randevu: ${name} - ${service}`,
            html: `
        <h1>Yeni Randevu Talebi</h1>
        <p><strong>Müşteri:</strong> ${name}</p>
        <p><strong>Telefon:</strong> ${phone}</p>
        <p><strong>E-posta:</strong> ${email}</p>
        <p><strong>Tarih:</strong> ${startDateTime}</p>
        <p><strong>Hizmet:</strong> ${service}</p>
      `
        });

        // Email to Customer
        await resend.emails.send({
            from: "KEOPS Pet <onboarding@resend.dev>",
            to: email,
            subject: "Randevunuz Alındı - KEOPS Pet Kuaför",
            html: `
        <div style="font-family: sans-serif; color: #0A0A0A;">
            <h1 style="color: #22c55e;">Randevunuz Onaylandı</h1>
            <p>Sayın ${name},</p>
            <p><strong>${service}</strong> hizmeti için randevunuz başarıyla oluşturulmuştur.</p>
            <p><strong>Tarih:</strong> ${startDateTime}</p>
            <p>Randevu durumunuzu e-posta adresinizden takip edebilirsiniz.</p>
            <br/>
            <p>Teşekkürler,<br/>KEOPS Pet Kuaför</p>
        </div>
      `
        });

        return NextResponse.json({ success: true, eventId: calendarResponse.data.id });

    } catch (error: any) {
        console.error("Appointment creation error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}

// Helper to format date as YYYY-MM-DD
function formatDate(date: Date) {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2)
        month = '0' + month;
    if (day.length < 2)
        day = '0' + day;

    return [year, month, day].join('-');
}

function calculateEndTime(startTimeIso: string) {
    // Basic logic to add 1 hour
    const date = new Date(startTimeIso);
    date.setHours(date.getHours() + 1);

    // Convert back to compatible string format YYYY-MM-DDTHH:mm:00+03:00
    // This part is tricky with JS native Date which converts to local or UTC.
    // Easier approach: manipulate the string if we assume fixed offset, 
    // OR allow Google to handle the end time calculation if we pass it correctly.

    // Better safe approach for Google API:
    return date.toISOString().replace('.000Z', '+00:00'); // Actually, Google accepts ISO. 
    // BUT we want to preserve the +03:00 offset logic if possible or just use the calculated UTC.
    // Let's stick to simple string manipulation for the +03:00 to match request

    // Re-calculating end time string manually to keep +03:00
    // Parse startTimeIso "2024-02-16T09:00:00+03:00"
    const [datePart, timePart] = startTimeIso.split('T');
    const [timeStr, offset] = timePart.split('+');
    let [h, m, s] = timeStr.split(':').map(Number);

    h += 1; // Add 1 hour

    // value padding
    const hStr = h < 10 ? '0' + h : '' + h;

    return `${datePart}T${hStr}:${m}:${s}+03:00`;
}
