import React from 'react'
import ProductCardSkeleton from './ProductCardSkeleton'

const ProductsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
        ))}
    </div>
  )
}

export default ProductsSkeleton