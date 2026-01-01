import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import connectDB from './config/db.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('Cleared existing data');

    const users = await User.create([
      {
        name: 'John Seller',
        email: 'seller@example.com',
        password: 'password123',
        role: 'seller',
        shopName: 'John\'s Handmade Shop',
        shopDescription: 'Quality handmade items with love'
      },
      {
        name: 'Jane Buyer',
        email: 'buyer@example.com',
        password: 'password123',
        role: 'buyer'
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin'
      }
    ]);

    console.log('Created users');

    const categories = await Category.create([
      { name: 'Jewelry & Accessories', description: 'Handmade jewelry and fashion accessories' },
      { name: 'Home & Living', description: 'Unique home decor and living items' },
      { name: 'Art & Collectibles', description: 'Original artwork and collectible items' },
      { name: 'Craft Supplies', description: 'Materials and tools for crafting' },
      { name: 'Vintage', description: 'Vintage and antique items' },
      { name: 'Clothing', description: 'Handmade and vintage clothing' }
    ]);

    console.log('Created categories');

    const products = await Product.create([
      {
        seller: users[0]._id,
        name: 'Handmade Silver Necklace',
        description: 'Beautiful handcrafted silver necklace with intricate design. Perfect for any occasion.',
        price: 49.99,
        images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500'],
        category: categories[0]._id,
        stock: 15,
        tags: ['jewelry', 'handmade', 'silver'],
        featured: true,
        rating: 4.5,
        numReviews: 12
      },
      {
        seller: users[0]._id,
        name: 'Ceramic Coffee Mug Set',
        description: 'Set of 4 handmade ceramic coffee mugs. Microwave and dishwasher safe.',
        price: 39.99,
        images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500'],
        category: categories[1]._id,
        stock: 8,
        tags: ['ceramic', 'handmade', 'kitchen'],
        featured: true,
        rating: 5.0,
        numReviews: 8
      },
      {
        seller: users[0]._id,
        name: 'Abstract Canvas Painting',
        description: 'Original abstract painting on canvas. Signed by the artist. 24x36 inches.',
        price: 199.99,
        images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500'],
        category: categories[2]._id,
        stock: 1,
        tags: ['art', 'painting', 'original'],
        featured: true,
        rating: 4.8,
        numReviews: 5
      },
      {
        seller: users[0]._id,
        name: 'Leather Journal',
        description: 'Handbound leather journal with recycled paper. Perfect for writing or sketching.',
        price: 34.99,
        images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?w=500'],
        category: categories[3]._id,
        stock: 20,
        tags: ['leather', 'journal', 'handmade'],
        featured: false,
        rating: 4.7,
        numReviews: 15
      },
      {
        seller: users[0]._id,
        name: 'Vintage Brass Compass',
        description: 'Authentic vintage brass compass from the 1960s. Fully functional.',
        price: 89.99,
        images: ['https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500'],
        category: categories[4]._id,
        stock: 3,
        tags: ['vintage', 'brass', 'collectible'],
        featured: true,
        rating: 4.9,
        numReviews: 7
      },
      {
        seller: users[0]._id,
        name: 'Hand-knitted Wool Scarf',
        description: 'Cozy hand-knitted wool scarf in multiple colors. Perfect for winter.',
        price: 29.99,
        images: ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500'],
        category: categories[5]._id,
        stock: 12,
        tags: ['knitted', 'wool', 'winter'],
        featured: false,
        rating: 4.6,
        numReviews: 10
      },
      {
        seller: users[0]._id,
        name: 'Wooden Wall Clock',
        description: 'Rustic wooden wall clock with silent mechanism. Handcrafted from reclaimed wood.',
        price: 64.99,
        images: ['https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500'],
        category: categories[1]._id,
        stock: 6,
        tags: ['wood', 'clock', 'rustic'],
        featured: true,
        rating: 4.4,
        numReviews: 9
      },
      {
        seller: users[0]._id,
        name: 'Beaded Bracelet Set',
        description: 'Set of 3 handmade beaded bracelets. Adjustable size.',
        price: 24.99,
        images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500'],
        category: categories[0]._id,
        stock: 25,
        tags: ['jewelry', 'beaded', 'bracelet'],
        featured: false,
        rating: 4.3,
        numReviews: 18
      }
    ]);

    console.log('Created products');
    console.log('Seed data inserted successfully!');
    console.log('\nTest Accounts:');
    console.log('Seller: seller@example.com / password123');
    console.log('Buyer: buyer@example.com / password123');
    console.log('Admin: admin@example.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
