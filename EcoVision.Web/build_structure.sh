#!/usr/bin/env bash
# =============================================================================
# EcoVision.Web — Build structure + install libs on top of existing Vite app
# =============================================================================
# شغّله من جوه فولدر EcoVision.Web نفسه (اللي عملته بالـ npm create vite@latest)
#
#   cd EcoVision.Web
#   chmod +x build_structure.sh
#   ./build_structure.sh
# =============================================================================

set -e

if [ ! -f package.json ]; then
  echo "خطأ: شغّل الاسكريبت ده من جوه فولدر EcoVision.Web (فيه package.json)."
  exit 1
fi

echo "==> Installing dependencies..."
npm install react-router-dom @tanstack/react-query axios i18next react-i18next
npm install -D tailwindcss postcss autoprefixer @types/node vitest @vitest/ui jsdom \
              @testing-library/react @testing-library/jest-dom @playwright/test

echo "==> Installing Playwright browsers..."
npx playwright install --with-deps || npx playwright install

echo "==> Initializing Tailwind config (if not already present)..."
if [ ! -f tailwind.config.ts ] && [ ! -f tailwind.config.js ]; then
  npx tailwindcss init -p
fi

# ---- public/ ----------------------------------------------------------------
mkdir -p public/fonts
touch public/fonts/.gitkeep
[ -f public/logo.svg ] || touch public/logo.svg

# ---- src/app/ -----------------------------------------------------------------
mkdir -p src/app/providers src/app/router

[ -f src/app/providers/index.ts ] || cat > src/app/providers/index.ts << 'EOF'
// Query, Theme, i18n, Auth providers composed here
export {};
EOF
touch src/app/providers/QueryProvider.tsx
touch src/app/providers/ThemeProvider.tsx
touch src/app/providers/I18nProvider.tsx
touch src/app/providers/AuthProvider.tsx

[ -f src/app/router/routes.tsx ] || cat > src/app/router/routes.tsx << 'EOF'
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  // routes go here
]);
EOF
touch src/app/router/PrivateRoute.tsx
touch src/app/router/PublicRoute.tsx

# ---- src/pages/ ---------------------------------------------------------------
mkdir -p src/pages
for page in LoginPage RegisterPage VerifyEmailPage OnboardingPage \
            DashboardPage ElectricityPage WaterPage \
            AnalyticsPage EmissionFactorsPage ReportsPage \
            SettingsPage ForbiddenPage NotFoundPage; do
  [ -f "src/pages/${page}.tsx" ] || cat > "src/pages/${page}.tsx" << EOF
export default function ${page}() {
  return <div>${page}</div>;
}
EOF
done

# ---- src/features/ -------------------------------------------------------------
mkdir -p src/features/auth/{login,register,verify,session}
mkdir -p src/features/establishment/{onboarding-form,settings}
mkdir -p src/features/dashboard/{StatCards,TrendCard,DetectionsTable}
mkdir -p src/features/electricity/{MeterReadingForm,MonthlyBillForm}
mkdir -p src/features/water
mkdir -p src/features/analytics/{GrafanaPanel,ScopeTabs}
mkdir -p src/features/emission-factors
mkdir -p src/features/reports
mkdir -p src/features/settings/{language,theme}

find src/features -type d -exec sh -c '[ -f "$0/.gitkeep" ] || touch "$0/.gitkeep"' {} \;

# ---- src/shared/ ----------------------------------------------------------------
mkdir -p src/shared/ui src/shared/layout
touch src/shared/ui/Button.tsx src/shared/ui/Card.tsx src/shared/ui/StatCard.tsx
touch src/shared/layout/AppShell.tsx src/shared/layout/Sidebar.tsx

mkdir -p src/shared/api
[ -f src/shared/api/httpClient.ts ] || cat > src/shared/api/httpClient.ts << 'EOF'
import axios from "axios";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
EOF
touch src/shared/api/interceptors.ts
touch src/shared/api/ApiError.ts

mkdir -p src/shared/styles/themes
touch src/shared/styles/tokens.css
touch src/shared/styles/themes/dark.css
touch src/shared/styles/themes/light.css

mkdir -p src/shared/i18n
[ -f src/shared/i18n/en.json ] || echo '{}' > src/shared/i18n/en.json
[ -f src/shared/i18n/ar.json ] || echo '{}' > src/shared/i18n/ar.json

mkdir -p src/shared/hooks src/shared/lib src/shared/types src/shared/config
touch src/shared/hooks/.gitkeep src/shared/lib/.gitkeep src/shared/types/.gitkeep src/shared/config/.gitkeep

# ---- tests/ -----------------------------------------------------------------
mkdir -p tests/unit tests/e2e tests/mocks
touch tests/unit/.gitkeep tests/mocks/.gitkeep

[ -f tests/e2e/example.spec.ts ] || cat > tests/e2e/example.spec.ts << 'EOF'
import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/EcoVision/);
});
EOF

[ -f playwright.config.ts ] || cat > playwright.config.ts << 'EOF'
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: "http://localhost:5173" },
});
EOF

[ -f vitest.config.ts ] || cat > vitest.config.ts << 'EOF'
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["tests/unit/**/*.{test,spec}.{ts,tsx}"],
    setupFiles: ["./tests/unit/setup.ts"],
  },
});
EOF
[ -f tests/unit/setup.ts ] || cat > tests/unit/setup.ts << 'EOF'
import "@testing-library/jest-dom";
EOF

echo ""
echo "=================================================================="
echo " Done. Structure built + dependencies installed."
echo " Run:"
echo "   npm run dev        # start the app"
echo "   npx vitest         # run unit tests"
echo "   npx playwright test # run e2e tests"
echo "=================================================================="
