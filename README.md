# MorseMaster

An interactive web application for learning and practicing Morse code through progressive lessons, audio exercises, and practice tools.

![MorseMaster](https://img.shields.io/badge/version-0.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/React-19.2.7-61DAFB.svg?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.2-3178C6.svg?logo=typescript)

## Features

- **Progressive Learning**: Structured lessons from basics to advanced Morse code
- **Audio Practice**: Listen to Morse code with adjustable speed and frequency
- **Interactive Tools**: 
  - Text to Morse encoder
  - Morse to text decoder
  - Quick translator on homepage
- **Flashcards**: Quick character review for memorization
- **Progress Tracking**: 
  - Track learning streak
  - Monitor accuracy
  - Count mastered characters
  - Log practice time
- **Dark/Light Mode**: Customizable theme for comfortable learning
- **PWA Support**: Install as a progressive web app for offline access
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend Framework**: React 19.2.7 with TypeScript
- **Build Tool**: Vite 8.1.0
- **Styling**: TailwindCSS 3.4.19
- **State Management**: Zustand 5.0.14
- **Routing**: React Router DOM 7.18.0
- **Icons**: Lucide React 1.21.0
- **Animations**: Framer Motion 12.41.0
- **Forms**: React Hook Form 7.80.0
- **UI Components**: Radix UI (Alert Dialog, Tooltip)
- **PWA**: Vite PWA Plugin 1.3.0

## Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Hack-Mav/morse-master.git
cd morse-master
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Learning Morse Code

1. Navigate to the **Learn** section to access structured lessons
2. Start with Lesson 1 to learn basic characters
3. Complete quizzes to progress to the next lesson
4. Use the **Listening** page to practice audio recognition
5. Review with **Flashcards** for quick memorization

### Encoding/Decoding

- Use the **Encoder** to convert text to Morse code
- Use the **Decoder** to convert Morse code back to text
- Use the **Quick Translator** on the homepage for instant conversions

### Tracking Progress

- View your learning statistics on the **Progress** page
- Monitor your streak, accuracy, and mastered characters
- Customize your experience in **Settings**

## Project Structure

```
morse-master/
├── src/
│   ├── app/              # App root component
│   ├── components/       # Reusable components (Navbar, Footer, ConfirmDialog, Tooltip)
│   ├── data/            # Static data (lessons, characters, quizzes)
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Page layouts
│   ├── pages/           # Page components (HomePage, LearnPage, EncoderPage, DecoderPage, ListeningPage, FlashcardsPage, ProgressPage, SettingsPage)
│   ├── stores/          # Zustand state management
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── main.tsx         # Application entry point
├── public/              # Static assets
├── dist/                # Build output
└── package.json         # Dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Morse code follows the ITU-R M.1677 standard
- Built with [Vite](https://vitejs.dev/)
- Icons by [Lucide](https://lucide.dev/)

## Contact

- GitHub: [Hack-Mav/morse-master](https://github.com/Hack-Mav/morse-master)
- Issues: [GitHub Issues](https://github.com/Hack-Mav/morse-master/issues)

---

Made with ❤️ for Morse code enthusiasts
