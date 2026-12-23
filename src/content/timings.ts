// =====================================================================
// CHANGE DARSHAN TIMINGS HERE
// These are DEMO timings. Confirm with the temple management and edit.
// Each block has the Kannada text (_kn) and the English text (_en).
// =====================================================================
export const timings = [
  {
    icon: "morning",
    label_kn: "ಬೆಳಗಿನ ದರ್ಶನ",
    label_en: "Morning Darshan",
    time_kn: "ಬೆಳಿಗ್ಗೆ 6:00 – ಮಧ್ಯಾಹ್ನ 12:30",
    time_en: "6:00 AM – 12:30 PM",
    note_kn: "ಸುಪ್ರಭಾತ, ಅಭಿಷೇಕ ಮತ್ತು ಬೆಳಗಿನ ಪೂಜೆ",
    note_en: "Suprabhata, abhisheka and morning pooja",
  },
  {
    icon: "break",
    label_kn: "ಮಧ್ಯಾಹ್ನದ ವಿರಾಮ",
    label_en: "Afternoon Break",
    time_kn: "ಮಧ್ಯಾಹ್ನ 12:30 – ಸಂಜೆ 4:00",
    time_en: "12:30 PM – 4:00 PM",
    note_kn: "ಈ ಸಮಯದಲ್ಲಿ ಗರ್ಭಗುಡಿ ಮುಚ್ಚಿರುತ್ತದೆ",
    note_en: "The sanctum remains closed during this time",
  },
  {
    icon: "evening",
    label_kn: "ಸಂಜೆಯ ದರ್ಶನ",
    label_en: "Evening Darshan",
    time_kn: "ಸಂಜೆ 4:00 – ರಾತ್ರಿ 8:30",
    time_en: "4:00 PM – 8:30 PM",
    note_kn: "ಸಂಜೆ ಪೂಜೆ ಮತ್ತು ಮಹಾಮಂಗಳಾರತಿ",
    note_en: "Evening pooja and Mahamangalarathi",
  },
  {
    icon: "special",
    label_kn: "ವಿಶೇಷ ದರ್ಶನ",
    label_en: "Special Darshan",
    time_kn: "ದೇವಸ್ಥಾನದ ವೇಳಾಪಟ್ಟಿಯ ಪ್ರಕಾರ",
    time_en: "As per temple schedule",
    note_kn: "ಹಬ್ಬ ಮತ್ತು ವಿಶೇಷ ದಿನಗಳಲ್ಲಿ ಸಮಯ ಬದಲಾಗಬಹುದು",
    note_en: "Timings may change on festival and special days",
  },
] as const;
