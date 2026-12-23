# Sri Bhadrakalammanavara Sametha Sri Veerabhadreshwara Swamy Temple — Website

ಶ್ರೀ ಭದ್ರಕಾಳಮ್ಮನವರ ಸಮೇತ ಶ್ರೀ ವೀರಭದ್ರೇಶ್ವರ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ

A bilingual (Kannada first, English second) temple website with eight pages:
Home, About, History, Darshan Timings, Pooja & Sevas, Festivals, Gallery and Contact.

You only ever need to edit the files in **`src/content/`** and the photos in **`public/images/`**.

## What to change, and where

| I want to change…                               | Open this file                | Look for                              |
| ----------------------------------------------- | ----------------------------- | ------------------------------------- |
| WhatsApp number                                 | `src/content/site.ts`         | `CHANGE WHATSAPP NUMBER HERE`         |
| Alternate phone number                          | `src/content/site.ts`         | `CHANGE ALTERNATE PHONE NUMBER HERE`  |
| Instagram link                                  | `src/content/site.ts`         | `CHANGE INSTAGRAM LINK HERE`          |
| Google Maps link                                | `src/content/site.ts`         | `CHANGE GOOGLE MAPS LINK HERE`        |
| Address and email                               | `src/content/site.ts`         | `CHANGE TEMPLE ADDRESS / EMAIL HERE`  |
| WhatsApp greeting messages                      | `src/content/site.ts`         | `CHANGE WHATSAPP GREETING MESSAGES`   |
| Darshan timings                                 | `src/content/timings.ts`      | `CHANGE DARSHAN TIMINGS HERE`         |
| Pooja / seva names, descriptions, amounts       | `src/content/sevas.ts`        | `CHANGE POOJA AND SEVA DETAILS HERE`  |
| Festivals and dates                             | `src/content/festivals.ts`    | `CHANGE FESTIVALS AND EVENTS HERE`    |
| Gallery photos and captions                     | `src/content/gallery.ts`      | `CHANGE TEMPLE IMAGES HERE`           |
| Temple history                                  | `src/content/translations.ts` | `CHANGE TEMPLE HISTORY HERE`          |
| Any other wording (menu, headings, buttons…)    | `src/content/translations.ts` | Kannada block first, English below    |

### Kannada and English text

- In `translations.ts` the **Kannada** text is in the first block (`const kn`) and the
  **English** text is in the second block (`const en`). Each line has the same name in both.
- In the list files (timings, sevas, festivals, gallery) every item has `_kn` and `_en` lines side by side.
- Only change the text **between the quotes**. Keep the names on the left as they are.
- The website opens in Kannada. To open in English instead, change `DEFAULT_LANGUAGE`
  in `src/components/LanguageContext.tsx`.

### Replacing photos

All photos are in `public/images/`. To replace one, save your new photo **with the same file name**:

`temple-logo.jpg`, `hero-temple.jpg`, `veerabhadreshwara.jpg`, `bhadrakali.jpg`, `temple-history.jpg`,
`daily-pooja.jpg`, `abhishekam.jpg`, `festival.jpg`, `rathotsava.jpg`, `gallery-1.jpg` … `gallery-4.jpg`

The current photos are temporary, computer-generated placeholders. The small icon shown in the
browser tab is `public/favicon.png`.

### Sample information that must be confirmed

- Temple history is general placeholder text — replace it with the temple's verified history.
- Darshan timings, seva names, seva amounts and festival dates are samples.
- Address, email and the Google Maps link are placeholders.
- The Instagram link is a demo link.

## Where the pages are

Each page is one file in `src/routes/`: `index.tsx` (Home), `about.tsx`, `history.tsx`, `darshan.tsx`,
`sevas.tsx`, `festivals.tsx`, `gallery.tsx`, `contact.tsx`. The header, footer, floating buttons and the
menu bar at the bottom of phones and tablets (`BottomNav.tsx`) are in
`src/components/`.
