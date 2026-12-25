import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "../data/beyondCleaningData";

const QuoteSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    propertyType: "Residential",
    schedule: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildEmailPayload = () => {
    const subject = `Free Quote Request: ${
      formData.service || "Cleaning Service"
    } — ${formData.fullName || "Client"}`;

    const bodyLines = [
      `Full Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Cleaning Service Needed: ${formData.service || "Not specified"}`,
      `Property Type: ${formData.propertyType}`,
      `Preferred Cleaning Schedule: ${formData.schedule || "Not specified"}`,
      "",
      "Additional Details:",
      formData.details || "None",
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailPayload();
    const mailtoUrl = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setLastMailtoUrl(mailtoUrl);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const openGmailCompose = () => {
    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      BUSINESS_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-[#173D32] text-[#F8F7F1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
              Free Quote &amp; Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
              Ready for a Cleaner Space?
            </h2>
            <p className="text-sm sm:text-base text-[#F8F7F1]/80 leading-relaxed">
              Tell us a little about your space and the cleaning services
              you&apos;re looking for. Let&apos;s find the right solution for
              you.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F1] text-[#252B28] hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#173D32] text-[#C7AD78] flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#173D32]/70 font-bold">
                    Phone
                  </p>
                  <p className="text-sm font-bold text-[#173D32]">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F1] text-[#252B28] hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#173D32] text-[#C7AD78] flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#173D32]/70 font-bold">
                    Email
                  </p>
                  <p className="text-sm font-bold text-[#173D32] break-all">
                    {BUSINESS_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F1]/10 border border-[#F8F7F1]/15">
                <div className="w-10 h-10 rounded-xl bg-[#C7AD78] text-[#173D32] flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7AD78] font-bold">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {BUSINESS_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F1]/10 border border-[#F8F7F1]/15">
                <div className="w-10 h-10 rounded-xl bg-[#A8BDA8]/25 text-[#A8BDA8] flex items-center justify-center">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7AD78] font-bold">
                    Messenger
                  </p>
                  <p className="text-sm text-white/90">
                    Available for customer inquiries
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-[#F8F7F1] text-[#252B28] p-6 sm:p-10 shadow-card">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#A8BDA8]/35 text-[#173D32] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-[#173D32]">
                    Quote Email Draft Prepared
                  </h3>
                  <p className="text-sm text-[#252B28]/80 max-w-md mx-auto">
                    Your details are formatted for{" "}
                    <strong className="text-[#173D32]">
                      {BUSINESS_INFO.email}
                    </strong>{" "}
                    with no backend required.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173D32] text-white text-sm font-semibold hover:bg-[#C7AD78] hover:text-[#173D32]"
                      >
                        <Mail size={16} />
                        Open Default Mail App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={openGmailCompose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border ivory-line text-[#173D32] text-sm font-semibold hover:border-[#173D32]"
                    >
                      <ExternalLink size={16} />
                      Open in Gmail
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2 rounded-full border ivory-line text-xs uppercase tracking-wider font-bold text-[#173D32]"
                  >
                    Edit / Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="765-000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                        Property Type *
                      </label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32]"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Rental">Rental</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                        Cleaning Service Needed *
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32]"
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                        Preferred Cleaning Schedule
                      </label>
                      <input
                        type="text"
                        name="schedule"
                        value={formData.schedule}
                        onChange={handleChange}
                        placeholder="e.g. One-time, Weekly, Next Friday"
                        className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#173D32] mb-1.5">
                      Additional Details
                    </label>
                    <textarea
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Tell us about your space, add-on requests, or special priorities..."
                      className="w-full px-4 py-3 rounded-xl bg-white border ivory-line text-sm focus:outline-none focus:border-[#173D32] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#173D32] text-[#F8F7F1] text-sm font-bold hover:bg-[#C7AD78] hover:text-[#173D32] transition-colors shadow-soft"
                  >
                    Request My Free Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;