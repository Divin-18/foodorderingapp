import dbConnect from '@/lib/mongodb';
import Category from '@/models/Category';
import MenuItem from '@/models/MenuItem';
import { NextResponse } from 'next/server';

const categories = [
  { name: 'Burgers', slug: 'burgers', description: 'Juicy beef and chicken burgers', image: '🍔' },
  { name: 'Pizza', slug: 'pizza', description: 'Wood-fired and classic pizzas', image: '🍕' },
  { name: 'Sushi', slug: 'sushi', description: 'Fresh Japanese cuisine', image: '🍣' },
  { name: 'Mexican', slug: 'mexican', description: 'Authentic Mexican flavors', image: '🌮' },
  { name: 'Desserts', slug: 'desserts', description: 'Sweet treats and cakes', image: '🍰' },
  { name: 'Beverages', slug: 'beverages', description: 'Refreshing drinks', image: '🥤' },
];

const menuItems = [
  { name: 'Classic Smash Burger', description: 'Two juicy smashed patties with melted American cheese, pickles, onions, and our special sauce', price: 12.99, originalPrice: 15.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', categorySlug: 'burgers', isVegetarian: false, spicyLevel: 0, rating: 4.8, numReviews: 324, isFeatured: true, preparationTime: 15 },
  { name: 'BBQ Bacon Burger', description: 'Angus beef patty with crispy bacon, cheddar, onion rings, and BBQ sauce', price: 14.99, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500', categorySlug: 'burgers', isVegetarian: false, spicyLevel: 0, rating: 4.7, numReviews: 198, isFeatured: false, preparationTime: 18 },
  { name: 'Margherita Pizza', description: 'Fresh mozzarella, San Marzano tomatoes, basil, and extra virgin olive oil', price: 16.99, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500', categorySlug: 'pizza', isVegetarian: true, spicyLevel: 0, rating: 4.9, numReviews: 512, isFeatured: true, preparationTime: 20 },
  { name: 'Pepperoni Pizza', description: 'Classic pepperoni with mozzarella cheese and marinara sauce', price: 18.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', categorySlug: 'pizza', isVegetarian: false, spicyLevel: 0, rating: 4.8, numReviews: 421, isFeatured: false, preparationTime: 22 },
  { name: 'Spicy Dragon Roll', description: 'Shrimp tempura, avocado, topped with spicy tuna and eel sauce', price: 18.99, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500', categorySlug: 'sushi', isVegetarian: false, spicyLevel: 2, rating: 4.7, numReviews: 189, isFeatured: true, preparationTime: 18 },
  { name: 'Salmon Sashimi', description: 'Fresh Atlantic salmon sliced thin, served with wasabi and pickled ginger', price: 22.99, image: 'https://images.unsplash.com/photo-1534256958597-7fe685cbd745?w=500', categorySlug: 'sushi', isVegetarian: false, spicyLevel: 0, rating: 4.9, numReviews: 156, isFeatured: false, preparationTime: 10 },
  { name: 'Loaded Nachos Supreme', description: 'Crispy tortilla chips loaded with cheese, jalapeños, guacamole, sour cream', price: 14.99, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500', categorySlug: 'mexican', isVegetarian: true, isGlutenFree: true, spicyLevel: 1, rating: 4.6, numReviews: 267, isFeatured: true, preparationTime: 12 },
  { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center, served with vanilla ice cream', price: 9.99, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500', categorySlug: 'desserts', isVegetarian: true, spicyLevel: 0, rating: 4.9, numReviews: 342, isFeatured: true, preparationTime: 15 },
];

export async function GET() {
  try {
    await dbConnect();

    // Clear existing data
    await Category.deleteMany({});
    await MenuItem.deleteMany({});

    // Seed categories
    const createdCategories = await Category.insertMany(categories);
    
    // Create category slug to ID mapping
    const categoryMap = new Map();
    createdCategories.forEach(cat => {
      categoryMap.set(cat.slug, cat._id);
    });

    // Seed menu items with category references
    const menuItemsWithCategories = menuItems.map(item => ({
      ...item,
      category: categoryMap.get(item.categorySlug),
      slug: item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      ingredients: ['Fresh ingredients'],
      isVegan: false,
      isGlutenFree: item.isGlutenFree || false,
      isAvailable: true,
    }));

    await MenuItem.insertMany(menuItemsWithCategories);

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        categories: createdCategories.length,
        menuItems: menuItemsWithCategories.length,
      },
    });
  } catch (error: any) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
