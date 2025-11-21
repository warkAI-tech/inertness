import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

// Sample categories
const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and tech', isActive: 1, displayOrder: 1 },
  { name: 'Fashion', slug: 'fashion', description: 'Trendy clothing and accessories', isActive: 1, displayOrder: 2 },
  { name: 'Home & Garden', slug: 'home-garden', description: 'Everything for your home', isActive: 1, displayOrder: 3 },
  { name: 'Sports', slug: 'sports', description: 'Sports equipment and gear', isActive: 1, displayOrder: 4 },
];

// Sample products
const products = [
  {
    name: 'Wireless Headphones Pro',
    slug: 'wireless-headphones-pro',
    description: 'Premium noise-canceling wireless headphones with 30-hour battery life',
    price: 29999, // $299.99
    compareAtPrice: 39999,
    stock: 50,
    categoryId: 1,
    brand: 'AudioTech',
    isActive: 1,
    isFeatured: 1,
    rating: 470, // 4.7 * 100
    reviewCount: 128,
  },
  {
    name: 'Smart Watch Ultra',
    slug: 'smart-watch-ultra',
    description: 'Advanced fitness tracking with heart rate monitor and GPS',
    price: 39999,
    compareAtPrice: 49999,
    stock: 30,
    categoryId: 1,
    brand: 'TechWear',
    isActive: 1,
    isFeatured: 1,
    rating: 450,
    reviewCount: 89,
  },
  {
    name: 'Designer Backpack',
    slug: 'designer-backpack',
    description: 'Stylish and functional backpack with laptop compartment',
    price: 8999,
    stock: 100,
    categoryId: 2,
    brand: 'UrbanStyle',
    isActive: 1,
    isFeatured: 1,
    rating: 460,
    reviewCount: 234,
  },
  {
    name: 'Running Shoes Elite',
    slug: 'running-shoes-elite',
    description: 'Professional running shoes with advanced cushioning',
    price: 12999,
    compareAtPrice: 15999,
    stock: 75,
    categoryId: 4,
    brand: 'SportMax',
    isActive: 1,
    isFeatured: 1,
    rating: 480,
    reviewCount: 567,
  },
  {
    name: 'Coffee Maker Deluxe',
    slug: 'coffee-maker-deluxe',
    description: 'Programmable coffee maker with thermal carafe',
    price: 7999,
    stock: 40,
    categoryId: 3,
    brand: 'HomeBrews',
    isActive: 1,
    isFeatured: 1,
    rating: 440,
    reviewCount: 156,
  },
  {
    name: 'Yoga Mat Premium',
    slug: 'yoga-mat-premium',
    description: 'Extra thick non-slip yoga mat with carrying strap',
    price: 4999,
    stock: 200,
    categoryId: 4,
    brand: 'FitLife',
    isActive: 1,
    isFeatured: 1,
    rating: 460,
    reviewCount: 892,
  },
  {
    name: 'Bluetooth Speaker',
    slug: 'bluetooth-speaker',
    description: 'Portable waterproof speaker with 360° sound',
    price: 5999,
    compareAtPrice: 7999,
    stock: 60,
    categoryId: 1,
    brand: 'SoundWave',
    isActive: 1,
    isFeatured: 1,
    rating: 450,
    reviewCount: 423,
  },
  {
    name: 'Kitchen Knife Set',
    slug: 'kitchen-knife-set',
    description: 'Professional 8-piece knife set with wooden block',
    price: 9999,
    stock: 35,
    categoryId: 3,
    brand: 'ChefPro',
    isActive: 1,
    isFeatured: 1,
    rating: 490,
    reviewCount: 267,
  },
];

try {
  console.log('🌱 Seeding database...');

  // Insert categories
  console.log('📁 Inserting categories...');
  await db.execute(`
    INSERT INTO categories (name, slug, description, isActive, displayOrder)
    VALUES 
      ${categories.map(c => `('${c.name}', '${c.slug}', '${c.description}', ${c.isActive}, ${c.displayOrder})`).join(',\n      ')}
    ON DUPLICATE KEY UPDATE name=VALUES(name)
  `);

  // Insert products
  console.log('📦 Inserting products...');
  await db.execute(`
    INSERT INTO products (name, slug, description, price, compareAtPrice, stock, categoryId, brand, isActive, isFeatured, rating, reviewCount)
    VALUES 
      ${products.map(p => `(
        '${p.name}',
        '${p.slug}',
        '${p.description}',
        ${p.price},
        ${p.compareAtPrice || 'NULL'},
        ${p.stock},
        ${p.categoryId},
        '${p.brand}',
        ${p.isActive},
        ${p.isFeatured},
        ${p.rating},
        ${p.reviewCount}
      )`).join(',\n      ')}
    ON DUPLICATE KEY UPDATE name=VALUES(name)
  `);

  console.log('✅ Database seeded successfully!');
  console.log(`   - ${categories.length} categories`);
  console.log(`   - ${products.length} products`);

} catch (error) {
  console.error('❌ Error seeding database:', error);
  process.exit(1);
} finally {
  await connection.end();
}
