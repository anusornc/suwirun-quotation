import React from 'react';
import { formatCurrency, calculateDiscount } from '../utils/formatters';

const ProductTable = ({ products, discount, packSize, packPrice }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-stone-200 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gradient-to-r from-emerald-700 to-emerald-800 text-white">
            <th className="py-3 px-4 text-left font-medium w-12">ที่</th>
            <th className="py-3 px-4 text-left font-medium">รายการชา / รสชาติ</th>
            <th className="py-3 px-4 text-center font-medium w-20">ขนาด</th>
            <th className="py-3 px-4 text-right font-medium w-24">ราคา/ซอง</th>
            {discount > 0 && (
              <th className="py-3 px-4 text-right font-medium w-24">หลังลด</th>
            )}
            <th className="py-3 px-4 text-right font-medium w-28">{packSize}</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => {
            const discountedPrice = calculateDiscount(product.price, discount);
            const discountedPackPrice = calculateDiscount(packPrice, discount);
            
            return (
              <tr 
                key={product.id} 
                className={`border-b border-stone-100 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-stone-50'
                } hover:bg-emerald-50 transition-colors`}
              >
                <td className="py-3 px-4 text-stone-600">{index + 1}</td>
                <td className="py-3 px-4 font-medium text-stone-800">{product.name}</td>
                <td className="py-3 px-4 text-center text-stone-600">{product.size}</td>
                <td className="py-3 px-4 text-right text-stone-600">
                  {discount > 0 ? (
                    <span className="line-through">{formatCurrency(product.price)}</span>
                  ) : (
                    formatCurrency(product.price)
                  )}
                </td>
                {discount > 0 && (
                  <td className="py-3 px-4 text-right font-semibold text-emerald-700">
                    {formatCurrency(discountedPrice)}
                  </td>
                )}
                <td className="py-3 px-4 text-right font-semibold text-stone-800">
                  {formatCurrency(discountedPackPrice, 0)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
