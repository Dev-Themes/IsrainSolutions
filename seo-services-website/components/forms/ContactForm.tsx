"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, ContactFormInput } from "@/lib/validators";
import { ArrowRight, Check, AlertCircle } from "lucide-react";

export const ContactForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormInput) => {
    if (data.honeypot) {
      setSubmitStatus("success");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Unable to send message at this moment. Please connect with us directly on WhatsApp or Email.");
      }

      setSubmitStatus("success");
      reset();
    } catch (err: unknown) {
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please connect with us directly via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 sm:p-8 rounded-2xl bg-[#03000B] border border-sky-500/30 shadow-[0_20px_50px_rgba(2,8,23,0.95),0_0_25px_rgba(31,169,224,0.12)] space-y-5"
    >
      <div className="border-b border-sky-500/20 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-white">
          Send Us a Message
        </h3>
        <p className="text-xs text-slate-300 mt-1">
          Have a question or looking to collaborate? Fill in your details and we’ll get back to you promptly.
        </p>
      </div>

      {submitStatus === "success" && (
        <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm flex items-start gap-3">
          <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold text-white block">Message Sent Successfully!</strong>
            Thank you for reaching out. Our team will review your message and reply via email or WhatsApp.
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-200 block">
            Your Name <span className="text-[#1FA9E0]">*</span>
          </label>
          <input
            {...register("fullName")}
            type="text"
            placeholder="e.g. John Doe"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/80 border border-sky-500/25 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
          />
          {errors.fullName && (
            <span className="text-[11px] text-rose-400 block">{errors.fullName.message}</span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-200 block">
            Your Email <span className="text-[#1FA9E0]">*</span>
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="john@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/80 border border-sky-500/25 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
          />
          {errors.email && (
            <span className="text-[11px] text-rose-400 block">{errors.email.message}</span>
          )}
        </div>
      </div>

      {/* Row 2: Subject */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-200 block">
          Subject <span className="text-slate-400 text-[10px]">(Optional)</span>
        </label>
        <input
          {...register("subject")}
          type="text"
          placeholder="e.g. General Inquiry / Link Partnership"
          className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/80 border border-sky-500/25 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all"
        />
      </div>

      {/* Row 3: Message */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-200 block">
          Your Message <span className="text-[#1FA9E0]">*</span>
        </label>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Write your message or inquiry here..."
          className="w-full px-3.5 py-2.5 rounded-lg bg-[#06173d]/80 border border-sky-500/25 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#1FA9E0] focus:ring-1 focus:ring-[#1FA9E0] transition-all resize-none leading-relaxed"
        />
        {errors.message && (
          <span className="text-[11px] text-rose-400 block">{errors.message.message}</span>
        )}
      </div>

      {/* Bot Trap */}
      <input {...register("honeypot")} type="text" className="hidden" tabIndex={-1} autoComplete="off" />

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-lg bg-gradient-to-r from-[#1FA9E0] to-[#38bdf8] text-slate-950 font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(31,169,224,0.35)] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
        >
          {isSubmitting ? (
            <span>Sending Message...</span>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
