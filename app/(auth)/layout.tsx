import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className={`${inter.className} relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-3`}>
      <div className="absolute -top-32 left-1/3 size-96 rounded-full bg-[#a78bfa1a] blur-3xl" />
      <div className="absolute bottom-10 -right-24 size-80 rounded-full bg-[#cebdff0d] blur-3xl" />
      <div className="auth-card relative w-full max-w-md rounded-xl bg-card px-6 py-5 shadow-2xl sm:px-8">
        <div className="absolute inset-x-8 top-0 h-0.5 bg-line">
          <div className="h-full w-2/5 bg-accent" />
        </div>
        <div className="flex justify-center"> 
          <Image 
            src={"/images/logo.png"} 
            alt="logo"
            width={50}
            height={50}
          />
        </div>
        {children}
      </div>
    </main>
  );
}