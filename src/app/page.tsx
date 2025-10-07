"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import axiosInstance from "@/utils/axios";
import { Play, Square } from "lucide-react";
import { useState } from "react";
import { CallInstance } from "twilio/lib/rest/insights/v1/call";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [calInstance, setCalInstance] = useState<CallInstance>();

  async function startCall() {
    try {
      setLoading(true);
      const response = await axiosInstance.post("/api/twilio");
      setCalInstance(response.data);
      setStarted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function endCall() {
    try {
      const response = await axiosInstance.put("/api/twilio", { callSid: calInstance?.sid });
      setCalInstance(response.data);
      setStarted(false);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center">
      {started
        ? <Button onClick={endCall} disabled={loading}>End{loading ? <Spinner /> : <Square />}</Button>
        : <Button onClick={startCall} disabled={loading}>Start{loading ? <Spinner /> : <Play />}</Button>
      }
    </div>
  )
}
