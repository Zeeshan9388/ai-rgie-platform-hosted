import { supabase } from "@/lib/supabase";

type VisitorGeo = {
  ip?: string;
  country_name?: string;
  country_code?: string;
  country?: string;
  region?: string;
  city?: string;
  latitude?: number | null;
  longitude?: number | null;
  postal?: string;
  org?: string;
  timezone?: string;
};

const safeFetchJson = async (url: string): Promise<any | null> => {
  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    console.log("FETCH STATUS:", url, res.status);

    if (!res.ok) return null;

    return await res.json();
  } catch (error) {
    console.warn("Fetch failed:", url, error);
    return null;
  }
};

const getVisitorInfo = async (): Promise<VisitorGeo | null> => {
  const ipApi = await safeFetchJson("https://ipapi.co/json/");

  if (ipApi?.ip) {
    return {
      ip: ipApi.ip,
      country_name: ipApi.country_name || "",
      country_code: ipApi.country_code || "",
      region: ipApi.region || "",
      city: ipApi.city || "",
      latitude: ipApi.latitude ?? null,
      longitude: ipApi.longitude ?? null,
      postal: ipApi.postal || "",
      org: ipApi.org || "",
      timezone: ipApi.timezone || "",
    };
  }

  const ipWho = await safeFetchJson("https://ipwho.is/");

  if (ipWho?.ip && ipWho?.success !== false) {
    return {
      ip: ipWho.ip,
      country_name: ipWho.country || "",
      country_code: ipWho.country_code || "",
      region: ipWho.region || "",
      city: ipWho.city || "",
      latitude: ipWho.latitude ?? null,
      longitude: ipWho.longitude ?? null,
      postal: ipWho.postal || "",
      org: ipWho.connection?.org || ipWho.connection?.isp || "",
      timezone: ipWho.timezone?.id || "",
    };
  }

  const ipify = await safeFetchJson("https://api.ipify.org?format=json");

  if (ipify?.ip) {
    return {
      ip: ipify.ip,
      country_name: "",
      country_code: "",
      region: "",
      city: "",
      latitude: null,
      longitude: null,
      postal: "",
      org: "",
      timezone: "",
    };
  }

  return null;
};

export const saveVisitorLog = async () => {
  console.log("saveVisitorLog called");

  const geo = await getVisitorInfo();

  if (!geo?.ip) {
    console.warn("Visitor IP not found. Visitor log skipped.");
    return false;
  }

  const payload = {
    ip: geo.ip,
    country_name: geo.country_name || geo.country || "",
    country_code: geo.country_code || "",
    region: geo.region || "",
    city_name: geo.city || "",
    latitude: geo.latitude ?? null,
    longitude: geo.longitude ?? null,
    postal: geo.postal || "",
    org: geo.org || "",
    timezone_id: geo.timezone || "",

    user_agent:
      typeof window !== "undefined" ? window.navigator.userAgent : "",

    page_url:
      typeof window !== "undefined" ? window.location.href : "",

    raw_response: geo,
  };

  console.log("VISITOR INSERT PAYLOAD:", payload);

  const { error } = await supabase.from("visitor_logs").insert([payload]);

  if (error) {
    console.error("Visitor Insert Error:", error);
    return false;
  }

  console.log("Visitor log inserted successfully");
  return true;
};