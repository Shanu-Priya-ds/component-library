// types/index.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}
 
export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}

function ProductDisplay({product, showDescription, showStockStatus, onAddToCart, children}:ProductDisplayProps){
  return(<>
    <img src={product.imageUrl} />
    <h4>{product.name}</h4>
    <p>{product.price}</p>
    {showDescription? <p>{product.description}</p>:""}
    {showStockStatus? product.inStock? <span>"In Stock"</span>:"":""}
    {children? children: ""}
    <button type="button" onClick={()=>onAddToCart?onAddToCart(product.id):undefined}>Add to Cart</button>
  </>);
}

export default ProductDisplay;