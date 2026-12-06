/* Library strings: load after language packs, before i18n-v161.js. */
(function () {
  "use strict";
  const packs = window.SWAI_I18N_PACKS;
  const strings = {
  "en": {
    "library.previewHeading": "Read a free preview",
    "library.preview": "Read the contents and preface (English) →",
    "library.previewIntroduction": "Read the contents and introduction (English) →",

    "library.homeLabel": "Free ebooks →",
    "library.homeTip": "Explore the library",
    "library.kicker": "LIBRARY",
    "library.title": "Free ebooks",
    "library.intro": "Explore the books by Socrates Walks With AI.",
    "library.openBook": "Book details →",
    "library.back": "← Back to Library",
    "library.details": "About the book",
    "library.placeholder": "Book information, cover and free ebook links will be added here.",
    "library.editions": "English & Greek editions",
    "library.preparation": "English manuscript · In preparation",
    "library.preparationNote": "This book is in preparation. Book information and reading links will be added when available.",
    "library.book.the-athens-error": "The Athens Error",
    "library.book.the-anatomy-of-everyday-greece": "The Anatomy of Everyday Greece",
    "library.book.the-people-we-call-ours": "The People We Call Ours",
    "library.book.mathematics-without-equations": "History of Mathematics without Equations",
    "library.englishLinkAvailable": "English only · Lulu link available",
    "library.englishPending": "English only · Lulu link to follow",
    "library.englishLinkPendingNote": "The Lulu link for the English edition will be added when available.",
    "library.bilingualPending": "English & Greek editions · Links to follow",
    "library.englishOnly": "Available in English only",
    "library.greekOnly": "Available in Greek only",
    "library.readingOptions": "Get the free ebook",
    "library.luluEnglish": "English edition on Lulu →",
    "library.luluGreek": "Greek edition on Lulu →",
    "library.linksPending": "Lulu links for the English and Greek editions will be added when supplied.",
    "library.englishCover": "English edition cover",
    "library.externalNote": "This link opens the external Lulu website.",
    "library.the-athens-error.subtitle": "Same City. Wrong Century.",
    "library.the-athens-error.type": "Fiction · 2026",
    "library.the-athens-error.description": "Two families in Athens, separated by almost 2,500 years, suddenly find themselves in each other’s world. A family from 2026 must make sense of Classical Athens around 425 BCE, while an ancient Athenian family encounters modern schools, supermarkets, healthcare and technology.",
    "library.the-athens-error.more": "Through alternating scenes, everyday misunderstandings and humour, this novel looks at education, work, democracy, family life and the things each era takes for granted. It invites us to question what has changed, what has endured and what we mean by progress.",
    "library.the-anatomy-of-everyday-greece.subtitle": "25 Questions About Greek Society, Its Contradictions and Its Future",
    "library.the-anatomy-of-everyday-greece.type": "Nonfiction · Society · 2026",
    "library.the-anatomy-of-everyday-greece.description": "Why do we work so many hours without always seeing our lives improve? Why can following a rule feel like a disadvantage? Why is it so difficult for many young people to find a home or start a family? This book asks 25 questions about the Greece we experience every day.",
    "library.the-anatomy-of-everyday-greece.more": "From trust, public services and justice to housing, work, migration and the country’s future, familiar situations open a wider conversation informed by research and comparisons with other societies. The aim is neither to condemn Greece nor to idealise it, but to understand it better.",
    "library.the-people-we-call-ours.subtitle": "25 Questions About Love, Family and the People Closest to Us",
    "library.the-people-we-call-ours.type": "Nonfiction · Relationships · 2026",
    "library.the-people-we-call-ours.description": "Why can an argument about something small become a much bigger disagreement? Why do siblings remember the same childhood differently? When does a family’s offer of help begin to feel like control? In 25 chapters, this book explores the complicated relationships that shape our lives.",
    "library.the-people-we-call-ours.more": "Through fictional everyday scenes and insights from psychology and sociology, it follows relationships from their beginnings to the shared life of couples and families, the ties we inherit and the changes that come with time. Rather than offering a formula for the perfect family, it invites us to look again at the people closest to us."
  },
  "el": {
    "library.previewHeading": "Διαβάστε δωρεάν ένα απόσπασμα",
    "library.preview": "Διαβάστε τα περιεχόμενα και τον πρόλογο (στα αγγλικά) →",
    "library.previewIntroduction": "Διαβάστε τα περιεχόμενα και την εισαγωγή (στα αγγλικά) →",

    "library.homeLabel": "Δωρεάν e-books →",
    "library.homeTip": "Η βιβλιοθήκη μας",
    "library.kicker": "ΒΙΒΛΙΟΘΗΚΗ",
    "library.title": "Δωρεάν e-books",
    "library.intro": "Ανακαλύψτε τα βιβλία του Socrates Walks With AI.",
    "library.openBook": "Πληροφορίες βιβλίου →",
    "library.back": "← Πίσω στη Βιβλιοθήκη",
    "library.details": "Σχετικά με το βιβλίο",
    "library.placeholder": "Εδώ θα προστεθούν πληροφορίες για το βιβλίο, το εξώφυλλο και σύνδεσμοι δωρεάν ανάγνωσης.",
    "library.editions": "Αγγλική και ελληνική έκδοση",
    "library.preparation": "Αγγλικό χειρόγραφο · Υπό προετοιμασία",
    "library.preparationNote": "Το βιβλίο βρίσκεται υπό προετοιμασία. Οι πληροφορίες και οι σύνδεσμοι ανάγνωσης θα προστεθούν όταν είναι διαθέσιμοι.",
    "library.book.the-athens-error": "The Athens Error",
    "library.book.the-anatomy-of-everyday-greece": "The Anatomy of Everyday Greece",
    "library.book.the-people-we-call-ours": "The People We Call Ours",
    "library.book.mathematics-without-equations": "Ιστορία των Μαθηματικών χωρίς Εξισώσεις",
    "library.englishLinkAvailable": "Μόνο στα αγγλικά · Διαθέσιμος σύνδεσμος Lulu",
    "library.englishPending": "Μόνο στα αγγλικά · Σύντομα ο σύνδεσμος Lulu",
    "library.englishLinkPendingNote": "Ο σύνδεσμος Lulu για την αγγλική έκδοση θα προστεθεί όταν είναι διαθέσιμος.",
    "library.bilingualPending": "Αγγλική και ελληνική έκδοση · Σύντομα οι σύνδεσμοι",
    "library.englishOnly": "Διαθέσιμο μόνο στα αγγλικά",
    "library.greekOnly": "Διαθέσιμο μόνο στα ελληνικά",
    "library.readingOptions": "Αποκτήστε το δωρεάν e-book",
    "library.luluEnglish": "Αγγλική έκδοση στο Lulu →",
    "library.luluGreek": "Ελληνική έκδοση στο Lulu →",
    "library.linksPending": "Οι σύνδεσμοι Lulu για την αγγλική και την ελληνική έκδοση θα προστεθούν όταν είναι διαθέσιμοι.",
    "library.englishCover": "Εξώφυλλο αγγλικής έκδοσης",
    "library.externalNote": "Ο σύνδεσμος οδηγεί στον εξωτερικό ιστότοπο Lulu.",
    "library.the-athens-error.subtitle": "Same City. Wrong Century.",
    "library.the-athens-error.type": "Μυθοπλασία · 2026",
    "library.the-athens-error.description": "Δύο οικογένειες στην Αθήνα, που τις χωρίζουν σχεδόν 2.500 χρόνια, βρίσκονται ξαφνικά η μία στον κόσμο της άλλης. Μια οικογένεια του 2026 προσπαθεί να κατανοήσει την κλασική Αθήνα γύρω στο 425 π.Χ., ενώ μια αρχαία αθηναϊκή οικογένεια ανακαλύπτει τα σύγχρονα σχολεία, τα σούπερ μάρκετ, την υγειονομική περίθαλψη και την τεχνολογία.",
    "library.the-athens-error.more": "Μέσα από εναλλασσόμενες σκηνές, καθημερινές παρεξηγήσεις και χιούμορ, το μυθιστόρημα εξετάζει την εκπαίδευση, την εργασία, τη δημοκρατία, την οικογενειακή ζωή και όσα κάθε εποχή θεωρεί αυτονόητα. Μας καλεί να αναρωτηθούμε τι έχει αλλάξει, τι έχει παραμείνει και τι εννοούμε όταν μιλάμε για πρόοδο.",
    "library.the-anatomy-of-everyday-greece.subtitle": "25 Questions About Greek Society, Its Contradictions and Its Future",
    "library.the-anatomy-of-everyday-greece.type": "Δοκίμιο · Κοινωνία · 2026",
    "library.the-anatomy-of-everyday-greece.description": "Γιατί εργαζόμαστε τόσες ώρες χωρίς να βλέπουμε πάντα τη ζωή μας να βελτιώνεται; Γιατί η τήρηση ενός κανόνα μπορεί να μοιάζει με μειονέκτημα; Γιατί είναι τόσο δύσκολο για πολλούς νέους να αποκτήσουν σπίτι ή να δημιουργήσουν οικογένεια; Το βιβλίο θέτει 25 ερωτήματα για την Ελλάδα που βιώνουμε καθημερινά.",
    "library.the-anatomy-of-everyday-greece.more": "Από την εμπιστοσύνη, τις δημόσιες υπηρεσίες και τη δικαιοσύνη έως τη στέγαση, την εργασία, τη μετανάστευση και το μέλλον της χώρας, γνώριμες καταστάσεις ανοίγουν μια ευρύτερη συζήτηση με βάση την έρευνα και τις συγκρίσεις με άλλες κοινωνίες. Στόχος δεν είναι ούτε να καταδικάσουμε ούτε να εξιδανικεύσουμε την Ελλάδα, αλλά να την κατανοήσουμε καλύτερα.",
    "library.the-people-we-call-ours.subtitle": "25 Questions About Love, Family and the People Closest to Us",
    "library.the-people-we-call-ours.type": "Δοκίμιο · Ανθρώπινες σχέσεις · 2026",
    "library.the-people-we-call-ours.description": "Γιατί μια διαφωνία για κάτι ασήμαντο μπορεί να εξελιχθεί σε πολύ μεγαλύτερη σύγκρουση; Γιατί τα αδέλφια θυμούνται διαφορετικά τα ίδια παιδικά χρόνια; Πότε η βοήθεια της οικογένειας αρχίζει να μοιάζει με έλεγχο; Σε 25 κεφάλαια, το βιβλίο εξερευνά τις σύνθετες σχέσεις που διαμορφώνουν τη ζωή μας.",
    "library.the-people-we-call-ours.more": "Μέσα από φανταστικές σκηνές της καθημερινότητας και ευρήματα της ψυχολογίας και της κοινωνιολογίας, παρακολουθεί τις σχέσεις από το ξεκίνημά τους έως την κοινή ζωή των ζευγαριών και των οικογενειών, τους δεσμούς που κληρονομούμε και τις αλλαγές που φέρνει ο χρόνος. Αντί να προτείνει μια συνταγή για την τέλεια οικογένεια, μας καλεί να δούμε με άλλη ματιά τους πιο κοντινούς μας ανθρώπους."
  }
};
  Object.keys(strings).forEach(function (lang) {
    if (packs && packs[lang]) Object.assign(packs[lang].strings, strings[lang]);
  });
  // The shared engine localises body elements; keep the browser tab title in sync too.
  function updateTitle() {
    const title = document.querySelector('title[data-i18n^="library."]');
    const lang = document.documentElement.lang === 'el' ? 'el' : 'en';
    if (title && strings[lang][title.dataset.i18n]) {
      document.title = strings[lang][title.dataset.i18n] + ' — Socrates Walks With AI';
    }
  }
  document.addEventListener('DOMContentLoaded', updateTitle);
  window.addEventListener('swai:languagechange', updateTitle);
})();

/* Catalogue eligibility depends on a successfully loaded real cover, not the interface language. */
(function () {
  function checkCovers() {
    document.querySelectorAll('.ebook-grid .ebook-card').forEach(function (card) {
      var cover = card.querySelector('img.ebook-cover[src]');
      if (!cover || !cover.getAttribute('src').trim()) { card.hidden = true; return; }
      function update() { card.hidden = !(cover.complete && cover.naturalWidth > 0); }
      cover.addEventListener('load', update);
      cover.addEventListener('error', update);
      cover.loading = 'eager';
      update();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', checkCovers);
  else checkCovers();
})();
