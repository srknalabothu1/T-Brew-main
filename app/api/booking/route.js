export async function POST(req) {
  const { name, email, phone, date, time, guests } = await req.json();

  // WhatsApp message to restaurant
  const restaurantMessage = `🍽️ New Table Booking\n\n👤 Guest: ${name}\n📧 Email: ${email}\n📞 Phone: ${phone}\n📅 Date: ${date}\n🕐 Time: ${time}\n👥 Guests: ${guests}`;

  // WhatsApp message to guest
  const guestMessage = `✅ Your Table is Booked!\n\nHi ${name}, thank you for your reservation!\n\n📅 Date: ${date}\n🕐 Time: ${time}\n👥 Guests: ${guests}\n\nWe look forward to welcoming you. If you need to make any changes, please call us directly.`;

  try {
    // Send to restaurant WhatsApp (replace with your WhatsApp API)
    const restaurantResponse = await fetch(`https://api.whatsapp.com/send?phone=${process.env.RESTAURANT_PHONE}&text=${encodeURIComponent(restaurantMessage)}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    // Send to guest WhatsApp
    const guestResponse = await fetch(`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(guestMessage)}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    if (restaurantResponse.ok && guestResponse.ok) {
      return Response.json({ success: true });
    } else {
      return Response.json({ success: false, error: 'Failed to send WhatsApp messages' }, { status: 500 });
    }
  } catch (error) {
    console.error("WhatsApp error:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
