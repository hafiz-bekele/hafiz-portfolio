const db = require('./db');

const projects = [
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
    tags: JSON.stringify(['React', 'Node.js', 'SQLite']),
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

function seedDatabase() {
  try {
    // Clear existing projects
    db.prepare('DELETE FROM projects').run();
    console.log('🗑️  Cleared existing projects in SQLite');

    const insertStmt = db.prepare(`
      INSERT INTO projects (title, description, image, tags, liveLink, githubLink, featured, order_num)
      VALUES (@title, @description, @image, @tags, @liveLink, @githubLink, @featured, @order_num)
    `);

    const insertMany = db.transaction((items) => {
      for (const item of items) insertStmt.run(item);
    });

    insertMany(projects);
    console.log('✅ Seeded projects successfully to SQLite');

    const allProjects = db.prepare('SELECT * FROM projects').all();
    console.log(`\n📊 Total projects in SQLite: ${allProjects.length}`);
    allProjects.forEach((p) => {
      console.log(`  - [ID: ${p.id}] ${p.title}`);
    });
  } catch (error) {
    console.error('❌ Error seeding SQLite database:', error);
  }
}

seedDatabase();
