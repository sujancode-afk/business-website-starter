import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/content/site";

describe("WhatsApp link", () => {
  it("goes to the main temple number", () => {
    expect(whatsappLink("kn").startsWith("https://wa.me/919739428466?text=")).toBe(true);
  });

  it("uses the Kannada greeting when the website is in Kannada", () => {
    const text = new URL(whatsappLink("kn")).searchParams.get("text");
    expect(text).toBe(
      "ನಮಸ್ಕಾರ 🙏 ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಪಡೆಯಲು ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ನೀಡಿರಿ.",
    );
  });

  it("uses the English greeting when the website is in English", () => {
    const text = new URL(whatsappLink("en")).searchParams.get("text");
    expect(text).toBe(
      "Namaste 🙏 I would like to know more about Sri Bhadrakalammanavara Sametha Sri Veerabhadreshwara Swamy Temple. Kindly share more information. Thank you.",
    );
  });
});
