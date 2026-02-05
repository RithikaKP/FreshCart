# 🥑 FreshCart - Smart Grocery Inventory

A simple, intuitive web application to help you manage your grocery inventory, track expiry dates, and reduce food waste.

## 🌐 Live Demo

**[View Live Demo (Vercel) →](https://fresh-cart-six-lyart.vercel.app/)**

**[View Live Demo (GitHub Pages) →](https://rithikakp.github.io/FreshCart/)**

## ✨ Features

- **📅 Expiry Tracking**: Visual color-coded alerts (Red/Yellow/Green) help you identify items that need attention
- **📉 Low Stock Alerts**: Automatically flags items running low so you never run out of essentials
- **📝 Auto Shopping List**: Generates a shopping list based on expired or low-stock items
- **🔍 Search & Filter**: Quickly find items by name or category
- **📊 Smart Sorting**: Sort inventory by expiry date or quantity
- **🎨 Category Icons**: Visual icons for different food categories (Dairy, Vegetables, Fruits, Grains)
- **💾 Local Storage**: All data is saved locally in your browser

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No server or installation required!

### Installation

1. Clone the repository:
```bash
   git clone https://github.com/RithikaKP/FreshCart.git
```

2. Navigate to the project directory:
```bash
   cd FreshCart
```

3. Open `grocery.html` in your web browser:
```bash
   # On Windows
   start grocery.html

   # On macOS
   open grocery.html

   # On Linux
   xdg-open grocery.html
```

   Alternatively, you can simply double-click the `grocery.html` file.

## 📁 Project Structure
```
freshcart/
│
├── grocery.html       # Main HTML file
├── styles.css         # Styling and layout
├── script.js          # Application logic
└── README.md          # Project documentation
```

## 🎯 Usage

### Adding Items

1. Click on **Add Item** in the navigation bar
2. Fill in the item details:
   - Item Name
   - Quantity
   - Category (Dairy, Vegetables, Fruits, Grains, Other)
   - Expiry Date
3. Click **Add Item** to save

### Managing Inventory

- **Search**: Use the search bar to find items by name or category
- **Sort**: Click sort buttons to organize by expiry date or quantity
- **Edit**: Click the Edit button on any item card to modify it
- **Delete**: Click the Delete button to remove an item

### Visual Indicators

- 🟢 **Green Border**: Item is fresh and well-stocked
- 🟡 **Yellow Border**: Low stock (quantity ≤ 1)
- 🔴 **Red Border**: Expired item

### Shopping List

The app automatically generates a shopping list based on:
- Items with low stock (quantity ≤ 1)
- Items that are expired or expiring today

Navigate to the **Shopping List** tab to view items you need to restock.

## 🛠️ Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling with modern layout techniques (Grid, Flexbox)
- **JavaScript**: Application logic and interactivity
- **LocalStorage API**: Data persistence
- **Google Fonts**: Poppins font family

## 🎨 Color Scheme

- Primary Blue: `#007bff`
- Success Green: `#28a745`
- Warning Yellow: `#ffc107`
- Danger Red: `#dc3545`
- Background: `#f0f2f5`

## 🌟 Features Breakdown

### Expiry Detection
Items are automatically marked as expired when the expiry date is today or in the past.

### Low Stock Detection
Items with a quantity of 1 or less are automatically flagged as low stock.

### Search Functionality
Real-time search filters items by name or category as you type.

### Data Persistence
All inventory data is stored in your browser's localStorage, so your data persists between sessions.

## 📱 Responsive Design

FreshCart is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔒 Privacy

All data is stored locally in your browser. No data is sent to external servers, ensuring complete privacy of your inventory information.

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository

2. Create a feature branch
```bash
   git checkout -b feature/AmazingFeature
```

3. Commit your changes
```bash
   git commit -m 'Add some AmazingFeature'
```

4. Push to the branch
```bash
   git push origin feature/AmazingFeature
```

5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Add barcode scanning functionality
- [ ] Export/import inventory data
- [ ] Recipe suggestions based on available ingredients
- [ ] Nutrition information tracking
- [ ] Multi-user support with cloud sync
- [ ] Mobile app version
- [ ] Dark mode

## 🐛 Known Issues

- Date validation could be improved for edge cases
- No data backup/restore functionality yet

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Rithika KP**
- GitHub: [@RithikaKP](https://github.com/RithikaKP)

## 🙏 Acknowledgments

- Icons: Emoji characters for visual representation
- Font: Google Fonts (Poppins)
- Inspiration: Reducing food waste and promoting sustainable living

---

**Made with ❤️ to reduce food waste and make grocery management easier**
