import AuthScreen from "@/feautures/auth/pages/page";
import Dashboard from "@/feautures/dashboard/pages/page";
import LandingPage from "@/feautures/view/pages/page";
import { Route, Routes } from "react-router-dom";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthScreen />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
};

export default Router;
