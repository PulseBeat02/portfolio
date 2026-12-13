import Script from "next/script";
import {SITE_HOSTNAME} from "@/data/site";
import {
    ANALYTICS_PROXY_BASE_PATH,
    ANALYTICS_PROXY_RECORDER_SCRIPT_PATH,
    ANALYTICS_PROXY_TRACKER_SCRIPT_PATH,
    UMAMI_WEBSITE_ID,
} from "@/lib/analytics";
import {resolveUmamiServerUrl} from "@/lib/server/umami-collect";

export function AnalyticsScript() {
    // Without an upstream Umami server, the /ux proxy returns 404 for these
    // scripts. Skip rendering them so the browser never makes a request that
    // can't be served (notably in local dev, where UMAMI_URL is unset).
    if (!resolveUmamiServerUrl()) return null;

    return (
        <>
            <Script
                src={ANALYTICS_PROXY_TRACKER_SCRIPT_PATH}
                data-website-id={UMAMI_WEBSITE_ID}
                data-host-url={ANALYTICS_PROXY_BASE_PATH}
                data-domains={SITE_HOSTNAME}
                data-performance="true"
                strategy="afterInteractive"
            />
            <Script
                src={ANALYTICS_PROXY_RECORDER_SCRIPT_PATH}
                data-website-id={UMAMI_WEBSITE_ID}
                data-host-url={ANALYTICS_PROXY_BASE_PATH}
                strategy="afterInteractive"
            />
        </>
    );
}
