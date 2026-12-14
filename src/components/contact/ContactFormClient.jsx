"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";

export default function ContactFormClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Order & Delivery Support",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      toast.success(result.message);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "Order & Delivery Support",
        message: "",
      });
    } catch (err) {
      toast.error(err.message || "Could not send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          We&apos;re Here to Help
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Contact PizzaHub Support
        </h1>
        <p className="text-sm sm:text-base text-base-content/75">
          Have a question about an order, want to onboard your restaurant as a
          vendor, or need account assistance? Drop us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Kitchen & Support Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card bg-base-200 border border-base-300 p-6 space-y-5">
            <h2 className="text-lg font-extrabold">Kitchen &amp; Helpdesk</h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold">Headquarters &amp; Test Kitchen</p>
                  <p className="text-base-content/70">
                    42 Woodfire Avenue, Culinary District
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold">Live Order Desk</p>
                  <p className="text-base-content/70">+1 (555) 234-7499</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold">Email Support</p>
                  <p className="text-base-content/70">support@pizzahub.app</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold">Operating Hours</p>
                  <p className="text-base-content/70">
                    Daily: 11:00 AM – 11:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="card bg-base-200 border border-base-300 shadow-md">
            <div className="card-body p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-accent mx-auto" />
                  <h2 className="text-2xl font-extrabold">
                    Thanks for Reaching Out!
                  </h2>
                  <p className="text-sm text-base-content/75 max-w-md mx-auto">
                    Your inquiry has been logged with our support team. We
                    typically respond within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-primary btn-sm font-bold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="form-control">
                      <label htmlFor="contact-name" className="label py-1">
                        <span className="label-text font-semibold">
                          Your Name *
                        </span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          minLength={2}
                          maxLength={80}
                          placeholder="Jamal Ahmed"
                          value={formData.name}
                          onChange={handleChange}
                          className="input input-bordered w-full pl-10 bg-base-100"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="form-control">
                      <label htmlFor="contact-email" className="label py-1">
                        <span className="label-text font-semibold">
                          Email Address *
                        </span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="input input-bordered w-full pl-10 bg-base-100"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Topic / Subject */}
                  <div className="form-control">
                    <label htmlFor="contact-subject" className="label py-1">
                      <span className="label-text font-semibold">Topic *</span>
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="select select-bordered w-full bg-base-100"
                    >
                      <option value="Order & Delivery Support">
                        Order &amp; Delivery Support
                      </option>
                      <option value="Vendor Partnership & Onboarding">
                        Vendor Partnership &amp; Onboarding
                      </option>
                      <option value="Billing & Subscription Question">
                        Billing &amp; Subscription Question
                      </option>
                      <option value="General Feedback">General Feedback</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="form-control">
                    <label htmlFor="contact-message" className="label py-1">
                      <span className="label-text font-semibold">
                        Message *
                      </span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 absolute left-3.5 top-3.5 text-base-content/50" />
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        minLength={10}
                        maxLength={1500}
                        placeholder="Tell us how we can help..."
                        value={formData.message}
                        onChange={handleChange}
                        className="textarea textarea-bordered w-full pl-10 bg-base-100"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary font-bold gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}