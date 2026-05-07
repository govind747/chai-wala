import React, { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { api } from "../lib/api";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent — we'll be in touch within 24 hours.");
      setForm({ name: "", email: "", message: "" });
    } catch { toast.error("Could not send. Try again."); }
    setLoading(false);
  };

  return (
    <div data-testid="contact-page">
      <Header />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <div className="cw-overline">Contact</div>
          <h1 className="font-serif text-6xl sm:text-7xl mt-2 text-[#1A3626] leading-none">Pull up a chair.</h1>
          <p className="mt-4 text-[#57534E] max-w-md">Questions, collaborations, gift orders — drop us a line and we'll bring the chai.</p>
          <div className="mt-10 space-y-4 text-[#1A3626]">
            <div className="flex items-center gap-3"><Mail size={18}/> hello@chaiwala.in</div>
            <div className="flex items-center gap-3"><Phone size={18}/> +91 98 1234 5678</div>
            <div className="flex items-center gap-3"><MapPin size={18}/> 12 Tea Garden Lane, Bengaluru, India</div>
          </div>
        </div>
        <form onSubmit={submit} className="cw-card p-8 space-y-4" data-testid="contact-form">
          <div>
            <label className="cw-overline block mb-1">Name</label>
            <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="contact-name"/>
          </div>
          <div>
            <label className="cw-overline block mb-1">Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="contact-email"/>
          </div>
          <div>
            <label className="cw-overline block mb-1">Message</label>
            <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} required rows={6} className="w-full p-3 rounded-xl border border-[#E5E0D8] bg-white" data-testid="contact-message"/>
          </div>
          <button type="submit" disabled={loading} className="cw-btn-primary w-full justify-center" data-testid="contact-submit">{loading ? "Sending…" : "Send message"}</button>
        </form>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
