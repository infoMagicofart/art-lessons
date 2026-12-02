/* ============================================================
   OKart Studio: settings you can edit without touching the site
   ============================================================
   Fill in the lines marked TODO. Everything else has a sensible default.
*/
window.STUDIO = {
  name: "OKart Studio",
  owner: "Olga Kharchuk",

  // TODO: your real contact details. Booking requests are sent to this email.
  email: "olga.kharchuk@gmail.com",
  phone: "",          // e.g. "(647) 555-0100", leave empty to hide
  instagram: "https://www.instagram.com/okart.gallery/",
  gallery: "https://okart.gallery/",

  // How booking requests reach you.
  //   "formsubmit" = sent automatically to the email above, through FormSubmit.co (free, no account).
  //                  The first request sends you an "Activate" email: click it once, and you are set.
  //   "web3forms"  = sent through Web3Forms.com (free, 250 a month): put your access key in web3formsKey below.
  //   A full address also works: your FormSubmit code ("https://formsubmit.co/ajax/<code>", keeps your email
  //   out of the form) or a Formspree address such as "https://formspree.io/f/abcd1234".
  // Empty = the site opens the visitor's email app with the request filled in.
  formEndpoint: "https://formsubmit.co/ajax/30e50e2434d97143c022893c476bdbbe",   // FormSubmit, activated for olga.kharchuk@gmail.com
  web3formsKey: "",   // from web3forms.com, only used when formEndpoint is "web3forms"

  // TODO (optional): email that receives Interac e-Transfers. Empty = card link only.
  interacEmail: "",

  // Link to your policy section (used in confirmation emails)
  policyUrl: "https://okart.gallery/lessons/#faq",

  // Booking window
  minNoticeDays: 1,   // earliest bookable day = today + this
  horizonDays: 35,    // how far ahead people can book
  closedDates: ["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-31", "2027-01-01"],

  // Weekly availability for private lessons.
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
  groupHours: { 2: ["19:00"] },


  // Group lessons (small-group class + 6-week course) start on this date.
  // Before it, the site says "Starts February" and only shows dates from then on.
  groupStart: "2027-02-01",
  groupStartLabel: "February 2027",

  // Upcoming course start dates (all 6 sessions run weekly from the start date, same time)
  courses: [
    { start: "2027-02-02", time: "19:00", label: "Tuesday evenings · 2 Feb – 9 Mar" }
  ],

  // Lessons. "payLink" = a Stripe Payment Link for that lesson (TODO).
  // The first lesson in this list is shown first in the booking form.
  lessons: [
    {
      id: "private", name: "Private lesson", tag: "At your home",
      duration: "90 min", price: 60, unit: "lesson", perPerson: false,
      blurb: "One-to-one with Olga, entirely at your pace. Acrylic, oil or drawing: start from zero or push your own work further.",
      includes: ["All materials", "At your home", "Pack of 4 for $220"],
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
      includes: ["All materials + take-home kit", "Max 6 students, at Olga's studio", "Early bird $215 until 15 January"],
      schedule: "course", locations: ["studio"],
      payLink: ""
    }
  ],

  locationLabels: {
    home: "At your home (Erin Mills area)",
    online: "Online (video call)",
    studio: "Olga's studio (address on confirmation)"
  }
};
