import "@/ui/globals.css";
import type { Metadata } from "next";
import { localGreatOutdoors } from "@/ui/fonts";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Bethany's Pie Shop",
  description: "Created by Surya Consulting for Pluralsight",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={localGreatOutdoors.className}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <header>
          <div className="site-header-wrapper">
            <h1>
              <Link href="/">
                <Image src="/images/logo.png" alt="Bethany's Pie Shop Logo" width={200} height={80} />
              </Link>
            </h1>
            <nav>
              <ul>
                <li>
                  <Link className="shop-dropdown" href="#">
                    Shop <span>&#8964;</span>
                  </Link>
                  <ul id="hover-menu">
                    <li>
                      <Link href="/shop/seasonal">Seasonal Pies</Link>
                    </li>
                    <li>
                      <Link href="/shop/fruit">Fruit Pies</Link>
                    </li>
                    <li>
                      <Link href="/shop/cheesecakes">Cheesecakes</Link>
                    </li>
                    <li>
                      <Link href="/shop/all">All Pies</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/register">Register</Link>
                </li>
              </ul>
            </nav>
            <div className="header-icons">
              <ul>
                <li>
                  <Link href="search">
                    <Image src="/images/search-icon.png" alt="search icon" width={24} height={24} />
                  </Link>
                </li>
                <li>
                  <Link href="/profile">
                    <Image src="/images/profile-icon.png" alt="profile icon" width={24} height={24} />
                  </Link>
                </li>
                <li>
                  <Link href="/cart">
                    <Image src="/images/cart-icon.png" alt="shopping cart icon" width={24} height={24} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
