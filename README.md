<div align="center">

# 🎬 Movie Finder

**A sleek, fast, cinema-themed movie search app built with React + TypeScript**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![OMDB API](https://img.shields.io/badge/OMDB-API-F5C518?style=for-the-badge&logo=imdb&logoColor=black)](https://www.omdbapi.com/)

</div>

---

## ✨ Features

- 🔍 **Instant Movie Search** — Search millions of movies via the OMDB API in real time
- 🏠 **Popular Movies Home** — Auto-loads a curated list of popular movies on startup
- 🎞️ **Cinema-Style Cards** — Movie posters displayed in authentic 2:3 ratio with hover animations
- 📄 **Full Detail Page** — Click any card to see the full synopsis, cast, director, runtime, language, country, and IMDb rating
- ⭐ **IMDb Rating Ring** — Animated SVG ring displaying the movie's IMDb score
- 🖼️ **Smart Placeholder** — Graceful fallback with a styled film-icon placeholder when a poster is unavailable or fails to load
- 🔄 **Client-Side Routing** — Smooth navigation between Home and Detail pages via React Router
- 📱 **Responsive Design** — Fully responsive layout from mobile to widescreen
- 🌑 **Dark Cinema Theme** — Deep dark background with purple/pink gradient accents

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 |
| **Language** | TypeScript 6 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS 4 + Vanilla CSS |
| **Routing** | React Router DOM 7 |
| **HTTP Client** | Axios |
| **Icons** | React Icons |
| **Movie Data** | OMDB API |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── MovieCard.tsx        # Clickable movie card with poster, year badge & link
│   └── MoviePlaceHolder.tsx # Styled fallback when no poster is available
├── App.tsx                  # Root component — sets up React Router routes
├── Home.tsx                 # Home page — search bar + movies grid
├── MovieDetail.tsx          # Detail page — full movie info fetched by imdbID
├── main.tsx                 # Entry point — wraps app in BrowserRouter
└── index.css                # Global styles & design system
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/usmanmobeen111/Movie-Search-App-TypeScript-React.git
cd Movie-Search-App-TypeScript-React
```

### 2. Install dependencies

```bash
pnpm install
```

> Or use `npm install` / `yarn install` if you prefer.

### 3. Get a free OMDB API key

1. Go to [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Register for a free key (1,000 requests/day)
3. Check your email and activate the key

### 4. Set up your environment variables

Create a `.env` file in the project root:

```env
VITE_OMDB_API_KEY=your_api_key_here
```

> ⚠️ Never commit your `.env` file — it's already in `.gitignore`.

### 5. Start the development server

```bash
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. 🎉

---

## 📸 App Pages

### 🏠 Home — Search & Browse

- Loads popular movies (Avatar, Bullet Train, The Lion King) on startup
- Type any movie title and hit **Search** to get results
- Cards display movie poster, title, and release year
- Section label updates to show search context

### 🎬 Detail — Full Movie Info

| Field | Source |
|---|---|
| Title, Year, Rated | OMDB `?i=` endpoint |
| Director | OMDB full details |
| Genre | Displayed as colored chips |
| Runtime, Language, Country | Meta pills |
| Plot | Full synopsis (not shortened) |
| Cast | Individual actor chips |
| IMDb Rating | Animated SVG ring |

---

## ⚙️ Available Scripts

```bash
pnpm run dev       # Start development server (localhost:5173)
pnpm run build     # Type-check + build for production
pnpm run preview   # Preview the production build locally
pnpm run lint      # Run ESLint
```

---

## 🌍 Environment Variables

| Variable | Description | Required |
|---|---|---|
| `VITE_OMDB_API_KEY` | Your OMDB API key | ✅ Yes |

---

## 📦 Key Dependencies

```json
{
  "react": "^19.2.5",
  "react-router-dom": "^7.14.2",
  "axios": "^1.16.0",
  "react-icons": "^5.6.0",
  "tailwindcss": "^4.2.4"
}
```

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ by **Usman**

⭐ If you found this project helpful, consider giving it a star!

</div>
