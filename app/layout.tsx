import bellIcon from "@/public/bellicon.png";
import pfpLogo from "@/public/pfpLogo.png";
import logo from "@/public/trekMate_logo.png";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
    title: "TrekMate",
    description: "Explore and discover treks with TrekMate.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html>
            <body>
                <main>
                    {/* Navbar */}
                    <nav className="flex items-center justify-between px-8 py-4 bg-white text-black">
                        {/* Logo section */}
                        <Link href="/" className="flex items-center gap-2">
                            <Image width={50} src={logo} alt="TrekMate logo" className="rounded-full" />
                            <p className="font-semibold text-xl">TrekMate</p>
                        </Link>

                        {/* Search bar */}
                        <div className="flex items-center gap-2 bg-[#E8F1FF] h-[35px] px-3 rounded-2xl w-70 text-black">
                            <span>{/* Add search icon here */}</span>

                            <input
                                className="bg-transparent outline-none w-full text-black placeholder:text-gray-600"
                                name="search"
                                placeholder="Search destinations"
                            />
                        </div>

                        {/* Navigation links */}
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard">Explore treks</Link>
                            <Link href="/calendar">Calendar</Link>

                            <Link href="/notifications">
                                <Image width={24} height={24} src={bellIcon} alt="Notifications" />
                            </Link>

                            <Link href="/profile">
                                <Image width={35} height={35} src={pfpLogo} alt="Profile" className="rounded-full" />
                            </Link>
                        </div>
                    </nav>

                    {/* Children section */}
                    <div className="bg-[#E8F1FF] min-h-screen">{children}</div>
                </main>
            </body>
        </html>
    );
}
