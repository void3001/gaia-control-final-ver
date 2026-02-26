import express from 'express';
import Order from '../models/Order.js';
import Listing from '../models/Listing.js';
import Tree from '../models/Tree.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Create new order (Buy Item)
router.post('/', protect, async (req, res) => {
    try {
        const { listingId } = req.body;

        // 1. Verify Listing
        const listing = await Listing.findById(listingId);
        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }
        if (listing.status !== 'active') {
            return res.status(400).json({ message: 'Item is no longer available' });
        }

        const buyer = await User.findById(req.user._id);
        const seller = await User.findById(listing.seller);

        // 2. Create Order
        const order = await Order.create({
            buyer: buyer._id,
            seller: seller._id,
            listing: listing._id,
            amount: listing.price,
            status: 'completed',
            treePlanted: true
        });

        // 3. Update Listing Status
        listing.status = 'sold';
        await listing.save();

        // 4. Create Tree for Buyer
        const treeTypes = ['Oak', 'Pine', 'Maple', 'Cedar', 'Birch'];
        const randomType = treeTypes[Math.floor(Math.random() * treeTypes.length)];

        const tree = await Tree.create({
            user: buyer._id,
            orderId: order._id,
            type: randomType,
            co2Offset: 25,
            status: 'sapling'
        });

        // 5. Add to buyer's purchasedItems
        buyer.purchasedItems.push({
            itemName: listing.title,
            price: listing.price,
            co2Saved: listing.co2Saved,
            image: listing.image,
            seller: seller.username,
            treePlanted: randomType
        });

        // 6. Award XP / gamification
        buyer.xp += 100; // Big reward for buying/planting
        seller.xp += 50; // Reward for selling

        // Check for level ups
        buyer.level = buyer.calculateLevel ? buyer.calculateLevel() : buyer.level;

        await buyer.save();
        await seller.save();

        res.status(201).json({
            message: 'Order successful! Tree planted 🌱',
            order,
            tree,
            xp: buyer.xp
        });

    } catch (error) {
        console.error('Order Error:', error);
        res.status(500).json({ message: error.message });
    }
});

export default router;
