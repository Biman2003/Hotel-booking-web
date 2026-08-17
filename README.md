# KEYR - Keep Exploring Your Retreats

A full-stack Hotel Management and Booking application built with the MERN stack (MongoDB, Express, React, Node.js). 

## 🌟 Features

### Frontend
- **Modern UI/UX**: Responsive and sleek user interface built with React and TailwindCSS.
- **Authentication**: Secure user login and registration with state management.
- **Account Management**: User profiles, booking history, and preferences settings.
- **Dynamic Interactions**: Features interactive components with dynamic rendering based on user state (e.g., sticky, scroll-responsive navigation).
- **Icons**: Extensive use of `lucide-react` for beautiful, consistent iconography.

### Backend
- **RESTful API**: Built on Express.js providing robust endpoints for users, hotels, and bookings.
- **Database**: MongoDB integration via Mongoose with data sanitization and validation.
- **Security**: Hardened with Helmet, XSS Clean, Mongo Sanitize, and Express Rate Limiting.
- **Authentication**: JWT-based stateless authentication and authorization.
- **File Uploads**: Cloudinary integration for handling images.
- **Caching**: Redis integration for high performance and reduced database load.
- **Email Services**: Integrated Nodemailer for notifications and password resets.
- **Documentation**: API documentation via Swagger UI.

### 🌟 Premium Features (Highly Unique)
- 🛎️ **One-Click Rebooking**
- 🗣️ **Multi-Language Support**
- 💱 **Multi-Currency Support**
- 🌍 **Nearby Attractions & Local Guide**
- 🚖 **Airport Pickup Booking**
- 🍽️ **Restaurant & Spa Reservation**
- 🎂 **Special Occasion Requests** (Birthday, Anniversary)
- 📲 **QR Code Booking Confirmation**
- 📡 **Real-Time Booking Status Updates**
- 📦 **REST API with JWT Authentication**
- ☁️ **Cloud-Based Image Storage**
- 📤 **Automated Email Notifications**
- 📥 **Download Booking Receipts**

## 🔐 System Access & Flow

The application features a robust role-based access control (RBAC) system, separating standard users from administrators.

### 1. User Access Flow
- **Entry**: Users access the platform via the main Home Page.
- **Authentication**: Users can Log In or Register.
- **User Dashboard**: Once authenticated, users are redirected to their dashboard ("My Account") where they can manage their profile, view bookings, access their wishlist, and manage settings.
- **User Features**: Browse Hotels, Search Rooms, Make Bookings, Manage Bookings, Wishlist, Profile, Reviews, and Settings.

### 2. Admin Access Flow
- **Entry**: Administrators access the system via a separate secure URL (`/admin/login`).
- **Admin Dashboard**: Authenticated admins are redirected to a comprehensive admin panel.
- **Admin Features**: Full CRUD capabilities to Manage Hotels, Manage Rooms, Manage Bookings, Manage Users, Payments, Reviews, Coupons, and view Reports/Analytics.
- **Default Admin Credentials** (For Development):
  - **Email**: `admin@keyr.com`
  - **Password**: `Admin@123` *(Must be changed after first login)*

### 3. Authentication & Role Check
1. **Verify Credentials**: The system checks the provided email and hashed password against the database.
2. **Check Role**: The `role` field in the Users Collection (`user` or `admin`) is evaluated.
3. **Grant Access**: 
   - `role === 'user'` ➡️ Redirects to User Dashboard
   - `role === 'admin'` ➡️ Redirects to Admin Dashboard

### 4. Security & Access Control
- The Admin panel is isolated on a separate route.
- Only authorized users with the `admin` role can access the admin panel.
- Role-based access control (RBAC) ensures data security and strict boundary enforcement.
- All passwords are securely hashed before being stored in the database.

## 🛠️ Technology Stack

**Frontend:**
- React 18
- Vite
- TailwindCSS
- React Router DOM
- Axios

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- Redis
- Cloudinary
- JWT & bcrypt
- Jest & Supertest (Testing)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally or a MongoDB Atlas URI
- Redis server (optional but recommended)

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd Hotel-Management-System
   \`\`\`

2. **Backend Setup**
   \`\`\`bash
   cd Hotel-Backend
   npm install
   \`\`\`
   - Create a \`.env\` file in the `Hotel-Backend` directory with your environment variables (e.g., `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_URL`, `REDIS_URL`).
   - Run the server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Frontend Setup**
   \`\`\`bash
   cd ../Hotel-Frontend
   npm install
   \`\`\`
   - Create a \`.env\` file in the `Hotel-Frontend` directory if you need to configure custom API endpoints (e.g., `VITE_API_URL`).
   - Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## 🧪 Testing

The backend includes a comprehensive test suite using Jest and Supertest.
To run the tests:
\`\`\`bash
cd Hotel-Backend
npm test
\`\`\`

## 📝 License
This project is licensed under the ISC License.