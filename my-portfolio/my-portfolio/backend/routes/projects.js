const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../db');

function formatProject(row) {
  if (!row) return null;
  let parsedTags = [];
  try {
    parsedTags = typeof row.tags === 'string' ? JSON.parse(row.tags) : row.tags;
  } catch (e) {
    parsedTags = row.tags ? row.tags.split(',').map((t) => t.trim()) : [];
  }

  return {
    _id: String(row.id),
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image || '🚀',
    tags: parsedTags,
    liveLink: row.liveLink || '',
    githubLink: row.githubLink || '',
    featured: Boolean(row.featured),
    order: row.order_num || 0,
    createdAt: row.createdAt
  };
}

// GET - Get all projects
router.get('/', (req, res) => {
  try {
    const { featured } = req.query;
    let query = 'SELECT * FROM projects';
    const params = [];

    if (featured === 'true') {
      query += ' WHERE featured = 1';
    }

    query += ' ORDER BY order_num ASC, createdAt DESC';
    const rows = db.prepare(query).all(...params);
    const formatted = rows.map(formatProject);

    res.json({
      success: true,
      count: formatted.length,
      data: formatted
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects'
    });
  }
});

// GET - Get single project
router.get('/:id', (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

    if (!row) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: formatProject(row)
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project'
    });
  }
});

// POST - Create new project
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('tags').isArray().withMessage('Tags must be an array')
  ],
  (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const { title, description, image, tags, liveLink, githubLink, featured, order } = req.body;
      const stmt = db.prepare(`
        INSERT INTO projects (title, description, image, tags, liveLink, githubLink, featured, order_num)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const info = stmt.run(
        title,
        description,
        image || '🚀',
        JSON.stringify(tags || []),
        liveLink || '',
        githubLink || '',
        featured ? 1 : 0,
        order || 0
      );

      const created = db.prepare('SELECT * FROM projects WHERE id = ?').get(info.lastInsertRowid);

      res.status(201).json({
        success: true,
        message: 'Project created successfully',
        data: formatProject(created)
      });
    } catch (error) {
      console.error('Error creating project:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create project'
      });
    }
  }
);

// PUT - Update project
router.put('/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const { title, description, image, tags, liveLink, githubLink, featured, order } = req.body;

    const newTags = tags !== undefined ? JSON.stringify(tags) : existing.tags;
    const newTitle = title !== undefined ? title : existing.title;
    const newDesc = description !== undefined ? description : existing.description;
    const newImg = image !== undefined ? image : existing.image;
    const newLive = liveLink !== undefined ? liveLink : existing.liveLink;
    const newGithub = githubLink !== undefined ? githubLink : existing.githubLink;
    const newFeatured = featured !== undefined ? (featured ? 1 : 0) : existing.featured;
    const newOrder = order !== undefined ? order : existing.order_num;

    db.prepare(`
      UPDATE projects
      SET title = ?, description = ?, image = ?, tags = ?, liveLink = ?, githubLink = ?, featured = ?, order_num = ?
      WHERE id = ?
    `).run(newTitle, newDesc, newImg, newTags, newLive, newGithub, newFeatured, newOrder, req.params.id);

    const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: formatProject(updated)
    });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update project'
    });
  }
});

// DELETE - Delete project
router.delete('/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete project'
    });
  }
});

module.exports = router;
