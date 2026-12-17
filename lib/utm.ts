export interface TrackingMetadata {
  source_page: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
}

/**
 * Reads UTM query parameters and the current pathname cleanly in browser environments.
 */
export function getTrackingMetadata(): TrackingMetadata {
  if (typeof window === "undefined") {
    return {
      source_page: "",
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
    };
  }

  const params = new URLSearchParams(window.location.search);

  return {
    source_page: window.location.pathname || "/",
    utm_source: params.get("utm_source")?.trim() ?? "",
    utm_medium: params.get("utm_medium")?.trim() ?? "",
    utm_campaign: params.get("utm_campaign")?.trim() ?? "",
  };
}
