import AuthScreen from "@/feautures/auth/pages/page";
import LandingPage from "@/feautures/view/pages/page";
import { Route, Routes } from "react-router-dom";

const Router = () => {
  return (
    <Routes>
      <Route path="/auth" element={<AuthScreen />} />
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
};

export default Router;
