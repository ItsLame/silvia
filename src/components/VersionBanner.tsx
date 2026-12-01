"use client";

import { useEffect, useState } from "react";
import { IconX } from "@tabler/icons-react";

const STORAGE_KEY = "version-banner-dismissed";
const LATEST_VERSION_URL = "https://v2.silviatan.com";

const VersionBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  // note: read storage after mount so server and client markup match
  useEffect(() => {
    try {
      setIsVisible(localStorage.getItem(STORAGE_KEY) !== "true");
    } catch {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // storage unavailable, dismissal just lasts for this visit
    }
  };

  if (!isVisible) return null;

  return (
    <div className="version-banner" role="region" aria-label="New version available">
      <a href={LATEST_VERSION_URL}>
        <span className="hidden md:inline">the latest version of this website is available</span>
        <span className="md:hidden">new version available</span>
        {" — "}<span className="underline">take a look</span>
      </a>
      <button type="button" aria-label="Dismiss banner" onClick={handleDismiss}>
        <IconX className="w-4 h-4" />
      </button>
    </div>
  );
};

export default VersionBanner;
