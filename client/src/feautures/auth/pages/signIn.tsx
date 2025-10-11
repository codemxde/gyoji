import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AuthFlow } from "../types";

interface SignInProps {
  setAuth: (auth: AuthFlow) => void;
}

const SignIn = ({ setAuth }: SignInProps) => {
  return (
    <Card className="p-8 w-[70%] ">
      <CardHeader className="px-0 pt-0">
        {/* <CardTitle>Sign In</CardTitle> */}
        <CardDescription className="font-light text-black">
          enter into... continuous flow
        </CardDescription>
      </CardHeader>

      <CardContent className="px-0 pb-0 space-y-5">
        <form action="" className="space-y-3.5">
          <Input className="bg-white" placeholder="Email" type="email" required />

          <Input className="bg-white" placeholder="Password" type="password" required />

          <Button type="submit" className="w-full hover:cursor-pointer">
            Continue
          </Button>
        </form>

        <Separator />
        <p className="text-sm">
          Don't have an account?{" "}
          <span
            className="underline hover:cursor-pointer"
            onClick={() => setAuth("signup")}
          >
            Sign Up
          </span>
        </p>
      </CardContent>
    </Card>
  );
};

export default SignIn;
