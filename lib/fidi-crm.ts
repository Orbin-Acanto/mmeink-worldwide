const CRM_BASE = "https://api.crm.fidihospitality.com/api/public/v1";

export const CRM_INQUIRIES = `${CRM_BASE}/inquiries/`;
export const CRM_SUBSCRIBE = `${CRM_BASE}/subscribe/`;

// Cutover switch: set N8N_LEADS_ENABLED=false in Vercel to stop the old n8n to Zoho path.
export const n8nLeadsEnabled = () => process.env.N8N_LEADS_ENABLED !== "false";

export type CrmResult = { ok: boolean; status: number; body: unknown };

// Posts to a FiDi CRM public endpoint. Never throws; status 0 means it was never reached.
export async function postToCrm(
  endpoint: string,
  keyEnv: string,
  payload: Record<string, unknown>,
  request: Request
): Promise<CrmResult> {
  const key = process.env[keyEnv];
  if (!key) {
    console.error(`FiDi CRM call skipped: ${keyEnv} is not set`);
    return { ok: false, status: 0, body: null };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-FiDi-Key": key,
        "X-Forwarded-For":
          request.headers.get("x-real-ip") ??
          request.headers.get("x-forwarded-for") ??
          "",
        // The CRM counts URLs in fields as spam, so the page goes in the Referer header.
        Referer: request.headers.get("referer") ?? "",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      console.error("FiDi CRM error:", endpoint, response.status, body);
    }
    return { ok: response.ok, status: response.status, body };
  } catch (error) {
    console.error("FiDi CRM unreachable:", endpoint, error);
    return { ok: false, status: 0, body: null };
  }
}

// Copies a website lead to FiDi CRM. True only when the CRM stored it.
export async function sendToCrm(
  keyEnv: string,
  payload: Record<string, unknown>,
  request: Request
): Promise<boolean> {
  const result = await postToCrm(CRM_INQUIRIES, keyEnv, payload, request);
  return result.status === 201;
}
