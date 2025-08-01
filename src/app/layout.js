import { Inter } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/components/transitionProvider";
import ReduxProvider from "@/redux/provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Menna Portfolio App",
  description: "The best animated protfolio page",
  icons: {
    icon: "/favicon.ico", // ← أضفنا ده
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReduxProvider>
          <TransitionProvider>{children}</TransitionProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
