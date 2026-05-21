const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycby1-UUJhuJK8WLL1Kr2fPLxNwyKJPl5hnh2inxPNLuLN8YSQiobVfhSofTbDGDoXlMFcg/exec';

export async function appendBooking(
  booking: {
    timestamp: string;
    name: string;
    phone: string;
    service: string;
    date: string;
    time: string;
  }
) {
  if (!WEBHOOK_URL) {
    console.warn("No Webhook URL configured. Google Apps Script is required to securely submit to Google Sheets without user login.");
    throw new Error('Please configure the Webhook URL in src/lib/sheets.ts first.');
  }

  const appendRes = await fetch(WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors', // So we don't get blocked by CORS on Google Apps Script
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(booking),
  });

  // Since we use no-cors, we can't read the response, but we assume it worked if no network error
}
