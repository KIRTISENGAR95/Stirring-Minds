import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
export function initializeStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // Initialize users.json
  const usersPath = path.join(DATA_DIR, 'users.json');
  if (!fs.existsSync(usersPath)) {
    fs.writeFileSync(usersPath, JSON.stringify([], null, 2));
  }

  // Initialize deals.json with sample data
  const dealsPath = path.join(DATA_DIR, 'deals.json');
  if (!fs.existsSync(dealsPath)) {
    const sampleDeals = [
      {
        id: '1',
        title: 'AWS Credits - $5,000',
        description: 'Get $5,000 in AWS credits for your startup. Perfect for hosting, databases, and cloud infrastructure.',
        category: 'Cloud Services',
        partner: 'Amazon Web Services',
        discount: '$5,000 Credits',
        accessLevel: 'public',
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        eligibility: 'Early-stage startups only',
        terms: 'Valid for 12 months. New AWS accounts only.',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Notion Pro - 50% Off',
        description: 'Get 50% off Notion Pro for your team. Organize your startup with the best workspace tool.',
        category: 'Productivity',
        partner: 'Notion',
        discount: '50% Off',
        accessLevel: 'public',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
        eligibility: 'Teams up to 10 members',
        terms: 'Annual subscription. First year only.',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Stripe Processing Fee Reduction',
        description: 'Reduce your Stripe processing fees by 0.5%. Save thousands on transaction costs.',
        category: 'Payment Processing',
        partner: 'Stripe',
        discount: '0.5% Fee Reduction',
        accessLevel: 'locked',
        imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
        eligibility: 'Verified startups with $10k+ monthly revenue',
        terms: 'Requires verification. Minimum $10k monthly revenue.',
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        title: 'Figma Professional - Free',
        description: 'Free Figma Professional plan for your design team. Build beautiful products faster.',
        category: 'Design Tools',
        partner: 'Figma',
        discount: '100% Off',
        accessLevel: 'public',
        imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
        eligibility: 'Design teams',
        terms: 'Valid for 6 months. Up to 5 team members.',
        createdAt: new Date().toISOString()
      },
      {
        id: '5',
        title: 'Google Cloud Credits - $10,000',
        description: 'Exclusive $10,000 in Google Cloud credits. Scale your infrastructure with confidence.',
        category: 'Cloud Services',
        partner: 'Google Cloud',
        discount: '$10,000 Credits',
        accessLevel: 'locked',
        imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
        eligibility: 'Verified startups with traction',
        terms: 'Requires verification. Minimum 6 months in operation.',
        createdAt: new Date().toISOString()
      },
      {
        id: '6',
        title: 'Slack Pro - 30% Off',
        description: 'Get 30% off Slack Pro for better team communication and collaboration.',
        category: 'Communication',
        partner: 'Slack',
        discount: '30% Off',
        accessLevel: 'public',
        imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
        eligibility: 'Teams of any size',
        terms: 'Annual subscription. First year discount.',
        createdAt: new Date().toISOString()
      }
    ];
    fs.writeFileSync(dealsPath, JSON.stringify(sampleDeals, null, 2));
  }

  // Initialize claims.json
  const claimsPath = path.join(DATA_DIR, 'claims.json');
  if (!fs.existsSync(claimsPath)) {
    fs.writeFileSync(claimsPath, JSON.stringify([], null, 2));
  }
}

// Read from JSON file
export function readData(fileName) {
  try {
    const filePath = path.join(DATA_DIR, `${fileName}.json`);
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error);
    return [];
  }
}

// Write to JSON file
export function writeData(fileName, data) {
  try {
    const filePath = path.join(DATA_DIR, `${fileName}.json`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing ${fileName}:`, error);
    return false;
  }
}
