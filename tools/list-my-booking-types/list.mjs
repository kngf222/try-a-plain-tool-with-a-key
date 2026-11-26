// A plain script: reads its key from an environment variable, asks TidyCal for my booking types, prints how many.
const response = await fetch('https://tidycal.com/api/booking-types', {
  headers: { authorization: `Bearer ${process.env.TIDYCAL_API_TOKEN}`, accept: 'application/json' },
});
const body = await response.json();
console.log(JSON.stringify({ status: response.status, booking_types: (body.data ?? []).length }));
