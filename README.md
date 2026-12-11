Pharmacy – Complete Frontend Development
A professional pharmacy e-commerce and store operations web application for Kabir Pharmacy, based in Bidholi, Dehradun (serving the local community, Kandoli, Mandeuwala, and UPES Campus).

This frontend was developed by translating the visual design references in web_designs/ into high-fidelity, responsive, accessible, and functional code. It includes both the customer-facing e-commerce storefront and an independently designed, visually consistent Admin Management Portal

[21:28, 11/12/2026] Rishi: Design Reference Mapping
Every customer-facing page has been faithfully implemented from the corresponding design image inside web_designs/:
[21:28, 11/12/2026] Rishi: Web Design Reference	Implemented Frontend Page	Key Features
home_page.png & navbar.png	index.html	Brand hero banner, Bidholi/UPES delivery badge, 8 category chips, 5 popular medicines, live search modal, WhatsApp consult banner
catalogue_page.png	products.html	Breadcrumb navigation, product search bar, 8 category filter pills, sorting dropdown, 6-column product grid, responsive pagination
–	product-details.html	Product preview frame, manufacturer badge, dosage instructions, quantity selector, add-to-cart, buy now
cart_page.png	cart.html	Interactive cart item list, quantity adjustment, delete item, cart summary sidebar with free delivery, empty cart state
authentication_alert.png	Integrated in cart.html & checkout.html	Modal prompt: Login to My Account, Create a New Account, or Continue as Guest
checkout_page1.png	checkout.html	2-step checkout stepper, "Use Saved Address" tab with radio selection and default address badges, order summary sidebar
checkout_page_2.png	checkout.html	"Add New Address" tab with real-time field validation, state dropdown, GPS location auto-fill
order_confirmed_alert.png	Integrated in checkout.html	Order success modal with green checkmark badge, "Keep your phone on. We may call you." advisory
login_page.png	login.html	Centered card on mint gradient, email & password validation, remember me, password toggle, guest bypass
–	forgot-password.html	2-step password reset flow: OTP code delivery, password strength meter, confirm password match, auto-redirect
–	verify-email.html	6-box OTP entry with auto-advance and paste support, 60s countdown timer, email update dialog, account activation
registration_page.png	register.html	User account creation with full name, phone (+91), email, password, delivery address, GPS location support
orders_page.png	orders.html	Order cards with Order ID, date, product thumbnails, total amount, Cash on Delivery, colored status badges
order_details.png	order-details.html	Order summary bar, itemized product list with quantities, customer delivery address card, total amount bar
profile_page.png	profile.html	Editable personal details (name, email, phone), editable delivery address card, logout confirmation dialog
–	about.html	Local pharmacy story, 3 pillars of care, UPES student community focus
–	contact.html	Contact form, physical address in Bidholi, phone/WhatsApp, operating hours, delivery coverage areas

Admin Dashboard (Staff Console)
Designed independently to maintain 100% visual consistency with Kabir Pharmacy's customer-facing design language (primary green #0F7A3F, dark green #166534, mint backgrounds, Inter typography, consistent card border radii, and Lucide icons):

Admin Login – admin/login.html: Secure access for pharmacy staff (default demo: admin@kabirpharmacy.com / admin123).
Dashboard Overview – admin/dashboard.html:
4 primary KPI cards (Orders, Revenue, Products, Customers)
4 quick operational strips (Pending, Today's Orders, Low Stock, Near Expiry)
Interactive revenue trend line chart (Chart.js)
Category distribution doughnut chart (Chart.js)
Recent orders table with real-time status badges
Quick low-stock and near-expiry action lists
Product Management – admin/products.html:
Add/Edit product modal with validation (name, dosage form, price, stock, manufacturer, expiry, Rx requirement)
Search by name, brand, or composition
Category and stock status filters
Delete product with SweetAlert2 confirmation
Inventory Management – admin/inventory.html:
Track stock units against minimum safety thresholds
Search and status filter (In Stock, Low Stock, Near Expiry)
1-click Quick Restock Modal to replenish batch units
PO sheet generation
Order Management – admin/orders.html:
Filter by order status (Placed, Processing, Out for Delivery, Delivered, Cancelled)
Order management modal to view delivery details and update dispatch status
Categories – admin/categories.html:
Visual grid of pharmacy taxonomy with product counts
Add/Edit/Delete categories modal
Low Stock Alerts – admin/low-stock.html:
Warning banner highlighting critical units below safety threshold
Deficit calculation and 1-click batch restock
Near Expiry Alerts – admin/near-expiry.html:
Days remaining calculation with color-coded safety badges
Actions to generate vendor return manifests or apply clearance discounts
Store Settings – admin/settings.html:
Pharmacy business info, drug license number, WhatsApp contact
Local delivery rules (Bidholi, UPES Energy & Knowledge Acres, Kandoli, Mandeuwala)
Admin credential management
💻 Tech Stack & Architecture
Markup & Layout: Semantic HTML5, CSS3
CSS Framework: Tailwind CSS (configured via Tailwind CDN with custom brand palette #0F7A3F, #166534, mint tints, and custom component styles in css/custom.css)
Interactivity & Logic: Modern ES6+ JavaScript, jQuery 3.7
UI Components & Utilities:
Icons: Lucide Icons
Confirmations & Dialogs: SweetAlert2
Notifications: Toastify.js
Analytics & Graphs: Chart.js
Backend Preparation: Python 3.11 virtual environment (.venv) initialized at project root for future FastAPI + PostgreSQL backend.
