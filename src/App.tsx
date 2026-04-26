import { useState } from 'react';
import './App.css'
import AlertBox from './components/AlertBox/AlertBox'
import ProductDisplay from './components/ProductDisplay/ProductDisplay'
import UserProfileCard from './components/UserProfileCard/UserProfileCard'





function App() {
  const [showAlert, setShowAlert] = useState(false);
  //tuple:settng state /destructuring
  const [showAlertForEdit, setShowAlertForEdit] = useState(false);//usestate is hooks, setting default value here

  const [cartItems, setCartItems] = useState<string[]>([]);

  const handleAddToCart = (productId: string) => {
    setCartItems([...cartItems, productId]);
    setShowAlert(true);
  };

  const handleEditUser = (userId: string) => {
    alert(`Editing user ${userId}`)
    setShowAlertForEdit(true);
  }

  const user = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Software Engineer',
    avatarUrl: 'https://www.freeiconspng.com/uploads/name-people-person-user-icon--icon-search-engine-1.png'
  };

  const product = {
    id: '1',
    name: 'Wireless Headphones',
    price: 199.99,
    description: 'High-quality wireless headphones with noise cancellation.',
    //imageUrl: 'https://m.media-amazon.com/images/I/81d0cHFscuL._AC_SY300_SX300_QL70_FMwebp_.jpg',
    inStock: false
  };

  return (
    <>
      <div className="p-4">
        {showAlert && (
          <AlertBox
            type="success"
            message="Product added to cart!"
            onClose={() => setShowAlert(false)}
          />
        )}


        {showAlertForEdit && (
          <AlertBox
            type="success"
            message="Your profile has been updated successfully!"
            onClose={() => setShowAlertForEdit(false)}
          >

            <p className="text-sm">You can now continue using the application.</p>
          </AlertBox>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">

          <UserProfileCard
            user={user}
            showEmail={true}
            showRole={true}
            onEdit={handleEditUser}
          >
            <div className="text-sm text-gray-500">
              Last login: 2 hours ago
            </div>
          </UserProfileCard>
          <ProductDisplay
            product={product}
            showDescription={true}
            showStockStatus={true}
            onAddToCart={handleAddToCart}
          >
            <div className="text-sm text-gray-500">
              Free shipping available
            </div>
          </ProductDisplay>
        </div>
      </div>
    </>
  )
}

export default App
