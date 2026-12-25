export const navigation = [
  {
    title: "Overview",
    links: [
      { page: "index", label: "Home", icon: "home" },
      { page: "analytics", label: "Analytics", icon: "chart" },
      { page: "projects", label: "Projects", icon: "target" },
    ],
  },
  {
    title: "Shop",
    links: [
      { page: "orders", label: "Orders", icon: "bag", count: 4 },
      { page: "products", label: "Products", icon: "box" },
      { page: "customers", label: "Customers", icon: "users" },
      { page: "invoices", label: "Invoices", icon: "receipt" },
    ],
  },
  {
    title: "Workspace",
    links: [
      { page: "messages", label: "Messages", icon: "chat", count: 3 },
      { page: "calendar", label: "Calendar", icon: "calendar" },
      { page: "tasks", label: "Tasks", icon: "tasks" },
    ],
  },
  {
    title: "More",
    links: [
      { page: "components", label: "Components", icon: "swatch" },
      { page: "pricing", label: "Pricing", icon: "tag" },
      { page: "help", label: "Help", icon: "help" },
      { page: "settings", label: "Settings", icon: "settings" },
    ],
  },
];

export const otherPages = [
  { page: "product", label: "Product details", icon: "box" },
  { page: "cart", label: "Cart", icon: "cart" },
  { page: "checkout", label: "Checkout", icon: "card" },
  { page: "customer", label: "Customer profile", icon: "user" },
  { page: "invoice", label: "Invoice details", icon: "receipt" },
  { page: "empty", label: "Empty state", icon: "layers" },
  { page: "sign-in", label: "Sign in", icon: "lock" },
  { page: "sign-up", label: "Sign up", icon: "user" },
  { page: "reset-password", label: "Reset password", icon: "lock" },
  { page: "welcome", label: "Welcome steps", icon: "flag" },
  { page: "404", label: "Page not found", icon: "search" },
];
