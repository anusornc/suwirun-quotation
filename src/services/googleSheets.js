import Papa from 'papaparse';

// ===========================================
// 🔧 CONFIG: ใส่ URL ของ Google Sheets ที่นี่
// ===========================================
// วิธีทำ:
// 1. เปิด Google Sheets
// 2. ไปที่ File → Share → Publish to web
// 3. เลือก Sheet ที่ต้องการ → Format: CSV
// 4. คลิก Publish → Copy link มาใส่ด้านล่าง

const SHEETS_CONFIG = {
  // ใส่ URL ของแต่ละ Sheet ที่นี่
  collections: import.meta.env.VITE_SHEET_COLLECTIONS || '',
  products: import.meta.env.VITE_SHEET_PRODUCTS || '',
  sales: import.meta.env.VITE_SHEET_SALES || '',
};

// ===========================================
// Demo Data (ใช้เมื่อยังไม่ได้ตั้งค่า Google Sheets)
// ===========================================
const DEMO_COLLECTIONS = [
  {
    id: 'authentic',
    name: 'Authentic Collection',
    description: 'ชาคุณภาพพรีเมียม รสชาติดั้งเดิม',
    pack_size: '100TB',
    pack_price: 280,
    carton_size: '6 packs x 100TB = 600TB'
  },
  {
    id: 'premium',
    name: 'Premium Collection', 
    description: 'ชาพรีเมียมระดับสูง คัดสรรพิเศษ',
    pack_size: '50TB',
    pack_price: 200,
    carton_size: '4 packs x 50TB = 200TB'
  }
];

const DEMO_PRODUCTS = [
  { id: 1, name: 'Earlgrey Tea', name_th: 'ชาเอิร์ลเกรย์', size: '2g', price: 2.80, collection_id: 'authentic', color: '#2D5A3D', image_url: '' },
  { id: 2, name: 'English Breakfast Tea', name_th: 'ชาอิงลิชเบรคฟาสต์', size: '2g', price: 2.80, collection_id: 'authentic', color: '#8B4513', image_url: '' },
  { id: 3, name: 'Green Tea Honey Lemon', name_th: 'ชาเขียวน้ำผึ้งมะนาว', size: '2g', price: 2.80, collection_id: 'authentic', color: '#9ACD32', image_url: '' },
  { id: 4, name: 'Organic Green Tea', name_th: 'ชาเขียวออร์แกนิค', size: '2g', price: 2.80, collection_id: 'authentic', color: '#228B22', image_url: '' },
  { id: 5, name: 'Jasmine Tea', name_th: 'ชามะลิ', size: '2g', price: 2.80, collection_id: 'authentic', color: '#DDA0DD', image_url: '' },
  { id: 6, name: 'Peach Black Tea', name_th: 'ชาดำพีช', size: '2g', price: 2.80, collection_id: 'authentic', color: '#CD853F', image_url: '' },
  { id: 7, name: 'Oolong Tea', name_th: 'ชาอู่หลง', size: '2.5g', price: 3.50, collection_id: 'premium', color: '#8B7355', image_url: '' },
  { id: 8, name: 'White Tea', name_th: 'ชาขาว', size: '2g', price: 4.00, collection_id: 'premium', color: '#F5F5DC', image_url: '' },
  { id: 9, name: 'Pu-erh Tea', name_th: 'ชาผู่เอ๋อ', size: '3g', price: 3.80, collection_id: 'premium', color: '#3D2914', image_url: '' },
  { id: 10, name: 'Matcha Green Tea', name_th: 'ชาเขียวมัทฉะ', size: '2g', price: 4.50, collection_id: 'premium', color: '#7CFC00', image_url: '' },
];

const DEMO_SALES = [
  { code: 'S001', name: 'รดาดาว รุ่งโรจน์ชำนาญกิจ', phone: '081-7814925', email: 'rada@suwirun.com' },
  { code: 'S002', name: 'สมชาย ใจดี', phone: '089-1234567', email: 'somchai@suwirun.com' },
  { code: 'S003', name: 'วิภา สุขสันต์', phone: '086-9876543', email: 'wipa@suwirun.com' },
];

// ===========================================
// Helper Functions
// ===========================================

// Fetch and parse CSV from URL
const fetchCSV = async (url) => {
  if (!url) return null;
  
  try {
    const response = await fetch(url);
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true,
        complete: (results) => resolve(results.data),
        error: (error) => reject(error)
      });
    });
  } catch (error) {
    console.error('Error fetching CSV:', error);
    return null;
  }
};

// ===========================================
// API Functions
// ===========================================

// Get all collections with their products
export const getCollections = async () => {
  try {
    // Try to fetch from Google Sheets
    const collectionsData = await fetchCSV(SHEETS_CONFIG.collections);
    const productsData = await fetchCSV(SHEETS_CONFIG.products);
    
    // Use demo data if Google Sheets not configured
    const collections = collectionsData || DEMO_COLLECTIONS;
    const products = productsData || DEMO_PRODUCTS;
    
    // Map products to collections
    return collections.map(collection => ({
      ...collection,
      products: products.filter(p => p.collection_id === collection.id)
    }));
  } catch (error) {
    console.error('Error getting collections:', error);
    // Return demo data on error
    return DEMO_COLLECTIONS.map(collection => ({
      ...collection,
      products: DEMO_PRODUCTS.filter(p => p.collection_id === collection.id)
    }));
  }
};

// Get single collection by ID
export const getCollectionById = async (id) => {
  const collections = await getCollections();
  return collections.find(c => c.id === id);
};

// Get sales person by code
export const getSalesByCode = async (code) => {
  try {
    const salesData = await fetchCSV(SHEETS_CONFIG.sales);
    const sales = salesData || DEMO_SALES;
    return sales.find(s => s.code.toUpperCase() === code.toUpperCase());
  } catch (error) {
    console.error('Error getting sales:', error);
    return DEMO_SALES.find(s => s.code.toUpperCase() === code.toUpperCase());
  }
};

// Get all sales (for dropdown)
export const getAllSales = async () => {
  try {
    const salesData = await fetchCSV(SHEETS_CONFIG.sales);
    return salesData || DEMO_SALES;
  } catch (error) {
    console.error('Error getting all sales:', error);
    return DEMO_SALES;
  }
};

// Check if using demo data
export const isUsingDemoData = () => {
  return !SHEETS_CONFIG.collections || !SHEETS_CONFIG.products || !SHEETS_CONFIG.sales;
};
