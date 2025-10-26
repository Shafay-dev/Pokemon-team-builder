# 🎮 Pokémon Team Builder

A modern web application that lets you search for Pokémon and build your dream team! Built for the **Techinoviq Assessment**.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat&logo=tailwind-css)

##  Features

### Core Features
-  **Search Pokémon** - Search by name using the PokéAPI
-  **View Details** - See Pokémon name, image, types, and base experience
-  **Build Teams** - Add up to 6 Pokémon to your team
-  **Smart Validation** - Prevents duplicates and overfilling
-  **Easy Management** - Remove Pokémon with a single click
-  **Team Stats** - View total types covered and average base experience

### Bonus Features
-  **Multiple Teams** - Create, rename, and switch between multiple teams
-  **Persistent Storage** - Teams saved to localStorage (survives page refresh)
-  **Responsive Design** - Works beautifully on mobile, tablet, and desktop
-  **Modern UI** - Built with shadcn/ui for a polished look
-  **Toast Notifications** - Real-time feedback for all actions

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) with persist middleware
- **API:** [PokéAPI](https://pokeapi.co/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Notifications:** [Sonner](https://sonner.emilkowal.ski/)

## 📁 Project Structure

```
poke-dex/
├── app/
│   ├── layout.tsx          # Root layout with Toaster
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── pokemon/
│   │   ├── search-bar.tsx      # Search input component
│   │   ├── pokemon-card.tsx    # Pokémon display card
│   │   └── pokemon-grid.tsx    # Grid layout for multiple Pokémon
│   ├── team/
│   │   ├── team-sidebar.tsx    # Main sidebar with team display
│   │   ├── team-stats.tsx      # Team statistics component
│   │   ├── team-selector.tsx   # Team switcher and manager
│   │   └── team-member.tsx     # Individual team member card
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── api/
│   │   └── pokemon.ts          # PokéAPI integration
│   ├── store/
│   │   └── team-store.ts       # Zustand store for team management
│   ├── types/
│   │   └── pokemon.ts          # TypeScript type definitions
│   └── utils.ts                # Utility functions
└── hooks/
    ├── use-pokemon.ts          # Custom hook for Pokémon data
    └── use-mobile.ts           # Mobile breakpoint detection
```

## 🎯 How to Use

1. **Search** - Enter a Pokémon name (e.g., "pikachu", "charizard")
2. **Add** - Click "Add to Team" to add the Pokémon to your active team
3. **View Stats** - See team statistics update automatically in the sidebar
4. **Manage Teams**:
   - Click **+** to create a new team
   - Use the **dropdown** to switch between teams
   - Click **Rename** to change a team's name
   - Click **Delete** to remove a team (minimum 1 team required)
5. **Remove** - Click the **X** button on any team member to remove them

## 🎨 Features Showcase

### Type System
Each Pokémon type has a unique color badge:
- 🔥 Fire (Orange)
- 💧 Water (Blue)
- ⚡ Electric (Yellow)
- 🌿 Grass (Green)
- 🧊 Ice (Cyan)
- And 13 more types!

### Team Statistics
- **Types Covered** - Count of unique types in your team
- **Average Base EXP** - Mean base experience across all team members

### Responsive Layout
- **Mobile (< 768px):** Slide-out drawer for team sidebar
- **Desktop (≥ 768px):** Fixed sidebar always visible


No environment variables needed - uses public PokéAPI!

##  License

This project was created as part of the Techinoviq Assessment.

##  Acknowledgments

- [PokéAPI](https://pokeapi.co/) for the comprehensive Pokémon data
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Vercel](https://vercel.com/) for Next.js and hosting


