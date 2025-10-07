import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function POST(request: NextRequest) {
  try {
    const call = await client.calls.create({
      from: process.env.TWILIO_FROM as string,
      to: process.env.TWILIO_TO as string,
      url: `${process.env.NEXT_PUBLIC_APP_URL}/api/twiml`
    });
    return NextResponse.json(call, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to start call" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { callSid } = await request.json();
    const call = await client
      .calls(callSid)
      .update({ status: "completed" });
    return NextResponse.json(call, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update call status" }, { status: 500 });
  }
}