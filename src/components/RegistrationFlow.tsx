import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  CheckCircle2,
  QrCode,
  ScanFace,
  Upload,
  MapPin,
  Phone,
  Mail,
  Building2,
  GraduationCap,
  Briefcase,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { auth } from "@/src/lib/firebase";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { QRCodeSVG } from "qrcode.react";

type Role =
  | "Student"
  | "Teacher"
  | "Citizen"
  | "Business"
  | "Government"
  | "Admin";

const ROLES: { id: Role; icon: any; desc: string }[] = [
  { id: "Student", icon: GraduationCap, desc: "University & High School" },
  { id: "Teacher", icon: Briefcase, desc: "Educators & Staff" },
  { id: "Citizen", icon: User, desc: "General Population" },
  { id: "Business", icon: Building2, desc: "Companies & Startups" },
  { id: "Government", icon: MapPin, desc: "Public Service Officials" },
];

export default function RegistrationFlow({
  onComplete,
  onLogin,
}: {
  onComplete: () => void;
  onLogin: () => void;
}) {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<Role | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    dob: "",
    gender: "Other",
    password: "",
    confirmPassword: "",

    // Role specs
    institution: "",
    studentId: "",
    nationalId: "",
    companyName: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);

  const handleVerifyOtp = () => {
    if (otpCode.length < 6) return;
    setVerifyingOtp(true);
    setTimeout(() => {
      setVerifyingOtp(false);
      setOtpVerified(true);
    }, 1500);
  };

  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } else {
        console.warn("Camera not supported or permission denied");
      }
    } catch (err) {
      console.warn("Camera not available. Simulating.");
    }
  };

  const simulateFaceDetection = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFaceDetected(true);
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream)
          .getTracks()
          .forEach((t) => t.stop());
      }
    }, 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    setError("");

    // Validation per step
    if (step === 2) {
      if (
        !formData.fullName ||
        !formData.email ||
        !formData.password ||
        !formData.phone
      ) {
        setError("Please fill required fields (Name, Email, Phone, Password).");
        return;
      }

      const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
      if (!phoneRegex.test(formData.phone)) {
        setError("Please enter a valid phone number.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const handleRegister = async () => {
    try {
      setLoading(true);
      setError("");

      // Call Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );

      // Send Email verification
      await sendEmailVerification(userCredential.user);

      // Optional: Save additional data to a database here...

      await signOut(auth); // wait for email verification

      nextStep(); // Go to QR/Success step
    } catch (err: any) {
      let msg = err.message || "Registration failed.";
      if (err.code === "auth/network-request-failed") {
        msg =
          'Network Error: Please ensure you have added this preview URL to "Authorized domains" in your Firebase console, and disable Adblockers.';
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError("");
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      // Success: App.tsx observer will handle the rest.
      // For new users, we might want to stay on a step to pick a role,
      // but usually social login is treated as a complete login.
    } catch (err: any) {
      if (err.code !== "auth/popup-closed-by-user") {
        let msg = err.message || "Google signup failed";
        if (err.code === "auth/network-request-failed") {
          msg =
            'Network Error: Please ensure you have added this preview URL to "Authorized domains" in your Firebase console, and disable Adblockers.';
        } else if (err.code === "auth/popup-blocked") {
          msg =
            "Popup Blocked: Your browser blocked the signup window. Please allow popups for this site and try again.";
        }
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl w-full mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
      <div className="w-full md:w-1/3 bg-zinc-950 p-8 border-r border-zinc-800 flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />

        <h2 className="text-2xl font-display font-bold italic tracking-tight text-white mb-8 relative z-10">
          AFRICASAVA<span className="text-indigo-400">AI</span>
        </h2>

        <ul className="space-y-6 relative z-10 flex-grow">
          {[
            { s: 1, label: "Identity Class" },
            { s: 2, label: "Basic Info" },
            { s: 3, label: "Verification" },
            { s: 4, label: "Face Scan" },
            { s: 5, label: "Digital ID" },
          ].map((item) => (
            <li
              key={item.s}
              className={`flex items-center gap-4 ${step >= item.s ? "text-white" : "text-zinc-600"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${step >= item.s ? "bg-indigo-600 border-indigo-600" : "border-zinc-700 bg-transparent"}`}
              >
                {step > item.s ? <CheckCircle2 size={16} /> : item.s}
              </div>
              <span className="font-medium text-sm">{item.label}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={onLogin}
          className="text-sm text-zinc-400 hover:text-white mt-8 text-left transition-colors"
        >
          Already have an account? Sign in
        </button>
      </div>

      <div className="w-full md:w-2/3 p-8 relative min-h-[500px] flex flex-col">
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-left">
            <div className="flex items-center gap-3 mb-2">
              <p className="text-sm text-rose-400 font-bold">
                Registration Error
              </p>
            </div>
            <p className="text-xs text-rose-300 leading-relaxed mb-3">
              {error}
            </p>
            {error.includes("Network Error") && (
              <div className="bg-zinc-950 p-3 rounded-xl border border-rose-500/20">
                <p className="text-xs text-zinc-400 mb-2">
                  1. Add this exact URL to Firebase Authorized Domains:
                </p>
                <div className="flex gap-2">
                  <code className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-emerald-400 overflow-x-auto whitespace-nowrap">
                    {window.location.hostname}
                  </code>
                  <button
                    type="button"
                    onClick={() =>
                      navigator.clipboard.writeText(window.location.hostname)
                    }
                    className="px-3 py-1 bg-zinc-800 text-xs text-white rounded hover:bg-zinc-700"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-xs text-zinc-400 mt-3">
                  2. If you are using Brave Browser or an Adblocker, disable it
                  for this page.
                </p>
              </div>
            )}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 1: ROLE */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  Select Identity Class
                </h3>
                <p className="text-zinc-400 text-sm">
                  Choose how you will interact with the ecosystem.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${role === r.id ? "bg-indigo-600/10 border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.1)]" : "bg-zinc-950 border-zinc-800 hover:border-zinc-700"}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${role === r.id ? "bg-indigo-500 text-white" : "bg-zinc-800 text-zinc-400"}`}
                    >
                      <r.icon size={20} />
                    </div>
                    <h4 className="font-bold text-white mb-1">{r.id}</h4>
                    <p className="text-xs text-zinc-500">{r.desc}</p>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 py-2">
                <div className="h-px flex-1 bg-zinc-800" />
                <span className="text-xs text-zinc-500 font-medium whitespace-nowrap uppercase tracking-wider">
                  Or Quick Social Signup
                </span>
                <div className="h-px flex-1 bg-zinc-800" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignUp}
                disabled={loading}
                className="w-full py-4 bg-zinc-800/50 text-white rounded-2xl font-bold flex items-center justify-center gap-3 border border-white/5 hover:bg-zinc-800 hover:border-zinc-700 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </button>
              <div className="flex justify-end pt-4">
                <button
                  onClick={nextStep}
                  disabled={!role}
                  className="px-6 py-3 bg-white text-zinc-900 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200 disabled:opacity-50 transition-all"
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: BASIC INFO */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex-grow flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  Basic Information
                </h3>
                <p className="text-zinc-400 text-sm mb-6">
                  Enter your details to create your secure identity.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-white focus:border-indigo-500 outline-none"
                  />
                  <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-white focus:border-indigo-500 outline-none"
                  />
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    type="email"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-white focus:border-indigo-500 outline-none"
                  />
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    type="tel"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-white focus:border-indigo-500 outline-none"
                  />
                  <input
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    type="password"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-white focus:border-indigo-500 outline-none"
                  />
                  <input
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    type="password"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-white focus:border-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-8">
                <button
                  onClick={prevStep}
                  className="text-sm font-medium text-zinc-400 hover:text-white"
                >
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="px-6 py-3 bg-white text-zinc-900 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all"
                >
                  Next Step <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: OTP & DOCUMENTS */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex-grow flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  Phone & Docs Verification
                </h3>
                <p className="text-zinc-400 text-sm mb-6">
                  Verify your channel and upload supporting docs for {role}.
                </p>

                <div className="p-6 border border-zinc-800 bg-zinc-950 rounded-2xl mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Phone className="text-indigo-400" />
                    <div className="flex-grow">
                      <h4 className="text-sm font-bold text-white">
                        Phone Verification
                      </h4>
                      <p className="text-xs text-zinc-500">
                        {formData.phone || "No phone provided"}
                      </p>
                    </div>
                    {!otpSent ? (
                      <button
                        onClick={() => setOtpSent(true)}
                        className="px-4 py-2 bg-indigo-600 rounded-lg text-xs font-bold text-white"
                      >
                        Send OTP
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full">
                        Sent
                      </span>
                    )}
                  </div>

                  {otpSent && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="flex flex-col gap-4 mt-4 overflow-hidden"
                    >
                      {otpVerified ? (
                        <div className="flex justify-between items-center bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
                          <div className="flex items-center gap-3">
                            <CheckCircle2
                              size={20}
                              className="text-emerald-500"
                            />
                            <span className="text-sm font-medium text-emerald-400">
                              Phone number verified
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between gap-2">
                            {[0, 1, 2, 3, 4, 5].map((index) => (
                              <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                maxLength={1}
                                value={otpCode[index] || ""}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/\D/g, "");
                                  if (val) {
                                    const newOtp = otpCode.split("");
                                    newOtp[index] = val;
                                    setOtpCode(newOtp.join("").slice(0, 6));
                                    if (index < 5) {
                                      document
                                        .getElementById(`otp-${index + 1}`)
                                        ?.focus();
                                    }
                                  } else {
                                    const newOtp = otpCode.split("");
                                    newOtp[index] = "";
                                    setOtpCode(newOtp.join(""));
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (
                                    e.key === "Backspace" &&
                                    !otpCode[index] &&
                                    index > 0
                                  ) {
                                    document
                                      .getElementById(`otp-${index - 1}`)
                                      ?.focus();
                                  }
                                }}
                                onPaste={(e) => {
                                  e.preventDefault();
                                  const pasted = e.clipboardData
                                    .getData("text")
                                    .replace(/\D/g, "")
                                    .slice(0, 6);
                                  setOtpCode(pasted);
                                  if (pasted.length === 6) {
                                    document.getElementById("otp-5")?.focus();
                                  } else if (pasted.length > 0) {
                                    document
                                      .getElementById(
                                        `otp-${Math.min(pasted.length, 5)}`,
                                      )
                                      ?.focus();
                                  }
                                }}
                                className="w-10 sm:w-12 h-12 sm:h-14 bg-zinc-900 border border-zinc-800 rounded-lg text-white text-center text-xl font-bold font-mono outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                              />
                            ))}
                          </div>
                          <button
                            onClick={handleVerifyOtp}
                            disabled={otpCode.length < 6 || verifyingOtp}
                            className="w-full py-3 bg-white text-zinc-900 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-zinc-200 disabled:opacity-50 transition-all"
                          >
                            {verifyingOtp ? (
                              <Loader2 size={18} className="animate-spin" />
                            ) : (
                              "Verify Code"
                            )}
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>

                <button className="w-full p-8 border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-500 hover:border-zinc-700 hover:text-white transition-colors bg-zinc-950">
                  <Upload size={32} className="mb-4 text-zinc-400" />
                  <p className="text-sm font-medium mb-1">Upload ID Document</p>
                  <p className="text-xs">Drag & drop or click to select</p>
                </button>
              </div>

              <div className="flex justify-between items-center pt-8">
                <button
                  onClick={prevStep}
                  className="text-sm font-medium text-zinc-400 hover:text-white"
                >
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="px-6 py-3 bg-white text-zinc-900 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all"
                >
                  Next Step <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: FACE SCAN */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex-grow flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  Biometric Verification
                </h3>
                <p className="text-zinc-400 text-sm mb-6">
                  AI-powered facial recognition to secure your identity.
                </p>

                <div className="w-full aspect-video bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center">
                  {faceDetected ? (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 size={40} className="text-emerald-500" />
                      </div>
                      <h4 className="text-emerald-500 font-bold mb-1">
                        Face Verified
                      </h4>
                      <p className="text-zinc-400 text-sm">
                        Biometric mapping complete.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-50"
                      ></video>
                      <div
                        className="absolute inset-0 border-4 border-indigo-500/30 rounded-2xl m-8"
                        style={{
                          clipPath:
                            "polygon(0 0, 20% 0, 20% 5%, 5% 5%, 5% 20%, 0 20%, 0 80%, 5% 80%, 5% 95%, 20% 95%, 20% 100%, 0 100%, 80% 100%, 80% 95%, 95% 95%, 95% 80%, 100% 80%, 100% 20%, 95% 20%, 95% 5%, 80% 5%, 80% 0, 100% 0)",
                        }}
                      ></div>
                      <div className="z-10 flex flex-col items-center">
                        <ScanFace size={48} className="text-zinc-500 mb-4" />
                        <div className="flex gap-4">
                          <button
                            onClick={startCamera}
                            className="px-4 py-2 bg-zinc-800 rounded-lg text-sm text-white font-medium hover:bg-zinc-700"
                          >
                            Open Camera
                          </button>
                          <button
                            onClick={simulateFaceDetection}
                            disabled={loading}
                            className="px-4 py-2 bg-indigo-600 rounded-lg text-sm text-white font-medium flex gap-2 items-center hover:bg-indigo-500"
                          >
                            {loading && (
                              <Loader2 size={16} className="animate-spin" />
                            )}{" "}
                            Analyze Face
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center pt-8">
                <button
                  onClick={prevStep}
                  className="text-sm font-medium text-zinc-400 hover:text-white"
                >
                  Back
                </button>
                <button
                  onClick={handleRegister}
                  disabled={loading || !faceDetected}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-500 disabled:opacity-50 transition-all"
                >
                  {loading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    "Finalize & Register"
                  )}{" "}
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: DIGITAL ID & QR */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex flex-col items-center text-center justify-center h-full"
            >
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-3xl font-display font-bold text-white mb-2">
                Identity Created
              </h3>
              <p className="text-zinc-400 text-sm max-w-sm mb-6">
                Your AFRICASAVA AI digital identity is ready. Please check your
                email to verify your address.
              </p>

              <div className="bg-white p-4 rounded-3xl shadow-[0_0_40px_rgba(255,255,255,0.1)] mb-8">
                <QRCodeSVG
                  value={`uuid:random-1234|role:${role}|user:${formData.username}`}
                  size={180}
                />
              </div>

              <p className="text-xs font-mono text-zinc-500 bg-zinc-950 px-4 py-2 rounded-lg border border-zinc-800 mb-8">
                ID: {formData.username}_{new Date().getFullYear()}
              </p>

              <button
                onClick={onComplete}
                className="w-full max-w-xs py-4 bg-white text-zinc-900 rounded-xl font-bold hover:bg-zinc-200 transition-all"
              >
                Go to Login
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
