import Image from "next/image";
import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default async function AuthLayout({ children }: LayoutProps) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-white to-primary/5 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-36 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute inset-x-0 top-32 h-40 bg-gradient-to-r from-transparent via-primary/25 to-transparent blur-2xl" />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center justify-center gap-6">
        <Image
          width={200}
          height={100}
          src={"/images/logo.png"}
          alt="logo"
          priority
        />
        {children}
      </div>
    </div>
  );
}
