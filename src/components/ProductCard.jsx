import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product._id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-64 overflow-hidden bg-gray-200">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 truncate group-hover:text-orange-600">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 mt-1 truncate">
            {product.seller?.shopName || product.seller?.name}
          </p>
          
          <div className="flex items-center justify-between mt-3">
            <span className="text-xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            
            {product.rating > 0 && (
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="text-sm text-gray-600 ml-1">
                  {product.rating.toFixed(1)} ({product.numReviews})
                </span>
              </div>
            )}
          </div>
          
          {product.stock === 0 && (
            <span className="inline-block mt-2 text-xs text-red-600 font-semibold">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
