
import type { Metadata } from "next";
import "./globals.css";

import ReduxProvider from "@/providers/ReduxProvider";
import { AuthProvider } from "@/features/auth/components/AuthProvider";
import { Bounce, ToastContainer } from "react-toastify";

import { getSiteContext } from "@/utils/get-site-context";
import HomePage from "@/components/Homepage";

export const metadata: Metadata = {
    title: "School Management System",
    description: "School Management System",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { subdomain, siteType } = await getSiteContext();

    console.log({ subdomain, siteType });

    return (
        <html lang="en">
            <body>
                {siteType === "main" ? (
                    <HomePage />
                ) : (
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
                )}
            </body>
        </html>
    );
}
