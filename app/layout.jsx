import Header from "@/components/common/header/header";
import { Inter } from "next/font/google";
import "@/styles/index.scss";
import Footer from "@/components/common/footer";
import SocialMediaIcons from "@/components/common/social-media-icons";
import ScrollToTop from "@/components/common/scroll-to-top";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Class Motors",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SocialMediaIcons/>
        <ScrollToTop/>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
