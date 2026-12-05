/* ============================================================
   EDIT THIS FILE ONLY. Everything on the page is built from it,
   including the CV, resume and footer.
   ============================================================ */
const profile = {
  name: "Nash",
  role: "IT Professional | Systems, Networks and Software",
  availability: "Open to new opportunities",
  summary:
    "Write two or three sentences here: what you do, what you are best at, and the kind of work you want next.",

  email: "you@example.com",
  location: "City, Country",
  phone: "+00 000 000 0000",
  // Discord: username shows with a Copy button. Optional url (https://discord.com/users/YOUR_ID) makes it a link.
  discord: { username: "yourname", url: "" },

  // Profile picture: a file in the assets folder (e.g. "assets/nash.jpg") or a data: URI.
  // Leave empty to show your initials instead.
  photo: "",

  // level is 1 to 5
  skills: [
    { name: "Windows and Linux administration", cat: "Systems",     level: 4 },
    { name: "Networking (TCP/IP, DNS, VLANs)",  cat: "Networking",  level: 4 },
    { name: "Python",                           cat: "Programming", level: 3 },
    { name: "C# and C++",                       cat: "Programming", level: 3 },
    { name: "JavaScript, HTML and CSS",         cat: "Web",         level: 4 },
    { name: "SQL and databases",                cat: "Data",        level: 3 },
    { name: "Git and GitHub",                   cat: "Tools",       level: 4 },
    { name: "Troubleshooting and support",      cat: "Support",     level: 5 }
  ],

  projects: [
    { title: "Project one", category: "Software",
      description: "One or two sentences: the problem, what you built, and the result.",
      tech: ["Python", "SQL"], links: [{ label: "Source", url: "#" }] },
    { title: "Project two", category: "Networking",
      description: "Describe a lab, setup or migration you completed and what it improved.",
      tech: ["Cisco Packet Tracer", "VLANs"], links: [] },
    { title: "Project three", category: "Web",
      description: "Describe a site or tool you made, who uses it, and what it does for them.",
      tech: ["JavaScript", "HTML", "CSS"], links: [{ label: "Live demo", url: "#" }] }
  ],

  experience: [
    { when: "2024 to present", title: "Job title, Company",
      points: ["One achievement with a number if you have one.", "Another responsibility or result."] },
    { when: "2022 to 2024", title: "Previous job title, Company",
      points: ["What you handled and what improved because of it."] }
  ],

  education: [
    { title: "Degree or diploma", detail: "School, year" },
    { title: "Certification (for example CompTIA A+)", detail: "Issuer, year" }
  ],

  contactText: "Send me a message here, or tap an icon to reach me.",
  contact: [
    { label: "GitHub",   value: "github.com/yourname",       url: "https://github.com/yourname" },
    { label: "LinkedIn", value: "linkedin.com/in/yourname",  url: "https://linkedin.com/in/yourname" }
  ],

  // CV: the page builds a formatted CV from the data above. Optional: also link a PDF
  // you keep in the same folder, e.g. "assets/cv.pdf".
  cvFile: "",

  // Contact form: with this empty, "Send message" opens your email app with the message ready.
  // To send straight from the page, paste a Formspree-style endpoint here (needs internet).
  formEndpoint: ""
};
/* ============================================================ */
