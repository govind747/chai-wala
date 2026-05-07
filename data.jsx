/app/design_guidelines.json

{
  "theme": "light",
  "archetype": "1 (Organic & Earthy)",
  "brand": "Chai Wala",
  "colors": {
    "primary": "#1A3626",
    "primary_foreground": "#FFFFFF",
    "secondary": "#C25934",
    "secondary_foreground": "#FFFFFF",
    "accent": "#8BA888",
    "accent_foreground": "#1C1917",
    "background": "#F5F2EA",
    "surface": "#FCFAF5",
    "text_main": "#1C1917",
    "text_muted": "#57534E",
    "border": "#E5E0D8",
    "category_pills": [
      "#E87A5D",
      "#D99C3B",
      "#4A6B7C",
      "#8BA888"
    ]
  },
  "typography": {
    "heading_font": "Cormorant Garamond",
    "body_font": "Manrope",
    "heading_classes": {
      "h1": "text-5xl sm:text-6xl lg:text-7xl font-serif tracking-tighter text-[#1A3626] leading-none",
      "h2": "text-4xl sm:text-5xl font-serif tracking-tight text-[#1C1917] leading-tight",
      "h3": "text-2xl sm:text-3xl font-serif tracking-tight text-[#1C1917] leading-snug",
      "overline": "uppercase text-xs tracking-[0.2em] font-sans text-[#C25934] font-bold"
    },
    "body_classes": "text-base text-[#57534E] leading-relaxed font-sans"
  },
  "layout_and_spacing": {
    "container": "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    "section_spacing": "py-24 sm:py-32",
    "grid_strategy": "Use Mode A 'Tetris Grid' for Home/Marketing (asymmetrical). Use Mode B 'Control Room' for Dashboard. E-commerce grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8",
    "border_radius": "Rounded elements map to organic feel: rounded-2xl for images/cards, rounded-full for pills/CTAs."
  },
  "component_rules": {
    "buttons": "Rounded-full for main CTAs. Primary uses #1A3626 bg, Secondary uses #C25934 bg. Hover states must shift opacity or slight scale, ensuring text contrast.",
    "cards": "Surface #FCFAF5, 1px subtle border #E5E0D8, no heavy drop shadows. Inner padding p-6 to p-8.",
    "navigation": "Sticky top-0 z-50. Glassmorphism: backdrop-blur-xl bg-[#F5F2EA]/80. Must contain INR/USD switcher, User Avatar/Login, Cart icon.",
    "product_card": "Minimalist. Image container (aspect-[4/5] or square) with overflow-hidden and hover:scale-105 on image. Floating '01', '02' label on top left. Content below: Sans-serif title, bold price.",
    "marquee": "Use react-fast-marquee. 'Eco-respect' editorial ribbon. Pale sage bg (#8BA888/20), text dark olive (#1A3626), massive gaps (gap-32), serif font, slow smooth drift.",
    "shadcn_customization": "Use Shadcn for forms, auth, dashboard, and checkout. Override default borders to match #E5E0D8 and radii to rounded-xl or rounded-full where appropriate. Use flat, warm styling over standard Vercel look."
  },
  "interaction_and_motion": {
    "hover": "Images scale up slightly (scale-105) inside containers. Buttons hover:opacity-90.",
    "page_transitions": "Framer motion staggered entrances for product grids.",
    "accessibility": "Ensure 4.5:1 contrast. Use focus:ring-2 focus:ring-[#C25934]. Disable motion if prefers-reduced-motion."
  },
  "testing": {
    "data_testid_rules": "All interactive elements MUST include data-testid. Examples: data-testid='add-to-cart-button', data-testid='currency-switcher', data-testid='login-submit'."
  },
  "pages": {
    "Home": "Hero with oversized serif typography, Signature Menu bento grid, No Hassle section, Eco-Respect marquee, Signature Products.",
    "Shop": "20 products/page pagination. Category pills (All, Green, Black, Masala, Herbal, Oolong, White) functioning as filters. Sort by price/name.",
    "ProductDetail": "High-res gallery, rich description, Add to Cart, Like button, Comments section with comment likes.",
    "AboutUs": "5 components (Story, Mission, Sourcing, Team, Sustainability) assembled in one page. Use text-imagery overlapping.",
    "ContactUs": "Elegant form, location details.",
    "Auth": "Login, Register, Forgot Password. Include Google OAuth button.",
    "Checkout": "Cart drawer/page, Checkout flow, Payment receipt. Integrate mocked UPI and Razorpay options.",
    "UserDashboard": "Sidebar navigation. Profile settings, Order History, Transaction History, Cancel/Return flow, Support Tickets."
  },
  "media_urls": {
    "hero_background": "https://images.unsplash.com/photo-1566109974939-9fa72c000c89?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHx0ZWElMjBlc3RhdGUlMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzc3OTA3NTY4fDA&ixlib=rb-4.1.0&q=85",
    "about_sourcing": "https://images.unsplash.com/photo-1771149149639-2e4c4500c22f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHx0ZWElMjBlc3RhdGUlMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzc3OTA3NTY4fDA&ixlib=rb-4.1.0&q=85",
    "product_images": [
      "https://images.unsplash.com/photo-1769893854321-7b0951695080?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHw0fHx0ZWElMjBwYWNrYWdpbmclMjBtaW5pbWFsfGVufDB8fHx8MTc3NzkwNzU2OHww&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1628702774354-f09e4a167a8e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxtYXNhbGElMjBjaGFpJTIwY3VwfGVufDB8fHx8MTc3NzkwNzU2OHww&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1762708156343-26472227daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjh8MHwxfHNlYXJjaHwzfHxwcmVtaXVtJTIwdGVhJTIwbGVhdmVzJTIwZmxhdGxheXxlbnwwfHx8fDE3Nzc5MDc1NTl8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1572232189109-8462e31c1202?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwzfHx0ZWElMjBwYWNrYWdpbmclMjBtaW5pbWFsfGVufDB8fHx8MTc3NzkwNzU2OHww&ixlib=rb-4.1.0&q=85"
    ]
  },
  "technical_requirements": {
    "database": "Create a database schema file (e.g., schema.sql) with all SQL queries for Supabase migration.",
    "testing": "Create project.md detailing all files created and how to test.",
    "mock_data": "Generate 20 product mock data items in a dedicated file so shop pagination and filters can be tested.",
    "env": "Create .env.example file with all necessary keys (Google OAuth, Razorpay, Supabase if applicable)."
  }
}

