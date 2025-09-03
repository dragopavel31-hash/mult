// Expanded dictionaries for 4 languages (30 words each)
const DICTIONARIES = {
  en: {
    "dog": "noun", "cat": "noun", "house": "noun", "car": "noun", "book": "noun", "apple": "noun", "man": "noun",
    "woman": "noun", "child": "noun", "city": "noun",
    "run": "verb", "eat": "verb", "sleep": "verb", "write": "verb", "read": "verb", "go": "verb", "come": "verb",
    "see": "verb", "make": "verb", "like": "verb",
    "happy": "adj", "sad": "adj", "fast": "adj", "big": "adj", "small": "adj", "red": "adj", "blue": "adj",
    "young": "adj", "old": "adj", "good": "adj",
    "quickly": "adv", "slowly": "adv", "well": "adv", "badly": "adv", "always": "adv", "never": "adv", "often": "adv",
    "sometimes": "adv", "here": "adv", "there": "adv"
  },
  es: {
    "perro": "sustantivo", "gato": "sustantivo", "casa": "sustantivo", "coche": "sustantivo", "libro": "sustantivo",
    "manzana": "sustantivo", "hombre": "sustantivo", "mujer": "sustantivo", "niño": "sustantivo", "ciudad": "sustantivo",
    "correr": "verbo", "comer": "verbo", "dormir": "verbo", "escribir": "verbo", "leer": "verbo", "ir": "verbo",
    "venir": "verbo", "ver": "verbo", "hacer": "verbo", "gustar": "verbo",
    "feliz": "adjetivo", "triste": "adjetivo", "rápido": "adjetivo", "grande": "adjetivo", "pequeño": "adjetivo",
    "rojo": "adjetivo", "azul": "adjetivo", "joven": "adjetivo", "viejo": "adjetivo", "bueno": "adjetivo",
    "rápidamente": "adverbio", "lentamente": "adverbio", "bien": "adverbio", "mal": "adverbio", "siempre": "adverbio",
    "nunca": "adverbio", "a menudo": "adverbio", "a veces": "adverbio", "aquí": "adverbio", "allí": "adverbio"
  },
  de: {
    "Hund": "Substantiv", "Katze": "Substantiv", "Haus": "Substantiv", "Auto": "Substantiv", "Buch": "Substantiv",
    "Apfel": "Substantiv", "Mann": "Substantiv", "Frau": "Substantiv", "Kind": "Substantiv", "Stadt": "Substantiv",
    "laufen": "Verb", "essen": "Verb", "schlafen": "Verb", "schreiben": "Verb", "lesen": "Verb", "gehen": "Verb",
    "kommen": "Verb", "sehen": "Verb", "machen": "Verb", "mögen": "Verb",
    "glücklich": "Adjektiv", "traurig": "Adjektiv", "schnell": "Adjektiv", "groß": "Adjektiv", "klein": "Adjektiv",
    "rot": "Adjektiv", "blau": "Adjektiv", "jung": "Adjektiv", "alt": "Adjektiv", "gut": "Adjektiv",
    "schnell": "Adverb", "langsam": "Adverb", "gut": "Adverb", "schlecht": "Adverb", "immer": "Adverb",
    "nie": "Adverb", "oft": "Adverb", "manchmal": "Adverb", "hier": "Adverb", "dort": "Adverb"
  },
  ru: {
    "собака": "существительное", "кошка": "существительное", "дом": "существительное", "машина": "существительное", "книга": "существительное",
    "яблоко": "существительное", "мужчина": "существительное", "женщина": "существительное", "ребёнок": "существительное", "город": "существительное",
    "бежать": "глагол", "есть": "глагол", "спать": "глагол", "писать": "глагол", "читать": "глагол", "идти": "глагол",
    "приходить": "глагол", "видеть": "глагол", "делать": "глагол", "нравиться": "глагол",
    "счастливый": "прилагательное", "грустный": "прилагательное", "быстрый": "прилагательное", "большой": "прилагательное", "маленький": "прилагательное",
    "красный": "прилагательное", "синий": "прилагательное", "молодой": "прилагательное", "старый": "прилагательное", "хороший": "прилагательное",
    "быстро": "наречие", "медленно": "наречие", "хорошо": "наречие", "плохо": "наречие", "всегда": "наречие",
    "никогда": "наречие", "часто": "наречие", "иногда": "наречие", "здесь": "наречие", "там": "наречие"
  }
};

