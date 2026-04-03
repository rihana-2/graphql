# GraphQL Zero Dashboard

A responsive dashboard built with React, GraphQL, and Tailwind CSS that showcases user and post management with advanced search and pagination features.

## 🚀 Features

- **Landing Page**: Beautiful landing page with feature showcase
- **Dashboard Layout**: Modern sidebar navigation with collapsible menu
- **User Management**: Browse, search, and view detailed user profiles
- **Post Management**: View posts with comments and user relationships
- **Advanced Search**: Real-time search across users and posts
- **Pagination**: Efficient pagination for large datasets
- **Loading States**: Smooth loading animations and empty states
- **Responsive Design**: Mobile-friendly responsive layout

## 🛠️ Technology Stack

- **React 18** - UI framework
- **GraphQL & Apollo Client** - Data fetching and state management
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **Vite** - Build tool and development server

## 📁 Project Structure

```
graphql-zero-dashboard/
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx      # Landing page component
│   │   ├── DashboardLayout.jsx  # Dashboard layout wrapper
│   │   ├── Sidebar.jsx          # Navigation sidebar
│   │   ├── Header.jsx           # Dashboard header with search
│   │   ├── DashboardOverview.jsx # Dashboard statistics
│   │   ├── UsersList.jsx        # Users management page
│   │   └── PostsList.jsx        # Posts management page
│   ├── graphql/
│   │   └── queries.js           # GraphQL queries
│   ├── apollo.js                # Apollo client configuration
│   ├── App.jsx                  # Main app component with routing
│   ├── index.css                # Global styles with Tailwind
│   └── main.jsx                 # App entry point
├── public/
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd graphql-zero-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📱 Usage

### Landing Page
- View the project overview and features
- Click "Go to Dashboard" to access the main application

### Dashboard Navigation
- Use the sidebar to navigate between different sections
- Search functionality works across all sections
- Responsive sidebar that collapses on smaller screens

### Features
- **Dashboard Overview**: View statistics and recent activity
- **Users**: Browse and search user profiles with detailed information
- **Posts**: View posts with comments and user relationships
- **Search**: Real-time search with instant results
- **Pagination**: Navigate through large datasets efficiently

## 🔧 Configuration

### GraphQL API
The application uses the GraphQL Zero API endpoint:
```
https://graphqlzero.almarsi.me/api
```

### Tailwind CSS
Custom components and utilities are defined in `src/index.css`:
- `.sidebar-item` - Navigation item styling
- `.card` - Card component styling
- `.btn-primary` - Primary button styling
- `.btn-secondary` - Secondary button styling

## 📊 GraphQL Queries

The application uses several GraphQL queries:

- `GET_USERS` - Fetch users with pagination
- `GET_POSTS` - Fetch posts with comments and user data
- `SEARCH_USERS` - Search users by query
- `SEARCH_POSTS` - Search posts by query

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with consistent spacing
- **Responsive Layout**: Adapts seamlessly to different screen sizes
- **Loading States**: Smooth animations and skeleton loaders
- **Empty States**: User-friendly messages when no data is available
- **Hover Effects**: Interactive elements with smooth transitions
- **Color Scheme**: Consistent color palette using Tailwind classes

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- GraphQL Zero API for providing the backend data
- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for the beautiful icon set