=---------------------------------------------------------------------
/app/backend/server.py

from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

--------------------------------------------------------------------------------
/app/backend/.env

MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"

=========================================================================

/app/frontend/.env

REACT_APP_BACKEND_URL=https://chai-wala-ecom.preview.emergentagent.com
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false


=========================================================================
/app/frontend/package.json

{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@hookform/resolvers": "^5.0.1",
    "@radix-ui/react-accordion": "^1.2.8",
    "@radix-ui/react-alert-dialog": "^1.1.11",
    "@radix-ui/react-aspect-ratio": "^1.1.4",
    "@radix-ui/react-avatar": "^1.1.7",
    "@radix-ui/react-checkbox": "^1.2.3",
    "@radix-ui/react-collapsible": "^1.1.8",
    "@radix-ui/react-context-menu": "^2.2.12",
    "@radix-ui/react-dialog": "^1.1.11",
    "@radix-ui/react-dropdown-menu": "^2.1.12",
    "@radix-ui/react-hover-card": "^1.1.11",
    "@radix-ui/react-label": "^2.1.4",
    "@radix-ui/react-menubar": "^1.1.12",
    "@radix-ui/react-navigation-menu": "^1.2.10",
    "@radix-ui/react-popover": "^1.1.11",
    "@radix-ui/react-progress": "^1.1.4",
    "@radix-ui/react-radio-group": "^1.3.4",
    "@radix-ui/react-scroll-area": "^1.2.6",
    "@radix-ui/react-select": "^2.2.2",
    "@radix-ui/react-separator": "^1.1.4",
    "@radix-ui/react-slider": "^1.3.2",
    "@radix-ui/react-slot": "^1.2.0",
    "@radix-ui/react-switch": "^1.2.2",
    "@radix-ui/react-tabs": "^1.1.9",
    "@radix-ui/react-toast": "^1.2.11",
    "@radix-ui/react-toggle": "^1.1.6",
    "@radix-ui/react-toggle-group": "^1.1.7",
    "@radix-ui/react-tooltip": "^1.2.4",
    "axios": "^1.8.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "cra-template": "1.2.0",
    "date-fns": "^4.1.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.507.0",
    "next-themes": "^0.4.6",
    "react": "^19.0.0",
    "react-day-picker": "8.10.1",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.56.2",
    "react-resizable-panels": "^3.0.1",
    "react-router-dom": "^7.5.1",
    "react-scripts": "5.0.1",
    "recharts": "^3.6.0",
    "sonner": "^2.0.3",
    "tailwind-merge": "^3.2.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^1.1.2",
    "zod": "^3.24.4"
  },
  "scripts": {
    "start": "craco start",
    "build": "craco build",
    "test": "craco test"
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "devDependencies": {
    "@babel/plugin-proposal-private-property-in-object": "^7.21.11",
    "@craco/craco": "^7.1.0",
    "@emergentbase/visual-edits": "https://assets.emergent.sh/npm/emergentbase-visual-edits-1.0.8.tgz",
    "@eslint/js": "9.23.0",
    "autoprefixer": "^10.4.20",
    "eslint": "9.23.0",
    "eslint-plugin-import": "2.31.0",
    "eslint-plugin-jsx-a11y": "6.10.2",
    "eslint-plugin-react": "7.37.4",
    "eslint-plugin-react-hooks": "5.2.0",
    "globals": "15.15.0",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17"
  },
  "packageManager": "yarn@1.22.22+sha512.a6b2f7906b721bba3d67d4aff083df04dad64c399707841b7acf00f6b133b7ac24255f2652fa22ae3534329dc6180534e98d17432037ff6fd140556e2bb3137e"
}

