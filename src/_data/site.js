const books = [
  {
    exam: "TCF IRN",
    market: "France",
    level: "B1",
    title: "Réussir le TCF IRN B1 — Oral et Écrit",
    description: "123 exercices pratiques et 11 examens blancs pour préparer les deux épreuves.",
    focus: "Oral + écrit",
    thumbnail: "tcf_irn_b1_speaking_writing.jpg",
    paperback: { asin: "B0H5M2V456", price: "6,86 €", store: "amazon.fr", url: "https://amzn.eu/d/0geEq608" },
    ebook: { asin: "B0H5M4H6W8", price: "3,69 €", store: "amazon.fr", url: "https://amzn.eu/d/0e9h7g33" }
  },
  {
    exam: "TCF IRN",
    market: "France",
    level: "B1",
    title: "Réussir le TCF IRN B1 — Expression orale",
    description: "Exercices, modèles de réponses et examens blancs pour préparer l'épreuve orale.",
    focus: "Expression orale",
    thumbnail: "tcf_irn_b1_speaking.jpg",
    paperback: { asin: "B0H56MYYVZ", price: "4,33 €", store: "amazon.fr" },
    ebook: { asin: "B0H56LPZ84", price: "2,69 €", store: "amazon.fr" }
  },
  {
    exam: "TCF IRN",
    market: "France",
    level: "B1",
    title: "Réussir le TCF IRN B1 — Expression écrite",
    description: "Tâches guidées, textes modèles et entraînement progressif pour l'épreuve écrite.",
    focus: "Expression écrite",
    thumbnail: "tcf_irn_b1_writing.jpg",
    paperback: { asin: "B0H5M4W9W5", price: "4,33 €", store: "amazon.fr" },
    ebook: { asin: "B0H5M4W9W5", price: "2,69 €", store: "amazon.fr" }
  },
  {
    exam: "TCF IRN",
    market: "France",
    level: "B2",
    title: "Réussir le TCF IRN B2 — Oral et Écrit",
    description: "214 exercices pratiques et 18 examens blancs pour un objectif B2.",
    focus: "Oral + écrit",
    thumbnail: "tcf_irn_b2_speaking_writing.jpg",
    paperback: { asin: "B0HCK917PT", price: "9,05 €", store: "amazon.fr" },
    ebook: { asin: "B0HD8VJFK6", price: "3,69 €", store: "amazon.fr" }
  },
  {
    exam: "TCF IRN",
    market: "France",
    level: "B2",
    title: "Réussir le TCF IRN B2 — Expression orale",
    description: "Entraînement ciblé, réponses modèles et examens blancs pour viser un résultat B2.",
    focus: "Expression orale",
    thumbnail: "tcf_irn_b2_speaking.jpg",
    paperback: { asin: "B0HCKMJ1T7", price: "6,03 €", store: "amazon.fr" },
    ebook: { asin: "B0HD99KRYZ", price: "2,69 €", store: "amazon.fr" }
  },
  {
    exam: "TCF IRN",
    market: "France",
    level: "B2",
    title: "Réussir le TCF IRN B2 — Expression écrite",
    description: "Tâches de type examen, ateliers de langue et révision pour l'épreuve écrite B2.",
    focus: "Expression écrite",
    thumbnail: "tcf_irn_b2_writing.jpg",
    paperback: { asin: "B0HCK965ZH", price: "4,57 €", store: "amazon.fr" },
    ebook: { asin: "B0HD9KGKLK", price: "2,69 €", store: "amazon.fr" }
  },
  {
    exam: "TEF Canada",
    market: "Canada",
    level: "B2",
    title: "TEF Canada — Expression orale",
    description: "60 exercices d'expression orale pour les candidats visant NCLC 7–8.",
    focus: "Expression orale",
    thumbnail: "tef_speaking.jpg",
    paperback: { asin: "B0HDMRP8J1", price: "13,99 $ CA", store: "amazon.ca" },
    ebook: { asin: "B0HDQ31Y3L", price: "2,99 $ CA", store: "amazon.ca" }
  },
  {
    exam: "TEF Canada",
    market: "Canada",
    level: "B2",
    title: "TEF Canada — Expression écrite",
    description: "88 exercices d'expression écrite pour les candidats visant NCLC 7–8.",
    focus: "Expression écrite",
    thumbnail: "tef_writing.jpg",
    paperback: { asin: "B0HDMMYZQY", price: "9,69 $ CA", store: "amazon.ca" },
    ebook: { asin: "B0HDQ1SY9L", price: "2,99 $ CA", store: "amazon.ca" }
  },
  {
    exam: "TEF Canada",
    market: "Canada",
    level: "B2",
    title: "TEF Canada — Expression orale et écrite",
    description: "148 exercices originaux et 8 examens blancs complets dans un seul guide.",
    focus: "Oral + écrit",
    thumbnail: "tef_speaking_writing.jpg",
    paperback: { asin: "B0HDQ95P76", price: "18,69 $ CA", store: "amazon.ca" },
    ebook: { asin: "B0HD2TH22J", price: "3,99 $ CA", store: "amazon.ca" }
  },
  {
    exam: "TEF Canada",
    market: "Canada",
    level: "B2",
    title: "TEF Canada — Compréhension orale",
    description: "380 exercices de compréhension orale B2 et 6 examens blancs pour viser NCLC 7–8.",
    focus: "Compréhension orale",
    thumbnail: "tef_listening.jpg",
    paperback: { asin: "B0HFW58KHN", price: "13,99 $ CA", store: "amazon.ca", url: "https://a.co/d/00nB0nLk" },
    ebook: { asin: "B0HFW58KHN", price: "2,99 $ CA", store: "amazon.ca", url: "https://a.co/d/00nB0nLk" }
  }
];

module.exports = {
  title: "French Compass | Préparation TCF et TEF Canada",
  description: "Guides bilingues de préparation au TCF IRN et au TEF Canada.",
  brand: {
    name: "French Compass",
    tagline: "Apprendre le français. Réussir l'examen."
  },
  languages: [
    { code: "fr", label: "Français", status: "active" },
    { code: "en", label: "English", status: "planned" },
    { code: "ar", label: "العربية", status: "planned" },
    { code: "pa", label: "ਪੰਜਾਬੀ", status: "planned" },
    { code: "zh-Hans", label: "中文", status: "planned" },
    { code: "es", label: "Español", status: "planned" }
  ],
  books
};
