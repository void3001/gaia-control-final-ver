import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// ========= SMART MOCK DATA SYSTEM =========

const MOCK_DATABASE = {
    calculator: [
        {
            name: "Casio JS-20WK Desktop Calculator",
            category: "Calculator",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 350,
            co2Saved: 0.6,
            weight: 0.2,
            specs: "12-digit display, Dual power (solar + battery), Tax calculation, Large keys",
            description: "Professional desktop calculator with large display. Perfect for office or home use. Excellent condition."
        },
        {
            name: "Casio fx-991EX Scientific Calculator",
            category: "Calculator",
            condition: "Excellent",
            age: "2 years",
            estimatedValue: 800,
            co2Saved: 0.8,
            weight: 0.1,
            specs: "552 functions, Natural textbook display, Solar powered",
            description: "Professional scientific calculator with advanced features. Perfect working condition."
        },
        {
            name: "Casio JS-20WK Basic Calculator",
            category: "Calculator",
            condition: "Good",
            age: "3 years",
            estimatedValue: 250,
            co2Saved: 0.5,
            weight: 0.2,
            specs: "12-digit display, Dual power, Tax calculation",
            description: "Standard desktop calculator with large display. Minor wear on keys."
        }
    ],
    laptop: [
        {
            name: "Lenovo Legion Pro 5 Gaming Laptop",
            category: "Laptop",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 55000,
            co2Saved: 45,
            weight: 2.5,
            specs: "RTX 4060, 16GB RAM, 165Hz display, RGB keyboard",
            description: "High-performance gaming laptop with premium build quality. Minimal usage signs."
        },
        {
            name: "Lenovo Legion Y540 Gaming Laptop",
            category: "Laptop",
            condition: "Good",
            age: "2 years",
            estimatedValue: 28000,
            co2Saved: 38,
            weight: 2.3,
            specs: "GTX 1650, 8GB RAM, 144Hz display",
            description: "Mid-range gaming laptop. Some minor keyboard wear, excellent screen."
        }
    ],
    ssd: [
        {
            name: "Samsung 970 EVO Plus 512GB NVMe SSD",
            category: "Component",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 3200,
            co2Saved: 2.5,
            weight: 0.05,
            specs: "NVMe M.2, 3500MB/s read, V-NAND technology",
            description: "High-speed NVMe SSD. Excellent health status, low write cycles."
        },
        {
            name: "Kingston A400 240GB SATA SSD",
            category: "Component",
            condition: "Good",
            age: "2 years",
            estimatedValue: 1000,
            co2Saved: 1.8,
            weight: 0.04,
            specs: "SATA III, 500MB/s read, 2.5-inch form factor",
            description: "Reliable SATA SSD. Good health, moderate usage."
        }
    ],
    mouse: [
        {
            name: "Lenovo Wireless Mouse (Black)",
            category: "Mouse",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 400,
            co2Saved: 0.8,
            weight: 0.08,
            specs: "Wireless, Ergonomic design, 1600 DPI, USB receiver",
            description: "Lenovo branded wireless mouse. Comfortable ergonomic design, perfect working condition."
        },
        {
            name: "Logitech G502 HERO Gaming Mouse",
            category: "Mouse",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 2500,
            co2Saved: 1.2,
            weight: 0.12,
            specs: "16K DPI, 11 programmable buttons, RGB lighting",
            description: "Premium gaming mouse with adjustable weights. Like new condition."
        },
        {
            name: "Logitech MX Master 3",
            category: "Mouse",
            condition: "Good",
            age: "2 years",
            estimatedValue: 4500,
            co2Saved: 1.5,
            weight: 0.14,
            specs: "4000 DPI, Multi-device, MagSpeed scroll wheel",
            description: "Professional productivity mouse. Minor wear on palm rest."
        },
        {
            name: "Razer DeathAdder V2",
            category: "Mouse",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 2000,
            co2Saved: 1.0,
            weight: 0.09,
            specs: "20K DPI, Optical switches, Ergonomic design",
            description: "Ergonomic gaming mouse. Excellent condition."
        }
    ],
    headphone: [
        {
            name: "Sony WH-1000XM4 Wireless Headphones",
            category: "Audio",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 12000,
            co2Saved: 4.5,
            weight: 0.25,
            specs: "Active noise cancellation, 30h battery, Premium sound",
            description: "Industry-leading wireless headphones. Minimal wear, excellent battery health."
        },
        {
            name: "Apple AirPods Pro (2nd Gen)",
            category: "Audio",
            condition: "Good",
            age: "1 year",
            estimatedValue: 11000,
            co2Saved: 3.2,
            weight: 0.06,
            specs: "Active noise cancellation, Spatial audio, MagSafe case",
            description: "Premium wireless earbuds. Good battery life, minor case scratches."
        },
        {
            name: "Bose QuietComfort 45",
            category: "Audio",
            condition: "Excellent",
            age: "8 months",
            estimatedValue: 14000,
            co2Saved: 4.0,
            weight: 0.24,
            specs: "Noise cancellation, 24h battery, Comfortable fit",
            description: "Premium over-ear headphones. Excellent noise cancellation."
        }
    ],
    smartphone: [
        {
            name: "Samsung Galaxy S21 5G",
            category: "Smartphone",
            condition: "Good",
            age: "2 years",
            estimatedValue: 15000,
            co2Saved: 15,
            weight: 0.17,
            specs: "6.2-inch display, Triple camera, 128GB storage",
            description: "Flagship smartphone in good condition. Minor scratches on back."
        },
        {
            name: "iPhone 13 Pro",
            category: "Smartphone",
            condition: "Excellent",
            age: "1 year",
            estimatedValue: 42000,
            co2Saved: 22,
            weight: 0.20,
            specs: "6.1-inch ProMotion display, Triple camera, 256GB",
            description: "Premium iPhone in excellent condition. 95% battery health."
        },
        {
            name: "OnePlus 9 Pro 5G",
            category: "Smartphone",
            condition: "Good",
            age: "2 years",
            estimatedValue: 14000,
            co2Saved: 12,
            weight: 0.20,
            specs: "6.7-inch 120Hz display, Quad camera, 128GB",
            description: "Flagship Android phone. Good condition with minor frame wear."
        }
    ]
};

