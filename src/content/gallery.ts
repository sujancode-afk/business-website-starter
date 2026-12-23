// =====================================================================
// CHANGE TEMPLE IMAGES HERE (photo gallery)
// To replace a photo: put a new photo with the SAME file name inside
// the folder  public/images/
// To add a photo: copy one block below and change the file name and text.
// category must be one of: temple, deity, pooja, festival
// =====================================================================
export const galleryImages = [
  { src: "/images/hero-temple.jpg", category: "temple", title_kn: "ದೇವಸ್ಥಾನದ ಹೊರನೋಟ", title_en: "Temple exterior" },
  { src: "/images/veerabhadreshwara.jpg", category: "deity", title_kn: "ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ", title_en: "Lord Veerabhadreshwara Swamy" },
  { src: "/images/bhadrakali.jpg", category: "deity", title_kn: "ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರು", title_en: "Goddess Bhadrakali" },
  { src: "/images/daily-pooja.jpg", category: "pooja", title_kn: "ನಿತ್ಯ ಪೂಜೆ", title_en: "Daily pooja" },
  { src: "/images/abhishekam.jpg", category: "pooja", title_kn: "ಅಭಿಷೇಕ", title_en: "Abhisheka" },
  { src: "/images/festival.jpg", category: "festival", title_kn: "ಹಬ್ಬದ ದೀಪಾಲಂಕಾರ", title_en: "Festival lighting" },
  { src: "/images/rathotsava.jpg", category: "festival", title_kn: "ರಥೋತ್ಸವ", title_en: "Rathotsava" },
  { src: "/images/temple-history.jpg", category: "temple", title_kn: "ದೇವಸ್ಥಾನದ ಮಂಟಪ", title_en: "Temple mantapa" },
  { src: "/images/gallery-1.jpg", category: "temple", title_kn: "ದೇವಸ್ಥಾನದ ಮಹಾದ್ವಾರ", title_en: "Temple entrance" },
  { src: "/images/gallery-2.jpg", category: "pooja", title_kn: "ದೀಪೋತ್ಸವ", title_en: "Lamps in the temple" },
  { src: "/images/gallery-3.jpg", category: "temple", title_kn: "ಹೂವಿನ ಅಲಂಕಾರ", title_en: "Flower decoration" },
  { src: "/images/gallery-4.jpg", category: "festival", title_kn: "ಭಕ್ತರ ಸಮಾರಂಭ", title_en: "Devotional gathering" },
] as const;
