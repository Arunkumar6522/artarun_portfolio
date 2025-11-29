# Arun's Designer Portfolio

A professional portfolio website for Arun, a creative designer showcasing design projects and creative work.

## Project Structure

```
new framer portfolio/
├── index.html          # Main HTML file
├── css/
│   ├── main.css        # Main styles (extracted from inline CSS)
│   ├── fonts.css       # Font definitions (extracted from inline CSS)
│   ├── styles.css      # Additional styles (if any)
│   └── fonts.css       # Font styles
├── js/
│   ├── main.js         # Main application JavaScript
│   ├── relative-date.js # Relative date formatting
│   ├── query-params.js # Query parameter handling
│   ├── process-env.js  # Environment configuration
│   └── editor-bar.js   # Editor bar functionality
├── images/             # Image assets folder
└── pages/              # Additional HTML pages
    ├── about.html
    ├── blogs.html
    ├── projects.html
    └── 404.html
```

## SEO Optimizations

The site has been optimized with comprehensive SEO for Arun's designer portfolio:

### Meta Tags
- **Title**: "Arun - Designer Portfolio | Creative Design Professional"
- **Description**: Optimized description highlighting design expertise
- **Keywords**: Designer, design portfolio, creative designer, UI/UX designer
- **Author**: Arun
- **Robots**: Index, follow

### Open Graph Tags
- Complete Open Graph metadata for social media sharing
- Optimized image dimensions (1200x630)
- Proper site name and locale settings

### Twitter Cards
- Summary large image card
- Twitter-specific metadata
- Creator attribution

### Structured Data (JSON-LD)
- Person schema markup
- Occupation details
- Social media profiles
- Skills and expertise

### Additional SEO Features
- Canonical URL
- Theme color
- Apple touch icon
- Mobile viewport optimization

## Running the Site

1. Start a local server:
   ```bash
   python3 -m http.server 8001
   ```

2. Open in browser:
   ```
   http://localhost:8001
   ```

## Notes

- This is a Framer-generated website
- Some inline styles and scripts remain for Framer functionality
- External CSS and JS files have been extracted where possible
- Images are referenced from Framer CDN (can be moved to local images/ folder)

## Customization

To customize the portfolio:
1. Update SEO meta tags in `index.html` (lines 6596-6668)
2. Modify CSS in `css/main.css` and `css/fonts.css`
3. Update structured data JSON-LD for your specific details
4. Replace social media URLs in structured data

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive
- Dark mode support

