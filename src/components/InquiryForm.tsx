"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { cn, theme } from "@/config/theme";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function InquiryForm() {
  const [parentName, setParentName] = useState("");
  const [studentClass, setStudentClass] = useState("Class 11");
  const [goal, setGoal] = useState("NEET Physics (₹1,599/mo)");
  const [mode, setMode] = useState("Offline (Haripal)");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSaved(false);

    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parent_name: parentName,
          student_class: studentClass,
          goal,
          mode,
          phone,
        }),
      });
      if (res.ok) {
        setSaved(true);
      }
    } catch {
      // Do not block WhatsApp handoff if API is temporarily unreachable
    } finally {
      setSubmitting(false);
    }

    const text = [
      "Hello Amit Sir, I would like to book a free Physics demo class at ASR Academy.",
      `Parent Name: ${parentName || "Not specified"}`,
      `Student Class: ${studentClass}`,
      `Target: ${goal}`,
      `Preferred Mode: ${mode}`,
      `Contact Number: ${phone || "Not specified"}`,
    ].join("\n");

    const url = `https://wa.me/918918075974?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(theme.surfaces.card, "p-6 shadow-md sm:p-8")}
    >
      <h3 className={theme.typography.h3}>Request a free demo</h3>
      <p className={cn(theme.typography.body, "mt-1")}>
        Your inquiry is saved and opens directly in WhatsApp so you can connect
        with Amit Sir in seconds.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="parent-name" className={theme.inputs.label}>
            Parent&apos;s Name
          </label>
          <input
            id="parent-name"
            type="text"
            required
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="e.g., Subrata Sen"
            className={theme.inputs.field}
          />
        </div>

        <div>
          <label htmlFor="student-class" className={theme.inputs.label}>
            Child&apos;s Class
          </label>
          <select
            id="student-class"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className={theme.inputs.field}
          >
            <option>Class 9</option>
            <option>Class 10</option>
            <option>Class 11</option>
            <option>Class 12</option>
            <option>Dropper / Repeat</option>
          </select>
        </div>

        <div>
          <label htmlFor="goal" className={theme.inputs.label}>
            Goal &amp; Track
          </label>
          <select
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className={theme.inputs.field}
          >
            <option>NEET Physics (₹1,599/mo)</option>
            <option>JEE / WBJEE / IISER (₹1,599/mo)</option>
            <option>Board Mastery XI–XII (₹1,199/mo)</option>
            <option>Foundation IX–X (₹799/mo)</option>
          </select>
        </div>

        <div>
          <label htmlFor="mode" className={theme.inputs.label}>
            Class Mode
          </label>
          <select
            id="mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className={theme.inputs.field}
          >
            <option>Offline (Haripal)</option>
            <option>Live Online</option>
            <option>Either / Undecided</option>
          </select>
        </div>

        <div>
          <label htmlFor="phone" className={theme.inputs.label}>
            WhatsApp Number
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={theme.inputs.field}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={cn(
          theme.buttons.base,
          theme.buttons.whatsapp,
          "mt-6 w-full disabled:opacity-60"
        )}
      >
        <MessageCircle className="h-4 w-4" />
        {submitting ? "Saving & Opening WhatsApp..." : "Send on WhatsApp"}
      </button>

      {saved && (
        <p className="mt-2.5 text-center text-xs font-medium text-emerald-700">
          Inquiry saved! Continuing to WhatsApp...
        </p>
      )}
    </form>
  );
}
