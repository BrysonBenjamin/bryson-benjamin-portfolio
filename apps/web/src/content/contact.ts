// Public Cal.com introductory consulting booking link, with an optional deployment override.
export const consultationEmail = "mailto:hello@brysonbenjamin.com?subject=Technical%20consulting%20inquiry&body=Hi%20Bryson%2C%0A%0AI%27d%20like%20to%20request%20an%20introductory%20call.%0A%0ABusiness%20or%20project%3A%0AWhat%20I%27d%20like%20to%20improve%3A%0APreferred%20times%20and%20time%20zone%3A%0A";
const bookingUrl: string | undefined = import.meta.env.VITE_CONSULTATION_BOOKING_URL;
export const consultationHref = bookingUrl?.startsWith("https://") ? bookingUrl : "https://cal.com/jonathan-benjamin-x1v6jy/consulting";
export const consultationLabel = "Book an introductory call";
