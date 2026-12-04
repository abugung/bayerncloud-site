"use client";

import { useState, useEffect } from "react";

interface ContactFormProps {
  sitekey: string;
}

export default function ContactForm({ sitekey }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    // Load Turnstile script only on client side and when sitekey is provided
    if (typeof window === "undefined" || !sitekey) return;

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [sitekey]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      // Get Turnstile token
      const token = (window as any).turnstile?.getResponse();

      if (!token) {
        setMessage({
          type: "error",
          text: "Bitte lösen Sie das Captcha!",
        });
        setIsLoading(false);
        return;
      }

      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("subject", formData.subject);
      formDataToSend.append("message", formData.message);
      formDataToSend.append("cf-turnstile-response", token);

      const response = await fetch("/api/contact.json", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Nachricht erfolgreich versendet!",
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        // Reset Turnstile
        (window as any).turnstile?.reset();
      } else {
        const error = await response.json();
        setMessage({
          type: "error",
          text: error.message || "Fehler beim Versenden der Nachricht!",
        });
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: "Fehler beim Versenden der Nachricht!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot field — hidden from real users, bots will fill it */}
      <div className="absolute opacity-0 h-0 w-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" autoComplete="off" tabIndex={-1} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-hidden focus:ring-2 focus:ring-bayern-himmelblau"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2">
            E-Mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-hidden focus:ring-2 focus:ring-bayern-himmelblau"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-semibold mb-2">
          Betreff
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-hidden focus:ring-2 focus:ring-bayern-himmelblau"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold mb-2">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-hidden focus:ring-2 focus:ring-bayern-himmelblau"
        ></textarea>
      </div>

      {/* Turnstile Widget */}
      {sitekey && (
        <div className="cf-turnstile" data-sitekey={sitekey} data-theme="light"></div>
      )}

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === "success" ?
              "bg-green-50 text-green-800 border border-green-200"
            : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-bayern-himmelblau text-white font-semibold py-3 rounded-lg hover:bg-bayern-lichtblau transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Wird versendet..." : "Nachricht senden"}
      </button>
    </form>
  );
}
