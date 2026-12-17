declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function loadGoogleAnalytics() {
  if (window.gtag) return;

  const GA_ID = "G-K9W1BRJP8M";
  const ADS_ID = "AW-18018377910";

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  script.async = true;
  document.head.appendChild(script);

  const scriptInline = document.createElement("script");
  scriptInline.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;

    gtag('js', new Date());

    gtag('config', '${GA_ID}');
    gtag('config', '${ADS_ID}'); // 🔥 AICI era lipsa
  `;
  document.head.appendChild(scriptInline);
}
// Only event types are sent. Never include contact fields, images or message text.
export function trackContact(action: "conversion" | "phone_click" | "email_click") {
  try {
    if (localStorage.getItem("cookie-consent") !== "accepted") return;
    const gtag = window.gtag;
    if (!gtag) return;
    if (action === "conversion") {
      gtag("event", "conversion", { send_to: "AW-18018377910/conversion_event_request_quote" });
    } else {
      gtag("event", action, { send_to: "G-K9W1BRJP8M" });
    }
  } catch {
    // A blocked tracker must never change the result of a quote request.
  }
}
