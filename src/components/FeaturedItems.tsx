"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import MenuCard from "./MenuCard";
import { MenuItem } from "@/types";

const featuredItems: MenuItem[] = [
  {
    _id: "1",
    name: "Classic Smash Burger",
    slug: "classic-smash-burger",
    description:
      "Two juicy smashed patties with melted American cheese, pickles, onions, and our special sauce",
    price: 12.99,
    originalPrice: 15.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    category: "burgers",
    ingredients: [
      "Beef patty",
      "American cheese",
      "Pickles",
      "Onions",
      "Special sauce",
    ],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    spicyLevel: 0,
    rating: 4.8,
    numReviews: 324,
    isAvailable: true,
    isFeatured: true,
    preparationTime: 15,
  },
  {
    _id: "2",
    name: "Margherita Pizza",
    slug: "margherita-pizza",
    description:
      "Fresh mozzarella, San Marzano tomatoes, basil, and extra virgin olive oil on a perfect crust",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500",
    category: "pizza",
    ingredients: ["Mozzarella", "Tomato sauce", "Fresh basil", "Olive oil"],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    spicyLevel: 0,
    rating: 4.9,
    numReviews: 512,
    isAvailable: true,
    isFeatured: true,
    preparationTime: 20,
  },
  {
    _id: "3",
    name: "Spicy Dragon Roll",
    slug: "spicy-dragon-roll",
    description:
      "Shrimp tempura, avocado, topped with spicy tuna and eel sauce",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500",
    category: "sushi",
    ingredients: ["Shrimp tempura", "Avocado", "Spicy tuna", "Eel sauce"],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    spicyLevel: 2,
    rating: 4.7,
    numReviews: 189,
    isAvailable: true,
    isFeatured: true,
    preparationTime: 18,
  },
  {
    _id: "4",
    name: "Loaded Nachos Supreme",
    slug: "loaded-nachos-supreme",
    description:
      "Crispy tortilla chips loaded with cheese, jalapeños, guacamole, sour cream, and salsa",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500",
    category: "mexican",
    ingredients: [
      "Tortilla chips",
      "Cheese",
      "Jalapeños",
      "Guacamole",
      "Sour cream",
    ],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: true,
    spicyLevel: 1,
    rating: 4.6,
    numReviews: 267,
    isAvailable: true,
    isFeatured: true,
    preparationTime: 12,
  },
];

export default function FeaturedItems() {
  return (
    <section className="section">
      <div className="container">
        <div
          className="flex-between"
          style={{ marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}
        >
          <div>
            <h2 className="section-title">Featured Dishes</h2>
            <p className="section-subtitle">
              Our most loved dishes by customers
            </p>
          </div>
          <Link href="/menu" className="btn btn-outline">
            See Full Menu <FiArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-4">
          {featuredItems.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
