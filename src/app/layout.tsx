import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "TastyBites - Food Ordering App | Order Delicious Food Online",
  description:
    "Order your favorite food from the best restaurants near you. Fast delivery, fresh ingredients, and amazing flavors. Get 20% off on your first order!",
  keywords:
    "food delivery, order food online, restaurant, fast food, pizza, burger, sushi",
  openGraph: {
    title: "TastyBites - Food Ordering App",
    description: "Order delicious food from the best restaurants near you",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#1a1a1a",
              color: "#fff",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            },
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
