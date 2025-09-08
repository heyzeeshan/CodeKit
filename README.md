# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# CodeKit - Developer Tools Collection

A comprehensive web application that provides a collection of essential developer tools and utilities in one convenient location.

## 🚀 Features

CodeKit includes the following tools:

### Design Tools
- **Color Picker** - Pick colors with RGB, HEX, HSL support and color palette generation

### Security Tools
- **Hash Converter** - Generate MD5, SHA1, SHA256, and other hash algorithms
- **Password Generator** - Generate secure passwords with customizable options

### Text Tools
- **Text Analyzer** - Analyze text for word count, character count, reading time, and more

### Data Tools
- **JSON Beautifier** - Format, validate, and minify JSON data with syntax highlighting

### Utility Tools
- **Timestamp Converter** - Convert between Unix timestamps and human-readable dates
- **QR Code Generator** - Generate QR codes for text, URLs, and other data
- **UUID Generator** - Generate various types of UUIDs (v1, v4, etc.)

### Encoding Tools
- **Base64 Converter** - Encode and decode Base64 strings with support for files
- **URL Encoder/Decoder** - Encode and decode URLs for safe transmission

## 🛠️ Technologies Used

- **React** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **Crypto-JS** - Cryptographic functions

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd CodeKit
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173/`

## 🔧 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Application header
│   └── Sidebar.tsx     # Navigation sidebar
├── pages/              # Tool pages
│   ├── Home.tsx        # Homepage with tool overview
│   ├── ColorPicker.tsx
│   ├── HashConverter.tsx
│   ├── TextAnalyzer.tsx
│   ├── JsonBeautifier.tsx
│   ├── TimestampConverter.tsx
│   ├── Base64Converter.tsx
│   ├── URLEncoder.tsx
│   ├── QRCodeGenerator.tsx
│   ├── UUIDGenerator.tsx
│   └── PasswordGenerator.tsx
├── utils/              # Utility functions
├── App.tsx            # Main application component
├── App.css           # Application styles
└── main.tsx          # Application entry point
```

## 🎨 Design Philosophy

CodeKit is designed with the following principles in mind:

- **User-Friendly** - Clean, intuitive interface that's easy to navigate
- **Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- **Fast** - Optimized for performance with minimal loading times
- **Accessible** - Built with accessibility best practices
- **Extensible** - Easy to add new tools and features

## 🔮 Future Enhancements

Planned features for future releases:

- More encoding/decoding tools
- CSS/HTML formatters and minifiers
- Image optimization tools
- Code snippet sharing
- Theme customization
- Offline PWA support
- Tool bookmarking and favorites

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ for developers, by developers.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
