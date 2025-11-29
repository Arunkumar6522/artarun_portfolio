# Portfolio Website Structure

## 📁 Project Organization

```
new framer portfolio/
├── index.html              # Home page (/)
├── pages/
│   ├── about.html          # About page (/about)
│   ├── blogs.html          # Blogs listing (/blogs)
│   ├── projects.html       # Projects page (/projects)
│   └── 404.html            # Error page (/404)
├── css/
│   ├── styles.css          # Main styles and CSS variables
│   └── fonts.css           # Font face declarations
└── js/
    ├── main.js             # Main React application & routing
    ├── importmap.js        # Module import mappings
    ├── relative-date.js    # Date formatting utilities
    ├── query-params.js     # URL parameter handling
    ├── process-env.js      # Environment configuration
    └── editor-bar.js       # Editor bar script (disabled)
```

## 📄 Page Files

### Home Page (`index.html`)
- **Route ID**: `augiA20Il`
- **Path**: `/`
- **Contains**: Hero, Projects, Services, Blog, About, Contact sections

### About Page (`pages/about.html`)
- **Route ID**: `o1ZMLh8zw`
- **Path**: `/about`
- **Contains**: About, Tech Stack, Experience, Process, Contact sections

### Blogs Page (`pages/blogs.html`)
- **Route ID**: `lueURcYDk`
- **Path**: `/blogs`
- **Contains**: Blog listing

### Projects Page (`pages/projects.html`)
- **Route ID**: `dZoiRDoY3`
- **Path**: `/projects`
- **Contains**: Projects showcase

### 404 Page (`pages/404.html`)
- **Route ID**: `qcDDX8i1m`
- **Path**: `/404`
- **Contains**: Error page

## 🔧 How It Works

1. Each HTML file has a `data-initial-route` attribute on the `#main` div
2. The `main.js` reads this attribute to determine which page to load
3. All pages share the same CSS and JavaScript files
4. CSS/JS paths are relative (pages use `../css/` and `../js/`)

## 🚀 Accessing Pages

- Home: `http://localhost:8001/` or `http://localhost:8001/index.html`
- About: `http://localhost:8001/pages/about.html`
- Blogs: `http://localhost:8001/pages/blogs.html`
- Projects: `http://localhost:8001/pages/projects.html`
- 404: `http://localhost:8001/pages/404.html`

## 📝 Notes

- All pages are self-contained HTML files
- They share common CSS and JavaScript resources
- The routing system automatically detects the initial route from the data attribute
- Dynamic routes (like `/blogs/:id` and `/projects/:id`) still work through the SPA routing
