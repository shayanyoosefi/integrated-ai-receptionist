# AI Receptionist Dashboard - Clover

A modern, clean, and intuitive dashboard UI for the AI Receptionist web application. Built with React, Tailwind CSS, and Framer Motion, this dashboard provides comprehensive interfaces for three distinct user roles: Customer, Restaurant Owner, and Admin.

## 🌟 Features

### 👤 Customer Dashboard
- **Orders** - View current and past orders with real-time status tracking
- **Analytics** - Visualize ordering habits, spending patterns, and favorite restaurants
- **Personal Info** - Manage profile details, addresses, and payment methods
- **Restaurant Menu** - Browse menus with dynamic cart functionality
- **Explore** - Discover restaurants with advanced search and filtering
- **Favorite Restaurants** - Quick access to most-loved dining spots
- **Contact Agent** - AI-powered chat and voice support

### 🍴 Restaurant Owner Dashboard
- **Restaurant Menu** - Full CRUD operations for menu items with image upload
- **Inventory** - Real-time stock tracking with low-stock alerts
- **Analytics** - Revenue trends, top-selling items, and customer insights
- **Combos** - Create and manage special meal deals and promotions
- **Agent Settings** - Configure AI receptionist behavior and voice preferences
- **Customers** - View customer data and send targeted promotions

### ⚡ Admin Dashboard
- **Restaurants** - Manage all restaurants with approval workflow
- **Customers** - Oversee all customer accounts with access controls
- **Feedbacks** - Review and analyze feedback with sentiment tagging

## 🎨 Design Philosophy

The dashboard follows the Clover ecosystem style with:
- Clean white backgrounds
- Soft green accents (#16a34a)
- Rounded cards with subtle shadows
- Smooth transitions and animations
- Responsive layouts for all screen sizes
- Professional and polished aesthetic

Inspired by modern SaaS platforms like [oos-inc.com](https://oos-inc.com/), the design prioritizes usability, clarity, and visual appeal.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
AI_Voice_for_Clover/
├── src/
│   ├── components/           # Reusable components
│   │   ├── Layout.jsx       # Main layout wrapper
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   └── Header.jsx       # Top header bar
│   ├── pages/               # Dashboard pages
│   │   ├── customer/        # Customer role pages
│   │   │   ├── Orders.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── RestaurantMenu.jsx
│   │   │   ├── Explore.jsx
│   │   │   ├── FavoriteRestaurants.jsx
│   │   │   └── ContactAgent.jsx
│   │   ├── owner/           # Restaurant owner pages
│   │   │   ├── Menu.jsx
│   │   │   ├── Inventory.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Combos.jsx
│   │   │   ├── AgentSettings.jsx
│   │   │   └── Customers.jsx
│   │   └── admin/           # Admin pages
│   │       ├── Restaurants.jsx
│   │       ├── Customers.jsx
│   │       └── Feedbacks.jsx
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🛠 Tech Stack

- **React 18** - UI framework
- **React Router 6** - Client-side routing
- **Tailwind CSS 3** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons
- **Vite** - Fast build tool

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Collapsible sidebar for mobile devices
- Touch-friendly interactions

### Animations
- Page transitions with Framer Motion
- Hover effects on interactive elements
- Smooth loading states
- Staggered list animations

### UI Components
- Reusable card components
- Badge system for status indicators
- Modal dialogs with backdrop
- Data tables with sorting
- Interactive charts and graphs
- Form inputs with validation styles

### State Management
- Local state with React hooks
- Role-based view switching
- Dynamic data filtering
- Real-time updates simulation

## 🎨 Customization

### Colors
Modify the Clover green color scheme in `tailwind.config.js`:
```javascript
colors: {
  clover: {
    50: '#f0fdf4',
    // ... other shades
    600: '#16a34a',  // Primary brand color
  }
}
```

### Fonts
Change the font family in `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
}
```

## 📊 Mock Data

The dashboard currently uses mock data for demonstration. In production:
- Replace mock data with API calls
- Implement proper authentication
- Add real-time data updates
- Connect to backend services

## 🔐 User Roles

Switch between roles using the dropdown in the sidebar:
- **Customer** - Default view with ordering features
- **Restaurant Owner** - Business management tools
- **Admin** - Platform-wide administration

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Development Notes

### Adding New Pages
1. Create component in appropriate `pages/` subdirectory
2. Add route in `App.jsx`
3. Add navigation item in `Sidebar.jsx`

### Styling Guidelines
- Use Tailwind utility classes
- Follow existing component patterns
- Maintain consistent spacing (4, 6, 8 scale)
- Use provided badge and button classes

### Animation Best Practices
- Keep animations subtle (200-300ms)
- Use stagger delays for lists (50-100ms)
- Apply hover states to interactive elements
- Test on slower devices

## 🤝 Contributing

This is a template dashboard. Feel free to:
- Customize for your needs
- Add new features
- Improve existing components
- Optimize performance

## 📄 License

This project is open source and available for use in your applications.

## 🙏 Acknowledgments

- Design inspiration from [OOS Inc](https://oos-inc.com/)
- Icons by [Lucide](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

## 📧 Contact

For questions or feedback about this dashboard template, please reach out to your development team.

---

Built with ❤️ for the Clover AI Receptionist platform

