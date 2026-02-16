# StyleIQ Frontend

A modern, glassmorphic web interface for the StyleIQ AI Hairstyle Analysis platform. Built with Vue 3, Vite, and TailwindCSS.

## Features

- **AI Face Analysis**: Upload a selfie to analyze face shape, skin tone, and features.
- **Smart Recommendations**: Get tailored hairstyle suggestions based on your profile and occasion.
- **Visualizations**: See AI-generated previews of how a hairstyle would look on you.
- **Glassmorphic Design**: A premium UI with deep gradients and frosted glass effects.

## Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: TailwindCSS v3 + Custom CSS
- **State Management**: Pinia
- **Routing**: Vue Router
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js (v16+)
- Python 3.10+ (for Backend)

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:

   ```bash
   cd "styleiq frontend"
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The app will run at `http://localhost:5173`.

### Backend Setup

Ensure the FastAPI backend is running on `http://localhost:8000` to handle API requests.

```bash
# In the StyleIQ backend directory
uvicorn app.main:app --reload
```

## Project Structure

```
src/
├── components/   # UI Components (GlassCard, NavBar, etc.)
├── views/        # Page Views (Home, Login, Analysis)
├── stores/       # Pinia Stores (Auth)
├── services/     # API Client
└── assets/       # Static assets
```
