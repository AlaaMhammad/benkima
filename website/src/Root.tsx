import { useEffect } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router";
import { Home, Smartphone, CalendarCheck, User } from "lucide-react";
import { isAuthenticated, getCurrentUser } from "./utils/auth";
import { initializeDemoData } from "./utils/mockData";

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    } else {
      // Update demo account data if needed
      const user = getCurrentUser();
      if (user && (user.email === "demo@benkima.shop" || user.email === "demo@tawseel.shop" || user.email === "demo@masarlimted.shop")) {
        // Always initialize demo data when component mounts
        initializeDemoData(user.email);
        
        // Check if user data needs updating
        if (user.name !== "أحمد العتيبي" || !user.picture || user.email !== "demo@benkima.shop") {
          const updatedUser = {
            email: "demo@benkima.shop",
            password: "123456",
            name: "أحمد العتيبي",
            phone: "+966 50 123 4567",
            picture: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad",
          };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          // Re-initialize with updated user email
          initializeDemoData(updatedUser.email);
          window.location.reload();
        }
      }
    }
  }, [navigate]);

  if (!isAuthenticated()) {
    return null;
  }

  const navItems = [
    { path: "/app", icon: Home, label: "الرئيسية" },
    { path: "/app/booking", icon: Smartphone, label: "حجز تصليح" },
    { path: "/app/my-bookings", icon: CalendarCheck, label: "طلباتي" },
    { path: "/app/profile", icon: User, label: "حسابي" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#6d898c]/5 to-gray-100 pb-20">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl z-50">
        <div className="max-w-md mx-auto px-2">
          <div className="flex justify-around items-center h-16">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all flex-1 ${
                    isActive
                      ? "text-[#6d898c]"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? "scale-110" : ""}`} strokeWidth={isActive ? 2.5 : 2} />
                  <span className={`text-xs font-medium ${isActive ? "font-bold" : ""}`}>{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}