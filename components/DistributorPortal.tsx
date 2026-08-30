"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

type FormData = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  businessType: string;
  state: string;
  volume: string;
  message: string;
};

const initialForm: FormData = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  businessType: "",
  state: "",
  volume: "",
  message: "",
};

const businessTypes = [
  "Supermarket / Hypermarket",
  "Wholesale Distributor",
  "Convenience Store Chain",
  "Online Retailer",
  "Other",
];

const volumes = [
  "< 500 cartons / month",
  "500 – 2,000 cartons / month",
  "2,000 – 10,000 cartons / month",
  "> 10,000 cartons / month",
];

export default function DistributorPortal() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  function validate(): boolean {
    const newErrors: Partial<FormData> = {};
    if (!form.businessName.trim()) newErrors.businessName = "Required";
    if (!form.contactName.trim()) newErrors.contactName = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Valid email required";
    if (!form.phone.trim()) newErrors.phone = "Required";
    if (!form.businessType) newErrors.businessType = "Required";
    if (!form.state.trim()) newErrors.state = "Required";
    if (!form.volume) newErrors.volume = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  function field(
    id: keyof FormData,
    label: string,
    type = "text",
    placeholder = ""
  ) {
    return (
      <div>
        <label
          htmlFor={id}
          className="block text-sm font-medium text-[#1d3c6a] mb-1"
        >
          {label}
        </label>
        <input
          id={id}
          type={type}
          value={form[id]}
          onChange={(e) => setForm({ ...form, [id]: e.target.value })}
          placeholder={placeholder}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4] ${
            errors[id] ? "border-[#881337]" : "border-gray-300"
          }`}
        />
        {errors[id] && (
          <p className="text-[#881337] text-xs mt-1">{errors[id]}</p>
        )}
      </div>
    );
  }

  return (
    <section id="distributors" className="bg-[#f8fafc] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#881337] font-semibold text-sm uppercase tracking-widest">
            Distribution Network
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-[#1d3c6a]">
            Become an Okin Distributor
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Join our fast-growing distribution network and bring the taste of
            Okin Biscuits to consumers across Nigeria and beyond.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <CheckCircle size={64} className="text-[#f59e0b] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#1d3c6a] mb-2">
              Application Received!
            </h3>
            <p className="text-gray-500">
              Thank you,{" "}
              <span className="font-semibold text-[#1d3c6a]">
                {form.contactName}
              </span>
              . Our team will review your application for{" "}
              <span className="font-semibold text-[#1d3c6a]">
                {form.businessName}
              </span>{" "}
              and reach out within 3 business days.
            </p>
            <button
              className="mt-6 px-6 py-2.5 bg-[#1d3c6a] text-white rounded-full text-sm font-semibold hover:bg-[#2a4f8a] transition-colors"
              onClick={() => {
                setForm(initialForm);
                setSubmitted(false);
              }}
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-lg p-8 sm:p-10 grid sm:grid-cols-2 gap-6"
            noValidate
          >
            {field("businessName", "Business / Company Name", "text", "Okin Superstore Ltd")}
            {field("contactName", "Contact Person", "text", "Full name")}
            {field("email", "Email Address", "email", "contact@business.com")}
            {field("phone", "Phone Number", "tel", "+234 800 000 0000")}

            {/* Business type */}
            <div>
              <label
                htmlFor="businessType"
                className="block text-sm font-medium text-[#1d3c6a] mb-1"
              >
                Business Type
              </label>
              <select
                id="businessType"
                value={form.businessType}
                onChange={(e) =>
                  setForm({ ...form, businessType: e.target.value })
                }
                className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4] bg-white ${
                  errors.businessType ? "border-[#881337]" : "border-gray-300"
                }`}
              >
                <option value="">Select type…</option>
                {businessTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.businessType && (
                <p className="text-[#881337] text-xs mt-1">
                  {errors.businessType}
                </p>
              )}
            </div>

            {field("state", "State / Region", "text", "Lagos")}

            {/* Volume */}
            <div>
              <label
                htmlFor="volume"
                className="block text-sm font-medium text-[#1d3c6a] mb-1"
              >
                Expected Monthly Volume
              </label>
              <select
                id="volume"
                value={form.volume}
                onChange={(e) => setForm({ ...form, volume: e.target.value })}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4] bg-white ${
                  errors.volume ? "border-[#881337]" : "border-gray-300"
                }`}
              >
                <option value="">Select volume…</option>
                {volumes.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              {errors.volume && (
                <p className="text-[#881337] text-xs mt-1">{errors.volume}</p>
              )}
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-[#1d3c6a] mb-1"
              >
                Additional Information{" "}
                <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your distribution network, coverage area, etc."
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#7baed4] resize-none"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#881337] text-white font-bold rounded-full hover:bg-[#a01a44] transition-colors"
              >
                <Send size={16} />
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
