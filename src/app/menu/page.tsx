"use client";

import { useState, useEffect } from "react";
import { FiFilter, FiSearch, FiX } from "react-icons/fi";
import MenuCard from "@/components/MenuCard";
import { MenuItem } from "@/types";

const allMenuItems: MenuItem[] = [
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
    ingredients: ["Beef patty", "American cheese", "Pickles"],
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
      "Fresh mozzarella, San Marzano tomatoes, basil, and extra virgin olive oil",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500",
    category: "pizza",
    ingredients: ["Mozzarella", "Tomato sauce", "Fresh basil"],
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
    ingredients: ["Shrimp tempura", "Avocado", "Spicy tuna"],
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
      "Crispy tortilla chips loaded with cheese, jalapeños, guacamole, sour cream",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500",
    category: "mexican",
    ingredients: ["Tortilla chips", "Cheese", "Jalapeños"],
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
  {
    _id: "5",
    name: "BBQ Bacon Burger",
    slug: "bbq-bacon-burger",
    description:
      "Angus beef patty with crispy bacon, cheddar, onion rings, and BBQ sauce",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500",
    category: "burgers",
    ingredients: ["Beef patty", "Bacon", "Cheddar", "Onion rings"],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    spicyLevel: 0,
    rating: 4.7,
    numReviews: 198,
    isAvailable: true,
    isFeatured: false,
    preparationTime: 18,
  },
  {
    _id: "6",
    name: "Pepperoni Pizza",
    slug: "pepperoni-pizza",
    description: "Classic pepperoni with mozzarella cheese and marinara sauce",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500",
    category: "pizza",
    ingredients: ["Pepperoni", "Mozzarella", "Marinara"],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    spicyLevel: 0,
    rating: 4.8,
    numReviews: 421,
    isAvailable: true,
    isFeatured: false,
    preparationTime: 22,
  },
  {
    _id: "7",
    name: "Salmon Sashimi",
    slug: "salmon-sashimi",
    description:
      "Fresh Atlantic salmon sliced thin, served with wasabi and pickled ginger",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=500",
    category: "sushi",
    ingredients: ["Fresh salmon", "Wasabi", "Ginger"],
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
    spicyLevel: 0,
    rating: 4.9,
    numReviews: 156,
    isAvailable: true,
    isFeatured: false,
    preparationTime: 10,
  },
  {
    _id: "8",
    name: "Chocolate Lava Cake",
    slug: "chocolate-lava-cake",
    description:
      "Warm chocolate cake with molten center, served with vanilla ice cream",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500",
    category: "desserts",
    ingredients: ["Dark chocolate", "Butter", "Vanilla ice cream"],
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    spicyLevel: 0,
    rating: 4.9,
    numReviews: 342,
    isAvailable: true,
    isFeatured: true,
    preparationTime: 15,
  },
];

const categories = ["All", "Burgers", "Pizza", "Sushi", "Mexican", "Desserts"];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState(allMenuItems);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let items = allMenuItems;
    if (selectedCategory !== "All") {
      items = items.filter(
        (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    if (searchQuery) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredItems(items);
  }, [selectedCategory, searchQuery]);

  return (
    <div style={{ paddingTop: "120px", minHeight: "100vh" }}>
      <div className="container">
        <div style={{ marginBottom: "40px" }}>
          <h1
            style={{ fontSize: "42px", fontWeight: 700, marginBottom: "8px" }}
          >
            Our{" "}
            <span
              style={{
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Menu
            </span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "18px" }}>
            Explore our delicious selection of dishes
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginBottom: "32px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: "280px", position: "relative" }}>
            <FiSearch
              size={20}
              style={{
                position: "absolute",
                left: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
              }}
            />
            <input
              type="text"
              placeholder="Search for dishes..."
              className="input"
              style={{ paddingLeft: "48px" }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                }}
              >
                <FiX size={18} />
              </button>
            )}
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FiFilter size={18} /> Filters
          </button>
        </div>

        {/* Category Tabs */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "40px",
            flexWrap: "wrap",
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: "12px 24px",
                borderRadius: "var(--radius-full)",
                border: "none",
                cursor: "pointer",
                fontWeight: 500,
                fontSize: "15px",
                transition: "all 0.3s ease",
                background:
                  selectedCategory === category
                    ? "var(--gradient-primary)"
                    : "var(--bg-tertiary)",
                color:
                  selectedCategory === category
                    ? "white"
                    : "var(--text-secondary)",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
          Showing {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "item" : "items"}
        </p>

        {/* Menu Grid */}
        <div className="grid grid-4" style={{ paddingBottom: "60px" }}>
          {filteredItems.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: "60px", marginBottom: "16px" }}>🔍</div>
            <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>
              No items found
            </h3>
            <p style={{ color: "var(--text-secondary)" }}>
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
