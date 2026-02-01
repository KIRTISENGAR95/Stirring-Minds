import express from 'express';
import { readData } from '../utils/storage.js';
import { authenticateToken, isVerifiedUser } from '../utils/auth.js';

const router = express.Router();

// Get all deals
router.get('/', (req, res) => {
  try {
    const deals = readData('deals');
    const { category, accessLevel, search } = req.query;

    let filteredDeals = [...deals];

    // Filter by category
    if (category && category !== 'all') {
      filteredDeals = filteredDeals.filter(deal => 
        deal.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by access level
    if (accessLevel && accessLevel !== 'all') {
      filteredDeals = filteredDeals.filter(deal => 
        deal.accessLevel === accessLevel
      );
    }

    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      filteredDeals = filteredDeals.filter(deal =>
        deal.title.toLowerCase().includes(searchLower) ||
        deal.description.toLowerCase().includes(searchLower) ||
        deal.partner.toLowerCase().includes(searchLower) ||
        deal.category.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      deals: filteredDeals
    });
  } catch (error) {
    console.error('Error fetching deals:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching deals'
    });
  }
});

// Get single deal
router.get('/:id', (req, res) => {
  try {
    const deals = readData('deals');
    const deal = deals.find(d => d.id === req.params.id);

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    res.json({
      success: true,
      deal
    });
  } catch (error) {
    console.error('Error fetching deal:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching deal'
    });
  }
});

// Get categories (for filter dropdown)
router.get('/meta/categories', (req, res) => {
  try {
    const deals = readData('deals');
    const categories = [...new Set(deals.map(deal => deal.category))];
    
    res.json({
      success: true,
      categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories'
    });
  }
});

export default router;
