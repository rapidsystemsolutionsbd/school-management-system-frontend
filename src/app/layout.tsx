import type { Metadata } from "next";
import "./globals.css";
import ReduxProvider from "@/providers/ReduxProvider";
import { AuthProvider } from "@/features/auth/components/AuthProvider";
import { Bounce, ToastContainer } from "react-toastify";

export const metadata: Metadata = {
    title: "School Management System",
    description: "School Management System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <ReduxProvider>
                    <AuthProvider>
                        {children}
                        <ToastContainer
                            position="top-right"
                            autoClose={5000}
                            hideProgressBar
                            newestOnTop
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss={false}
                            draggable
                            pauseOnHover={false}
                            theme="colored"
                            transition={Bounce}
                        />
                    </AuthProvider>
                </ReduxProvider>
            </body>
        </html>
    );
}