// Sample sentences for each language
const SAMPLE_SENTENCES = {
  en: ["The dog runs fast", "I read a book", "She is happy", "We go to the city", "They eat apples"],
  es: ["El perro corre rápido", "Leo un libro", "Ella está feliz", "Vamos a la ciudad", "Comen manzanas"],
  de: ["Der Hund läuft schnell", "Ich lese ein Buch", "Sie ist glücklich", "Wir gehen in die Stadt", "Sie essen Äpfel"],
  ru: ["Собака бежит быстро", "Я читаю книгу", "Она счастлива", "Мы идём в город", "Они едят яблоки"]
};

const SUPPORTED_LANGUAGES = {
  en: "English",
  es: "Spanish", 
  de: "German",
  ru: "Russian"
};

function getPosTag(word, language) {
  const dictionary = DICTIONARIES[language] || {};
  return dictionary[word.toLowerCase()] || "unknown";
}

function analyzeText(text, language) {
  const words = text.split(/\s+/);
  const analysis = [];
  
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    // Clean word of punctuation for dictionary lookup
    const cleanWord = word.replace(/[.,!?;:"()[\]]/g, '');
    const posTag = getPosTag(cleanWord, language);
    
    analysis.push({
      word: word,
      clean_word: cleanWord,
      pos: posTag,
      position: i
    });
  }
  
  // Create a simple syntax tree structure
  const syntaxTree = createSyntaxTree(analysis, language);
  
  return {
    text: text,
    language: language,
    analysis: analysis,
    syntax_tree: syntaxTree
  };
}

function createSyntaxTree(analysis, language) {
  // Simple rule-based syntax tree generation
  const tree = {
    name: "S",  // Sentence
    type: "sentence",
    children: []
  };
  
  let currentPhrase = null;
  
  for (const item of analysis) {
    const pos = item.pos;
    const word = item.word;
    
    // Simple phrase structure rules
    if (pos === "noun" || pos === "sustantivo" || pos === "Substantiv" || pos === "существительное") {
      if (currentPhrase && currentPhrase.type === "NP") {
        currentPhrase.children.push({
          name: word,
          type: "noun",
          pos: pos
        });
      } else {
        currentPhrase = {
          name: "NP",
          type: "noun_phrase",
          children: [{
            name: word,
            type: "noun",
            pos: pos
          }]
        };
        tree.children.push(currentPhrase);
      }
    } else if (pos === "verb" || pos === "verbo" || pos === "Verb" || pos === "глагол") {
      currentPhrase = {
        name: "VP",
        type: "verb_phrase", 
        children: [{
          name: word,
          type: "verb",
          pos: pos
        }]
      };
      tree.children.push(currentPhrase);
    } else if (pos === "adj" || pos === "adjetivo" || pos === "Adjektiv" || pos === "прилагательное") {
      if (currentPhrase && currentPhrase.type === "noun_phrase") {
        currentPhrase.children.unshift({
          name: word,
          type: "adjective",
          pos: pos
        });
      } else {
        tree.children.push({
          name: word,
          type: "adjective",
          pos: pos
        });
      }
    } else if (pos === "adv" || pos === "adverbio" || pos === "Adverb" || pos === "наречие") {
      if (currentPhrase && currentPhrase.type === "verb_phrase") {
        currentPhrase.children.push({
          name: word,
          type: "adverb",
          pos: pos
        });
      } else {
        tree.children.push({
          name: word,
          type: "adverb", 
          pos: pos
        });
      }
    } else {
      // Unknown words
      tree.children.push({
        name: word,
        type: "unknown",
        pos: pos
      });
    }
  }
  
  return tree;
}

module.exports = {
  DICTIONARIES,
  SAMPLE_SENTENCES,
  SUPPORTED_LANGUAGES,
  getPosTag,
  analyzeText,
  createSyntaxTree
};
