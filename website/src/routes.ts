import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPost1 } from "./pages/BlogPost1";
import { BlogPost2 } from "./pages/BlogPost2";
import { BlogPost3 } from "./pages/BlogPost3";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { HomePage } from "./pages/HomePage";
import { BookingMainPage } from "./pages/BookingMainPage";
import { BookingDetailsPage } from "./pages/BookingPage";
import { MyBookingsPage } from "./pages/MyBookingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AccountInfoPage } from "./pages/AccountInfoPage";
import { SupportPage } from "./pages/SupportPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/1",
    Component: BlogPost1,
  },
  {
    path: "/blog/2",
    Component: BlogPost2,
  },
  {
    path: "/blog/3",
    Component: BlogPost3,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/forgot-password",
    Component: ForgotPasswordPage,
  },
  {
    path: "/app",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "booking", Component: BookingMainPage },
      { path: "booking/:serviceId", Component: BookingDetailsPage },
      { path: "my-bookings", Component: MyBookingsPage },
      { path: "profile", Component: ProfilePage },
      { path: "account-info", Component: AccountInfoPage },
      { path: "support", Component: SupportPage },
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "*", Component: HomePage },
    ],
  },
]);