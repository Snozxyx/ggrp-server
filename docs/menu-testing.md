# Menu Browser Testing Guide

## Quick Start

To test the menu component in your browser, follow these steps:

### Method 1: Using the Development Server (Recommended)

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev:cef
   ```
   This will start Parcel dev server on port 1234.

3. **Open the menu test page**:
   ```
   http://localhost:1234?test=menu
   ```

4. **Alternative: Open the dedicated test file**:
   ```
   Open: menu-test.html
   ```

### Method 2: Direct Testing with Menu Test File

1. **Start the development server first**:
   ```bash
   npm run dev:cef
   ```

2. **Open the menu-test.html file** in your browser directly, or serve it through a local server.

## Test Features

The menu test includes:

### 🧪 Test Controls Panel
- **Basic Menu**: Simple menu with text options
- **Color Picker Menu**: Menu with color selection controls  
- **List Selection Menu**: Menu with dropdown/list selections
- **Complex Menu**: Advanced menu with all features combined
- **Close Menu**: Closes any open menu
- **Toggle Cursor**: Enables/disables mouse interaction

### 🎮 Keyboard Controls
- `↑` `↓` - Navigate through menu items
- `Enter` - Select/confirm current item
- `←` `→` - Change values in list/range items
- `Backspace` - Close menu
- `Mouse` - Click to interact (when cursor enabled)

### 🎨 Menu Types Available
1. **Select Items**: Basic clickable menu items
2. **List Items**: Items with left/right navigation options
3. **Range Items**: Numeric range selection (1-10, etc.)
4. **Color Items**: Full HSL/RGB color picker integration

### 🖼️ Visual Themes
The menu supports different visual themes/sprites:
- `sprite1` - Default theme
- `admin` - Admin panel theme  
- `shopui_title_*` - Various shop themes
- And many more (check MenuInterface type for full list)

## Development Tips

### Adding New Test Scenarios
Edit the `menu-test.html` file and add new test functions:

```javascript
function openCustomMenu() {
    window.CustomEvent.triggerCef("menu:open", {
        // Your custom menu configuration
        title: "My Custom Menu",
        subtitle: "Testing new features",
        items: [
            // Your menu items
        ]
    });
}
```

### Testing Different Features
- **Positioning**: The menu is draggable - test positioning by dragging the header
- **Responsiveness**: Resize browser window to test responsive behavior
- **Color Picker**: Test color selection with instant preview
- **Long Lists**: Add many items to test scrolling behavior

### Browser Compatibility
Tested on:
- Chrome/Chromium (recommended)
- Firefox
- Edge

### Performance Testing
- Test with many menu items (50+) to check scroll performance
- Test rapid key presses to verify debouncing
- Test memory usage during extended use

## Troubleshooting

### Menu Not Appearing
1. Check browser console for errors
2. Ensure dev server is running on port 1234
3. Verify CustomEvent is available in global scope

### Styling Issues
1. Check if CSS is loaded properly
2. Verify viewport meta tag is correct
3. Test in different browser zoom levels

### Interaction Problems
1. Check if cursor state is enabled
2. Verify event listeners are attached
3. Test with different input devices

## Production Testing

For production-like testing:
```bash
npm run build:cef
```

Then serve the built files from `client_packages/cef/` directory.

## Contributing

When making changes to the menu:
1. Test in browser first using these tools
2. Verify all menu types work correctly
3. Check responsive behavior
4. Test keyboard and mouse interaction
5. Ensure color picker functions properly

## Menu Component Architecture

```
Menu Component
├── MenuInterface (state management)
├── MenuItemBase (item definitions)  
├── Event System (CustomEvent)
├── Styling (LESS files)
├── Color Picker (react-color)
└── Drag & Drop (react-draggable)
```
