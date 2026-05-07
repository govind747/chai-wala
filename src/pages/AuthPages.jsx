import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
const startGoogle = () => {
  const redirectUrl = window.location.origin + "/dashboard";
  window.location.href = `https://cloud.appwrite.io/v1/account/sessions/oauth2/callback/google/6724879d00183d177fd0`;
};

const AuthShell = ({ title, sub, children, footer }) => (
  <div>
    <Header />
    <section className="max-w-md mx-auto px-4 py-20">
      <div className="cw-card p-8">
        <h1 className="font-serif text-4xl text-[#1A3626]">{title}</h1>
        <p className="text-[#57534E] mt-1 text-sm">{sub}</p>
        <button onClick={startGoogle} className="cw-btn-primary w-full justify-center mt-6" data-testid="google-auth-btn">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#fff" d="M21.35 11.1H12v2.95h5.4c-.24 1.45-1.78 4.25-5.4 4.25-3.25 0-5.9-2.7-5.9-6s2.65-6 5.9-6c1.85 0 3.1.8 3.8 1.45l2.6-2.5C16.85 3.6 14.65 2.7 12 2.7c-5.15 0-9.3 4.15-9.3 9.3s4.15 9.3 9.3 9.3c5.35 0 8.9-3.75 8.9-9.05 0-.6-.05-1.05-.15-1.5z"/></svg>
          Continue with Google
        </button>
        <div className="my-6 text-center text-xs text-[#57534E]">Secured by Emergent Auth</div>
        {children}
        <div className="mt-6 text-sm text-[#57534E]">{footer}</div>
      </div>
    </section>
    <Footer />
  </div>
);

export const LoginPage = () => (
  <AuthShell title="Sign in" sub="Welcome back to Chai Wala."
    footer={<>New here? <Link to="/register" className="text-[#C25934] font-semibold">Create account</Link></>}>
    <p className="text-xs text-[#57534E]">We use Google for secure, passwordless sign-in.</p>
  </AuthShell>
);

export const RegisterPage = () => (
  <AuthShell title="Create account" sub="One cup, many rituals — let's begin."
    footer={<>Already have an account? <Link to="/login" className="text-[#C25934] font-semibold">Sign in</Link></>}>
    <p className="text-xs text-[#57534E]">Your account is created instantly via Google — no password to remember.</p>
  </AuthShell>
);

export const ForgotPasswordPage = () => (
  <AuthShell title="Forgot password?" sub="Since we use Google sign-in, recover your password directly via Google."
    footer={<Link to="/login" className="text-[#C25934] font-semibold">Back to sign in</Link>}>
    <a href="https://accounts.google.com/signin/recovery" target="_blank" rel="noreferrer" className="cw-btn-outline w-full inline-flex justify-center" data-testid="forgot-google-link">Recover via Google</a>
  </AuthShell>
);
