# Practice Software Testing - Comprehensive Test Plan

## Application Overview

The Practice Software Testing website (https://practicesoftwaretesting.com/) is a demo e-commerce application designed for software testing training. The toolshop application features:

- **Product Catalog**: Browse and filter tools across multiple categories (Hand Tools, Power Tools, Other, Special Tools)
- **Product Management**: Individual product pages with detailed information, pricing, and CO₂ ratings
- **User Authentication**: Registration, login, Google sign-in, and password reset functionality
- **Shopping Features**: Add to cart, add to favorites, quantity management
- **Search & Filtering**: Text search, price range filtering, category filtering, brand filtering, and eco-friendly product filtering
- **Sorting Options**: Multiple sorting criteria including name, price, and environmental impact
- **Contact System**: Contact form with file attachment support and subject categorization
- **Rentals Section**: Tool rental functionality (currently has limited content)
- **Pagination**: Multi-page product browsing
- **Environmental Features**: CO₂ rating system and eco-friendly product identification

## Test Scenarios

### 1. Product Browsing and Catalog Navigation

**Seed:** `seed.spec.ts`

#### 1.1 Homepage Product Display
**Steps:**
1. Navigate to https://practicesoftwaretesting.com/
2. Wait for page to fully load
3. Verify banner image is displayed
4. Verify product grid displays 9 products on first page
5. Verify each product shows: image, name, CO₂ rating, price
6. Check for "Out of stock" indicators on unavailable products

**Expected Results:**
- Homepage loads successfully with all visual elements
- Product grid displays properly formatted product cards
- Pagination controls show pages 1-5 with navigation arrows
- Out of stock products are clearly marked
- CO₂ ratings display with A-E scale indicators

#### 1.2 Category Navigation Menu
**Steps:**
1. Navigate to homepage
2. Click on "Categories" in main navigation
3. Verify dropdown menu opens with all category options
4. Click on "Hand Tools" category
5. Verify URL changes to /category/hand-tools
6. Verify products displayed match Hand Tools category
7. Repeat for "Power Tools", "Other", and "Special Tools" categories

**Expected Results:**
- Categories dropdown displays all options: Hand Tools, Power Tools, Other, Special Tools, Rentals
- Each category link navigates to correct URL
- Products displayed match the selected category
- Page title updates to reflect selected category

#### 1.3 Pagination Functionality
**Steps:**
1. Navigate to homepage
2. Scroll to pagination section at bottom of product list
3. Click "Page-2" button
4. Verify URL updates with page parameter
5. Verify different products are displayed
6. Click "Next" button (»)
7. Verify navigation to page 3
8. Click "Previous" button («)
9. Verify navigation back to page 2

**Expected Results:**
- Pagination buttons are clearly visible and clickable
- Page navigation updates URL and displays new products
- Current page is highlighted
- Next/Previous buttons work correctly
- Product count and layout remain consistent across pages

### 2. Product Search and Filtering

#### 2.1 Text Search Functionality
**Steps:**
1. Navigate to homepage
2. Locate search box in left sidebar
3. Enter "hammer" in search field
4. Click "Search" button
5. Verify filtered results contain only hammer-related products
6. Clear search using "X" button
7. Verify all products return to view

**Expected Results:**
- Search box accepts text input
- Search results filter products by name/description
- Clear function restores full product list
- No search results should display appropriate message

#### 2.2 Price Range Filtering
**Steps:**
1. Navigate to homepage
2. Locate price range slider in sidebar
3. Adjust minimum price slider to $15
4. Verify products under $15 are filtered out
5. Adjust maximum price slider to $20
6. Verify only products between $15-$20 are displayed
7. Reset sliders to full range (0-200)
8. Verify all products return

**Expected Results:**
- Price sliders are responsive and update values
- Product filtering occurs in real-time or after slider release
- Price display matches filter criteria
- Slider values are clearly visible

#### 2.3 Category Checkbox Filtering
**Steps:**
1. Navigate to homepage
2. Locate "By category" checkboxes in sidebar
3. Check "Hand Tools" checkbox
4. Verify only hand tools are displayed
5. Check "Hammer" sub-category checkbox
6. Verify only hammer products are displayed
7. Uncheck all category filters
8. Verify all products return

**Expected Results:**
- Category checkboxes are functional
- Filtering updates product display
- Sub-category filtering works within parent categories
- Multiple category selections show combined results

#### 2.4 Brand Filtering
**Steps:**
1. Navigate to homepage
2. Locate "By brand" section in sidebar
3. Check "ForgeFlex Tools" checkbox
4. Verify only ForgeFlex Tools products are displayed
5. Check "MightyCraft Hardware" checkbox additionally
6. Verify products from both brands are shown
7. Uncheck all brand filters

**Expected Results:**
- Brand filtering functions correctly
- Multiple brand selection shows combined results
- Product brand information is visible on product cards

#### 2.5 Eco-Friendly Product Filtering
**Steps:**
1. Navigate to homepage
2. Locate "Sustainability" section in sidebar
3. Check "Show only eco-friendly products" checkbox
4. Verify filtered products display eco-friendly indicators
5. Uncheck the eco-friendly filter
6. Verify all products return to view

**Expected Results:**
- Eco-friendly filter reduces product count appropriately
- Eco-friendly products are clearly marked
- CO₂ ratings are visible on all products

#### 2.6 Product Sorting
**Steps:**
1. Navigate to homepage
2. Locate sort dropdown in sidebar
3. Select "Name (A - Z)" sorting
4. Verify products are sorted alphabetically
5. Select "Price (Low - High)" sorting
6. Verify products are sorted by ascending price
7. Select "Price (High - Low)" sorting
8. Verify products are sorted by descending price
9. Test other sorting options

**Expected Results:**
- Sort dropdown contains all expected options
- Sorting updates product order correctly
- Sorted results maintain proper pagination
- Price sorting uses numeric values correctly

### 3. Product Detail Pages

#### 3.1 Product Information Display
**Steps:**
1. Navigate to homepage
2. Click on any product (e.g., "Combination Pliers")
3. Verify product detail page loads
4. Check product image is displayed
5. Verify product name is in page title and H1
6. Check price, category, brand, and CO₂ rating are displayed
7. Verify product description is present

**Expected Results:**
- Product detail page loads successfully
- All product information is clearly displayed
- Product image is high quality and properly sized
- CO₂ rating uses consistent A-E scale
- Page URL contains product identifier

#### 3.2 Quantity Selection
**Steps:**
1. Navigate to any product detail page
2. Locate quantity control section
3. Verify default quantity is 1
4. Click "+" button to increase quantity
5. Verify quantity updates to 2
6. Click "-" button to decrease quantity
7. Verify quantity returns to 1
8. Type "5" directly in quantity field
9. Verify quantity accepts manual input

**Expected Results:**
- Quantity controls are visible and functional
- Plus/minus buttons update quantity correctly
- Quantity field accepts direct numeric input
- Quantity cannot go below 1
- Changes are reflected immediately

#### 3.3 Add to Cart Functionality
**Steps:**
1. Navigate to any in-stock product detail page
2. Verify "Add to cart" button is visible and enabled
3. Set quantity to 2
4. Click "Add to cart" button
5. Verify success indication (visual feedback)
6. Check if cart icon/counter updates in navigation
7. Navigate to different product and add to cart
8. Verify cart maintains multiple items

**Expected Results:**
- Add to cart button is clearly visible
- Button provides feedback when clicked
- Cart maintains items across page navigation
- Quantity selections are preserved in cart

#### 3.4 Add to Favorites
**Steps:**
1. Navigate to any product detail page
2. Click "Add to favourites" button
3. Verify visual feedback or confirmation
4. Add multiple products to favorites
5. Check if favorites are persistent across sessions

**Expected Results:**
- Add to favorites button is functional
- User receives confirmation of favorite addition
- Favorites persist during browsing session

#### 3.5 Out of Stock Product Handling
**Steps:**
1. Navigate to "Long Nose Pliers" product (shown as out of stock)
2. Verify "Out of stock" indicator is displayed
3. Check if "Add to cart" button is disabled/hidden
4. Verify quantity controls behavior with out of stock items

**Expected Results:**
- Out of stock status is clearly visible
- Add to cart functionality is appropriately disabled
- User cannot add out of stock items to cart

### 4. User Registration and Authentication

#### 4.1 User Registration - Valid Data
**Steps:**
1. Navigate to /auth/register
2. Fill in all required fields with valid data:
   - First name: "John"
   - Last name: "Doe"
   - Date of Birth: "1990-01-01"
   - Street: "123 Main Street"
   - Postal code: "12345"
   - City: "Anytown"
   - State: "CA"
   - Country: Select "United States of America (the)"
   - Phone: "555-123-4567"
   - Email: "john.doe.test@example.com"
   - Password: "TestPass123!"
3. Click "Register" button

**Expected Results:**
- Form accepts all valid input
- Password strength indicator updates appropriately
- Registration completes successfully
- User is redirected to appropriate page
- Confirmation message is displayed

#### 4.2 User Registration - Invalid Data Validation
**Steps:**
1. Navigate to /auth/register
2. Submit form with empty required fields
3. Verify validation messages appear
4. Test invalid email format: "invalid-email"
5. Test weak password: "123"
6. Test invalid date format: "invalid-date"
7. Test invalid phone number format

**Expected Results:**
- Required field validation prevents submission
- Email format validation works correctly
- Password strength requirements are enforced
- Date format validation is functional
- Appropriate error messages are displayed

#### 4.3 Password Strength Validation
**Steps:**
1. Navigate to /auth/register
2. Test various password combinations:
   - "weak" (should show Weak)
   - "Password1" (should show Moderate)
   - "StrongPass123!" (should show Strong/Very Strong)
3. Verify password requirements list is displayed
4. Check that all requirements are met for strong passwords

**Expected Results:**
- Password strength indicator updates in real-time
- Requirements checklist is clearly visible
- Strong passwords meet all criteria
- Visual feedback matches actual strength

#### 4.4 User Login - Valid Credentials
**Steps:**
1. Navigate to /auth/login
2. Enter valid email address in email field
3. Enter corresponding password
4. Click "Login" button
5. Verify successful login and redirection

**Expected Results:**
- Login form accepts credentials
- Successful authentication redirects to appropriate page
- User session is established
- Navigation updates to show logged-in state

#### 4.5 User Login - Invalid Credentials
**Steps:**
1. Navigate to /auth/login
2. Enter invalid email: "nonexistent@example.com"
3. Enter any password
4. Click "Login" button
5. Verify error message is displayed
6. Test with valid email but wrong password

**Expected Results:**
- Invalid credentials are rejected
- Appropriate error messages are displayed
- Form does not clear on failed login
- No sensitive information is exposed

#### 4.6 Google Sign-In Integration
**Steps:**
1. Navigate to /auth/login
2. Click "Sign in with Google" button
3. Verify Google authentication popup/redirect occurs
4. Test Google authentication flow (if possible in test environment)

**Expected Results:**
- Google sign-in button is functional
- External authentication flow initiates
- User can authenticate via Google account

#### 4.7 Password Reset Functionality
**Steps:**
1. Navigate to /auth/login
2. Click "Forgot your Password?" link
3. Verify navigation to /auth/forgot-password
4. Enter valid email address in reset field
5. Click "Set New Password" button
6. Verify appropriate response/confirmation

**Expected Results:**
- Forgot password link navigates correctly
- Email field accepts input
- Password reset process initiates
- User receives confirmation or instructions

### 5. Contact Form Functionality

#### 5.1 Contact Form - Valid Submission
**Steps:**
1. Navigate to /contact
2. Fill in all required fields:
   - First name: "Test"
   - Last name: "User"
   - Email: "test.user@example.com"
   - Subject: Select "Customer service"
   - Message: "This is a test message for customer service."
3. Click "Send" button

**Expected Results:**
- Form accepts all valid input
- Subject dropdown contains all expected options
- Message can be submitted successfully
- Confirmation message or redirect occurs

#### 5.2 Contact Form - Validation Testing
**Steps:**
1. Navigate to /contact
2. Attempt to submit form with empty required fields
3. Verify validation messages
4. Test invalid email format
5. Test extremely long message content
6. Test special characters in name fields

**Expected Results:**
- Required field validation works
- Email format validation is enforced
- Character limits are respected
- Special characters are handled appropriately

#### 5.3 File Attachment Functionality
**Steps:**
1. Navigate to /contact
2. Click "Attachment" button
3. Attempt to upload a .txt file (0kb as specified)
4. Verify file upload acceptance
5. Test with invalid file types (.jpg, .pdf)
6. Test with files larger than 0kb

**Expected Results:**
- File picker opens when button is clicked
- Only .txt files are accepted
- File size validation works (0kb limit)
- Invalid files are rejected with clear messaging

#### 5.4 Subject Categorization
**Steps:**
1. Navigate to /contact
2. Test all subject dropdown options:
   - Customer service
   - Webmaster
   - Return
   - Payments
   - Warranty
   - Status of my order
3. Verify each option can be selected

**Expected Results:**
- All subject options are available
- Subject selection affects form behavior appropriately
- Dropdown is functional across all browsers

### 6. Navigation and User Interface

#### 6.1 Main Navigation Functionality
**Steps:**
1. Navigate to homepage
2. Test all main navigation links:
   - Home (logo and Home link)
   - Categories (dropdown)
   - Contact
   - Sign in
3. Verify correct page navigation
4. Test navigation from different starting pages

**Expected Results:**
- All navigation links are functional
- Page transitions work smoothly
- Current page is indicated in navigation
- Logo returns to homepage

#### 6.2 Language Selector
**Steps:**
1. Locate language selector button (EN flag)
2. Click language selector
3. Check for additional language options
4. Test language switching functionality (if available)

**Expected Results:**
- Language selector is visible
- Additional languages are available (if supported)
- Language switching works correctly

#### 6.3 Footer Links and Information
**Steps:**
1. Scroll to bottom of any page
2. Click "GitHub repo" link
3. Verify external link opens to GitHub repository
4. Click "Support this project" link
5. Click "Privacy Policy" link
6. Test "Barn Images" and "Unsplash" attribution links

**Expected Results:**
- All footer links are functional
- External links open in appropriate way
- Privacy policy page is accessible
- Attribution links are working

#### 6.4 Mobile Responsiveness
**Steps:**
1. Resize browser to mobile width (375px)
2. Verify navigation collapses appropriately
3. Test product grid responsiveness
4. Check form layouts on mobile
5. Verify all functionality works on mobile viewport

**Expected Results:**
- Site is responsive across different screen sizes
- Navigation adapts to mobile view
- Product grid stacks appropriately
- Forms remain usable on small screens

### 7. Shopping Cart and E-commerce Flow

#### 7.1 Cart Management
**Steps:**
1. Add multiple products to cart from different pages
2. Navigate to cart/checkout page (if accessible)
3. Verify cart contents are correct
4. Test quantity modification in cart
5. Test item removal from cart
6. Test cart persistence across browser sessions

**Expected Results:**
- Cart maintains items across page navigation
- Cart contents are accurate
- Quantity changes are reflected
- Cart totals calculate correctly

#### 7.2 Checkout Process
**Steps:**
1. Add items to cart
2. Navigate to checkout (if available)
3. Test checkout form completion
4. Verify order summary accuracy
5. Test payment form fields (if present)

**Expected Results:**
- Checkout process is accessible
- Order information is accurate
- Form validation works in checkout
- Payment processing is secure

### 8. Performance and Technical Testing

#### 8.1 Page Load Performance
**Steps:**
1. Navigate to homepage and measure load time
2. Navigate to product detail pages and measure load time
3. Test page load with slow network conditions
4. Verify image loading and optimization

**Expected Results:**
- Pages load within acceptable timeframes (< 3 seconds)
- Images are optimized for web
- Site performs well on slower connections

#### 8.2 Browser Compatibility
**Steps:**
1. Test core functionality in Chrome
2. Test core functionality in Firefox
3. Test core functionality in Safari
4. Test core functionality in Edge
5. Verify consistent behavior across browsers

**Expected Results:**
- Site functions consistently across major browsers
- Visual appearance is consistent
- JavaScript functionality works in all browsers

#### 8.3 Error Handling
**Steps:**
1. Test 404 error handling by visiting invalid URLs
2. Test form submission with network errors
3. Test behavior when server is unreachable
4. Verify graceful degradation of functionality

**Expected Results:**
- 404 pages provide helpful navigation
- Network errors are handled gracefully
- User receives appropriate error messages
- Site remains functional during partial failures

### 9. Security Testing

#### 9.1 Input Validation and XSS Prevention
**Steps:**
1. Test form inputs with special characters and scripts
2. Attempt SQL injection in search fields
3. Test file upload security
4. Verify output encoding in user-generated content

**Expected Results:**
- Special characters are handled safely
- XSS attempts are prevented
- File uploads are secure
- User input is properly sanitized

#### 9.2 Authentication Security
**Steps:**
1. Test password policy enforcement
2. Verify session management
3. Test logout functionality
4. Check for sensitive data exposure

**Expected Results:**
- Strong password policies are enforced
- Sessions are managed securely
- Logout clears user session
- No sensitive data is exposed in client

### 10. Edge Cases and Negative Testing

#### 10.1 Out of Stock Scenarios
**Steps:**
1. Attempt to add out of stock items to cart
2. Test behavior when stock runs out during shopping
3. Verify out of stock product display
4. Test notification systems for stock updates

**Expected Results:**
- Out of stock items cannot be purchased
- Clear messaging about stock status
- Graceful handling of stock changes

#### 10.2 Data Boundary Testing
**Steps:**
1. Test extremely long product searches
2. Test very large quantities in cart
3. Test form inputs at character limits
4. Test price filter edge values

**Expected Results:**
- System handles boundary values gracefully
- Appropriate limits are enforced
- Error messages guide user behavior

#### 10.3 Network and Connectivity Issues
**Steps:**
1. Test behavior with intermittent connectivity
2. Test form submission during network loss
3. Verify graceful degradation of dynamic features
4. Test offline functionality (if supported)

**Expected Results:**
- Network issues are handled gracefully
- Users are informed of connectivity problems
- Core functionality remains available
- Data is not lost during network interruptions

## Success Criteria

Each test scenario should be considered successful when:

1. **Functional Requirements**: All specified functionality works as intended
2. **User Experience**: Interface is intuitive and provides clear feedback
3. **Data Integrity**: All data input, processing, and storage is accurate
4. **Error Handling**: Appropriate error messages and graceful failure recovery
5. **Performance**: Acceptable response times and resource usage
6. **Security**: User data is protected and system is secure against common vulnerabilities
7. **Accessibility**: Site is usable by users with disabilities
8. **Cross-browser Compatibility**: Consistent experience across supported browsers

## Notes for Testers

- This is a demo application designed for testing practice
- Some features may be intentionally limited or contain bugs for training purposes
- Focus on documenting both expected and unexpected behaviors
- Pay special attention to form validation and user feedback mechanisms
- Test with realistic data scenarios that mirror actual user behavior
- Consider usability and accessibility in addition to functional testing

## Test Environment Setup

- **Base URL**: https://practicesoftwaretesting.com/
- **Seed File**: Use the provided `seed.spec.ts` for test setup
- **Browser Support**: Test in Chrome, Firefox, Safari, and Edge
- **Test Data**: Use realistic but fictional user data for registration and contact forms
- **Network Conditions**: Test under normal and throttled network conditions