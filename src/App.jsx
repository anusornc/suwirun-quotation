import React, { useState, useEffect } from 'react';
import TeaBagIcon from './components/TeaBagIcon';
import QuotationPreview from './components/QuotationPreview';
import { getCollections, getSalesByCode, isUsingDemoData } from './services/googleSheets';
import { generateQuotationNumber, formatCurrency, calculateDiscount } from './utils/formatters';

function App() {
  // State
  const [collections, setCollections] = useState([]);
  const [selectedCollectionId, setSelectedCollectionId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPosition, setCustomerPosition] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [discount, setDiscount] = useState(0);
  const [salesCode, setSalesCode] = useState('');
  const [salesInfo, setSalesInfo] = useState(null);
  const [salesLoading, setSalesLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [quotationNumber, setQuotationNumber] = useState('');
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  
  // Load collections on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getCollections();
        setCollections(data);
        if (data.length > 0) {
          setSelectedCollectionId(data[0].id);
        }
        setIsDemoMode(isUsingDemoData());
      } catch (error) {
        console.error('Error loading collections:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);
  
  // Look up sales info when code changes
  useEffect(() => {
    const lookupSales = async () => {
      if (salesCode.length < 2) {
        setSalesInfo(null);
        return;
      }
      
      setSalesLoading(true);
      try {
        const info = await getSalesByCode(salesCode);
        setSalesInfo(info || null);
      } catch (error) {
        console.error('Error looking up sales:', error);
        setSalesInfo(null);
      } finally {
        setSalesLoading(false);
      }
    };
    
    const debounce = setTimeout(lookupSales, 300);
    return () => clearTimeout(debounce);
  }, [salesCode]);
  
  // Get selected collection
  const selectedCollection = collections.find(c => c.id === selectedCollectionId);
  
  // Calculate discounted price
  const discountedPrice = selectedCollection?.products?.[0]?.price 
    ? calculateDiscount(selectedCollection.products[0].price, discount)
    : 0;
  
  // Handle form submission
  const handleGenerateQuotation = () => {
    if (!customerName || !companyName || !salesInfo) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    setQuotationNumber(generateQuotationNumber());
    setShowPreview(true);
  };
  
  // Check if form is valid
  const isFormValid = customerName && companyName && salesInfo && selectedCollection;
  
  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-100 via-emerald-50 to-stone-100 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4" style={{ width: '48px', height: '48px', borderWidth: '4px' }}></div>
          <p className="text-stone-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-emerald-50 to-stone-100">
      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
      
      {/* Header */}
      <header className="relative bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 text-white py-8 shadow-2xl">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-4xl backdrop-blur-sm">
              🍵
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">สุวิรุฬห์ ชาไทย</h1>
              <p className="text-emerald-200 text-sm mt-1">ระบบขอใบเสนอราคา | Quotation Request System</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400"></div>
      </header>
      
      {/* Demo Mode Banner */}
      {isDemoMode && (
        <div className="bg-amber-100 border-b border-amber-200 py-2 px-4 text-center text-amber-800 text-sm">
          ⚠️ กำลังใช้ข้อมูลตัวอย่าง (Demo Mode) - ตั้งค่า Google Sheets เพื่อใช้ข้อมูลจริง
        </div>
      )}
      
      {/* Main Content */}
      <main className="relative max-w-4xl mx-auto px-6 py-8 space-y-8">
        
        {/* Collection Selection */}
        <section className="bg-white rounded-2xl shadow-xl p-6 border border-stone-200">
          <h2 className="text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700">📦</span>
            เลือก Collection
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collections.map(col => (
              <button
                key={col.id}
                onClick={() => setSelectedCollectionId(col.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedCollectionId === col.id 
                    ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-100' 
                    : 'border-stone-200 hover:border-emerald-300 hover:bg-stone-50'
                }`}
              >
                <h3 className="font-bold text-stone-800">{col.name}</h3>
                <p className="text-sm text-stone-500 mt-1">{col.description}</p>
                <p className="text-xs text-emerald-600 mt-2">{col.products?.length || 0} รายการ</p>
              </button>
            ))}
          </div>
          
          {/* Selected Collection Products */}
          {selectedCollection && (
            <div className="mt-6 p-6 bg-gradient-to-br from-emerald-50 to-stone-50 rounded-xl">
              <p className="text-center text-sm text-stone-500 mb-4">
                สินค้าใน {selectedCollection.name}
              </p>
              <div className="flex justify-center gap-6 flex-wrap">
                {selectedCollection.products?.map(product => (
                  <TeaBagIcon 
                    key={product.id} 
                    color={product.color} 
                    name={product.name_th || product.name}
                    imageUrl={product.image_url}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
        
        {/* Customer Info */}
        <section className="bg-white rounded-2xl shadow-xl p-6 border border-stone-200">
          <h2 className="text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-700">👤</span>
            ข้อมูลลูกค้า
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">
                ชื่อลูกค้า <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="เช่น คุณสมศรี"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">ตำแหน่ง</label>
              <input
                type="text"
                value={customerPosition}
                onChange={(e) => setCustomerPosition(e.target.value)}
                placeholder="เช่น ผู้จัดการฝ่ายจัดซื้อ"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-600 mb-2">
                ชื่อบริษัท/องค์กร <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="เช่น บริษัท เอบีซี จำกัด"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              />
            </div>
          </div>
        </section>
        
        {/* Discount */}
        <section className="bg-white rounded-2xl shadow-xl p-6 border border-stone-200">
          <h2 className="text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-700">💰</span>
            ส่วนลด
          </h2>
          
          <div className="flex flex-wrap gap-3 mb-4">
            {[0, 5, 10, 11, 15, 20].map(d => (
              <button
                key={d}
                onClick={() => setDiscount(d)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  discount === d 
                    ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-200' 
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {d === 0 ? 'ราคากลาง' : `ลด ${d}%`}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-stone-600">หรือระบุเอง:</label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(Math.max(0, Math.min(50, Number(e.target.value))))}
              className="w-24 px-4 py-2 rounded-xl border border-stone-300 focus:border-emerald-500 outline-none text-center"
              min="0"
              max="50"
            />
            <span className="text-stone-600">%</span>
          </div>
          
          {discount > 0 && selectedCollection && (
            <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200">
              <p className="text-emerald-800">
                ราคาหลังส่วนลด: <span className="font-bold text-2xl">{formatCurrency(discountedPrice)}</span> บาท/ซอง
                <span className="text-sm text-emerald-600 ml-2">
                  (จากเดิม {formatCurrency(selectedCollection.products?.[0]?.price || 0)} บาท)
                </span>
              </p>
            </div>
          )}
        </section>
        
        {/* Sales Info */}
        <section className="bg-white rounded-2xl shadow-xl p-6 border border-stone-200">
          <h2 className="text-xl font-bold text-stone-800 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-700">👔</span>
            ข้อมูลเซลล์
          </h2>
          
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-stone-600 mb-2">
                รหัสเซลล์ <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={salesCode}
                  onChange={(e) => setSalesCode(e.target.value.toUpperCase())}
                  placeholder="เช่น S001"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all uppercase"
                />
                {salesLoading && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="spinner"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {salesInfo && (
            <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center text-2xl">
                👤
              </div>
              <div>
                <p className="font-semibold text-stone-800">{salesInfo.name}</p>
                <p className="text-purple-700">{salesInfo.phone}</p>
              </div>
              <span className="ml-auto text-green-600 text-2xl">✓</span>
            </div>
          )}
          
          {salesCode && !salesInfo && !salesLoading && (
            <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-200 text-red-700">
              ⚠️ ไม่พบรหัสเซลล์นี้ในระบบ
            </div>
          )}
          
          {isDemoMode && (
            <p className="mt-3 text-xs text-stone-400">
              💡 รหัสทดสอบ: S001, S002, S003
            </p>
          )}
        </section>
        
        {/* Generate Button */}
        <div className="text-center pt-4">
          <button
            onClick={handleGenerateQuotation}
            disabled={!isFormValid}
            className="px-12 py-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 text-white text-xl font-bold rounded-2xl shadow-2xl shadow-emerald-300 hover:shadow-emerald-400 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            📄 สร้างใบเสนอราคา
          </button>
          <p className="mt-3 text-sm text-stone-500">
            {!isFormValid ? 'กรอกข้อมูลให้ครบถ้วนเพื่อสร้างใบเสนอราคา' : 'พร้อมสร้างใบเสนอราคา!'}
          </p>
        </div>
      </main>
      
      {/* Preview Modal */}
      {showPreview && selectedCollection && (
        <QuotationPreview 
          data={{
            customerName,
            customerPosition: customerPosition || '',
            companyName,
            discount,
            salesCode,
            salesName: salesInfo?.name,
            salesPhone: salesInfo?.phone,
            quotationNumber
          }}
          collection={selectedCollection}
          onClose={() => setShowPreview(false)}
        />
      )}
      
      {/* Footer */}
      <footer className="relative mt-12 py-6 bg-stone-800 text-stone-400 text-center text-sm">
        <p>© 2568 บริษัท สุวิรุฬห์ ชาไทย จำกัด | ระบบขอใบเสนอราคา v1.0</p>
      </footer>
    </div>
  );
}

export default App;
