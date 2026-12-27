import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Noorul-Huda | Academy, e-Tahfiz and Foundation",
  description:
    "Noorul-Huda Academy, e-Tahfiz online program, and Noorul-Hudaa Ummah Support Foundation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="m-0 antialiased font-sans bg-white text-gray-900 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
