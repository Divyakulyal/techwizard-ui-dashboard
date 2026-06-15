# 🧙‍♂️ TechWizard UI

> A modern, responsive, and interactive UI Dashboard built with pure HTML, CSS, and JavaScript. Perfect for beginners learning frontend development and showcasing UI/UX skills on your resume.

![TechWizard UI Preview](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ✨ Features

### 🎨 UI Components
- **Buttons** — 8 variants (Primary, Secondary, Success, Danger, Warning, Info, Outline, Ghost) with 3 sizes
- **Cards** — Feature cards with hover effects and gradient icons
- **Forms** — Complete form with inputs, select, textarea, and custom checkboxes
- **Tables** — Responsive data table with progress bars, status badges, and pagination
- **Modals** — Clean modal dialogs with backdrop blur
- **Toasts** — Animated notification system (Success, Error, Warning, Info)

### 📊 Interactive Charts
- **Bar Chart** — Project activity visualization with smooth animations
- **Doughnut Chart** — Tech stack usage breakdown
- Both charts built with **vanilla Canvas API** (no external libraries!)

### 🌙 Theme System
- **Dark/Light mode** toggle with localStorage persistence
- CSS custom properties for easy theming
- Smooth transitions between themes

### 📱 Fully Responsive
- Mobile-first design approach
- Collapsible sidebar for mobile devices
- Adaptive grid layouts
- Touch-friendly interface

### ⚡ Interactive Features
- Smooth scroll navigation
- Scroll-triggered animations
- Progress bar animations
- Keyboard shortcuts (Ctrl+K for search, Escape to close)
- Form validation simulation
- Loading states

---

## 🚀 Live Demo

Open `index.html` in your browser to see the dashboard in action.

---

## 📁 Project Structure

```
techwizard-ui/
├── index.html          # Main HTML file
├── css/
│   ├── style.css       # Main stylesheet (layout, sidebar, cards, tables, etc.)
│   └── components.css  # Reusable UI components (buttons, badges, alerts, etc.)
├── js/
│   ├── main.js         # Core functionality (sidebar, theme, modals, toasts)
│   └── charts.js       # Canvas-based chart rendering
├── assets/             # Images and other assets (optional)
└── README.md           # This file
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure and accessibility |
| **CSS3** | Custom properties, Grid, Flexbox, Animations |
| **JavaScript (ES6+)** | DOM manipulation, Intersection Observer, Canvas API |
| **Font Awesome** | Icons (loaded via CDN) |
| **Google Fonts** | Inter font family (loaded via CDN) |

**No frameworks. No build tools. No dependencies.** Just clean, vanilla code perfect for learning.

---

## 🎯 What You'll Learn

This project demonstrates knowledge of:

- ✅ **CSS Grid & Flexbox** layouts
- ✅ **CSS Custom Properties** (variables) for theming
- ✅ **Responsive Design** with media queries
- ✅ **DOM Manipulation** with vanilla JS
- ✅ **Event Handling** (click, input, keyboard, scroll)
- ✅ **LocalStorage API** for theme persistence
- ✅ **Canvas API** for custom charts
- ✅ **Intersection Observer API** for scroll animations
- ✅ **CSS Animations & Transitions**
- ✅ **Mobile-first** responsive approach
- ✅ **Accessibility** best practices
- ✅ **Clean code** organization and structure

---

## 🚀 Getting Started

### Option 1: Direct Download
1. Download or clone this repository
2. Open `index.html` in your browser
3. That's it! No server needed.

### Option 2: Using VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Right-click on `index.html` → **Open with Live Server**
3. The page will auto-reload on file changes

---

## 📝 Customization Guide

### Changing Colors
Edit the `:root` variables in `css/style.css`:

```css
:root {
    --primary: #6366f1;        /* Main brand color */
    --success: #10b981;        /* Success state */
    --danger: #ef4444;         /* Error state */
    --warning: #f59e0b;        /* Warning state */
    --info: #3b82f6;           /* Info state */
}
```

### Adding New Components
1. Add HTML markup in `index.html`
2. Add styles in `css/components.css`
3. Add interactivity in `js/main.js`

### Adding New Chart Data
Edit the data arrays in `js/charts.js`:

```javascript
const activityData = [45, 62, 38, 75, 52, 88, 65, 42, 70, 55, 48, 80];
const techData = [35, 25, 20, 12, 8];
```

---

## 📸 Screenshots

| Desktop Dashboard | Mobile View |
|-------------------|-------------|
| Full sidebar + stats cards + charts | Collapsible sidebar + stacked layout |

---

## 🔮 Future Enhancements

Ideas to expand this project:

- [ ] Add more chart types (Line, Area, Radar)
- [ ] Implement drag-and-drop for dashboard widgets
- [ ] Add a Kanban board component
- [ ] Create a calendar component
- [ ] Add a file upload zone with preview
- [ ] Implement a chat/messaging UI
- [ ] Add a settings page with form validation
- [ ] Create a login/register page
- [ ] Add a dark mode schedule (auto-switch based on time)

---

## 🤝 Contributing

This is a beginner-friendly project! Feel free to:
- Fork the repository
- Add new components or features
- Improve existing code
- Submit a pull request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Divya Kulyal**
- GitHub: [@divyakulyal](https://github.com/yourusername)
- LinkedIn: [Divya Kulyal](https://linkedin.com/in/yourprofile)

---

> 💡 **Pro Tip:** This project is designed to be a solid foundation for your portfolio. Customize it with your own branding, add real data, and deploy it to GitHub Pages for a live demo link on your resume!

---

## 🌟 Star this repo if you found it helpful!

Built with ❤️ for aspiring frontend developers.
