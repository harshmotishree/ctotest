# 🌟 Next-Gen 3D Portfolio - Harshrajsinh Gohil

A modern, interactive 3D portfolio landing page showcasing professional work as a next-gen 3D developer. Built with cutting-edge web technologies including Next.js, Three.js, and React Three Fiber.

![Portfolio Preview](https://img.shields.io/badge/Next.js-14.0-black?style=for-the-badge&logo=next.js)
![Three.js](https://img.shields.io/badge/Three.js-0.160-blue?style=for-the-badge&logo=three.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🎨 Immersive 3D Hero Section**: Interactive 3D sphere with particle effects and smooth animations
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **⚡ Performance Optimized**: Lazy loading, LOD management, and efficient rendering
- **🌙 Dark Mode**: Modern dark theme optimized for 3D visual impact
- **🎯 Smooth Navigation**: Intuitive scroll-based navigation with smooth transitions
- **💼 Project Showcase**: Beautiful cards displaying featured 3D projects
- **📊 Skills Visualization**: Interactive skill bars with animated progress
- **📬 Contact Form**: Functional contact section with social media links
- **🎭 Animations**: Framer Motion powered smooth animations throughout

## 🚀 Tech Stack

### Core Technologies
- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[React 18](https://react.dev/)** - UI library

### 3D Graphics
- **[Three.js](https://threejs.org/)** - 3D graphics library
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber)** - React renderer for Three.js
- **[React Three Drei](https://github.com/pmndrs/drei)** - Useful helpers for R3F

### Styling & Animation
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[React Icons](https://react-icons.github.io/react-icons/)** - Icon library

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd harshrajsinh-3d-portfolio
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and Tailwind directives
├── components/
│   ├── Navigation.tsx      # Navigation bar with smooth scroll
│   ├── Hero3D.tsx          # 3D hero section with interactive elements
│   ├── Projects.tsx        # Featured projects showcase
│   ├── About.tsx           # About section with skills
│   ├── Contact.tsx         # Contact form and social links
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🎨 Customization Guide

### Updating Personal Information

#### 1. Hero Section (`components/Hero3D.tsx`)
```tsx
// Update name and title
<span className="text-gradient glow-effect">
  Your Name Here
</span>

// Update tagline
<motion.p>
  Your Professional Title | Your Specialty
</motion.p>
```

#### 2. Projects (`components/Projects.tsx`)
```tsx
const projects = [
  {
    title: 'Your Project Title',
    description: 'Your project description',
    tech: ['Tech1', 'Tech2', 'Tech3'],
    image: '🎨', // Emoji or image path
    github: 'https://github.com/yourrepo',
    demo: 'https://yourproject.com',
    color: 'from-purple-500 to-pink-500'
  },
  // Add more projects...
]
```

#### 3. About Section (`components/About.tsx`)
```tsx
// Update skills
const skills = [
  { name: 'Your Skill', level: 95 },
  // Add more skills...
]

// Update bio text
<p>
  Your personal bio and journey...
</p>
```

#### 4. Contact Information (`components/Contact.tsx`)
```tsx
// Update social links
const socialLinks = [
  { icon: <FaGithub />, label: 'GitHub', url: 'https://github.com/yourusername' },
  // Update other links...
]

// Update email
<p className="text-white">your.email@example.com</p>
```

### Customizing Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: '#6366f1', // Change primary color
    dark: '#4f46e5',
    light: '#818cf8',
  },
  secondary: {
    DEFAULT: '#ec4899', // Change secondary color
    dark: '#db2777',
    light: '#f472b6',
  },
}
```

### Modifying 3D Elements

In `components/Hero3D.tsx`:
```tsx
// Adjust sphere size
<Sphere args={[1, 100, 100]} scale={2.5}>

// Change colors
<MeshDistortMaterial
  color="#6366f1" // Change color
  distort={0.4}   // Adjust distortion
  speed={2}       // Animation speed
/>

// Modify particles
const particlesCount = 1000 // Change particle count
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Deploy with one click

### Deploy to Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🎯 Performance Optimization

This portfolio includes several performance optimizations:

- **Lazy Loading**: 3D components load on-demand
- **Suspense Boundaries**: Fallback UI during loading
- **Optimized Rendering**: Efficient Three.js rendering loop
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Static Generation**: Pre-rendered pages where possible

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note**: WebGL support required for 3D features

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Harshrajsinh Gohil**
- Portfolio: [Your Portfolio URL]
- GitHub: [@harshrajsinh](https://github.com/harshrajsinh)
- LinkedIn: [harshrajsinh](https://linkedin.com/in/harshrajsinh)

## 🌟 Show Your Support

Give a ⭐️ if you like this project!

## 📝 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

---

Made with ❤️ using Next.js and Three.js
