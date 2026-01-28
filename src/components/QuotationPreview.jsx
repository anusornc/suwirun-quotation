import React, { useState } from 'react';
import ProductTable from './ProductTable';
import TeaBagIcon from './TeaBagIcon';
import { formatThaiDate, generateQuotationNumber } from '../utils/formatters';
import { generateQuotationPDF } from '../services/pdfGenerator';

const QuotationPreview = ({ data, collection, onClose }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      const filename = `Quotation_${data.quotationNumber}_${data.companyName.replace(/\s+/g, '_')}.pdf`;
      await generateQuotationPDF('quotation-content', filename);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('เกิดข้อผิดพลาดในการสร้าง PDF กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsGenerating(false);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        
        {/* PDF Content - This will be converted to PDF */}
        <div id="quotation-content" className="bg-white">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-emerald-900 text-white p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">บริษัท สุวิรุฬห์ ชาไทย จำกัด</h2>
                <p className="text-emerald-200 text-sm mt-1">THAI TEA SUWIRUN CO., LTD.</p>
                <p className="text-emerald-300 text-xs mt-2">
                  สำนักงาน : 123/15 ถนนสันคอกช้าง ต.เวียง อ.เมือง จ.เชียงราย 57000
                </p>
                <p className="text-emerald-300 text-xs">
                  โทร 053-712007 | E-mail: info@thaiteasuwirun.com
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-emerald-200">Quotation Number:</p>
                <p className="text-xl font-bold">{data.quotationNumber}</p>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Customer Info */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-stone-50 rounded-xl">
              <div>
                <p className="text-sm text-stone-500">เรียน</p>
                <p className="font-semibold text-stone-800">
                  {data.customerName} {data.customerPosition && `/ ${data.customerPosition}`}
                </p>
                <p className="text-stone-600">{data.companyName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-stone-500">วันที่</p>
                <p className="font-semibold text-stone-800">{formatThaiDate()}</p>
                <p className="text-xs text-stone-400 mt-1">Page 1/1</p>
              </div>
            </div>
            
            {/* Collection Title */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-emerald-800">ใบเสนอราคา / Quotation Price</h3>
              <p className="text-emerald-600 font-medium">{collection.name}</p>
              {data.discount > 0 && (
                <span className="inline-block mt-2 px-4 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                  ส่วนลดพิเศษ {data.discount}%
                </span>
              )}
            </div>
            
            {/* Product Table */}
            <ProductTable 
              products={collection.products} 
              discount={data.discount}
              packSize={collection.pack_size}
              packPrice={collection.pack_price}
            />
            
            {/* Product Images */}
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-stone-50 rounded-xl border border-emerald-100">
              <p className="text-center text-sm text-stone-500 mb-4">{collection.name}</p>
              <div className="flex justify-center gap-4 flex-wrap">
                {collection.products.slice(0, 6).map(product => (
                  <TeaBagIcon 
                    key={product.id} 
                    color={product.color} 
                    name={product.name_th || product.name}
                    imageUrl={product.image_url}
                    size="sm"
                  />
                ))}
              </div>
            </div>
            
            {/* Terms */}
            <div className="text-sm text-stone-600 space-y-1 p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p>• ยอดสั่งซื้อครบ 2,000 บาท (ไม่รวม Vat) จัดส่งฟรี</p>
              <p>• หากยอดสั่งซื้อไม่ถึง 2,000 บาท คิดค่าจัดส่ง 100 บาทต่อครั้ง</p>
              <p>• ราคาไม่รวมภาษีมูลค่าเพิ่ม 7%</p>
              <p>• ระยะเวลาสั่งซื้อล่วงหน้า 3-5 วัน เพื่อการจัดส่งที่เรียบร้อยยิ่งขึ้น</p>
              <p>• หากมีข้อสงสัยสามารถติดต่อทีมขายได้ตลอดเวลา</p>
            </div>
            
            {/* Sales Info */}
            <div className="text-center pt-4 border-t border-stone-200">
              <p className="text-stone-500 text-sm">ขอแสดงความนับถือ</p>
              <p className="font-semibold text-stone-800 text-lg mt-2">{data.salesName}</p>
              <p className="text-emerald-700">{data.salesPhone}</p>
            </div>
          </div>
        </div>
        
        {/* Actions - Not included in PDF */}
        <div className="p-6 bg-stone-50 rounded-b-2xl flex gap-4 justify-center no-print">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-stone-200 text-stone-700 rounded-xl font-medium hover:bg-stone-300 transition-colors"
          >
            แก้ไข
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-emerald-700 hover:to-emerald-800 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <span className="spinner"></span>
                กำลังสร้าง PDF...
              </>
            ) : (
              <>
                <span>📥</span> ดาวน์โหลด PDF
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuotationPreview;
