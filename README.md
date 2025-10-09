# DevopsGroup1ProjectFrontend


## How to run app
# Navigate frontend (cd frontend)
# Prompt npm install
# Prompt npm run dev
# Read and follow instructions in Terminal


# src/                        # Root source folder containing all application code and assets.

# ├─ layout/                  # Components that define the app’s overall structure and persistent UI elements.
# │   ├─ Layout.tsx           # Main layout wrapper; wraps pages with Navbar, Footer, and possibly global styling.
# │   ├─ Navbar.tsx           # Navigation bar component; handles links, menus, and site navigation.
# │   └─ Footer.tsx           # Footer component; usually static content like copyright, links, and contact info.

# ├─ sections/                # Page-specific sections/components, usually one per section of a page.
# │   ├─ Hero.tsx             # Hero section at the top of the page; often contains headline, CTA buttons, and main visual.
# │   ├─ Features.tsx         # Features section; highlights product/service features with text/images/icons.
# │   └─ Contact.tsx          # Contact section; usually includes a form, contact info, or social links.

# ├─ hooks/                   # Custom React hooks for reusable logic across components (e.g., useScroll, useFetch).

# ├─ assets/                  # Static files like images, icons, fonts, and other media.

# ├─ styles/                  # Global CSS/SCSS files or CSS modules for consistent styling across the app.

# ├─ App.tsx                  # Root React component; sets up routes, layout wrapper, and top-level providers.

# ├─ main.tsx                 # Entry point of the React app; renders <App /> into the DOM and sets up global providers (e.g., context, router).

# └─ index.css                # Global CSS file; resets, base styles, and global typography/colors.


