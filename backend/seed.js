import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Article from './src/models/Article.js';
import Comment from './src/models/Comment.js';

dotenv.config();

async function run() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/knowledge_db';
  await mongoose.connect(mongoUri);

  await Promise.all([User.deleteMany({}), Article.deleteMany({}), Comment.deleteMany({})]);

  const admin = await User.create({
    email: 'admin@example.com',
    password: 'Admin@12345',
    name: 'Admin User',
    role: 'admin'
  });

  const user = await User.create({
    email: 'user@example.com',
    password: 'User@12345',
    name: 'Regular User',
    role: 'user'
  });

  const art1 = await Article.create({
    title: 'Getting Started with Node.js',
    content: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine...\nInstall Node.js, initialize a project, and create a server using Express.',
    tags: ['node', 'javascript'],
    createdBy: admin._id
  });

  const art2 = await Article.create({
    title: 'MongoDB Basics',
    content: 'MongoDB is a NoSQL database that stores data in BSON documents...\nUse Mongoose for schema modeling and CRUD operations.',
    tags: ['mongodb', 'database'],
    createdBy: user._id
  });

  await Comment.create({ content: 'Great intro!', articleId: art1._id, createdBy: user._id });
  await Comment.create({ content: 'Helpful examples.', articleId: art1._id, createdBy: admin._id });
  await Comment.create({ content: 'Loved the clarity.', articleId: art2._id, createdBy: admin._id });

  console.log('Seed complete. Admin: admin@example.com / Admin@12345');
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});


