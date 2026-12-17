import { trackContact } from "@/lib/analytics";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const GA_ID = "G-K9W1BRJP8M";
const ADS_ID = "AW-18018377910";

export default function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (window.gtag) {
      window.gtag("config", GA_ID, {
        page_path: location.pathname,
      });

      window.gtag("config", ADS_ID, {
        page_path: location.pathname,
      });
    }
  }, [location]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a")?.getAttribute("href");
      if (link?.startsWith("tel:")) trackContact("phone_click");
      if (link?.startsWith("mailto:")) trackContact("email_click");
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
