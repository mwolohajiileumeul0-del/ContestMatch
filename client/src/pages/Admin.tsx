import { useLocation } from "wouter";
import AdminDashboard from "@/components/AdminDashboard";

export default function Admin() {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    setLocation('/');
  };

  return <AdminDashboard onLogout={handleLogout} />;
}
