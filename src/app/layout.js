import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "PizzaHub | Hot & Fresh Pizza Ordering & Delivery",
    template: "%s | PizzaHub",
  },
  description:
    "Discover local pizza shops, customize artisan pizzas, and order hot, fresh delivery straight to your door with PizzaHub.",
  keywords: [
    "PizzaHub",
    "pizza delivery",
    "order pizza online",
    "local pizza restaurants",
    "artisan pizza",
  ],
  openGraph: {
    title: "PizzaHub | Hot & Fresh Pizza Ordering & Delivery",
    description:
      "Browse menus from local pizzerias, track your order in real time, and enjoy hot pizza delivered fast.",
    type: "website",
    siteName: "PizzaHub",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="pizzahub-light" className="scroll-smooth">
      <body
        className={`${jakarta.className} min-h-screen flex flex-col bg-base-100 text-base-content antialiased`}
      >
        {/* Global Toast Notifications (replaces browser alert()) */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: "10px",
              background: "#1c1917",
              color: "#fffbf5",
            },
          }}
        />



        <Navbar />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}