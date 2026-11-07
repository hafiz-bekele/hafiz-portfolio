const Database = require('better-sqlite3');
const path = require('path');

const dbPath = process.env.SQLITE_DB_PATH || path.join(__dirname, 'portfolio.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrency and performance
db.pragma('journal_mode = WAL');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT DEFAULT '🚀',
    tags TEXT NOT NULL,
    liveLink TEXT DEFAULT '',
    githubLink TEXT DEFAULT '',
    featured INTEGER DEFAULT 0,
    order_num INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Auto-seed default projects if table is empty
const countRow = db.prepare('SELECT COUNT(*) AS count FROM projects').get();

if (countRow.count === 0) {
  const defaultProjects = [
    {
      title: 'E-commerce Platform',
      description: 'A full-featured online shopping platform with cart, checkout, and payment integration.',
      image: '/images/projects/ecommerce.svg',
      tags: JSON.stringify(['React', 'Node.js', 'SQLite', 'Stripe']),
      liveLink: '',
      githubLink: '',
      featured: 1,
      order_num: 1
    },
    {
      title: 'Food Delivery App',
      description: 'Real-time food ordering system with restaurant management and order tracking.',
      image: '/images/projects/food-delivery.svg',
      tags: JSON.stringify(['React', 'Express', 'Socket.io', 'SQLite']),
      liveLink: '',
      githubLink: '',
      featured: 1,
      order_num: 2
    },
    {
      title: 'Coffee House Experience',
      description: 'Modern and elegant website for a local coffee shop with online menu and reservations.',
      image: '/images/projects/coffee-shop.svg',
      tags: JSON.stringify(['Next.js', 'Tailwind CSS', 'Framer Motion']),
      liveLink: '',
      githubLink: '',
      featured: 1,
      order_num: 3
    },
    {
      title: 'School Management Portal',
      description: 'Comprehensive system for managing students, teachers, classes, and grades.',
      image: '/images/projects/school-portal.svg',
      tags: JSON.stringify(['React', 'Node.js', 'PostgreSQL']),
      liveLink: '',
      githubLink: '',
      featured: 0,
      order_num: 4
    },
    {
      title: 'Digital Bookstore',
      description: 'Digital bookstore with search, filters, reviews, and secure checkout.',
      image: '/images/projects/bookstore.svg',
      tags: JSON.stringify(['React', 'SQLite', 'Stripe']),
      liveLink: '',
      githubLink: '',
      featured: 0,
      order_num: 5
    }
  ];

  const insertStmt = db.prepare(`
    INSERT INTO projects (title, description, image, tags, liveLink, githubLink, featured, order_num)
    VALUES (@title, @description, @image, @tags, @liveLink, @githubLink, @featured, @order_num)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) insertStmt.run(item);
  });

  insertMany(defaultProjects);
  console.log('✅ SQLite: Default projects seeded automatically');
}

console.log('✅ SQLite Database Connected and Initialized:', dbPath);

module.exports = db;
