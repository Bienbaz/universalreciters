// Full Quran Data with Verses
export const quranSurahs = [
  { number: 1, name: "Al-Fatiha", englishName: "The Opening", versesCount: 7 },
  { number: 2, name: "Al-Baqarah", englishName: "The Cow", versesCount: 286 },
  { number: 3, name: "Ali Imran", englishName: "The Family of Imran", versesCount: 200 },
  { number: 4, name: "An-Nisa", englishName: "The Women", versesCount: 176 },
  { number: 5, name: "Al-Maida", englishName: "The Table", versesCount: 120 },
  { number: 6, name: "Al-Anam", englishName: "The Cattle", versesCount: 165 },
  { number: 7, name: "Al-Araf", englishName: "The Heights", versesCount: 206 },
  { number: 8, name: "Al-Anfal", englishName: "The Spoils", versesCount: 75 },
  { number: 9, name: "At-Taubah", englishName: "The Repentance", versesCount: 129 },
  { number: 10, name: "Yunus", englishName: "Jonah", versesCount: 109 },
  { number: 11, name: "Hud", englishName: "Hud", versesCount: 123 },
  { number: 12, name: "Yusuf", englishName: "Joseph", versesCount: 111 },
  { number: 13, name: "Ar-Rad", englishName: "The Thunder", versesCount: 43 },
  { number: 14, name: "Ibrahim", englishName: "Abraham", versesCount: 52 },
  { number: 15, name: "Al-Hijr", englishName: "The Rocky Tract", versesCount: 99 },
  { number: 16, name: "An-Nahl", englishName: "The Bee", versesCount: 128 },
  { number: 17, name: "Al-Isra", englishName: "The Night Journey", versesCount: 111 },
  { number: 18, name: "Al-Kahf", englishName: "The Cave", versesCount: 110 },
  { number: 19, name: "Maryam", englishName: "Mary", versesCount: 98 },
  { number: 20, name: "Ta-Ha", englishName: "Ta-Ha", versesCount: 135 },
  // ... Add more surahs as needed
];

export const quranVerses: Record<number, Record<number, string>> = {
  1: {
    1: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    2: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    3: "الرَّحْمَٰنِ الرَّحِيمِ",
    4: "مَالِكِ يَوْمِ الدِّينِ",
    5: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    6: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    7: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
  },
  2: {
    1: "الم",
    2: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِلْمُتَّقِينَ",
    3: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ",
    // ... Add more verses
  },
  // ... Add more surahs
};

// Arabic words for phonetic analysis
export const arabicWords = [
  "السلام", "الحمد", "لله", "الرحمن", "الرحيم",
  "ملك", "يوم", "الدين", "إياك", "نعبد",
  "نستعين", "اهدنا", "الصراط", "المستقيم",
];

// Tajweed rules database
export const tajweedRules = [
  {
    id: 1,
    name: "Ghunna",
    description: "A nasal sound that comes from the nose",
    example: "الن، الم",
  },
  {
    id: 2,
    name: "Idgham",
    description: "Merging two letters into one",
    example: "من يعمل",
  },
  {
    id: 3,
    name: "Ikhfaa",
    description: "Hiding a sound without full merging",
    example: "أنت، وقت",
  },
  {
    id: 4,
    name: "Madda",
    description: "Lengthening the vowel sound",
    example: "الآخرة، الماء",
  },
  {
    id: 5,
    name: "Hamza",
    description: "The glottal stop sound",
    example: "أمر، إيمان",
  },
];

// Common recitation mistakes
export const commonMistakes = [
  "Improper pronunciation of Qaf",
  "Incorrect Ghunna length",
  "Missing Hamza",
  "Incorrect vowelization",
  "Rushed recitation",
  "Improper Madda length",
];

export function getSurah(surahNumber: number) {
  return quranSurahs.find(s => s.number === surahNumber);
}

export function getVerse(surahNumber: number, verseNumber: number): string {
  return quranVerses[surahNumber]?.[verseNumber] || "";
}

export function getArabicWordPhonetic(word: string): string {
  const phonetics: Record<string, string> = {
    "السلام": "as-salaam",
    "الحمد": "al-hamd",
    "لله": "lillaah",
    "الرحمن": "ar-rahman",
    "الرحيم": "ar-raheem",
  };
  return phonetics[word] || word;
}

export function analyzeRecitation(
  recordedText: string,
  expectedText: string
): {
  accuracy: number;
  mistakes: string[];
  score: number;
} {
  const recordedWords = recordedText.split(" ");
  const expectedWords = expectedText.split(" ");

  let correctWords = 0;
  const mistakes: string[] = [];

  expectedWords.forEach((word, index) => {
    if (recordedWords[index]) {
      if (recordedWords[index].toLowerCase() === word.toLowerCase()) {
        correctWords++;
      } else {
        mistakes.push(`Word ${index + 1}: Expected "${word}", got "${recordedWords[index]}"`);
      }
    } else {
      mistakes.push(`Word ${index + 1}: Missing "${word}"`);
    }
  });

  const accuracy = (correctWords / expectedWords.length) * 100;
  const score = Math.round(accuracy);

  return { accuracy, mistakes, score };
}
