import { useHtml } from "nukejs";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    useHtml({
        link: [
            { rel: "icon", href: "/favicon.ico" },
            { rel: "stylesheet", href: "/styles.css" },
            { rel: "preconnect", href: "https://fonts.googleapis.com" },
            { rel: "preconnect", href: "https://fonts.gstatic.com" },
            {
                rel: "stylesheet",
                href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
            },
        ],
        meta: [{ name: "theme-color", content: "#0b0d0e" }],
    });

    return <>{children}</>;
}
