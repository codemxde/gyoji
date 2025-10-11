import { useState } from "react";
import type { AuthFlow } from "../types";

import SignIn from "./signIn";
import SignOut from "./signout";

import { FaGithub } from "react-icons/fa";
import man_stone from "@/assets/auth/man-stone.jpg";

const AuthScreen = () => {
  const [auth, setAuth] = useState<AuthFlow>("signin");

  return (
    <div className="h-full grid grid-cols-2">
      <div
        className="min-h-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${man_stone})` }}
      ></div>

      <div className="font-mono grid grid-flow-col grid-rows-[60px_1fr_50px]">
        {/* Header */}
        <header className="bg-black text-white bg border-b flex items-center justify-center font-serif text-3xl">
          GYOJI
        </header>

        {/* Auth Container */}
        <main className="bg-orange-100 flex flex-col items-center justify-center">
          {auth === "signin" ? (
            <SignIn setAuth={setAuth} />
          ) : (
            <SignOut setAuth={setAuth} />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-black text-white p-4 flex items-center justify-between border-t">
          <a href="https://github.com/heyitskdk/gyoji" target="_blank">
            <FaGithub className="size-8" />
          </a>
          <a href="https://www.linkedin.com/in/keshav-dutt-kaushik/" target="_blank">
            <div>heyitskdk</div>
          </a>
        </footer>
      </div>
    </div>
  );
};

export default AuthScreen;
