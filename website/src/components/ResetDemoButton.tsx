import { RefreshCw } from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { initializeDemoData } from "../utils/mockData";

export function ResetDemoButton() {
  const user = getCurrentUser();

  const handleReset = () => {
    if (user) {
      // Update demo account data with latest info
      const updatedUser = {
        email: "demo@benkima.shop",
        password: "123456",
        name: "أحمد العتيبي",
        phone: "+966 50 123 4567",
        picture: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad",
      };
      
      // Update user in localStorage
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      // Clear existing bookings
      localStorage.removeItem("bookings");
      
      // Reinitialize demo data
      initializeDemoData(updatedUser.email);
      
      // Reload page
      window.location.reload();
    }
  };

  // Only show for demo account
  if (!user || (user.email !== "demo@benkima.shop" && user.email !== "demo@tawseel.shop" && user.email !== "demo@masarlimted.shop")) {
    return null;
  }

  return null;
}