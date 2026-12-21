// Using client mode
"use client";

// Importing required Next.js, auth, routing, icon, and React utilities
import Link from "next/link";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import {
  Shield,
  ArrowRight,
  Menu,
  X,
  Clock,
  Settings,
  User,
  ChevronDown,
  ChevronUp,
  IdCard,
  ShieldCheck,
  ArrowLeftRight,
  LogOut,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// Top navigation bar component for logged-in operators and public visitors
const Navbar = () => {
  // Router instance used for post-action navigation
  const router = useRouter();

  // Controls whether the custom operator dropdown popover is visible
  const [open, setOpen] = useState(false);

  // Ref used to detect outside clicks for closing the dropdown
  const containerRef = useRef<HTMLDivElement>(null);

  // UI and auth state flags
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Clears the auth cookie and redirects the user back to the login page
  const logoutUser = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      Cookies.remove("banditAppCookie");
    }
    setIsLoggedIn(false);
    setTimeout(() => {router.push("/login"); location.reload();}, 300);
  };

  // Dispatches actions selected from the custom operator menu
  const triggerAction = (action: string) => {
    setOpen(false);
    switch (action) {
      case "profile":
        router.push("/profile");
        break;
      case "settings":
        router.push("/settings");
        break;
      case "clearance":
        router.push("/clearance");
        break;
      case "handoff":
        router.push("/handoff");
        break;
      case "logout":
        logoutUser();
        break;
      default:
        break;
    }
  };

  // Hydrates auth state from cookie and registers outside-click / Escape listeners
  useEffect(() => {
    setMounted(true);

    const userToken = Cookies.get("banditAppCookie");
    if (userToken) {
      try {
        const decodedToken: { isLoggedIn?: boolean } = jwtDecode(userToken);
        setIsLoggedIn(Boolean(decodedToken.isLoggedIn));
      } catch (error) {
        console.log("Error: ", error);
        setIsLoggedIn(false);
      }
    }

    // Close the popover when clicking outside the menu container
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    // Close the popover when pressing Escape
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Avoid rendering before mount to prevent SSR/client hydration mismatches
  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-[1050] w-full border-b border-[#2A313C] bg-[#161B22]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        {/* Brand logo and title */}
        <Link href="/" className="flex min-w-0 shrink items-center gap-2">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#38BDF8] bg-[#00354A] text-[#38BDF8]">
            <Shield className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span
            data-design-text-token="headline-md"
            className="truncate font-sans text-[14px] leading-[20px] font-semibold tracking-[-0.15px] text-[#F0F6FC] sm:text-[15px]"
          >
            Operational Command
          </span>
        </Link>

        {/* Primary desktop navigation links */}
        <nav
          aria-label="Landing sections"
          className="hidden shrink-0 items-center gap-6 lg:flex"
        >
          {isLoggedIn ? (
            <>
              <Link
                href="/api/audiofeed"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                Audio Feeds
              </Link>
              <Link
                href="/api/alerts"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                Alerts
              </Link>
              <Link
                href="/api/reports"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                Reports
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/#capabilities"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                Capabilities
              </Link>
              <Link
                href="/#pipeline"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                AI Pipeline
              </Link>
              <Link
                href="/#architecture"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                Architecture
              </Link>
              <Link
                href="/#deployment"
                data-design-text-token="title-sm"
                className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors duration-100 ease-out hover:text-[#F0F6FC]"
              >
                Deployment
              </Link>
            </>
          )}
        </nav>

        {/* Right-side actions: telemetry + operator menu when logged in, auth CTAs otherwise */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {isLoggedIn ? (
            <div className="flex flex-row items-center justify-center gap-2">
              {/* Live status indicator */}
              <Link
                href="/api/dashboard"
                className="flex flex-row items-center justify-center gap-2 rounded-[6px] border border-[#2a323c] p-2 px-[10px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#37b5ed]" />
                <span className="text-[13px] font-medium text-[#37b5ed]">
                  LIVE
                </span>
              </Link>

              {/* Current UTC clock */}
              <Link
                href="#"
                className="hidden flex-row items-center justify-center gap-2 rounded-[6px] border border-[#2a323c] p-2 px-[10px] sm:flex"
              >
                <Clock className="h-4 w-4 text-[#788089]" />
                <span className="text-[13px] text-[#bfc3c7]">
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <span className="text-[13px] text-[#788089]">UTC</span>
              </Link>

              {/* Quick settings shortcut */}
              <Link
                href="/settings"
                className="flex flex-row items-center justify-center gap-2 rounded-[6px] border border-[#2a323c] p-2 px-[10px] hover:border-[#3c4a5c]"
              >
                <Settings className="h-4 w-4 text-[#788089]" />
              </Link>

              {/* Vertical divider separating telemetry from operator controls */}
              <div className="mx-[6px] h-[36px] w-[1px] bg-[#2a323c]" />

              {/* Custom operator dropdown menu (replaces native <select>) */}
              <div ref={containerRef} className="relative inline-block text-left">
                {/* Dropdown trigger button */}
                <button
                  type="button"
                  aria-expanded={open}
                  aria-haspopup="menu"
                  onClick={() => setOpen((prev) => !prev)}
                  className={`flex cursor-pointer items-center gap-3 rounded-[6px] border bg-[#161b21] px-3 py-1.5 text-left text-[#626971] transition-colors ${
                    open
                      ? "border-[#2589f5] shadow-[0_0_0_1px_rgba(37,137,245,0.35)]"
                      : "border-[#2a323c] hover:border-[#3c4a5c]"
                  }`}
                >
                  {/* Operator avatar badge */}
                  <div className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#243244] bg-[#161b21]">
                    <User className="h-4 w-4 text-[#626971]" />
                  </div>

                  {/* Operator name and clearance label */}
                  <div className="hidden leading-tight sm:block">
                    <div className="text-[13px] font-semibold text-white">
                      OP-04: K. Vance
                    </div>
                    <div className="text-[10px] font-medium tracking-[0.08em] text-[#626971] uppercase">
                      AUTH CLEARANCE L4
                    </div>
                  </div>

                  {/* Toggle chevron */}
                  {open ? (
                    <ChevronUp className="ml-1 h-4 w-4 text-[#6ba8ff]" />
                  ) : (
                    <ChevronDown className="ml-1 h-4 w-4 text-[#626971]" />
                  )}
                </button>

                {/* Dropdown menu popover */}
                {open && (
                  <div
                    role="menu"
                    className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-[6px] border border-[#243244] bg-[#161b21] text-[#626971] shadow-2xl"
                  >
                    {/* Active shift metadata header */}
                    <div className="border-b border-[#1d293a] px-4 py-3">
                      <div className="text-[11px] font-semibold tracking-[0.08em] text-[#38bdf8] uppercase">
                        OP-04 · ACTIVE SHIFT
                      </div>
                      <div className="mt-0.5 text-xs text-[#626971]">
                        op-04@command.sec
                      </div>
                    </div>

                    {/* Navigation and shift actions */}
                    <div className="py-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => triggerAction("profile")}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13px] text-[#626971] transition-colors hover:bg-[#1e252d] hover:text-[#dce6f2]"
                      >
                        <IdCard className="h-4 w-4 text-[#626971]" />
                        <span>Operator Profile</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => triggerAction("settings")}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13px] text-[#626971] transition-colors hover:bg-[#1e252d] hover:text-[#dce6f2]"
                      >
                        <Settings className="h-4 w-4 text-[#626971]" />
                        <span>Settings</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => triggerAction("clearance")}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13px] text-[#626971] transition-colors hover:bg-[#1e252d] hover:text-[#dce6f2]"
                      >
                        <ShieldCheck className="h-4 w-4 text-[#626971]" />
                        <span>Clearance &amp; Keys</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => triggerAction("handoff")}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13px] text-[#626971] transition-colors hover:bg-[#1e252d] hover:text-[#dce6f2]"
                      >
                        <ArrowLeftRight className="h-4 w-4 text-[#626971]" />
                        <span>Shift Handoff</span>
                      </button>
                    </div>

                    {/* Destructive session termination action */}
                    <div className="border-t border-[#1d293a] py-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => triggerAction("logout")}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[13px] font-medium text-[#f87171] transition-colors hover:bg-[#241419]"
                      >
                        <LogOut className="h-4 w-4 text-[#f87171]" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/register"
                className="hidden items-center justify-center whitespace-nowrap rounded border border-[#2A313C] bg-transparent px-3 py-2 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-[#F0F6FC] transition-colors duration-100 ease-out hover:bg-[#1E242D] sm:inline-flex"
              >
                <span data-design-text-token="label-md">Register Here</span>
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded bg-[#38BDF8] px-2.5 py-2 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-[#001E2C] transition-colors duration-100 ease-out hover:bg-[#C4E7FF] sm:px-3"
              >
                <span data-design-text-token="label-md">Login Here</span>
                <ArrowRight
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}

          {/* Mobile & tablet menu toggle button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex cursor-pointer items-center justify-center rounded border border-[#2A313C] p-2 text-[#F0F6FC] transition-colors hover:bg-[#1E242D] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile and tablet navigation drawer */}
      {mobileMenuOpen && (
        <div className="space-y-3 border-t border-[#2A313C] bg-[#161B22] px-4 py-4 sm:px-6 lg:hidden">
          <nav
            aria-label="Mobile landing sections"
            className="flex flex-col space-y-2.5"
          >
            <Link
              href="/#capabilities"
              onClick={() => setMobileMenuOpen(false)}
              data-design-text-token="title-sm"
              className="py-1 font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors hover:text-[#F0F6FC]"
            >
              Capabilities
            </Link>
            <Link
              href="/#pipeline"
              onClick={() => setMobileMenuOpen(false)}
              data-design-text-token="title-sm"
              className="py-1 font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors hover:text-[#F0F6FC]"
            >
              AI Pipeline
            </Link>
            <Link
              href="/#architecture"
              onClick={() => setMobileMenuOpen(false)}
              data-design-text-token="title-sm"
              className="py-1 font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors hover:text-[#F0F6FC]"
            >
              Architecture
            </Link>
            <Link
              href="/#deployment"
              onClick={() => setMobileMenuOpen(false)}
              data-design-text-token="title-sm"
              className="py-1 font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] transition-colors hover:text-[#F0F6FC]"
            >
              Deployment
            </Link>
          </nav>

          {/* Show mobile register CTA only when logged out */}
          {!isLoggedIn && (
            <div className="border-t border-[#2A313C] pt-2 sm:hidden">
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center rounded border border-[#2A313C] bg-transparent px-3 py-2.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-[#F0F6FC] transition-colors hover:bg-[#1E242D]"
              >
                <span data-design-text-token="label-md">Register Here</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

// Exporting the navbar 
export default Navbar;