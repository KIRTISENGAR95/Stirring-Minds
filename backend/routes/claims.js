import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../utils/storage.js';
import { authenticateToken, isVerifiedUser } from '../utils/auth.js';

const router = express.Router();

// Claim a deal
router.post('/', authenticateToken, (req, res) => {
  try {
    const { dealId } = req.body;

    if (!dealId) {
      return res.status(400).json({
        success: false,
        message: 'Deal ID is required'
      });
    }

    // Get deal
    const deals = readData('deals');
    const deal = deals.find(d => d.id === dealId);

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    // Check if deal is locked and user is verified
    if (deal.accessLevel === 'locked' && !isVerifiedUser(req.user)) {
      return res.status(403).json({
        success: false,
        message: 'This deal requires verification. Please verify your account first.'
      });
    }

    // Check if user already claimed this deal
    const claims = readData('claims');
    const existingClaim = claims.find(
      c => c.userId === req.user.id && c.dealId === dealId
    );

    if (existingClaim) {
      return res.status(400).json({
        success: false,
        message: 'You have already claimed this deal'
      });
    }

    // Create new claim
    const newClaim = {
      id: uuidv4(),
      userId: req.user.id,
      dealId: dealId,
      status: 'pending', // pending, approved, rejected
      claimedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    claims.push(newClaim);
    writeData('claims', claims);

    // Get full deal info for response
    const claimWithDeal = {
      ...newClaim,
      deal: deal
    };

    res.status(201).json({
      success: true,
      message: 'Deal claimed successfully',
      claim: claimWithDeal
    });
  } catch (error) {
    console.error('Error claiming deal:', error);
    res.status(500).json({
      success: false,
      message: 'Error claiming deal'
    });
  }
});

// Get user's claimed deals
router.get('/my-claims', authenticateToken, (req, res) => {
  try {
    const claims = readData('claims');
    const deals = readData('deals');

    const userClaims = claims
      .filter(c => c.userId === req.user.id)
      .map(claim => {
        const deal = deals.find(d => d.id === claim.dealId);
        return {
          ...claim,
          deal: deal || null
        };
      })
      .filter(claim => claim.deal !== null); // Filter out deals that no longer exist

    res.json({
      success: true,
      claims: userClaims
    });
  } catch (error) {
    console.error('Error fetching user claims:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching your claims'
    });
  }
});

// Get single claim
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const claims = readData('claims');
    const deals = readData('deals');

    const claim = claims.find(c => c.id === req.params.id);

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found'
      });
    }

    // Check if user owns this claim
    if (claim.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const deal = deals.find(d => d.id === claim.dealId);

    res.json({
      success: true,
      claim: {
        ...claim,
        deal: deal || null
      }
    });
  } catch (error) {
    console.error('Error fetching claim:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching claim'
    });
  }
});

export default router;
