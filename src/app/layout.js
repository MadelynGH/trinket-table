import { Montserrat } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "Trinket Table"
}

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"]
});

export default function RootLayout({ children }) {
  return (
    <html>
      <body className={montserrat.className}>
        {children}
      </body>
    </html>
  );
}