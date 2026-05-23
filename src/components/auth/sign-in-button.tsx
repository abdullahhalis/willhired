"use client"

import { signIn } from "next-auth/react";
import { FaGoogle } from "react-icons/fa";
import { Button } from "../ui/button";

export default function SignInButton() {
  return (
    <Button
      type="submit"
      className="w-full mt-4 gap-4"
      onClick={() => {
        signIn("google", {
          callbackUrl: "/dashboard",
        });
      }}
    >
      <FaGoogle />
      Sign in with Google
    </Button>
  );
}
