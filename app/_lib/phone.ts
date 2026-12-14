/* Telèfon per trucar: l'href només admet dígits i el "+" (tel:+34600000000);
   el text visible treu el prefix +34, que a la gent gran la despista. */
export const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const toPhoneDisplay = (phone: string) => phone.replace(/^\+34\s*/, '').trim();
