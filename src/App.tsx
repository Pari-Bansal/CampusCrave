import { Routes, Route } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { AuthLayout } from "@/layouts/AuthLayout";
import { StudentLayout } from "@/layouts/StudentLayout";
import { AdminLayout } from "@/layouts/AdminLayout";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { AdminRoute } from "@/routes/AdminRoute";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { NotFoundPage } from "@/pages/other/NotFoundPage";
import { UnauthorizedPage } from "@/pages/other/UnauthorizedPage";

function App() {
  return (
    <Routes>
      {/* --- Auth flow --- */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.SPLASH} element={<PagePlaceholder title="Splash Screen" />} />
        <Route path={ROUTES.LANDING} element={<PagePlaceholder title="Landing Page" />} />
        <Route path={ROUTES.LOGIN} element={<PagePlaceholder title="Login" />} />
        <Route path={ROUTES.SIGNUP} element={<PagePlaceholder title="Signup" />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<PagePlaceholder title="Forgot Password" />} />
        <Route path={ROUTES.OTP_VERIFY} element={<PagePlaceholder title="OTP Verification" />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<PagePlaceholder title="Reset Password" />} />
      </Route>

      {/* --- Student app (protected) --- */}
      <Route element={<ProtectedRoute />}>
        <Route element={<StudentLayout />}>
          <Route path={ROUTES.HOME} element={<PagePlaceholder title="Home Dashboard" />} />
          <Route path={ROUTES.BROWSE} element={<PagePlaceholder title="Browse Food" />} />
          <Route path={ROUTES.FOOD_DETAILS} element={<PagePlaceholder title="Food Details" />} />
          <Route path={ROUTES.SEARCH} element={<PagePlaceholder title="Search" />} />
          <Route path={ROUTES.CATEGORIES} element={<PagePlaceholder title="Categories" />} />
          <Route path={ROUTES.SELL} element={<PagePlaceholder title="Sell Snack" />} />
          <Route path={ROUTES.MY_LISTINGS} element={<PagePlaceholder title="My Listings" />} />
          <Route path={ROUTES.EDIT_LISTING} element={<PagePlaceholder title="Edit Listing" />} />
          <Route path={ROUTES.CURRENT_ORDERS} element={<PagePlaceholder title="Current Orders" />} />
          <Route path={ROUTES.ORDER_HISTORY} element={<PagePlaceholder title="Order History" />} />
          <Route path={ROUTES.NOTIFICATIONS} element={<PagePlaceholder title="Notifications" />} />
          <Route path={ROUTES.WISHLIST} element={<PagePlaceholder title="Wishlist" />} />
          <Route path={ROUTES.WALLET} element={<PagePlaceholder title="Wallet" />} />
          <Route path={ROUTES.PROFILE} element={<PagePlaceholder title="Profile" />} />
          <Route path={ROUTES.SETTINGS} element={<PagePlaceholder title="Settings" />} />
          <Route path={ROUTES.HELP} element={<PagePlaceholder title="Help" />} />
          <Route path={ROUTES.ABOUT} element={<PagePlaceholder title="About" />} />
          <Route path={ROUTES.PRIVACY} element={<PagePlaceholder title="Privacy Policy" />} />
          <Route path={ROUTES.TERMS} element={<PagePlaceholder title="Terms & Conditions" />} />
        </Route>
      </Route>

      {/* --- Admin app (protected + role-gated) --- */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path={ROUTES.ADMIN_DASHBOARD} element={<PagePlaceholder title="Admin Dashboard" />} />
          <Route path={ROUTES.ADMIN_USERS} element={<PagePlaceholder title="Manage Users" />} />
          <Route path={ROUTES.ADMIN_SNACKS} element={<PagePlaceholder title="Manage Snacks" />} />
          <Route path={ROUTES.ADMIN_ORDERS} element={<PagePlaceholder title="Manage Orders" />} />
          <Route path={ROUTES.ADMIN_REPORTS} element={<PagePlaceholder title="Reports" />} />
          <Route path={ROUTES.ADMIN_ANALYTICS} element={<PagePlaceholder title="Analytics" />} />
          <Route path={ROUTES.ADMIN_SETTINGS} element={<PagePlaceholder title="Admin Settings" />} />
        </Route>
      </Route>

      {/* --- Other --- */}
      <Route path={ROUTES.UNAUTHORIZED} element={<UnauthorizedPage />} />
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;