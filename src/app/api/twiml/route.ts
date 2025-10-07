import { NextRequest, NextResponse } from "next/server";
import VoiceResponse from "twilio/lib/twiml/VoiceResponse";

export async function POST(request: NextRequest) {
  try {
    const twiml = new VoiceResponse();
    twiml.say("Welcome to Mind Asyst! How can I help you today?");
    twiml.gather({
      input: ["speech"],
      action: `${process.env.NEXT_PUBLIC_APP_URL}/api/transcribe`,
      actionOnEmptyResult: true,
      method: "POST",
      language: "en-US",
      timeout: 5,
      speechTimeout: "auto",
    })
    return new NextResponse(twiml.toString(), { status: 200, headers: { "Content-Type": "text/xml" } });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to get twiml" }, { status: 500 });
  }
}