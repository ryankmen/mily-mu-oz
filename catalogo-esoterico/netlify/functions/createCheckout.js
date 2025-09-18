// createCheckout.js - Netlify Function placeholder
// POST { items: [{id, title, priceCOP, qty}] }
// In production: use Stripe SDK to create Checkout Session and return { url }
exports.handler = async function(event, context){
  try{
    const body = JSON.parse(event.body || '{}');
    console.log('createCheckout payload:', body);
    // Demo response:
    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'demo', url: null })
    };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
