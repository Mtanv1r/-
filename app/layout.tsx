import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "react-hot-toast";
import AllProduct from "@/components/allProduct";
import Marquee from "@/components/marquee";

const AnekBangla = Anek_Bangla({
  // variable: "--font-geist-sans",
  subsets: ["latin","bengali"],
});


// export const metadata: Metadata = {
//   title: "বাজার দর",
//   description: "সকল পণ্যের দাম এক নজরে",
// };
export const metadata = {
  title: {
    default: "বাজার দর",
    template: "%s | বাজার দর",
  },
  description: "সকল পণ্যের দাম এক নজরে",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${AnekBangla.className}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar></Navbar>
        <AllProduct></AllProduct>
        <Marquee></Marquee>
        {children}
        <Footer></Footer>
             <Toaster />
        </body>
    </html>
  );
}
