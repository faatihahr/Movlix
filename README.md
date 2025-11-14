# Movlix 🎬

A modern movie discovery web application built with React, TypeScript, and Vite. Browse, search, and discover movies with detailed information, user authentication, favorites management, and theme customization.

## ✨ Features

- **Movie Discovery**: Browse and search popular movies using the OMDB API
- **Movie Details**: View comprehensive movie information including plot, ratings, genre, director, and cast
- **User Authentication**: Register, login, and manage user profiles
- **Favorites System**: Save and manage your favorite movies (requires authentication)
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between dark and light themes
- **Infinite Scroll**: Seamless loading of more movies as you scroll
- **Debounced Search**: Optimized search with debouncing for better performance
- **Caching**: Smart caching system for API responses to reduce loading times
- **Fallback Data**: Mock movie data as backup when API is unavailable

## 🚀 Tech Stack

### Frontend Framework
- **React 19.2.0** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server

### Routing & State Management
- **React Router DOM** - Client-side routing
- **Context API** - Global state management for authentication and theme

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible UI primitives
- **Lucide React** - Beautiful & consistent icons
- **Tailwind Animate** - CSS animations

### HTTP & Data
- **Axios** - HTTP client for API calls
- **OMDB API** - Movie database API

### Development Tools
- **ESLint** - Code linting and formatting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components (buttons, cards, switches)
│   ├── MovieCard.tsx # Movie card component
│   ├── MovieDetailRating.tsx
│   ├── MovieDetailReviews.tsx
│   ├── MovieDetailSynopsis.tsx
│   ├── SearchBar.tsx
│   └── ThemeToggle.tsx
├── context/
│   ├── AuthContext.tsx  # Authentication state management
│   └── ThemeContext.tsx # Theme state management
├── hooks/
│   ├── useAuth.ts
│   ├── useDebounce.ts
│   ├── useMovieDetail.ts
│   └── useTheme.ts
├── lib/
│   └── utils.ts
├── pages/
│   ├── Home.tsx        # Main movie browsing page
│   ├── Login.tsx       # Login page
│   ├── Register.tsx    # Registration page
│   ├── Profile.tsx     # User profile page
│   ├── Logout.tsx      # Logout page
│   └── MovieDetail.tsx # Movie detail page
├── services/
│   └── movieService.ts # OMDB API integration
└── main.tsx          # Application entry point
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/faatihahr/Movlix.git
   cd movlix
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Linting

```bash
npm run lint
```

## 📱 Usage

### Browsing Movies

1. On the home page, browse popular movies or use the search bar
2. Scroll down to load more movies automatically (infinite scroll)
3. Click on any movie card to view detailed information

### User Authentication

1. Click "Register" to create a new account
2. Use "Login" with your credentials
3. Once logged in, you can access your profile and manage favorites

### Managing Favorites

1. Login to your account
2. Click the heart icon on movie cards to add/remove favorites
3. View your favorites in the profile page

### Theme Toggle

- Click the theme toggle button in the navigation to switch between light and dark modes

## 🔧 Configuration

### OMDB API Key

The application uses a public OMDB API key. If you want to use your own key:

1. Get an API key from [OMDB API](http://www.omdbapi.com/)
2. Update the `API_KEY` constant in `src/services/movieService.ts`

```typescript
const API_KEY = 'your-api-key-here';
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) for movie data
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons

---

**Built with ❤️ by [Faatihahr](https://github.com/faatihahr)**
