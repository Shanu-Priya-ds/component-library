# React Component Library

A collection of reusable React + TypeScript components styled with Tailwind CSS.

---

## Components

### AlertBox

Displays a styled notification banner with four visual types.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `type` | `'success' \| 'error' \| 'warning' \| 'info'` | Yes | Controls color scheme |
| `message` | `string` | Yes | Main text shown in the alert |
| `onClose` | `() => void` | No | Fires when × is clicked. Omit to hide the button |
| `children` | `ReactNode` | No | Extra content rendered below the message |

```tsx
// Basic
<AlertBox type="success" message="Saved!" onClose={() => setShow(false)} />

// With children
<AlertBox type="warning" message="Low stock">
  <p className="text-sm">Only 2 items left.</p>
</AlertBox>
```

---

### UserProfileCard

Displays a user's avatar, name, and optional details.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `user` | `User` | Yes | User object with id, name, email, role, avatarUrl |
| `showEmail` | `boolean` | No | Show the user's email |
| `showRole` | `boolean` | No | Show the user's role |
| `onEdit` | `(userId: string) => void` | No | Fires with user id when Edit Profile is clicked |
| `children` | `ReactNode` | No | Extra content at the bottom of the card |

```tsx
// Minimal
<UserProfileCard user={user} />

// Full
<UserProfileCard user={user} showEmail showRole onEdit={(id) => handleEdit(id)}>
  <p className="text-sm text-gray-500">Last login: 2 hours ago</p>
</UserProfileCard>
```

> **Note:** The Edit Profile button always renders. Without `onEdit`, clicking it does nothing.

---

### ProductDisplay

Displays a product card with image, name, price, and optional details.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `product` | `Product` | Yes | Product object with id, name, price, description, imageUrl, inStock |
| `showDescription` | `boolean` | No | Show the product description |
| `showStockStatus` | `boolean` | No | Show In Stock / Out of Stock badge |
| `onAddToCart` | `(productId: string) => void` | No | Fires with product id when Add to Cart is clicked |
| `children` | `ReactNode` | No | Extra content above the Add to Cart button |

```tsx
// Minimal
<ProductDisplay product={product} />

// Full
<ProductDisplay product={product} showDescription showStockStatus onAddToCart={(id) => handleAdd(id)}>
  <p className="text-sm text-gray-500">Free shipping available</p>
</ProductDisplay>
```

> **Note:** Stock badge shows "In Stock" or "Out of Stock" only when `showStockStatus` is `true`.

---

## Reflection

### How did you handle optional props in your components?
- Used ternary operator to check if the value is present,
  - check true for the attributes showEmail, showRole, showDescription, showStockStatus. If yes create html element, otherwise dont show those fields.
  - for the function passed as prop: load only when it is not undefined
  - for children elements passed as prop: add children if value present, otherwise dont load the children attribute. 
### What considerations did you make when designing the component interfaces?
- Grouped User and Product into their own interfaces instead of passing fields individually — it makes the component easier to call and the shape reusable
- Some props are optional — to keep the component flexible so callers only pass what they need
### How did you ensure type safety across your components?
- created an interface for each component and passed the interface object to the component function parameter
- Using AlertType = 'success' | 'error' | 'warning' | 'info' (a union type) prevents passing an invalid string
- TypeScript will give an error at the call site if a required prop like user or product is missing

### What challenges did you face when implementing component composition?
- Faced a challenge in passing the function as a props to the component and callback the function with parameter passed from the child. 
- Understood that function with parameter cannot be passed inside the curly brackets, the function reference should be passed. 
- Created an anonymous function and called the callback function with parameter.