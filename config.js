// ===== BUILDSPACE '27 — EDIT EVERYTHING HERE =====
// Anything marked TBA / placeholder has NOT been officially announced.
const CONFIG = {
  REGISTER_URL: "https://forms.gle/YOUR_FORM_ID", // every Register button uses this
  EVENT_DATE: null,            // e.g. "2027-02-20T10:00:00+05:30"; null = shows "Dates TBA"
  EMAIL: "buildspace@example.com",           // placeholder
  SOCIAL: { instagram: "https://www.instagram.com/", linkedin: "https://www.linkedin.com/" }, // placeholders
  CONTACTS: [{ name: "Organiser Name", role: "Lead Organiser", phone: "+91 00000 00000" },
             { name: "Organiser Name", role: "Operations", phone: "+91 00000 00000" }],
  TRACKS: [ // placeholders: replace with officially announced tracks
    { name: "Track One", desc: "Description to be announced.", shape: "cube" },
    { name: "Track Two", desc: "Description to be announced.", shape: "prism" },
    { name: "Track Three", desc: "Description to be announced.", shape: "tri" },
    { name: "Open Innovation", desc: "Placeholder: confirm with organisers.", shape: "ring" }],
  TIMELINE: [
    ["Registration opens", "Date TBA"], ["Registration closes", "Date TBA"], ["Team formation", "Date TBA"],
    ["Problem statements announced", "Date TBA"], ["Hackathon begins", "Date TBA"], ["Project submission", "Date TBA"],
    ["Evaluation", "Date TBA"], ["Results & awards", "Date TBA"]],
  PRIZES: [ // amounts intentionally omitted
    { place: "First Prize", note: "Prize details to be announced", rank: 1 },
    { place: "Second Prize", note: "Prize details to be announced", rank: 2 },
    { place: "Third Prize", note: "Prize details to be announced", rank: 3 }],
  SPECIAL: ["Special awards: to be announced", "Certificates & recognition: details to be announced"],
  SPONSORS: [["Title Sponsor", 1], ["Gold Partners", 2], ["Community Partners", 3]], // [category, placeholder slots]
  FAQS: [
    ["Who can participate?", "Eligibility details will be announced by the organisers. [Placeholder]"],
    ["Individual or team participation?", "To be confirmed. [Placeholder]"],
    ["What is the team size?", "To be confirmed. [Placeholder]"],
    ["How do I register?", "Use the Register Now button once registration opens. [Placeholder]"],
    ["Eligibility", "To be confirmed. [Placeholder]"],
    ["Submission requirements", "To be announced with the problem statements. [Placeholder]"],
    ["Judging criteria", "To be announced. [Placeholder]"],
    ["Will there be certificates?", "Certificate details to be announced. [Placeholder]"],
    ["Rules and regulations", "Official rules will be published here. [Placeholder]"]],
  EVENTS: [ // BUILDSPACE-related activities; dates are placeholders
    { id: "kickoff", name: "BUILDSPACE '27 Kickoff", date: null, venue: "Venue TBA", cat: "Announcement", img: "assets/event1.webp", desc: "Placeholder: reveal of tracks, rules and schedule." },
    { id: "workshops", name: "Pre-Hackathon Workshops", date: null, venue: "Venue TBA", cat: "Workshop", img: "assets/event2.webp", desc: "Placeholder: skill-building sessions ahead of the hackathon." },
    { id: "hackathon", name: "BUILDSPACE '27 Hackathon", date: null, venue: "Venue TBA", cat: "Hackathon", img: "assets/event3.webp", desc: "Placeholder: the main build event." }]
};