// Smart detection function
function detectAndAnalyze(filename, buffer) {
    const filenameLower = filename.toLowerCase();

    // Pattern matching for accurate detection
    if (filenameLower.includes('calc') || filenameLower.includes('casio') || filenameLower.includes('scientific')) {
        return MOCK_DATABASE.calculator[Math.floor(Math.random() * MOCK_DATABASE.calculator.length)];
    }

    if (filenameLower.includes('legion') || filenameLower.includes('laptop') || filenameLower.includes('gaming') || filenameLower.includes('notebook')) {
        return MOCK_DATABASE.laptop[Math.floor(Math.random() * MOCK_DATABASE.laptop.length)];
    }

    if (filenameLower.includes('ssd') || filenameLower.includes('samsung') || filenameLower.includes('nvme') || filenameLower.includes('drive')) {
        return MOCK_DATABASE.ssd[Math.floor(Math.random() * MOCK_DATABASE.ssd.length)];
    }

    if (filenameLower.includes('mouse') || filenameLower.includes('logitech') || filenameLower.includes('g502')) {
        return MOCK_DATABASE.mouse[0];
    }

    if (filenameLower.includes('headphone') || filenameLower.includes('sony') || filenameLower.includes('audio') || filenameLower.includes('wh-')) {
        return MOCK_DATABASE.headphone[0];
    }

    if (filenameLower.includes('phone') || filenameLower.includes('galaxy') || filenameLower.includes('iphone') || filenameLower.includes('mobile')) {
        return MOCK_DATABASE.smartphone[0];
    }

    // Default fallback - randomly choose from all categories
    const allItems = [
        ...MOCK_DATABASE.calculator,
        ...MOCK_DATABASE.laptop,
        ...MOCK_DATABASE.ssd,
        ...MOCK_DATABASE.mouse,
        ...MOCK_DATABASE.headphone,
        ...MOCK_DATABASE.smartphone
    ];

    return allItems[Math.floor(Math.random() * allItems.length)];
}

