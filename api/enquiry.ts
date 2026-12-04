/**
 * Stage 2 Backend Architecture — Vercel Serverless Function (`POST /api/enquiry`)
 *
 * Milestone 1 delivers the complete local frontend. In Stage 2, this endpoint will:
 * 1. Verify the Cloudflare Turnstile token (`TURNSTILE_SECRET_KEY`).
 * 2. Validate the multi-service enquiry payload on the server.
 * 3. Persist the enquiry into Supabase PostgreSQL (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`)
 *    protected by Row Level Security policies (`supabase/schema.sql`).
 * 4. Send notification & confirmation emails via Resend (`RESEND_API_KEY`).
 */

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  selectedServices: string[];
  projectDescription: string;
  additionalRequirements?: string;
  turnstileToken?: string;
}

export async function handleEnquiryStage2Stub(payload: EnquiryPayload): Promise<{
  status: number;
  body: {
    ok: boolean;
    stage: string;
    message: string;
    receivedServicesCount: number;
  };
}> {
  return {
    status: 501,
    body: {
      ok: false,
      stage: 'milestone-1-frontend',
      message:
        'Backend persistence (Vercel Functions, Supabase PostgreSQL, Cloudflare Turnstile, and Resend) will be activated in Stage 2.',
      receivedServicesCount: payload.selectedServices.length,
    },
  };
}

export async function POST(request: Request): Promise<Response> {
  const payload = (await request.json().catch(() => ({}))) as Partial<EnquiryPayload>;
  const result = await handleEnquiryStage2Stub({
    fullName: payload.fullName ?? '',
    email: payload.email ?? '',
    phone: payload.phone ?? '',
    companyName: payload.companyName,
    selectedServices: Array.isArray(payload.selectedServices) ? payload.selectedServices : [],
    projectDescription: payload.projectDescription ?? '',
    additionalRequirements: payload.additionalRequirements,
    turnstileToken: payload.turnstileToken,
  });

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
