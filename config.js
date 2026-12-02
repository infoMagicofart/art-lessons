/* ============================================================
   OKart Studio: settings you can edit without touching the site
   ============================================================
   Fill in the lines marked TODO. Everything else has a sensible default.
*/
window.STUDIO = {
  name: "OKart Studio",
  owner: "Olga Kharchuk",

  // TODO: your real contact details (shown on the site and used for email requests)
  email: "",          // e.g. "lessons@okart.gallery"
  phone: "",          // e.g. "(647) 555-0100", leave empty to hide
  instagram: "https://www.instagram.com/okart.gallery/",
  gallery: "https://okart.gallery/",

  // TODO: Formspree form address, e.g. "https://formspree.io/f/abcd1234".
  // Empty = the site opens the visitor's email app with the request filled in.
  formEndpoint: "",

  // TODO (optional): email that receives Interac e-Transfers. Empty = card link only.
  interacEmail: "",

  // Link to your policy section (used in confirmation emails)
  policyUrl: "https://okart.gallery/lessons/#faq",

  // Booking window
  minNoticeDays: 1,   // earliest bookable day = today + this
  horizonDays: 35,    // how far ahead people can book
  closedDates: ["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-31", "2027-01-01"],

  // Weekly availability for private lessons and Artist by the hour.
  // 0 = Sunday … 6 = Saturday. Times are lesson start times (24 h).
  privateHours: {
    1: ["10:00", "13:00"],
    2: ["10:00", "18:30"],
    3: ["13:00"],
    4: ["10:00", "18:30"],
    5: ["10:00", "13:00"],
    6: ["14:00"],
    0: ["13:00"]
  },

  // Fixed weekly group class times
  groupHours: { 3: ["19:00"], 6: ["10:00"] },


  // Group lessons (small-group class + 6-week course) start on this date.
  // Before it, the site says "Starts February" and only shows dates from then on.
  groupStart: "2027-02-01",
  groupStartLabel: "February 2027",

  // Upcoming course start dates (all 6 sessions run weekly from the start date, same time)
  courses: [
    { start: "2027-02-03", time: "19:00", label: "Wednesday evenings · 3 Feb – 10 Mar" },
    { start: "2027-02-06", time: "10:00", label: "Saturday mornings · 6 Feb – 13 Mar" }
  ],

  // Lessons. "payLink" = a Stripe Payment Link for that lesson (TODO).
  // The first lesson in this list is shown first in the booking form.
  lessons: [
    {
      id: "hourly", name: "Artist by the hour", tag: "At your home",
      duration: "2-hour minimum", price: 40, unit: "hour", perHour: true, minHours: 2, maxHours: 6,
      blurb: "Book Olga for as many hours as you like, at your home. Paint side by side, get help finishing a piece you started, plan a painting for a special wall, or enjoy a creative afternoon with family. You choose how we spend the time.",
      includes: ["Olga brings the materials", "Any project, any medium", "Family & friends welcome"],
      schedule: "private", locations: ["home"],
      payLink: ""
    },
    {
      id: "private", name: "Private lesson", tag: "Most popular",
      duration: "90 min", price: 55, unit: "lesson", perPerson: false,
      blurb: "One-to-one with Olga, entirely at your pace. Acrylic, oil or drawing: start from zero or push your own work further.",
      includes: ["All materials", "At your home", "Pack of 4 for $200"],
      schedule: "private", locations: ["home"],
      payLink: ""
    },
    {
      // hidePrice: the site shows "Upcoming" instead of a price, and the total as "To be confirmed".
      // Delete the hidePrice line to show the price again.
      id: "course", name: "Group classes", tag: "From February",
      hidePrice: true, priceNote: "Upcoming",
      duration: "6 weekly classes · 2 hours each", price: 240, unit: "6 classes", perPerson: true, minPeople: 1, maxPeople: 2, group: true,
      blurb: "Foundations of Painting in a small, friendly group: drawing what you see, colour mixing, light and shadow, brushwork, and a finished canvas you're proud of.",
      includes: ["All materials + take-home kit", "Max 6 students, Erin Mills", "Early bird $215 until 15 January"],
      schedule: "course", locations: ["studio"],
      payLink: ""
    }
  ],

  locationLabels: {
    home: "At your home (Erin Mills area)",
    online: "Online (video call)",
    studio: "Group studio space, Erin Mills (address on confirmation)"
  }
};
