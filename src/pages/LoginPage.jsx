import { LogIn, ArrowLeft, ShieldCheck, RefreshCw, Smartphone, } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import React, { useState } from "react";
// // eslint-disable-next-line no-unused-vars
// import { motion } from "framer-motion";
// import { LogIn } from "lucide-react";
// import axiosInstance from "../api/axiosInstance";
// // 1. IMPORT THE HOOK
// import { useAuth } from "../hooks/useAuth";
// import ROUTES from "../constants/Routes";
// import colors from "../constants/colors";
// import logo from "../assets/logo.webp";
// const LoginPage = () => {
//   const navigate = useNavigate();
//   // 2. GET THE LOGIN FUNCTION FROM CONTEXT
//   const { login } = useAuth();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       // 1. Call API
//       const { data } = await axiosInstance.post("/api/v1/user/login", {
//         email,
//         password,
//       });
//       console.log("Login Response:", data); // Debugging
//       const token = data?.data?.accessToken || data?.data?.token;
//       if (!token) throw new Error("Token missing from response");
//       // 2. Extract User Data Correctly
//       // The backend puts admin details inside 'admin' or 'user' key.
//       const userData = data.data.admin || data.data.user;
//       if (!userData) throw new Error("User data missing from response");
//       // 3. 🚀 CALL CONTEXT LOGIN (This updates the Sidebar instantly!)
//       // This handles all localStorage saving for you.
//       login(userData, token);
//       // 4. Redirect
//       navigate(ROUTES.DASHBOARD, { replace: true });
//     } catch (err) {
//       console.error("❌ Login error:", err);
//       const msg = err.response?.data?.message || "Invalid email or password";
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   };
//   // return (
//   //   <div
//   //     className="min-h-screen flex items-center justify-center text-white relative overflow-hidden"
//   //     style={{ background: colors.gradientVertical }}
//   //   >
//   //     <motion.div
//   //       initial={{ opacity: 0, y: 40 }}
//   //       animate={{ opacity: 1, y: 0 }}
//   //       transition={{ duration: 0.6 }}
//   //       className="bg-[#0f1424]/70 backdrop-blur-md rounded-2xl p-10 w-105 shadow-2xl relative z-10"
//   //     >
//   //       <div className="flex justify-center mb-5">
//   //         <img src={logo} alt="ChatSpark" width={90} height={90} />
//   //       </div>
//   //       <h1 className="text-3xl font-bold text-center mb-6">
//   //         Chat<span style={{ color: colors.accent }}>Spark</span>
//   //       </h1>
//   //       <form onSubmit={handleLogin}>
//   //         {/* Email */}
//   //         <label className="block mb-2 text-sm text-gray-300">Email</label>
//   //         <input
//   //           type="email"
//   //           className="w-full mb-4 px-4 py-2 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
//   //           style={{ backgroundColor: colors.inputBg }}
//   //           placeholder="Enter email"
//   //           value={email}
//   //           onChange={(e) => setEmail(e.target.value)}
//   //           required
//   //         />
//   //         {/* Password */}
//   //         <label className="block mb-2 text-sm text-gray-300">Password</label>
//   //         <input
//   //           type="password"
//   //           className="w-full mb-2 px-4 py-2 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
//   //           style={{ backgroundColor: colors.inputBg }}
//   //           placeholder="Enter password"
//   //           value={password}
//   //           onChange={(e) => setPassword(e.target.value)}
//   //           required
//   //         />
//   //         <div className="mb-4 text-left">
//   //           <Link
//   //             to={ROUTES.RESET_PASSWORD}
//   //             style={{ color: colors.accent }}
//   //             className="text-sm hover:underline"
//   //           >
//   //             Forgot Password?
//   //           </Link>
//   //         </div>
//   //         {error && (
//   //           <p className="text-red-400 text-center mb-3 text-sm">{error}</p>
//   //         )}
//   //         <motion.button
//   //           whileHover={{ scale: 1.05 }}
//   //           whileTap={{ scale: 0.95 }}
//   //           type="submit"
//   //           disabled={loading}
//   //           className="w-full flex justify-center items-center gap-2 font-semibold px-8 py-3 rounded-full shadow-lg"
//   //           style={{
//   //             backgroundColor: colors.buttonBg,
//   //             color: colors.textPrimary,
//   //             opacity: loading ? 0.7 : 1,
//   //             cursor: loading ? "not-allowed" : "pointer",
//   //           }}
//   //         >
//   //           {loading ? (
//   //             "Logging in..."
//   //           ) : (
//   //             <>
//   //               <LogIn size={18} /> Log In
//   //             </>
//   //           )}
//   //         </motion.button>
//   //       </form>
//   //     </motion.div>
//   //   </div>
//   // );
//   return (
//   <div
//     className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
//     style={{
//       background: colors.pageGradient,
//     }}
//   >
//     {/* Background Blobs */}
//     <div
//       className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
//       style={{ background: colors.accentLight }}
//     />
//     <div
//       className="absolute -bottom-40 -right-32 w-[420px] h-[420px] rounded-full blur-3xl"
//       style={{ background: colors.secondary }}
//     />
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="relative z-10 w-full max-w-md rounded-3xl shadow-xl p-8"
//       style={{
//         background: colors.cardBg,
//         border: `1px solid ${colors.cardBorder}`,
//       }}
//     >
//       {/* Logo */}
//       <div className="flex justify-center mb-5">
//         <img
//           src={logo}
//           alt="ChatSpark"
//           width={90}
//           height={90}
//         />
//       </div>
//       {/* Heading */}
//       <h1
//         className="text-3xl font-bold text-center"
//         style={{ color: colors.textPrimary }}
//       >
//         Chat
//         <span style={{ color: colors.accent }}>
//           Spark
//         </span>
//       </h1>
//       <p
//         className="text-center mt-2 mb-8"
//         style={{ color: colors.textSecondary }}
//       >
//         Sign in to continue
//       </p>
//       <form onSubmit={handleLogin}>
//         {/* Email */}
//         <label
//           className="block mb-2 text-sm font-medium"
//           style={{ color: colors.textPrimary }}
//         >
//           Email
//         </label>
//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           className="w-full mb-5 px-4 py-3 rounded-xl border outline-none transition-colors"
//           style={{
//             background: colors.inputBg,
//             border: `1px solid ${colors.cardBorder}`,
//             color: colors.textPrimary,
//           }}
//         />
//         {/* Password */}
//         <label
//           className="block mb-2 text-sm font-medium"
//           style={{ color: colors.textPrimary }}
//         >
//           Password
//         </label>
//         <input
//           type="password"
//           placeholder="Enter your password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           className="w-full mb-3 px-4 py-3 rounded-xl border outline-none transition-colors"
//           style={{
//             background: colors.inputBg,
//             border: `1px solid ${colors.cardBorder}`,
//             color: colors.textPrimary,
//           }}
//         />
//         {/* Forgot Password */}
//         <div className="mb-5 text-right">
//           <Link
//             to={ROUTES.RESET_PASSWORD}
//             className="text-sm hover:underline"
//             style={{ color: colors.accentDark }}
//           >
//             Forgot Password?
//           </Link>
//         </div>
//         {/* Error */}
//         {error && (
//           <div
//             className="mb-5 px-4 py-3 rounded-xl text-sm"
//             style={{
//               background: colors.dangerLight,
//               color: colors.danger,
//               border: `1px solid ${colors.danger}`,
//             }}
//           >
//             {error}
//           </div>
//         )}
//         {/* Login Button */}
//         <motion.button
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.97 }}
//           type="submit"
//           disabled={loading}
//           className="w-full flex justify-center items-center gap-2 py-3 rounded-xl font-semibold transition-all"
//           style={{
//             background: colors.buttonBg,
//             color: colors.textPrimary,
//             opacity: loading ? 0.7 : 1,
//             cursor: loading ? "not-allowed" : "pointer",
//           }}
//         >
//           {loading ? (
//             "Logging in..."
//           ) : (
//             <>
//               <LogIn size={18} />
//               Log In
//             </>
//           )}
//         </motion.button>
//       </form>
//     </motion.div>
//   </div>
// );
// };
// export default LoginPage;
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { motion } from "framer-motion";

