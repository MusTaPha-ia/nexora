'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function ProductPage({ params }) {
  const { id } = params;
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { data: session } = useSession();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products?id=${id}`);
        if (!res.ok) throw new Error('Failed to fetch product');
        const data = await res.json();
        // Assuming the API returns a single product when id is provided
        // Adjust based on your actual API response
        setProduct(data.product || data[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-500">Error: {error}</div>;
  if (!product) return <div className="p-8">Product not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Product Image */}
        <div className="w-full lg:w-1/2">
          <Image
            src={product.fileUrl || '/placeholder.png?text=No+Image'}
            alt={product.title}
            className="rounded-xl shadow-lg"
            width={800}
            height={600}
          />
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
          <p className="text-gray-600">{product.description}</p>
          
          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-bold text-indigo-600">
              ${product.price}
            </span>
            {product.isFeatured && (
              <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                Featured
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-4 text-sm text-gray-500">
            <span>
              Category:{" "}
              <Link
                href={`/category/${product.category.slug}`}
                className="text-indigo-600 hover:underline"
              >
                {product.category.name}
              </Link>
            </span>
            <span>•</span>
            <span>
              By:{" "}
              <Link
                href={`/seller/${product.seller.id}`}
                className="text-indigo-600 hover:underline"
              >
                {product.seller.name || product.seller.email}
              </Link>
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-4">
            {session ? (
              <>
                <button
                  onClick={async () => {
                    // Handle download/purchase logic
                    alert('Purchase functionality would be implemented here');
                  }}
                  className="flex-1 px-4 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Buy Now
                </button>
                {product.sellerId === session.user?.id && (
                  <Link
                    href={`/seller/products/${product.id}/edit`}
                    className="flex-1 px-4 py-3 border border-indigo-600 text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    Edit Product
                  </Link>
                )}
              </>
            ) : (
              <Link
                href="/login"
                className="flex-1 px-4 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Login to Buy
              </Link>
            )}
          </div>

          {/* Reviews Section (placeholder) */}
          <div className="mt-10 pt-6 border-t border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Reviews ({product.reviews?.length || 0})
            </h2>
            {/* Reviews would be listed here */}
          </div>
        </div>
      </div>

      {/* Related Products (placeholder) */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          You May Also Like
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Related products would be fetched and displayed here */}
        </div>
      </div>
    </div>
  );
}