# Kutum Landing Page

A modern, responsive landing page for Kutum – Your Family Information OS.

## Features

- 🎨 Modern UI with Tailwind CSS and shadcn/ui components
- ⚡ Built with Next.js 15+ App Router with Turbopack
- 🌙 Dark theme optimized
- 📱 Fully responsive design
- 🎭 Smooth animations and transitions
- 🤖 AI-powered features with Genkit
- 🐳 Docker support for easy deployment

## Getting Started

### Prerequisites

- Bun 1.0+ (recommended) or Node.js 18+
- Git

### Installation

```bash
# Install dependencies using Bun
bun install

# Or using npm
npm install
```

### Development

```bash
# Run development server with Bun (port 3009)
bun run dev

# Or using npm
npm run dev
```

Open [http://localhost:3009](http://localhost:3009) in your browser.

### Build

```bash
# Build for production
bun run build
# or
npm run build

# Start production server
bun run start
# or
npm start
```

## Project Structure

```
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   │   ├── layout/      # Layout components (header, footer)
│   │   ├── sections/    # Page sections
│   │   └── ui/          # shadcn/ui components
│   ├── lib/             # Utility functions
│   ├── hooks/           # Custom React hooks
│   └── ai/              # AI/Genkit integration
```

## Docker Deployment

This project includes a Dockerfile optimized for deployment on Dokploy.

### Prerequisites for Docker

- Docker installed on your system

### Building and Running with Docker

```bash
# Build the Docker image
docker build -t kutum-landing-page .

# Run the container (port 3009)
docker run -p 3009:3009 kutum-landing-page
```

### Deploying to Dokploy

1. Push your code to the `kutum-landing-page` branch
2. In Dokploy, create a new application
3. Connect your GitHub repository
4. Select the `kutum-landing-page` branch
5. Dokploy will automatically detect the Dockerfile
6. The application will run on port **3009**

The Dockerfile uses a multi-stage build with Bun for optimal performance and smaller image size.

## Tech Stack

- **Framework:** Next.js 15+ with App Router
- **Runtime:** Bun 1.0+ (or Node.js 18+)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (Radix UI)
- **AI:** Google Genkit
- **Build Tool:** Turbopack (dev mode)

## Available Scripts

- `bun run dev` - Start development server with Turbopack on port 3009
- `bun run build` - Build the application for production
- `bun run start` - Start the production server
- `bun run lint` - Run ESLint
- `bun run typecheck` - Run TypeScript type checking

## License

MIT

