// book.js - Netlify Function placeholder
// POST { name, email, phone, date, time, serviceId }
// In production: check DB, create Google Calendar event, send confirmation email, save booking.
// Required env vars (documented in README): SUPABASE_URL, SUPABASE_KEY, SENDGRID_API_KEY, GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_CALENDAR_ID
exports.handler = async function(event, context){
  try{
    const body = JSON.parse(event.body || '{}');
    console.log('book payload:', body);
    // Demo: pretend success
    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: 'Demo: booking registered' })
    };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ success:false, error: err.message }) };
  }
};
