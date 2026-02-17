# 🤝 Contributing to Athlyze

Thank you for your interest in contributing to Athlyze! This guide will help you get started.

## 🚀 Getting Started

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd Athlyze

# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Development Workflow

```bash
# Create a new branch
git checkout -b feature/your-feature-name

# Make your changes
# Test your changes

# Commit with clear messages
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/your-feature-name
```

## 📝 Code Standards

### TypeScript
- Always use TypeScript
- Define interfaces for all props
- Avoid `any` type
- Use strict type checking


### Styling
- Use Tailwind CSS utilities
- Follow mobile-first approach
- Use responsive breakpoints: `sm:` `lg:`
- Keep custom CSS minimal

```tsx
// ✅ Good
<div className="p-4 sm:p-6 lg:p-8 bg-white rounded-lg">

// ❌ Bad
<div style={{ padding: "20px", backgroundColor: "white" }}>
```

### File Naming
- PascalCase for components: `Dashboard.tsx`
- camelCase for utilities: `utils.ts`
- Descriptive names: `VideoAnalysisDetail.tsx`

## 🏗️ Project Structure

```
src/
├── components/        # React components
│   ├── ui/           # Reusable UI components
│   ├── Admin*.tsx    # Admin components
│   ├── Coach*.tsx    # Coach components
│   ├── PT*.tsx       # Physical therapist components
│   └── ...           # Other components
├── assets/           # Static assets
├── styles/           # Global styles
└── App.tsx           # Main app
```

## ✅ Commit Message Format

Follow conventional commits:

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting changes
refactor: code refactoring
test: adding tests
chore: maintenance tasks
```

Examples:
```
feat: add video upload functionality
fix: resolve dashboard loading issue
docs: update README with new features
style: apply responsive design to auth screen
```

## 🧪 Testing (Future)

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Check coverage
npm run test:coverage
```

## 🐛 Bug Reports

When reporting bugs, include:
1. Steps to reproduce
2. Expected behavior
3. Actual behavior
4. Screenshots (if applicable)
5. Browser/device information

## 💡 Feature Requests

When requesting features:
1. Describe the problem it solves
2. Provide use cases
3. Suggest implementation approach
4. Consider impact on existing features

## 📚 Documentation

- Update README for major features
- Add JSDoc comments for complex functions
- Update relevant docs in `/docs` folder
- Keep CONTRIBUTING.md current

## 🔍 Code Review

All PRs require:
- Clear description
- Passing CI checks (when set up)
- At least one approval
- No merge conflicts

## 🎨 Design Guidelines

- Follow existing design patterns
- Maintain consistent spacing
- Use existing color palette
- Ensure accessibility (WCAG 2.1)

## 📱 Responsive Design

Test on:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🚫 What to Avoid

- Don't commit `node_modules/`
- Don't commit `.env` files
- Don't commit `.DS_Store` files
- Don't use hardcoded credentials
- Don't disable ESLint rules without reason

## 📞 Getting Help

- Check existing issues
- Review documentation in `/docs`
- Ask questions in discussions
- Contact maintainers

## 🙏 Thank You!

Your contributions help make Athlyze better for everyone!
