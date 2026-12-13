import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Pizza } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand & Mission */}
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-extrabold text-primary"
            >
              <Pizza className="w-7 h-7" />
              <span>PizzaHub</span>
            </Link>
            <p className="text-sm text-base-content/75 leading-relaxed">
              Connecting local artisan pizzerias with hungry pizza lovers.
              Hand-stretched dough, wood-fired flavor, and fast doorstep
              delivery.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-bold text-base text-base-content mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-base-content/80">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="hover:text-primary transition-colors"
                >
                  Browse Pizza Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary transition-colors"
                >
                  About PizzaHub
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Account & Partner Links */}
          <div>
            <h3 className="font-bold text-base text-base-content mb-3">
              Get Started
            </h3>
            <ul className="space-y-2 text-sm text-base-content/80">
              <li>
                <Link
                  href="/sign-in"
                  className="hover:text-primary transition-colors"
                >
                  Customer Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/sign-up"
                  className="hover:text-primary transition-colors"
                >
                  Create an Account
                </Link>
              </li>
              <li>
                <Link
                  href="/sign-up"
                  className="hover:text-primary transition-colors"
                >
                  Register as a Vendor
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="hover:text-primary transition-colors"
                >
                  Order &amp; Store Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div>
            <h3 className="font-bold text-base text-base-content mb-3">
              Kitchen &amp; Support
            </h3>
            <ul className="space-y-2.5 text-sm text-base-content/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>42 Woodfire Avenue, Culinary District</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+1 (555) 234-7499</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>support@pizzahub.app</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Daily: 11:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-base-300 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-base-content/70">
          <p>&copy; {currentYear} PizzaHub. All rights reserved.</p>
          <p>Freshly baked &amp; delivered hot to your table.</p>
        </div>
      </div>
    </footer>
  );
}