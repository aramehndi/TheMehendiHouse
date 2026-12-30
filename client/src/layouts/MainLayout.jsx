import { useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { getService } from "../data/services";

const pageMetadata = {
  "/": {
    title: "The Mehendi House | Bridal Mehendi in Patna",
    description:
      "Explore bridal and occasion mehendi designs, services and booking options from The Mehendi House in Patna, Bihar.",
  },
  "/about": {
    title: "Our Story | The Mehendi House",
    description:
      "Discover The Mehendi House and explore mehendi services for weddings and celebrations.",
  },
  "/services": {
    title: "Mehendi Services | The Mehendi House",
    description:
      "Explore bridal, engagement, guest, festival and other mehendi services from The Mehendi House.",
  },
  "/gallery": {
    title: "Mehendi Gallery | The Mehendi House",
    description:
      "Browse bridal, Arabic, Rajasthani, engagement and minimal mehendi designs in The Mehendi House portfolio.",
  },
  "/contact": {
    title: "Contact | The Mehendi House",
    description:
      "Contact The Mehendi House in Patna by phone, WhatsApp or email, or start a booking request.",
  },
  "/booking": {
    title: "Book Mehendi Services | The Mehendi House",
    description:
      "Choose a mehendi service and package, share your event details and submit a booking request.",
  },
  "/login": {
    title: "Sign In | The Mehendi House",
    description: "Sign in to manage your Mehendi House bookings and account.",
  },
  "/register": {
    title: "Create an Account | The Mehendi House",
    description:
      "Create a customer account to manage your Mehendi House bookings.",
  },
  "/artists": {
    title: "Mehendi Artists | The Mehendi House",
    description: "Explore mehendi artist profiles from The Mehendi House.",
  },
};

function getPageMetadata(pathname) {
  if (pageMetadata[pathname]) return pageMetadata[pathname];
  if (pathname.startsWith("/services/")) {
    const service = getService(pathname.slice("/services/".length));
    if (service) {
      return {
        title: `${service.title} | The Mehendi House`,
        description: service.description,
      };
    }
    return {
      title: "Mehendi Service Details | The Mehendi House",
      description:
        "Explore service details, package options and booking information from The Mehendi House.",
    };
  }
  if (pathname.startsWith("/artists/")) {
    return {
      title: "Artist Profile | The Mehendi House",
      description: "Explore mehendi artist information from The Mehendi House.",
    };
  }
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/admin")) {
    return {
      title: "Account | The Mehendi House",
      description: "Manage your Mehendi House account and booking details.",
      private: true,
    };
  }
  return {
    title: "Page Not Found | The Mehendi House",
    description: "The page you requested could not be found.",
    private: true,
  };
}

export default function MainLayout() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, hash]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (hash) return undefined;

    const resetScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetScroll();
    const timeoutOne = window.setTimeout(resetScroll, 0);
    const timeoutTwo = window.setTimeout(resetScroll, 100);
    const timeoutThree = window.setTimeout(resetScroll, 300);

    return () => {
      window.clearTimeout(timeoutOne);
      window.clearTimeout(timeoutTwo);
      window.clearTimeout(timeoutThree);
    };
  }, [pathname, hash]);

  useEffect(() => {
    const metadata = getPageMetadata(pathname);
    const description = document.querySelector('meta[name="description"]');
    const robots = document.querySelector('meta[name="robots"]');
    const canonical = document.querySelector('link[rel="canonical"]');

    document.title = metadata.title;
    if (description) description.setAttribute("content", metadata.description);
    if (robots) {
      robots.setAttribute(
        "content",
        metadata.private ? "noindex, nofollow" : "index, follow",
      );
    }
    if (canonical) {
      canonical.setAttribute(
        "href",
        new URL(pathname, "https://www.themehendihouse.com").href,
      );
    }

    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", metadata.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", metadata.description);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute(
        "content",
        new URL(pathname, "https://www.themehendihouse.com").href,
      );
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", metadata.title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", metadata.description);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
