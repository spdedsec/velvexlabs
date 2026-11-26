import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  BUDGET_RANGES,
  CONTACT_DESTINATION_EMAIL,
  CONTACT_EMAIL,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
} from "@/lib/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_PROJECT_TYPES = new Set<string>(PROJECT_TYPES);
const VALID_BUDGETS = new Set<string>(BUDGET_RANGES);
const VALID_TIMELINES = new Set<string>(TIMELINE_OPTIONS);

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  organization: 140,
  projectType: 80,
  budget: 60,
  timeline: 60,
  message: 5000,
};

export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  organization?: unknown;
  projectType?: unknown;
  budget?: unknown;
  timeline?: unknown;
  message?: unknown;
  company?: unknown;
};

function readText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 ? text : null;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot field — silently accept spam bot submissions
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ success: true });
  }

  const name = readText(body.name);
  const email = readText(body.email);
  const organization = readText(body.organization) ?? "Not specified";
  const projectType = readText(body.projectType);
  const budget = readText(body.budget) ?? "Not specified";
  const timeline = readText(body.timeline) ?? "Not specified";
  const message = readText(body.message);

  if (!name || !email || !projectType || !message) {
    return NextResponse.json(
      {
        success: false,
        error: "Please fill in your name, email, project type, and brief.",
      },
      { status: 400 },
    );
  }

  if (
    name.length > MAX_LENGTHS.name ||
    email.length > MAX_LENGTHS.email ||
    organization.length > MAX_LENGTHS.organization ||
    projectType.length > MAX_LENGTHS.projectType ||
    budget.length > MAX_LENGTHS.budget ||
    timeline.length > MAX_LENGTHS.timeline ||
    message.length > MAX_LENGTHS.message
  ) {
    return NextResponse.json(
      { success: false, error: "One or more fields exceed maximum length." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!VALID_PROJECT_TYPES.has(projectType)) {
    return NextResponse.json(
      { success: false, error: "Please select a valid project type." },
      { status: 400 },
    );
  }

  if (budget !== "Not specified" && !VALID_BUDGETS.has(budget)) {
    return NextResponse.json(
      { success: false, error: "Please select a valid budget range." },
      { status: 400 },
    );
  }

  if (timeline !== "Not specified" && !VALID_TIMELINES.has(timeline)) {
    return NextResponse.json(
      { success: false, error: "Please select a valid target timeline." },
      { status: 400 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured — cannot dispatch email.");
    return NextResponse.json(
      {
        success: false,
        error: `Form delivery is not configured on this environment. Please email ${CONTACT_EMAIL} directly.`,
      },
      { status: 500 },
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const fromAddress =
    process.env.RESEND_FROM_EMAIL || `Velvex Labs Website <${CONTACT_EMAIL}>`;
  const safeName = name.replace(/[\r\n]+/g, " ");

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: CONTACT_DESTINATION_EMAIL,
      replyTo: email,
      subject: `New inquiry: ${safeName} — ${projectType}`,
      text: [
        "New project inquiry from velvexlabs.in",
        "--------------------------------------",
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization: ${organization}`,
        `Project Type: ${projectType}`,
        `Estimated Budget: ${budget}`,
        `Target Timeline: ${timeline}`,
        "",
        "Project Brief:",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend email delivery failed:", error);
      return NextResponse.json(
        {
          success: false,
          error: `Unable to send right now. Please email ${CONTACT_EMAIL} directly.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unexpected error sending contact email:", error);
    return NextResponse.json(
      {
        success: false,
        error: `Unable to send right now. Please email ${CONTACT_EMAIL} directly.`,
      },
      { status: 500 },
    );
  }
}
