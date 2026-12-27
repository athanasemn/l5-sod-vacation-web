
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "SmartLearn",
  description: "Smart School Learning and National Examination Revision Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
