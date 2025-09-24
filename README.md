# Product Listing App with API Integration

A modern React.js application that displays a list of products fetched from an API endpoint, styled with Bootstrap 5.

## Features

### 🔗 API Integration
- **Endpoint**: `https://localhost:7222/api/Products`
- **Method**: GET
- **Response Format**: 
  ```json
  [
    {
      "id": 1,
      "name": "Laptop",
      "price": 999.99
    },
    {
      "id": 2,
      "name": "Mouse", 
      "price": 29.99
    }
  ]
  ```

### 🎨 UI Features
- **Loading State**: Shows spinner while fetching data
- **Error Handling**: Displays error message if API call fails
- **Search Functionality**: Search products by name
- **Sorting**: Sort by name, price (low to high/high to low), rating
- **Responsive Design**: Works on all screen sizes
- **Modern Bootstrap 5 Styling**: Clean, professional appearance

### 🛠 Data Enhancement
Since the API only provides basic product information (`id`, `name`, `price`), the app automatically enhances each product with:
- **Placeholder Images**: Random images from Picsum Photos
- **Default Category**: "General" category for all products
- **Generated Ratings**: Random ratings between 3.5-5 stars
- **Auto-generated Descriptions**: Basic descriptions based on product names

## 🚀 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm start
   ```

3. **Access the App:**
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 How It Works

1. **API Call**: On component mount, makes GET request to the API endpoint
2. **Data Transformation**: Enhances basic API data with additional properties for better UX
3. **State Management**: Uses React hooks for loading, error, and data states
4. **Real-time Search**: Filters products as you type
5. **Error Recovery**: Provides retry functionality if API call fails

## 🔧 API Requirements

- The API server should be running on `https://localhost:7222`
- CORS should be configured to allow requests from `http://localhost:3000`
- API should return JSON array with objects containing `id`, `name`, and `price` fields

## 📝 Notes

- **HTTPS Localhost**: The API uses HTTPS on localhost, ensure your API server supports this
- **CORS**: Make sure your API server has CORS enabled for the React app's origin
- **Error Handling**: The app gracefully handles network errors and displays user-friendly messages
- **Fallback Images**: If product images fail to load, placeholder images are shown

## 🎯 Future Enhancements

- Add shopping cart functionality
- Implement product detail pages
- Add pagination for large product lists
- Include more product properties in API response
- Add product categories and filtering