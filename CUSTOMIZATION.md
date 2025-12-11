# 🎨 Customization Guide

This guide will help you customize the portfolio to match your personal brand and content.

## 📝 Quick Customization Checklist

- [ ] Update personal information in Hero section
- [ ] Add your projects to the Projects section
- [ ] Update skills and bio in About section
- [ ] Update contact information and social links
- [ ] Customize colors to match your brand
- [ ] Update metadata and SEO information
- [ ] Replace placeholder links with real URLs

## 1. Personal Information

### Hero Section (`components/Hero3D.tsx`)

**Lines 67-83**: Update your name and tagline

```tsx
<span className="text-gradient glow-effect">
  Harshrajsinh Gohil  // ← Change this to your name
</span>

<motion.p>
  Next-Gen 3D Developer | Creative Technologist  // ← Change to your title
</motion.p>

<motion.p>
  Crafting immersive digital experiences...  // ← Change to your description
</motion.p>
```

### Page Metadata (`app/layout.tsx`)

**Lines 5-12**: Update SEO metadata

```tsx
export const metadata: Metadata = {
  title: 'Your Name | Your Title',
  description: 'Your portfolio description...',
  keywords: ['Your', 'Keywords'],
  authors: [{ name: 'Your Name' }],
}
```

## 2. Projects Section

### Adding/Editing Projects (`components/Projects.tsx`)

**Lines 6-71**: Modify the projects array

```tsx
const projects = [
  {
    title: 'Your Project Name',
    description: 'Detailed project description (2-3 sentences)',
    tech: ['Technology', 'Stack', 'Used'],
    image: '🎨',  // Emoji or path to image
    github: 'https://github.com/yourusername/repo',
    demo: 'https://yourproject.com',
    color: 'from-purple-500 to-pink-500'  // Tailwind gradient colors
  },
  // Add more projects...
]
```

**Available gradient colors:**
- `from-purple-500 to-pink-500`
- `from-blue-500 to-cyan-500`
- `from-green-500 to-teal-500`
- `from-orange-500 to-red-500`
- `from-indigo-500 to-purple-500`
- `from-yellow-500 to-orange-500`

**Using real images instead of emojis:**
1. Add images to `/public/projects/` folder
2. Update image property: `image: '/projects/your-image.jpg'`
3. Modify the component to use `<Image>` tag instead of emoji

## 3. About Section

### Update Biography (`components/About.tsx`)

**Lines 44-64**: Edit your personal story

```tsx
<p>
  Write your professional journey here...
</p>
```

### Update Skills (`components/About.tsx`)

**Lines 6-15**: Modify skills array

```tsx
const skills = [
  { name: 'Your Skill', level: 95 },  // level: 0-100
  { name: 'Another Skill', level: 85 },
  // Add more skills...
]
```

### Update Specialties (`components/About.tsx`)

**Lines 17-40**: Customize your specialties

```tsx
const specialties = [
  {
    icon: <FaCube className="text-4xl" />,  // Choose from react-icons
    title: 'Your Specialty',
    description: 'Description of what you do'
  },
  // Add more specialties...
]
```

## 4. Contact Section

### Update Email (`components/Contact.tsx`)

**Line 56**: Change email address

```tsx
<p className="text-white">your.email@example.com</p>
```

### Update Social Links (`components/Contact.tsx`)

**Lines 6-11**: Modify social media links

```tsx
const socialLinks = [
  { 
    icon: <FaGithub className="text-2xl" />, 
    label: 'GitHub', 
    url: 'https://github.com/yourusername'  // ← Update URL
  },
  // Update other links...
]
```

**Available social icons:**
- `FaGithub` - GitHub
- `FaLinkedin` - LinkedIn
- `FaTwitter` - Twitter / X
- `FaDiscord` - Discord
- `FaInstagram` - Instagram
- `FaDribbble` - Dribbble
- `FaBehance` - Behance
- `FaYoutube` - YouTube

## 5. Color Customization

### Primary and Secondary Colors (`tailwind.config.ts`)

**Lines 10-22**: Update color scheme

```typescript
colors: {
  primary: {
    DEFAULT: '#6366f1',  // Main primary color
    dark: '#4f46e5',     // Darker shade
    light: '#818cf8',    // Lighter shade
  },
  secondary: {
    DEFAULT: '#ec4899',  // Main secondary color
    dark: '#db2777',     // Darker shade
    light: '#f472b6',    // Lighter shade
  },
}
```

**Color suggestions:**
- **Blue theme**: `#3b82f6` (primary), `#06b6d4` (secondary)
- **Green theme**: `#10b981` (primary), `#14b8a6` (secondary)
- **Purple theme**: `#8b5cf6` (primary), `#a855f7` (secondary)
- **Orange theme**: `#f97316` (primary), `#ef4444` (secondary)

## 6. 3D Elements Customization

### Sphere Configuration (`components/Hero3D.tsx`)

**Lines 19-29**: Customize 3D sphere

```tsx
<Sphere args={[1, 100, 100]} scale={2.5}>  // scale: size of sphere
  <MeshDistortMaterial
    color="#6366f1"      // Main color
    distort={0.4}        // Distortion amount (0-1)
    speed={2}            // Animation speed
    roughness={0.2}      // Surface roughness (0-1)
    metalness={0.8}      // Metallic appearance (0-1)
  />
</Sphere>
```

### Particle Field (`components/Hero3D.tsx`)

**Lines 34-35**: Adjust particle system

```tsx
const particlesCount = 1000  // Number of particles (more = slower)
```

**Line 51**: Change particle appearance

```tsx
<pointsMaterial 
  size={0.02}              // Particle size
  color="#ec4899"          // Particle color
  transparent 
  opacity={0.6}            // Transparency (0-1)
/>
```

## 7. Animation Timings

### Framer Motion Delays (`components/Hero3D.tsx`)

**Lines 65-99**: Adjust animation timing

```tsx
transition={{ delay: 0.2, duration: 0.8 }}  // Adjust delay and duration
```

## 8. Navigation

### Menu Items (`components/Navigation.tsx`)

**Line 30**: Customize navigation menu

```tsx
{['Home', 'Projects', 'About', 'Contact'].map((item) => (
  // Add or remove menu items
))}
```

## 9. Footer

### Footer Text (`components/Footer.tsx`)

**Lines 10-20**: Update copyright and footer message

```tsx
<p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
```

## 🎯 Testing Your Changes

After making changes:

1. **Save all files**
2. **Check the browser** - Changes should auto-refresh
3. **Test on mobile** - Use browser dev tools (F12 → Toggle Device Toolbar)
4. **Check all sections** - Scroll through the entire page
5. **Test interactions** - Click buttons, hover over cards, try the contact form

## 🚀 Going Live

Once you've customized everything:

1. **Update README.md** with your information
2. **Test thoroughly** on different devices
3. **Deploy to Vercel** or your preferred platform
4. **Share your portfolio!**

## 💡 Pro Tips

- **Keep descriptions concise** - 2-3 sentences max
- **Use high-quality project images** - Compress them for web
- **Maintain consistency** - Use similar writing style throughout
- **Update regularly** - Add new projects as you complete them
- **Test performance** - Use Lighthouse in Chrome DevTools
- **Optimize images** - Use WebP format when possible

## 🆘 Need Help?

If you encounter issues:

1. Check the browser console for errors (F12)
2. Verify all file paths are correct
3. Ensure all imports are updated
4. Check that IDs match between navigation and sections
5. Refer to the main README.md for troubleshooting

---

Happy customizing! 🎉