===============================================================================

/app/backend/requirements.txt


fastapi==0.110.1
uvicorn==0.25.0
boto3>=1.34.129
requests-oauthlib>=2.0.0
cryptography>=42.0.8
python-dotenv>=1.0.1
pymongo==4.5.0
pydantic>=2.6.4
email-validator>=2.2.0
pyjwt>=2.10.1
bcrypt==4.1.3
passlib>=1.7.4
tzdata>=2024.2
motor==3.3.1
pytest>=8.0.0
black>=24.1.1
isort>=5.13.2
flake8>=7.0.0
mypy>=1.8.0
python-jose>=3.3.0
requests>=2.31.0
pandas>=2.2.0
numpy>=1.26.0
python-multipart>=0.0.9
jq>=1.6.0
typer>=0.9.0
emergentintegrations==0.1.0


============================================================================
/app/frontend/src/App.js

import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div>
      <header className="App-header">
        <a
          className="App-link"
          href="https://emergent.sh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" />
        </a>
        <p className="mt-5">Building something incredible ~!</p>
      </header>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
========================================================================


/app/frontend/src/index.css


@tailwind base;
@tailwind components;
@tailwind utilities;

body {
    margin: 0;
    font-family:
        -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen",
        "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue",
        sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

code {
    font-family:
        source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace;
}

@layer base {
    :root {
        --background: 0 0% 100%;
        --foreground: 0 0% 3.9%;
        --card: 0 0% 100%;
        --card-foreground: 0 0% 3.9%;
        --popover: 0 0% 100%;
        --popover-foreground: 0 0% 3.9%;
        --primary: 0 0% 9%;
        --primary-foreground: 0 0% 98%;
        --secondary: 0 0% 96.1%;
        --secondary-foreground: 0 0% 9%;
        --muted: 0 0% 96.1%;
        --muted-foreground: 0 0% 45.1%;
        --accent: 0 0% 96.1%;
        --accent-foreground: 0 0% 9%;
        --destructive: 0 84.2% 60.2%;
        --destructive-foreground: 0 0% 98%;
        --border: 0 0% 89.8%;
        --input: 0 0% 89.8%;
        --ring: 0 0% 3.9%;
        --chart-1: 12 76% 61%;
        --chart-2: 173 58% 39%;
        --chart-3: 197 37% 24%;
        --chart-4: 43 74% 66%;
        --chart-5: 27 87% 67%;
        --radius: 0.5rem;
    }
    .dark {
        --background: 0 0% 3.9%;
        --foreground: 0 0% 98%;
        --card: 0 0% 3.9%;
        --card-foreground: 0 0% 98%;
        --popover: 0 0% 3.9%;
        --popover-foreground: 0 0% 98%;
        --primary: 0 0% 98%;
        --primary-foreground: 0 0% 9%;
        --secondary: 0 0% 14.9%;
        --secondary-foreground: 0 0% 98%;
        --muted: 0 0% 14.9%;
        --muted-foreground: 0 0% 63.9%;
        --accent: 0 0% 14.9%;
        --accent-foreground: 0 0% 98%;
        --destructive: 0 62.8% 30.6%;
        --destructive-foreground: 0 0% 98%;
        --border: 0 0% 14.9%;
        --input: 0 0% 14.9%;
        --ring: 0 0% 83.1%;
        --chart-1: 220 70% 50%;
        --chart-2: 160 60% 45%;
        --chart-3: 30 80% 55%;
        --chart-4: 280 65% 60%;
        --chart-5: 340 75% 55%;
    }
}

@layer base {
    * {
        @apply border-border;
    }
    body {
        @apply bg-background text-foreground;
    }
}

@layer base {
    [data-debug-wrapper="true"] {
        display: contents !important;
    }

    [data-debug-wrapper="true"] > * {
        margin-left: inherit;
        margin-right: inherit;
        margin-top: inherit;
        margin-bottom: inherit;
        padding-left: inherit;
        padding-right: inherit;
        padding-top: inherit;
        padding-bottom: inherit;
        column-gap: inherit;
        row-gap: inherit;
        gap: inherit;
        border-left-width: inherit;
        border-right-width: inherit;
        border-top-width: inherit;
        border-bottom-width: inherit;
        border-left-style: inherit;
        border-right-style: inherit;
        border-top-style: inherit;
        border-bottom-style: inherit;
        border-left-color: inherit;
        border-right-color: inherit;
        border-top-color: inherit;
        border-bottom-color: inherit;
    }
}
