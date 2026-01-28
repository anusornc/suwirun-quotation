// Thai date formatter
export const formatThaiDate = (date = new Date()) => {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear() + 543;
  return `${day} / ${month} / ${year}`;
};

// Generate quotation number
export const generateQuotationNumber = () => {
  const now = new Date();
  const year = (now.getFullYear() + 543).toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `SQP${year}${month}${random}`;
};

// Format currency
export const formatCurrency = (amount, decimals = 2) => {
  return new Intl.NumberFormat('th-TH', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

// Calculate discounted price
export const calculateDiscount = (price, discountPercent) => {
  return price * (1 - discountPercent / 100);
};

// Parse Google Drive image URL to direct link
export const parseGoogleDriveUrl = (url) => {
  if (!url) return null;
  
  // Check if it's already a direct link
  if (url.includes('drive.google.com/uc?')) {
    return url;
  }
  
  // Extract file ID from various Google Drive URL formats
  let fileId = null;
  
  // Format: https://drive.google.com/file/d/FILE_ID/view
  const match1 = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match1) fileId = match1[1];
  
  // Format: https://drive.google.com/open?id=FILE_ID
  const match2 = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match2) fileId = match2[1];
  
  if (fileId) {
    return `https://drive.google.com/uc?export=view&id=${fileId}`;
  }
  
  // Return original URL if not a Google Drive link
  return url;
};
