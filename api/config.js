// Devuelve el WhatsApp y el mail de contacto desde las variables de entorno de Vercel.
// Si no están cargadas, la web no muestra esos botones.
module.exports = (req, res) => {
  const whatsapp = (process.env.CONTACT_WHATSAPP || '').replace(/\D/g, '');
  const email = (process.env.CONTACT_EMAIL || '').trim();
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ whatsapp: whatsapp || null, email: email || null }));
};
