# Aura - Skincare eCommerce Website

A beautiful, modern skincare eCommerce website built with HTML, CSS, and vanilla JavaScript. Features a stunning lavender and pastel color palette with responsive design.
<img width="1878" height="785" alt="image" src="https://github.com/user-attachments/assets/dc495eb6-2a4e-4d85-a607-a03575854423" />
<img width="1875" height="986" alt="image" src="https://github.com/user-attachments/assets/1e740da0-d588-494d-b9a9-e683f95fac12" />
<img width="1884" height="810" alt="image" src="https://github.com/user-attachments/assets/7cc1f866-3f1c-4a44-a36c-225eacb6c6f8" />
<img width="1865" height="787" alt="image" src="https://github.com/user-attachments/assets/6215f007-b139-472e-9f15-1c443cb18c6f" />
<img width="1903" height="871" alt="image" src="https://github.com/user-attachments/assets/b4330d63-1756-4fec-834b-2c65d2d70f0e" />
<img width="1884" height="982" alt="image" src="https://github.com/user-attachments/assets/27c680a3-df96-40da-b0e9-abb03257db90" />

## 🌟 Features
## 🚀 Demo  
Check out the live demo here: https://skin-care-ecommerce-iota.vercel.app/ 

### **Home Page (`index.html`)**
- **Hero Section**: Eye-catching gradient background with compelling copy
- **Product Grid**: Displays skincare products with beautiful cards
- **Add to Cart**: One-click functionality to add products to cart
- **Wishlist**: Heart icon to save favorite products
- **Responsive Design**: Works perfectly on all devices

### **Login Page (`login.html`)**
- **Clean Form Design**: Modern login interface with lavender styling
- **Form Validation**: Ensures all fields are filled
- **Success Feedback**: User-friendly success messages

### **Cart Page (`cart.html`)**
- **Cart Management**: View all added items with images and details
- **Remove Items**: Easy removal of unwanted products
- **Price Calculation**: Automatic subtotal, shipping, and total calculation
- **Empty Cart State**: Beautiful empty cart message with call-to-action
- **Proceed to Billing**: Seamless checkout flow

### **Billing Page (`billing.html`)**
- **Order Summary**: Complete breakdown of cart items and costs
- **Customer Information Form**: Collect shipping details
- **Form Validation**: Ensures all required fields are completed
- **Order Confirmation**: Success message with order details
- **Cart Clearing**: Automatically clears cart after successful order

## 🎨 Design Features

### **Color Palette**
- **Primary Lavender**: `#967bb6` - Main brand color
- **Light Lavender**: `#b8a9c9` - Secondary elements
- **Soft Lavender**: `#e6e0f0` - Background accents
- **Pastel Pink**: `#f8d7da` - Wishlist and accent elements
- **Pastel Blue**: `#d1ecf1` - Additional accent color
- **Pastel Green**: `#d4edda` - Success states
- **Pastel Yellow**: `#fff3cd` - Warning states

### **Modern UI Elements**
- **Smooth Animations**: Hover effects and transitions
- **Card-based Design**: Clean product cards with shadows
- **Gradient Backgrounds**: Beautiful lavender gradients
- **Responsive Grid**: Adapts to all screen sizes
- **Sticky Navigation**: Always accessible header

## 🛠️ Technical Features

### **JavaScript Functionality**
- **Cart Management**: Add, remove, and track cart items
- **Wishlist System**: Save and manage favorite products
- **localStorage**: Persistent data storage across sessions
- **Price Calculations**: Automatic shipping and total calculations
- **Form Validation**: Client-side validation for all forms
- **Notifications**: Beautiful toast notifications for user feedback

### **Responsive Design**
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Perfect layout for tablets
- **Desktop Experience**: Full-featured desktop interface
- **Flexible Grid**: CSS Grid and Flexbox for layouts

## 📁 File Structure

