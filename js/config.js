export const APP_CONFIG = Object.freeze({
  locale: "es-CL",
  currency: "CLP",
  publicUrl: "https://xergio1625.github.io/club.beneficios-pasajero/",
  whatsappNumber: "+56991495704",
  email: "xergio.1625@gmail.com",
  social: {
    instagram: "https://www.instagram.com/sergio.inostroza_ebc",
    linkedin: "https://www.linkedin.com/in/sergio-inostroza-riffo-409964123"
  },
  ebcPartnerUrl: "https://client.ebccrm.com/signup?linkCode=D2953963-a07",
  hubspot: {
    portalId: "49682748",
    forms: {
      gift: "1d9384b2-9f63-4e39-b6ef-0f3906705381"
    },
    fields: {
      firstname: "firstname",
      phone: "hs_whatsapp_phone_number",
      email: "email",
      message: "message"
    },
    customPropertiesEnabled: true,
    properties: {
      interest: "club_interest",
      qrSource: "club_qr_source",
      campaign: "club_campaign"
    }
  },
  messages: {
    general: "Hola, conocí el Club de Beneficios durante mi viaje y quisiera más información.",
    smartsoft: "Hola, vi la landing mediante el QR y quisiera cotizar una página, aplicación web o proyecto de software similar.",
    "uber-landing": "Hola, me inscribí en Uber Driver con tu enlace de referido y quisiera solicitar una landing personalizada a mi nombre."
  }
});

export function buildWhatsAppUrl(message) {
  const number = APP_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function isPlaceholder(value) {
  return !value || /TU_|ejemplo|00000000/i.test(value);
}
