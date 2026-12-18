/* EDIT THIS FILE to personalize all four pages. Keep commas and quotation marks.
   All entries below are placeholders. Replace the sample PDFs with your own.
   Paths such as "assets/pdf/cv.pdf" are relative to the website's top folder. */
window.SITE = {
  firstName: "Cristina",
  lastName: "López Amado",
  description: "Cristina López Amado — PhD student",
  updated: "October 1, 2026",
  photo: "assets/img/foto_me.jpeg", // Upload photo.jpg here, then change this path.
  email: "cristina.lopezamado@ist.ac.at",
  scholar: "https://scholar.google.com/citations?user=DL-h0P8AAAAJ&hl=es", // Replace with your Google Scholar profile URL.
  github: "https://github.com/clopezamado", // Replace with your GitHub profile URL.
  // You may add a LinkedIn URL; leave it empty to hide the icon.
  linkedin: "",
  cvPDF: "assets/pdf/cv.pdf",
  // Paragraphs may contain HTML links and italics. Edit text between backticks.
  biography: [
    `Hi! I am Cristina, a PhD student at <a href="https://ista.ac.at">ISTA</a>, happy to be co-advised by Professor <a href="http://marcomondelli.com/">Marco Mondelli</a> and Professor <a href="https://cvml.ista.ac.at/">Christoph Lampert</a>. I am also a member of the  <a href="https://ellis.eu/research/phd-postdoc">ELLIS</a> PhD Program. `,
    `Before joining ISTA, I obtained a master's degree in Mathematics at the <a href="https://www.maths.ox.ac.uk/u">University of Oxford</a> and two bachelor's degrees in Mathematics and Computer Engineering at the <a href="https://www.usc.gal/es">University of Santiago de Compostela</a>.`,
    `My research interests include deep learning theory, neural network expressivity, and the geometry and dynamics of learned models. Currently, I am interested in understanding how and why models memorize their training data, and in developing methods to detect memorization. More broadly, I enjoy connecting mathematical analysis with empirical observations and exploring how theoretical insights can inform practice.`
  ],
  contactText: "",
  // Set selected: true for papers that should also appear on the About page.
  // Each paper has its own image, stored in assets/img/.
  publications: [
    {
      title: "Complex-Weighted Convolutional Networks: Provable Expressiveness via Complex Diffusion",
      authors: ["Cristina López Amado", "Tassilo Schwarz", "Yu Tian" ,"Renaud Lambiotte"],
      venue: "Learning on Graphs Conference",
      year: "2025",
      image: "assets/img/paper-1.png",
      imageAlt: "Illustrative placeholder for the first paper; replace with your paper figure",
      selected: false,
      // links: [{label: "PDF", url: "assets/pdf/sample-paper.pdf"}]
      links: [{label: "arXiv", url: "https://arxiv.org/abs/2511.13937"}]
      // Add another link inside the array, e.g. {label: "arXiv", url: "https://arxiv.org/abs/YOUR_ID"}
    },
    {
      title: "From Modes to Memories: Characterizing the Scale-Space Dynamics of Diffusion Models",
      authors: ["Cristina López Amado", "Marco Fumero", "Francesco Locatello"],
      venue: "International Conference on Learning Representations (ICLR)",
      year: "2027",
      image: "assets/img/paper-3.png",
      imageAlt: "Illustrative placeholder for the third paper; replace with your paper figure",
      selected: true,
      links: [{label: "arXiv", url: "https://arxiv.org/abs/2609.39648"}]
    },
    {
      title: "Sink vs. diagonal patterns as mechanisms for attention switch and oversmoothing prevention",
      authors: ["Peter Súkeník","Cristina López Amado", "Christoph H Lampert","Marco Mondelli"],
      venue: "Advances in Neural Information Processing Systems (NeurIPS)",
      year: "2026",
      image: "assets/img/paper-2.png",
      imageAlt: "Illustrative placeholder for the second paper; replace with your paper figure",
      selected: false,
      links: [{label: "arXiv", url: "https://arxiv.org/abs/2605.08453"}]
    }
    
  ],
  // Add/remove rows or entire sections. The CV PDF is separate: replace it too.
  cv: [
    {title: "Education", entries: [
      {year: "2024–present", title: "Ph.D. in [Your Field]", institution: "Your University", detail: "Advisor: Your Advisor. Research: [your research focus]."},
      {year: "2022–2024", title: "M.Sc. in [Your Field]", institution: "Your Previous University", detail: "Thesis: [your thesis title]."},
      {year: "2019–2022", title: "B.Sc. in omputer Engineering", institution: "University of Santiago de Compostela (USC)", detail: ""}
    ]},
    {title: "Experience", entries: [
      {year: "[Year]", title: "[Research position or internship]", institution: "[Institution or company]", detail: "[One sentence describing your work.]"},
      {year: "[Year]", title: "[Visiting researcher or research assistant]", institution: "[Institution]", detail: "[One sentence describing your work.]"}
    ]},
    {title: "Awards and fellowships", entries: [
      {year: "[Year]", title: "[Award or fellowship]", institution: "[Awarding institution]", detail: "[Optional short description.]"}
    ]}
  ],
  lectureNotesIntro: "Coming soon...",
  lectureNotes: [
   // {title: "[First course or topic]", description: "[A short description of the topics covered in these notes.]", term: "Autumn 2026", updated: "October 2026", pdf: "assets/pdf/sample-notes.pdf"}
  ]
};
