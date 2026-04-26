import type { ProductDisplayProps } from "../../types";

/**
 * ProductDisplay — displays a product card with image, name, price, and optional details.
 *
 * @example
 * // Minimal usage
 * <ProductDisplay product={product} />
 *
 * // Full usage with all optional props
 * <ProductDisplay
 *   product={product}
 *   showDescription={true}
 *   showStockStatus={true}
 *   onAddToCart={(productId) => console.log('Added', productId)}
 * >
 *   <p className="text-sm text-gray-500">Free shipping available</p>
 * </ProductDisplay>
 *
 * Note: "In Stock" badge only appears when both showStockStatus is true AND product.inStock is true.
 */
function ProductDisplay({ product, showDescription, showStockStatus, onAddToCart, children }: ProductDisplayProps) {
  return (<div className="max-w-sm box-border px-4 py-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition flex flex-col items-center gap-3">
    <img src={product.imageUrl} alt="Product image not available"/>
    <h5 className="text-xl font-semibold tracking-tight text-gray-900">{product.name}</h5>
    <p className="text-red-500">{product.price}</p>
    {showDescription ? <p className="text-gray-500 mt-2 text-center">{product.description}</p> : ""}
    {showStockStatus ?  <span className="text-green-500">{product.inStock ? "In Stock" : "Out of Stock"}</span>  : ""}
    {children ? children : ""}
    <button className="mt-4  w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-500" 
    type="button" onClick={() => onAddToCart ? onAddToCart(product.id) : undefined}>Add to Cart</button>
  </div>);
}

export default ProductDisplay;