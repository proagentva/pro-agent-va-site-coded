// Single list of site routes, shared by the browser app, the build-time
// prerender and the sitemap. Each page loads as its own chunk.
export const routes = [
  { path: "/", load: () => import("./pages/Home"), priority: "1.0" },
  { path: "/pricing", load: () => import("./pages/PricingPage"), priority: "0.9" },
  { path: "/about", load: () => import("./pages/About"), priority: "0.8" },
  { path: "/case-studies", load: () => import("./pages/CaseStudies"), priority: "0.8" },
  { path: "/services/lead-generation-cold-calling", load: () => import("./pages/services/LeadGenerationPage"), priority: "0.9", service: true },
  { path: "/services/data-management", load: () => import("./pages/services/DataManagementPage"), priority: "0.9", service: true },
  { path: "/services/web-seo", load: () => import("./pages/services/WebSeoPage"), priority: "0.9", service: true },
  { path: "/services/meta-ppc-ads", load: () => import("./pages/services/MetaPpcPage"), priority: "0.9", service: true },
  { path: "/services/automations", load: () => import("./pages/services/AutomationsPage"), priority: "0.9", service: true },
  { path: "/services/admin-bookkeeping", load: () => import("./pages/services/AdminBookkeepingPage"), priority: "0.9", service: true },
  { path: "/privacy-policy", load: () => import("./pages/PrivacyPolicy"), priority: "0.3" },
  { path: "/terms-of-service", load: () => import("./pages/TermsOfService"), priority: "0.3" },
];

export const notFoundRoute = { path: "*", load: () => import("./pages/NotFound") };

export function matchRoute(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((r) => r.path === clean) || notFoundRoute;
}
