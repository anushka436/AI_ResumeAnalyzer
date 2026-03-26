# Contributing

Thank you for your interest in contributing to AI Resume Analyzer!

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Install dependencies (`npm install` in both `server/` and `client/`)
4. Set up your `.env` file (see `.env.example`)
5. Run database migrations (`npx prisma migrate dev`)
6. Start both servers (`npm run dev` in each directory)

## Development Workflow

1. Create a feature branch from `main`: `git checkout -b feature/your-feature`
2. Make your changes
3. Test thoroughly
4. Commit with clear, descriptive messages
5. Push to your fork and open a Pull Request

## Code Style

- Use consistent formatting (Prettier recommended)
- Follow existing naming conventions
- Keep components small and focused
- Add comments for complex logic

## Reporting Issues

- Use GitHub Issues
- Include steps to reproduce
- Include expected vs actual behavior
- Include environment details (OS, Node version, browser)

## Pull Requests

- Keep PRs focused on a single change
- Update documentation if needed
- Ensure no console errors or warnings
