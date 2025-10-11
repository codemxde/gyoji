import AuthScreen from "@/feautures/auth/pages/page";
import { Route, Routes } from "react-router-dom";

const Router = () => {
  return (
    <Routes>
      <Route path="/auth" element={<AuthScreen />} />
      <Route path="/" element={<AuthScreen />} />
    </Routes>
  );
};

export default Router;
