"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const consentKey = "norteia-analytics-consent";
const isMeasurementIdValid = /^G-[A-Z0-9]+$/.test(measurementId);

export function GoogleAnalytics() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    try {
      setConsent(window.localStorage.getItem(consentKey));
    } catch {
      setConsent("unavailable");
    }
  }, []);

  useEffect(() => {
    if ((consent === "accepted" || consent === "rejected") && typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: consent === "accepted" ? "granted" : "denied",
      });
    }
  }, [consent]);

  function chooseConsent(value) {
    try {
      window.localStorage.setItem(consentKey, value);
      setConsent(value);
    } catch {
      setConsent("unavailable");
    }
  }

  function reopenPreferences() {
    try {
      window.localStorage.removeItem(consentKey);
      setConsent(null);
    } catch {
      setConsent("unavailable");
    }
  }

  if (!isMeasurementIdValid) return null;

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('consent', 'default', { analytics_storage: 'denied' });
              window.gtag('consent', 'update', { analytics_storage: 'granted' });
              window.gtag('config', '${measurementId}');
            `}
          </Script>
        </>
      )}
      {consent === null && (
        <aside className="analytics-consent" aria-label="Preferências de cookies">
          <p>
            Podemos usar o Google Analytics para entender as visitas e melhorar o site.
            Os dados digitados no formulário não são enviados ao Analytics.
          </p>
          <div className="analytics-consent-actions">
            <button type="button" onClick={() => chooseConsent("rejected")}>
              Recusar
            </button>
            <button type="button" onClick={() => chooseConsent("accepted")}>
              Permitir análise
            </button>
          </div>
        </aside>
      )}
      {consent !== null && consent !== "unavailable" && (
        <button
          className="analytics-preferences"
          type="button"
          onClick={reopenPreferences}
        >
          Preferências de cookies
        </button>
      )}
    </>
  );
}

export function trackAnalyticsEvent(name, parameters = {}, callback) {
  if (typeof window === "undefined") {
    callback?.();
    return;
  }

  let hasConsent = false;
  try {
    hasConsent = window.localStorage.getItem(consentKey) === "accepted";
  } catch {
    hasConsent = false;
  }

  if (hasConsent && typeof window.gtag === "function") {
    let callbackCalled = false;
    const finish = () => {
      if (callbackCalled) return;
      callbackCalled = true;
      callback?.();
    };

    window.gtag("event", name, {
      ...parameters,
      ...(callback ? { event_callback: finish, event_timeout: 1000 } : {}),
    });
    if (callback) window.setTimeout(finish, 1200);
    return;
  }

  callback?.();
}