```
skincare-ecommerce/
├── index.html          # Home page with product grid
├── login.html          # Login page with form
├── cart.html           # Shopping cart page
├── billing.html        # Checkout and billing page
├── style.css           # Complete styling with lavender theme
├── script.js           # All JavaScript functionality
└── README.md           # This file
```

## 🚀 Getting Started

### **Prerequisites**
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### **Installation**
1. Download all files to a folder
2. Open `index.html` in your web browser
3. Start exploring the website!

### **Usage**

#### **Browsing Products**
1. Visit the home page to see all skincare products
2. Click "Add to Cart" to add products to your cart
3. Click the heart icon to add products to your wishlist
4. View cart count in the navigation bar

#### **Managing Cart**
1. Click the cart icon in the navigation to view your cart
2. Remove items using the "Remove" button
3. View price breakdown (subtotal, shipping, total)
4. Click "Proceed to Billing" to checkout

#### **Checkout Process**
1. Review your order summary on the billing page
2. Fill in your shipping information
3. Click "Confirm Order" to complete purchase
4. Receive confirmation and return to home page

## 🎯 Key Features Explained

### **Product Data**
The website includes 6 sample skincare products:
- Lavender Hydrating Serum ($28.99)
- Rose Gold Face Cream ($34.99)
- Vitamin C Brightening Mask ($22.99)
- Aloe Vera Gel Cleanser ($18.99)
- Hyaluronic Acid Moisturizer ($26.99)
- Retinol Night Cream ($42.99)

### **Shopping Cart Logic**
- **Free Shipping**: Orders over $50
- **Standard Shipping**: $5.99 for orders under $50
- **Quantity Management**: Automatic quantity tracking
- **Persistent Storage**: Cart items saved in localStorage

### **Wishlist System**
- **Heart Icons**: Toggle wishlist status
- **Visual Feedback**: Active state styling
- **Persistent Storage**: Wishlist saved in localStorage

## 🎨 Customization

### **Adding Products**
Edit the `products` array in `script.js`:
```javascript
const products = [
    {
        id: 7,
        name: "Your Product Name",
        price: 29.99,
        image: "your-image-url.jpg",
        description: "Product description"
    }
    // Add more products...
];
```

### **Changing Colors**
Modify CSS variables in `style.css`:
```css
:root {
    --primary-lavender: #your-color;
    --light-lavender: #your-color;
    /* ... other colors */
}
```

### **Adding Pages**
1. Create new HTML file
2. Include the same header/footer structure
3. Add page-specific JavaScript functions
4. Update navigation links

## 📱 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🔧 Technical Details

### **Dependencies**
- **Font Awesome**: Icons (loaded via CDN)
- **No Frameworks**: Pure vanilla JavaScript
- **No Build Process**: Direct browser execution

### **Storage**
- **localStorage**: Cart and wishlist data
- **Session Persistence**: Data survives page refreshes
- **No Database**: Client-side only

### **Performance**
- **Optimized Images**: Responsive image loading
- **Minimal Dependencies**: Fast loading times
- **Efficient JavaScript**: Modern ES6+ features

## 🎉 Features Summary

✅ **Multi-page eCommerce website**  
✅ **Lavender and pastel color palette**  
✅ **Responsive design**  
✅ **Product cards with images and prices**  
✅ **Add to Cart functionality**  
✅ **Wishlist with heart icons**  
✅ **localStorage for data persistence**  
✅ **Cart page with item removal**  
✅ **Price calculations and shipping logic**  
✅ **Billing page with order summary**  
✅ **Customer information form**  
✅ **Order confirmation functionality**  
✅ **Clean, modern UI design**  
✅ **Semantic HTML5 structure**  
✅ **Vanilla JavaScript (no frameworks)**  

## 🚀 Ready to Use!

Your beautiful skincare eCommerce website is now complete and ready to use! Simply open `index.html` in your browser to start exploring the modern, bright Aura skincare store.

---

**Built with ❤️ using HTML, CSS, and JavaScript** 
