import trekmateLogo from "@/public/trekMate_logo.png";
import Image from "next/image";
import type { ReactNode } from "react";

export default function AuthLayout({children,}: {
  children:ReactNode 
} ) {
  return (
    <main className="flex justify-center min-h-screen items-center p-4 bg-gray-100">
      {/* main card  */}
      <div className="flex min-h-[570px] w-full max-w-[800px] overflow-hidden rounded-2xl shadow-2xl">

{/* Left layout panel */}
<div className="bg-gradient-to-br from-[#dbe7ff] via-[#d9e7ff] to-[#d2eaf0] text-[#0A2E5C] flex-1 min-w-0">
    <div className="flex flex-col items-center justify-center p-4">
         <Image src={trekmateLogo} width={80} height={80} alt="Logo" className="rounded-full "/>
         <br/>
         <p className="text-2xl font-semibold font-jakarta overflow-hidden">Welcome to TrekMate <br/></p>
      </div>
</div>
  
      {/* Right auth panels */}
      <div className="flex justify-center items-center w-100 text-black">
        {children}
      </div>
      </div>
      
    </main>
  );
}