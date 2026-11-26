// Stili globali: Bootstrap + CSS del tema
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/components/navbar";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "Filmrary - Catalogo di Film",
  description: "Project Work",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet"/>
      </head>
      {/* AuthProvider rende l'utente accessibile in tutta l'app */}
      <body>
        <AuthProvider>
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