import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../hooks/useAuth";
import ROUTES from "../constants/Routes";
import colors from "../constants/colors";
import logo from "../assets/logo.webp";


const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // --------------------------------------------------
  // STATES
  // --------------------------------------------------

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [maskedPhone, setMaskedPhone] = useState("");

  const [step, setStep] = useState("credentials");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  // --------------------------------------------------
  // COMMON ERROR HANDLER
  // --------------------------------------------------

  const getErrorMessage = (err, fallback) => {
    return (
      err.response?.data?.message ||
      err.message ||
      fallback
    );
  };

  // --------------------------------------------------
  // STEP 1: SEND LOGIN OTP
  // --------------------------------------------------

  const handleSendOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data } = await axiosInstance.post(
        "/api/v1/user/login/otp",
        {
          email: email.trim(),
          password,
        }
      );

      console.log("Send OTP Response:", data);

      if (!data?.success) {
        throw new Error(
          data?.message || "Unable to send OTP."
        );
      }

      // Save masked registered mobile number
      setMaskedPhone(data?.data?.phoneNumber || "");

      // Move to OTP screen
      setOtp("");
      setStep("otp");

      setSuccess(
        data?.message ||
        "OTP sent successfully."
      );

    } catch (err) {
      console.error("Send OTP Error:", err);

      setError(
        getErrorMessage(
          err,
          "Unable to send OTP. Please check your credentials."
        )
      );

    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // STEP 2: VERIFY LOGIN OTP
  // --------------------------------------------------

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const { data } = await axiosInstance.post(
        "/api/v1/user/verify-login-otp",
        {
          email: email.trim(),
          otp: otp.trim(),
        }
      );

      console.log("Verify OTP Response:", data);

      if (!data?.success) {
        throw new Error(
          data?.message || "OTP verification failed."
        );
      }

      // Extract JWT token
      const token =
        data?.data?.accessToken ||
        data?.data?.token ||
        data?.accessToken ||
        data?.token;

      if (!token) {
        throw new Error(
          "Authentication token missing from response."
        );
      }

      // Extract user information
      const userData =
        data?.data?.admin ||
        data?.data?.user ||
        data?.data?.profile ||
        null;

      if (!userData) {
        throw new Error(
          "User information missing from response."
        );
      }

      // Save authentication in context
      login(userData, token);

      // Navigate to dashboard
      navigate(ROUTES.DASHBOARD, {
        replace: true,
      });

    } catch (err) {
      console.error("OTP Verification Error:", err);

      setError(
        getErrorMessage(
          err,
          "Invalid OTP. Please try again."
        )
      );

    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // RESEND OTP
  // --------------------------------------------------

  const handleResendOtp = async () => {
    setError("");
    setSuccess("");
    setResendLoading(true);

    try {
      const { data } = await axiosInstance.post(
        "/api/v1/user/login/otp",
        {
          email: email.trim(),
          password,
        }
      );

      console.log("Resend OTP Response:", data);

      if (!data?.success) {
        throw new Error(
          data?.message || "Unable to resend OTP."
        );
      }

      // Update masked number if backend returns it
      if (data?.data?.phoneNumber) {
        setMaskedPhone(data.data.phoneNumber);
      }

      setOtp("");

      setSuccess(
        data?.message ||
        "A new OTP has been sent successfully."
      );

    } catch (err) {
      console.error("Resend OTP Error:", err);

      setError(
        getErrorMessage(
          err,
          "Unable to resend OTP. Please try again."
        )
      );

    } finally {
      setResendLoading(false);
    }
  };

  // --------------------------------------------------
  // BACK TO CREDENTIALS
  // --------------------------------------------------

  const handleBack = () => {
    setStep("credentials");

    setOtp("");
    setMaskedPhone("");
    setError("");
    setSuccess("");
  };

  // --------------------------------------------------
  // OTP INPUT HANDLER
  // --------------------------------------------------

  const handleOtpChange = (e) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    setOtp(value);
    setError("");
  };

  // --------------------------------------------------
  // INPUT STYLE
  // --------------------------------------------------

  const inputStyle = {
    background: colors.inputBg,
    border: `1px solid ${colors.cardBorder}`,
    color: colors.textPrimary,
  };

  // --------------------------------------------------
  // MESSAGE STYLE
  // --------------------------------------------------

  const messageStyle = {
    background: colors.dangerLight,
    color: colors.danger,
    border: `1px solid ${colors.danger}`,
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-8"
      style={{
        background: colors.pageGradient,
      }}
    >
      {/* BACKGROUND BLOBS */}

      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: colors.accentLight,
        }}
      />

      <div
        className="absolute -bottom-40 -right-32 w-[420px] h-[420px] rounded-full blur-3xl"
        style={{
          background: colors.secondary,
        }}
      />

      {/* LOGIN CARD */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md rounded-3xl shadow-xl p-8"
        style={{
          background: colors.cardBg,
          border: `1px solid ${colors.cardBorder}`,
        }}
      >

        {/* LOGO */}

        <div className="flex justify-center mb-5">
          <img
            src={logo}
            alt="ChatSpark"
            width={90}
            height={90}
          />
        </div>

        {/* HEADING */}

        <h1
          className="text-3xl font-bold text-center"
          style={{
            color: colors.textPrimary,
          }}
        >
          Chat
          <span
            style={{
              color: colors.accent,
            }}
          >
            Spark
          </span>
        </h1>

        <p
          className="text-center mt-2 mb-8"
          style={{
            color: colors.textSecondary,
          }}
        >
          {step === "credentials"
            ? "Sign in to continue"
            : "Verify your identity to continue"}
        </p>

        {/* ==========================================
            STEP 1: EMAIL AND PASSWORD
        ========================================== */}

        {step === "credentials" && (
          <form onSubmit={handleSendOtp}>

            {/* EMAIL */}

            <label
              className="block mb-2 text-sm font-medium"
              style={{
                color: colors.textPrimary,
              }}
            >
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              className="w-full mb-5 px-4 py-3 rounded-xl border outline-none transition-colors"
              style={inputStyle}
            />

            {/* PASSWORD */}

            <label
              className="block mb-2 text-sm font-medium"
              style={{
                color: colors.textPrimary,
              }}
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full mb-3 px-4 py-3 rounded-xl border outline-none transition-colors"
              style={inputStyle}
            />

            {/* FORGOT PASSWORD */}

            <div className="mb-5 text-right">
              <Link
                to={ROUTES.RESET_PASSWORD}
                className="text-sm hover:underline"
                style={{
                  color: colors.accentDark,
                }}
              >
                Forgot Password?
              </Link>
            </div>

            {/* ERROR */}

            {error && (
              <div
                className="mb-5 px-4 py-3 rounded-xl text-sm"
                style={messageStyle}
              >
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3 rounded-xl font-semibold transition-all"
              style={{
                background: colors.buttonBg,
                color: colors.textPrimary,
                opacity: loading ? 0.7 : 1,
                cursor: loading
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {loading ? (
                "Sending OTP..."
              ) : (
                <>
                  <LogIn size={18} />
                  Continue
                </>
              )}
            </motion.button>

          </form>
        )}

        {/* ==========================================
            STEP 2: OTP VERIFICATION
        ========================================== */}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp}>

            {/* OTP ICON */}

            <div className="flex justify-center mb-5">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: colors.accentLight,
                  color: colors.accentDark,
                }}
              >
                <ShieldCheck size={34} />
              </div>
            </div>

            {/* OTP HEADING */}

            <h2
              className="text-xl font-semibold text-center mb-2"
              style={{
                color: colors.textPrimary,
              }}
            >
              OTP Verification
            </h2>

            {/* REGISTERED MOBILE NUMBER */}

            <p
              className="text-sm text-center mb-5"
              style={{
                color: colors.textSecondary,
              }}
            >
              We've sent a verification code to your registered mobile number.
            </p>

            <div
              className="flex items-center justify-center gap-3 rounded-xl p-4 mb-6"
              style={{
                background: colors.inputBg,
                border: `1px solid ${colors.cardBorder}`,
              }}
            >
              <Smartphone
                size={22}
                style={{
                  color: colors.accent,
                }}
              />

              <div>
                <p
                  className="text-xs mb-1"
                  style={{
                    color: colors.textSecondary,
                  }}
                >
                  Registered Mobile Number
                </p>

                <p
                  className="font-bold text-base tracking-wide"
                  style={{
                    color: colors.accent,
                  }}
                >
                  {maskedPhone
                    ? `+91 ${maskedPhone}`
                    : "Registered mobile number"}
                </p>
              </div>
            </div>

            {/* OTP INPUT LABEL */}

            <label
              className="block mb-3 text-sm font-medium text-center"
              style={{
                color: colors.textPrimary,
              }}
            >
              Enter 6-Digit OTP
            </label>

            {/* OTP INPUT */}

            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="000000"
              value={otp}
              onChange={handleOtpChange}
              maxLength={6}
              required
              autoFocus
              className="w-full px-4 py-4 rounded-xl border outline-none text-center text-2xl font-bold tracking-[0.7em] transition-colors"
              style={inputStyle}
            />

            <p
              className="text-xs mt-2 text-center"
              style={{
                color: colors.textSecondary,
              }}
            >
              {otp.length}/6 digits entered
            </p>

            {/* ERROR MESSAGE */}

            {error && (
              <div
                className="mt-5 px-4 py-3 rounded-xl text-sm"
                style={messageStyle}
              >
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {success && (
              <div
                className="mt-5 px-4 py-3 rounded-xl text-sm"
                style={{
                  background: colors.accentLight,
                  color: colors.accentDark,
                  border: `1px solid ${colors.cardBorder}`,
                }}
              >
                {success}
              </div>
            )}

            {/* VERIFY BUTTON */}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full flex justify-center items-center gap-2 py-3 rounded-xl font-semibold mt-6 transition-all"
              style={{
                background: colors.buttonBg,
                color: colors.textPrimary,
                opacity:
                  loading || otp.length !== 6
                    ? 0.6
                    : 1,
                cursor:
                  loading || otp.length !== 6
                    ? "not-allowed"
                    : "pointer",
              }}
            >
              {loading ? (
                "Verifying OTP..."
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Verify & Login
                </>
              )}
            </motion.button>

            {/* RESEND OTP */}

            <div className="text-center mt-6">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendLoading || loading}
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline disabled:opacity-50"
                style={{
                  color: colors.accentDark,
                }}
              >
                <RefreshCw
                  size={15}
                  className={
                    resendLoading
                      ? "animate-spin"
                      : ""
                  }
                />

                {resendLoading
                  ? "Sending OTP..."
                  : "Resend OTP"}
              </button>
            </div>

            {/* BACK TO LOGIN */}

            <button
              type="button"
              onClick={handleBack}
              disabled={loading || resendLoading}
              className="w-full flex justify-center items-center gap-2 mt-5 text-sm hover:underline disabled:opacity-50"
              style={{
                color: colors.textSecondary,
              }}
            >
              <ArrowLeft size={16} />
              Back to Login
            </button>

          </form>
        )}

      </motion.div>
    </div>
  );
};

export default LoginPage;
