// =====================================================================
// MAIN TEMPLE DETAILS — phone numbers, links and addresses.
// Change the values between the quotes. Nothing else needs to change.
// =====================================================================

// CHANGE WHATSAPP NUMBER HERE (country code + number, no "+" and no spaces)
export const WHATSAPP_NUMBER = "919739428466";
// The same number, written the way visitors should read it
export const WHATSAPP_DISPLAY = "+91 97394 28466";

// CHANGE ALTERNATE PHONE NUMBER HERE
export const ALTERNATE_PHONE = "+918310976962";
export const ALTERNATE_PHONE_DISPLAY = "+91 83109 76962";

// CHANGE INSTAGRAM LINK HERE (this is a demo link)
export const INSTAGRAM_URL = "https://www.instagram.com/temple_official_demo/";

// CHANGE GOOGLE MAPS LINK HERE (this is a placeholder search link)
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sri+Veerabhadreshwara+Swamy+Temple";

// CHANGE TEMPLE ADDRESS HERE
export const ADDRESS_KN = "[ದೇವಸ್ಥಾನದ ವಿಳಾಸವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ]";
export const ADDRESS_EN = "[Enter Temple Address]";

// CHANGE TEMPLE EMAIL HERE
export const EMAIL = "[Enter Temple Email]";

// CHANGE WHATSAPP GREETING MESSAGES HERE
export const WHATSAPP_MESSAGE_KN =
  "ನಮಸ್ಕಾರ 🙏 ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಪಡೆಯಲು ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ನೀಡಿರಿ.";
export const WHATSAPP_MESSAGE_EN =
  "Namaste 🙏 I would like to know more about Sri Bhadrakalammanavara Sametha Sri Veerabhadreshwara Swamy Temple. Kindly share more information. Thank you.";

export type Lang = "kn" | "en";

// Builds the WhatsApp link. The greeting follows the language chosen on the website.
// "topic" is optional: seva cards pass the seva name so the temple knows what was asked.
export function whatsappLink(lang: Lang, topic?: string) {
  let message = lang === "kn" ? WHATSAPP_MESSAGE_KN : WHATSAPP_MESSAGE_EN;
  if (topic) {
    message += lang === "kn" ? `\n\nಸೇವೆ: ${topic}` : `\n\nSeva: ${topic}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
