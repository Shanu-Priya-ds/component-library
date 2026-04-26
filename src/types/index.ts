/** Controls the visual style and color scheme of the AlertBox */
export type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface AlertBoxProps {
  /** Visual style of the alert: 'success' (green), 'error' (red), 'warning' (yellow), 'info' (blue) */
  type: AlertType;
  /** Main text to display inside the alert */
  message: string;
  /** Optional callback fired when the close (×) button is clicked. If omitted, no close button is shown */
  onClose?: () => void;
  /** Optional extra content rendered below the message */
  children?: React.ReactNode;
}

export interface User {
  /** Unique identifier for the user — passed back in onEdit callback */
  id: string;
  name: string;
  email: string;
  role: string;
  /** URL for the user's avatar image. Falls back to a broken image if omitted */
  avatarUrl?: string;
}

export interface UserProfileCardProps {
  /** User object containing id, name, email, role, and optional avatarUrl */
  user: User;
  /** When true, displays the user's email below their name */
  showEmail?: boolean;
  /** When true, displays the user's role below their email */
  showRole?: boolean;
  /** Optional callback fired with the user's id when Edit Profile is clicked */
  onEdit?: (userId: string) => void;
  /** Optional extra content rendered at the bottom of the card (e.g. last login info) */
  children?: React.ReactNode;
}

export interface Product {
  /** Unique identifier for the product — passed back in onAddToCart callback */
  id: string;
  name: string;
  price: number;
  description: string;
  /** URL for the product image. Renders a broken image placeholder if omitted */
  imageUrl?: string;
  /** Controls whether the "In Stock" badge is shown (requires showStockStatus to be true) */
  inStock: boolean;
}

export interface ProductDisplayProps {
  /** Product object containing id, name, price, description, imageUrl, and inStock */
  product: Product;
  /** When true, displays the product description */
  showDescription?: boolean;
  /** When true, displays "In Stock" badge if product.inStock is true */
  showStockStatus?: boolean;
  /** Optional callback fired with the product's id when Add to Cart is clicked */
  onAddToCart?: (productId: string) => void;
  /** Optional extra content rendered above the Add to Cart button (e.g. shipping info) */
  children?: React.ReactNode;
}