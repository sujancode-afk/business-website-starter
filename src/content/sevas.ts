// =====================================================================
// CHANGE POOJA AND SEVA DETAILS HERE
// These are SAMPLE offerings, not confirmed temple services.
// - To edit: change the text between the quotes.
// - To remove a seva: delete its whole { ... } block.
// - To add a seva: copy one block and change the text.
// amount: write a number like 101 for ₹101, or 0 to show "Contact Temple".
// icon: one of sun, drop, flower, flame, bell, leaf, sparkle, heart,
//       gift, food, cake, car, home
// category: daily, special, offering, other
// =====================================================================
const MORNING_KN = "ಬೆಳಿಗ್ಗೆ 6:30 – 11:30";
const MORNING_EN = "6:30 AM – 11:30 AM";
const BOTH_KN = "ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಪೂಜಾ ಸಮಯದಲ್ಲಿ";
const BOTH_EN = "During morning and evening pooja hours";
const PRIOR_KN = "ಮುಂಚಿತವಾಗಿ ತಿಳಿಸಿ";
const PRIOR_EN = "By prior arrangement";

export const sevas = [
  // ---------------- DAILY POOJAS ----------------
  { category: "daily", icon: "sun", amount: 51, name_kn: "ಸುಪ್ರಭಾತ ಸೇವೆ", name_en: "Suprabhata Seva", desc_kn: "ಬೆಳಗಿನ ಜಾವ ದೇವರನ್ನು ಎಬ್ಬಿಸುವ ಸ್ತೋತ್ರ ಪಠಣದ ಸೇವೆ.", desc_en: "The early-morning hymns that awaken the Lord.", time_kn: "ಬೆಳಿಗ್ಗೆ 6:00", time_en: "6:00 AM" },
  { category: "daily", icon: "drop", amount: 101, name_kn: "ಅಭಿಷೇಕ", name_en: "Abhisheka", desc_kn: "ಹಾಲು, ನೀರು ಮತ್ತು ಪವಿತ್ರ ದ್ರವ್ಯಗಳಿಂದ ದೇವರಿಗೆ ಅಭಿಷೇಕ.", desc_en: "Sacred bathing of the deity with milk, water and holy offerings.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "daily", icon: "flower", amount: 21, name_kn: "ಅರ್ಚನೆ", name_en: "Archana", desc_kn: "ಭಕ್ತರ ಹೆಸರು, ಗೋತ್ರ ಮತ್ತು ನಕ್ಷತ್ರದೊಂದಿಗೆ ಹೂವಿನ ಅರ್ಚನೆ.", desc_en: "Flower worship offered in the devotee's name, gotra and nakshatra.", time_kn: BOTH_KN, time_en: BOTH_EN },
  { category: "daily", icon: "flower", amount: 51, name_kn: "ಅಷ್ಟೋತ್ತರ ಅರ್ಚನೆ", name_en: "Ashtottara Archana", desc_kn: "ದೇವರ 108 ನಾಮಗಳೊಂದಿಗೆ ನೆರವೇರಿಸುವ ಅರ್ಚನೆ.", desc_en: "Archana offered with the 108 names of the deity.", time_kn: BOTH_KN, time_en: BOTH_EN },
  { category: "daily", icon: "flower", amount: 251, name_kn: "ಸಹಸ್ರನಾಮ ಅರ್ಚನೆ", name_en: "Sahasranama Archana", desc_kn: "ದೇವರ ಸಾವಿರ ನಾಮಗಳೊಂದಿಗೆ ನೆರವೇರಿಸುವ ವಿಶೇಷ ಅರ್ಚನೆ.", desc_en: "Archana offered with the thousand names of the deity.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "daily", icon: "flame", amount: 11, name_kn: "ಮಂಗಳಾರತಿ", name_en: "Mangalarathi", desc_kn: "ಕರ್ಪೂರ ಮತ್ತು ದೀಪದಿಂದ ದೇವರಿಗೆ ಬೆಳಗುವ ಆರತಿ.", desc_en: "Aarti offered to the deity with camphor and lamp.", time_kn: BOTH_KN, time_en: BOTH_EN },
  { category: "daily", icon: "bell", amount: 51, name_kn: "ಮಹಾಮಂಗಳಾರತಿ", name_en: "Mahamangalarathi", desc_kn: "ಘಂಟೆ, ವಾದ್ಯಗಳೊಂದಿಗೆ ನೆರವೇರುವ ದಿನದ ಪ್ರಮುಖ ಆರತಿ.", desc_en: "The main aarti of the day, with bells and traditional instruments.", time_kn: "ಮಧ್ಯಾಹ್ನ 12:00 ಮತ್ತು ರಾತ್ರಿ 8:00", time_en: "12:00 PM and 8:00 PM" },
  { category: "daily", icon: "food", amount: 101, name_kn: "ನೈವೇದ್ಯ", name_en: "Naivedya", desc_kn: "ದೇವರಿಗೆ ಶುದ್ಧವಾಗಿ ತಯಾರಿಸಿದ ಆಹಾರದ ಸಮರ್ಪಣೆ.", desc_en: "Freshly prepared food offered to the deity.", time_kn: "ಮಧ್ಯಾಹ್ನ 12:00", time_en: "12:00 PM" },

  // ---------------- SPECIAL SEVAS ----------------
  { category: "special", icon: "drop", amount: 501, name_kn: "ರುದ್ರಾಭಿಷೇಕ", name_en: "Rudrabhisheka", desc_kn: "ರುದ್ರ ಮಂತ್ರ ಪಠಣದೊಂದಿಗೆ ಸ್ವಾಮಿಗೆ ನೆರವೇರಿಸುವ ವಿಶೇಷ ಅಭಿಷೇಕ.", desc_en: "Special abhisheka for the Lord with chanting of the Rudra mantras.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "special", icon: "drop", amount: 301, name_kn: "ಪಂಚಾಮೃತ ಅಭಿಷೇಕ", name_en: "Panchamrutha Abhisheka", desc_kn: "ಹಾಲು, ಮೊಸರು, ತುಪ್ಪ, ಜೇನು ಮತ್ತು ಸಕ್ಕರೆಯಿಂದ ಅಭಿಷೇಕ.", desc_en: "Abhisheka with milk, curd, ghee, honey and sugar.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "special", icon: "leaf", amount: 151, name_kn: "ಬಿಲ್ವಾರ್ಚನೆ", name_en: "Bilvarchana", desc_kn: "ಶಿವನಿಗೆ ಪ್ರಿಯವಾದ ಬಿಲ್ವ ಪತ್ರೆಗಳಿಂದ ಅರ್ಚನೆ.", desc_en: "Worship with bilva leaves, dear to Lord Shiva.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "special", icon: "heart", amount: 101, name_kn: "ಕುಂಕುಮಾರ್ಚನೆ", name_en: "Kumkumarchane", desc_kn: "ಅಮ್ಮನವರಿಗೆ ಕುಂಕುಮದಿಂದ ನೆರವೇರಿಸುವ ಅರ್ಚನೆ.", desc_en: "Worship of the Goddess with kumkum.", time_kn: BOTH_KN, time_en: BOTH_EN },
  { category: "special", icon: "sparkle", amount: 0, name_kn: "ದುರ್ಗಾ ಪೂಜೆ", name_en: "Durga Pooja", desc_kn: "ರಕ್ಷಣೆ ಮತ್ತು ಶಕ್ತಿಗಾಗಿ ಅಮ್ಮನವರಿಗೆ ವಿಶೇಷ ಪೂಜೆ.", desc_en: "Special pooja to the Goddess for protection and strength.", time_kn: PRIOR_KN, time_en: PRIOR_EN },
  { category: "special", icon: "flame", amount: 0, name_kn: "ಚಂಡಿಕಾ ಪೂಜೆ", name_en: "Chandika Pooja", desc_kn: "ದೇವಿ ಮಹಾತ್ಮೆಯ ಪಠಣದೊಂದಿಗೆ ನೆರವೇರುವ ಪೂಜೆ.", desc_en: "Pooja performed with recitation of the Devi Mahatmya.", time_kn: PRIOR_KN, time_en: PRIOR_EN },
  { category: "special", icon: "sparkle", amount: 0, name_kn: "ವಿಶೇಷ ಅಲಂಕಾರ ಸೇವೆ", name_en: "Special Alankara Seva", desc_kn: "ಹೂವು, ಆಭರಣ ಮತ್ತು ವಸ್ತ್ರಗಳಿಂದ ದೇವರಿಗೆ ವಿಶೇಷ ಅಲಂಕಾರ.", desc_en: "Special decoration of the deity with flowers, ornaments and vastra.", time_kn: PRIOR_KN, time_en: PRIOR_EN },
  { category: "special", icon: "bell", amount: 101, name_kn: "ಸಂಕಲ್ಪ ಸೇವೆ", name_en: "Sankalpa Seva", desc_kn: "ಭಕ್ತರ ಇಷ್ಟಾರ್ಥ ಸಿದ್ಧಿಗಾಗಿ ಸಂಕಲ್ಪದೊಂದಿಗೆ ನೆರವೇರುವ ಪೂಜೆ.", desc_en: "Pooja performed with a sankalpa for the devotee's wishes.", time_kn: MORNING_KN, time_en: MORNING_EN },

  // ---------------- DEVOTIONAL OFFERINGS ----------------
  { category: "offering", icon: "gift", amount: 0, name_kn: "ತೆಂಗಿನಕಾಯಿ ಸಮರ್ಪಣೆ", name_en: "Coconut Offering", desc_kn: "ದೇವರಿಗೆ ತೆಂಗಿನಕಾಯಿ ಮತ್ತು ಹಣ್ಣು-ಕಾಯಿ ಸಮರ್ಪಣೆ.", desc_en: "Offering of coconut and fruits to the deity.", time_kn: BOTH_KN, time_en: BOTH_EN },
  { category: "offering", icon: "flower", amount: 0, name_kn: "ಹೂವಿನ ಸಮರ್ಪಣೆ", name_en: "Flower Offering", desc_kn: "ದೇವರ ಅಲಂಕಾರಕ್ಕಾಗಿ ಹೂವು ಮತ್ತು ಹೂಮಾಲೆಗಳ ಸಮರ್ಪಣೆ.", desc_en: "Offering of flowers and garlands for the deity's alankara.", time_kn: BOTH_KN, time_en: BOTH_EN },
  { category: "offering", icon: "flame", amount: 51, name_kn: "ದೀಪ ಸೇವೆ", name_en: "Deepa Seva", desc_kn: "ದೇವರ ಸನ್ನಿಧಿಯಲ್ಲಿ ಎಣ್ಣೆ ಅಥವಾ ತುಪ್ಪದ ದೀಪ ಬೆಳಗಿಸುವ ಸೇವೆ.", desc_en: "Lighting oil or ghee lamps in the presence of the deity.", time_kn: "ಸಂಜೆ 6:00", time_en: "6:00 PM" },
  { category: "offering", icon: "food", amount: 0, name_kn: "ಪ್ರಸಾದ ಸಮರ್ಪಣೆ", name_en: "Prasada Offering", desc_kn: "ಭಕ್ತರಿಗೆ ವಿತರಿಸಲು ಪ್ರಸಾದದ ವ್ಯವಸ್ಥೆ.", desc_en: "Sponsoring prasada for distribution to devotees.", time_kn: PRIOR_KN, time_en: PRIOR_EN },
  { category: "offering", icon: "food", amount: 0, name_kn: "ಅನ್ನದಾನ ಸೇವೆ", name_en: "Annadana Seva", desc_kn: "ಭಕ್ತರಿಗೆ ಅನ್ನ ಸಂತರ್ಪಣೆ ನೀಡುವ ಶ್ರೇಷ್ಠ ಸೇವೆ.", desc_en: "The noble service of offering meals to devotees.", time_kn: PRIOR_KN, time_en: PRIOR_EN },

  // ---------------- OTHER POOJAS ----------------
  { category: "other", icon: "cake", amount: 101, name_kn: "ಹುಟ್ಟುಹಬ್ಬದ ಪೂಜೆ", name_en: "Birthday Pooja", desc_kn: "ಹುಟ್ಟುಹಬ್ಬದಂದು ಆಯುಷ್ಯ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕಾಗಿ ವಿಶೇಷ ಪೂಜೆ.", desc_en: "Special pooja on a birthday for long life and good health.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "other", icon: "heart", amount: 101, name_kn: "ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವ ಪೂಜೆ", name_en: "Anniversary Pooja", desc_kn: "ದಂಪತಿಗಳ ಸುಖ-ಶಾಂತಿಗಾಗಿ ವಾರ್ಷಿಕೋತ್ಸವದ ಪೂಜೆ.", desc_en: "Pooja on a wedding anniversary for the couple's happiness.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "other", icon: "car", amount: 151, name_kn: "ವಾಹನ ಪೂಜೆ", name_en: "Vehicle Pooja", desc_kn: "ಹೊಸ ವಾಹನಕ್ಕೆ ಸುರಕ್ಷಿತ ಪ್ರಯಾಣಕ್ಕಾಗಿ ಪೂಜೆ.", desc_en: "Blessing of a new vehicle for safe journeys.", time_kn: MORNING_KN, time_en: MORNING_EN },
  { category: "other", icon: "home", amount: 0, name_kn: "ಗೃಹ ಪ್ರವೇಶ ಪೂಜೆ", name_en: "New House Pooja", desc_kn: "ಹೊಸ ಮನೆಯ ಪ್ರವೇಶಕ್ಕೆ ಮುನ್ನ ದೇವರ ಆಶೀರ್ವಾದಕ್ಕಾಗಿ ಪೂಜೆ.", desc_en: "Pooja seeking blessings before entering a new home.", time_kn: PRIOR_KN, time_en: PRIOR_EN },
] as const;
