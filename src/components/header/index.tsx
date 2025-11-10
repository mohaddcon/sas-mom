import Link from "../link";
import Navbar from "./Navbar";
import CartButton from "./cart-button";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import LanguageSwitcher from "./language-switcher";
import AuthButtons from "./auth-buttons";
import { getServerSession } from "next-auth";
import { authOptions } from "@/server/auth";
import { Import } from "lucide-react";
import SAS from 'public/logo-sas.png';
async function Header() {
  const locale = await getCurrentLocale();
  const initialSession = await getServerSession(authOptions);
  const translations = await getTrans(locale);
  return (
    <header className="py-4 md:py-6">
      <div className="flex justify-between items-center gap-6 lg:gap-10 bg-green-200 mx-auto px-4 md:px-8 lg:px-16 xl:px-32 container">
        <Link
          href={`/${locale}`}
          className="font-semibold text-primary text-4xl"
        >
          {translations.logo}
        </Link>
        <Navbar classname="mx-auto px-4 md:px-8 lg:px-16 xl:px-32" translations={translations} initialSession={initialSession} />
        <div className="flex flex-1 justify-end items-center gap-6">
          <div className="hidden lg:flex lg:items-center lg:gap-6">
            <AuthButtons
              translations={translations}
              initialSession={initialSession}
            />
            <LanguageSwitcher />
          </div>

          <CartButton />
        </div>
      </div>
    </header>
  );
}

export default Header;