// Main scan endpoint with smart mock data
router.post('/scan', (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err) {
            return res.status(500).json({ message: 'Upload failed', error: err.message });
        }

        try {
            if (!req.file) {
                return res.status(400).json({ message: 'No image uploaded' });
            }

            // Save image
            const fileName = `scan-${Date.now()}-${Math.round(Math.random() * 1000)}.jpg`;
            const uploadPath = `uploads/${fileName}`;
            fs.writeFileSync(uploadPath, req.file.buffer);
            const imageUrl = `/uploads/${fileName}`;

            console.log('🎯 Using Smart Mock Data for:', req.file.originalname);

            // Smart detection based on filename/patterns
            const mockData = detectAndAnalyze(req.file.originalname, req.file.buffer);

            // Calculate derived environmental metrics
            const co2 = mockData.co2Saved || 0;
            const weight = mockData.weight || 0.5;
            const treesEquivalent = Math.max(1, Math.round(co2 / 21)); // ~21kg CO2 per tree/year
            const waterSaved = Math.round(weight * 1500); // ~1500L water per kg of electronics
            const energySaved = Math.round(co2 * 3.5); // ~3.5 kWh per kg CO2

            // Format response to match expected structure
            const response = {
                imageUrl,
                product: {
                    name: mockData.name || 'Unknown Device',
                    category: mockData.category || 'Electronics',
                    condition: mockData.condition || 'Good',
                    brand: mockData.name?.split(' ')[0] || 'Generic',
                    estimatedAge: mockData.age || 'Unknown'
                },
                condition: {
                    overall: mockData.condition || 'Good',
                    details: mockData.description || 'No description available'
                },
                value: {
                    estimated: mockData.estimatedValue || 0,
                    min: Math.round((mockData.estimatedValue || 0) * 0.8),
                    max: Math.round((mockData.estimatedValue || 0) * 1.2),
                    range: {
                        min: Math.round((mockData.estimatedValue || 0) * 0.8),
                        max: Math.round((mockData.estimatedValue || 0) * 1.2)
                    }
                },
                environmental: {
                    co2Saved: co2,
                    treesEquivalent: treesEquivalent,
                    weight: weight,
                    waterSaved: waterSaved,
                    energySaved: energySaved,
                    impact: co2 > 20 ? 'high' : co2 > 5 ? 'medium' : 'low'
                },
                specifications: mockData.specs || 'No specifications available',
                age: mockData.age || 'Unknown',
                dataSource: 'Smart Mock Detection',
                recommendations: {
                    action: 'Consider selling this item!',
                    markets: [
                        { name: 'OLX India', url: 'https://www.olx.in/', commission: '0% fees' },
                        { name: 'Quikr', url: 'https://www.quikr.com/', commission: 'Free listing' },
                        { name: 'Facebook Marketplace', url: 'https://www.facebook.com/marketplace', commission: 'No fees' }
                    ],
                    tips: [
                        'Take clear photos',
                        'List under market value for quick sale',
                        'Mention condition honestly',
                        'Include original box/accessories if available'
                    ]
                }
            };

            console.log('✅ Mock analysis complete:', mockData.name);
            console.log('📦 Full response structure:', JSON.stringify(response, null, 2));

            res.json(response);

        } catch (error) {
            console.error('Error in mock analysis:', error);
            res.status(500).json({ message: 'Analysis failed', error: error.message });
        }
    });
});

// Product database endpoint
router.get('/products', (req, res) => {
    const products = [
        { _id: '1', name: 'iPhone 13', category: 'Smartphone', avgValue: 500, avgCO2: 20 },
        { _id: '2', name: 'Dell XPS 13', category: 'Laptop', avgValue: 800, avgCO2: 35 },
        { _id: '3', name: 'Samsung 512GB SSD', category: 'Component', avgValue: 70, avgCO2: 2.5 },
        { _id: '4', name: 'Logitech MX Master 3', category: 'Mouse', avgValue: 80, avgCO2: 1.5 },
        { _id: '5', name: 'Sony WH-1000XM4', category: 'Audio', avgValue: 250, avgCO2: 4 }
    ];

    res.json(products);
});

export default router;
