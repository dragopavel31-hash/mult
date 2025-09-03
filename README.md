# 🌍 Multilingual Grammar & Syntax Analyzer

A web application for comparative analysis of grammar, syntax, and translation across English, Spanish, German, and Russian languages using D3.js visualization.

## ✨ Features

- **Multi-language support**: English, Spanish, German, Russian
- **Part-of-speech tagging** with built-in dictionaries (~20 words per language)
- **Syntax tree visualization** using D3.js
- **Comparative analysis** of the same phrase across languages
- **Real-time text analysis** with color-coded highlighting
- **Responsive design** optimized for desktop and mobile

## 🚀 Tech Stack

- **Frontend**: Next.js (React) + D3.js
- **Backend**: Vercel Serverless Functions (Node.js)
- **Deployment**: Vercel
- **Styling**: CSS Modules

## 🏃‍♂️ Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd multilingual-grammar-vercel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to http://localhost:3000

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy" (no configuration needed!)

3. **Your app is live!**
   - Vercel will provide you with a live URL
   - Frontend and API routes work automatically

## 📚 Example Usage

Try these sample texts in different languages:

### English
- "The happy dog runs quickly"
- "A big cat sleeps well"
- "Small book reads fast"

### Spanish  
- "El perro feliz corre rápidamente"
- "Un gato grande duerme bien"
- "Libro pequeño lee rápido"

### German
- "Der glückliche Hund läuft schnell"
- "Eine große Katze schläft gut"
- "Kleines Buch liest schnell"

### Russian
- "Счастливая собака бежит быстро"
- "Большая кошка спит хорошо"
- "Маленькая книга читает быстро"

## 🔧 API Endpoints

- `POST /api/analyze` - Analyze text and return parts of speech + syntax tree
- `GET /api/languages` - Get supported languages list

### API Example

```javascript
// POST /api/analyze
{
  "text": "The happy dog runs quickly",
  "language": "en"
}

// Response
{
  "text": "The happy dog runs quickly",
  "language": "en",
  "analysis": [
    {"word": "The", "clean_word": "The", "pos": "unknown", "position": 0},
    {"word": "happy", "clean_word": "happy", "pos": "adj", "position": 1},
    {"word": "dog", "clean_word": "dog", "pos": "noun", "position": 2},
    {"word": "runs", "clean_word": "runs", "pos": "unknown", "position": 3},
    {"word": "quickly", "clean_word": "quickly", "pos": "adv", "position": 4}
  ],
  "syntax_tree": { ... }
}
```

## 🎨 Built-in Dictionaries

The application includes mini-dictionaries (~20 words each) for:

- **English**: noun, verb, adj, adv
- **Spanish**: sustantivo, verbo, adjetivo, adverbio  
- **German**: Substantiv, Verb, Adjektiv, Adverb
- **Russian**: существительное, глагол, прилагательное, наречие

## 🏗️ Project Structure

```
multilingual-grammar-vercel/
├── api/                    # Vercel serverless functions
│   ├── analyze.js         # Text analysis endpoint
│   ├── languages.js       # Languages list endpoint
│   └── dictionaries.js    # Built-in dictionaries
├── pages/                 # Next.js pages
│   ├── index.js          # Main application page
│   └── _app.js           # App configuration
├── src/components/        # React components
│   ├── TextAnalyzer.js   # Text input and language selection
│   ├── AnalysisResults.js # POS tagging results display
│   └── SyntaxTree.js     # D3.js syntax tree visualization
├── styles/               # CSS modules
├── public/              # Static assets
├── vercel.json          # Vercel configuration
└── package.json         # Dependencies and scripts
```

## 🔄 Development Workflow

1. **Make changes** to your code
2. **Test locally** with `npm run dev`
3. **Commit and push** to GitHub
4. **Vercel auto-deploys** your changes

## 🎯 Color Legend

- 🟢 **Green**: Nouns (noun/sustantivo/Substantiv/существительное)
- 🟡 **Yellow**: Verbs (verb/verbo/Verb/глагол)  
- 🟣 **Purple**: Adjectives (adj/adjetivo/Adjektiv/прилагательное)
- 🔵 **Teal**: Adverbs (adv/adverbio/Adverb/наречие)
- ⚪ **Light**: Unknown words

## 📝 License

MIT License - feel free to use this project for learning and development!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Ready to deploy?** Just push to GitHub and import to Vercel - it works out of the box! 🚀
