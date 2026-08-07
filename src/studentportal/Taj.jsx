

// import { useState } from "react";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#f5f5f5",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "12px",
//     marginBottom: "8px",
//   },
//   logoImg: { width: "90px", height: "130px", objectFit: "contain" },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer }) {
//   const [activeTab, setActiveTab] = useState("login");

//   // Login state
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   // Create Password state
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) alert("Student login successful! ✓");
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       {/* Logo */}
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src="imagespl/titan.png" alt="TITAN" style={S.logoImg}
//             onError={(e) => (e.target.style.display = "none")} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       {/* Tabs */}
//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       {/* Card */}
//       <div style={S.card}>

//         {/* ── LOGIN PANEL ── */}
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>
//               Kindly provide the CNIC number and password used during TITAN course registration.
//             </div>

//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>

//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput
//                 value={pass}
//                 onChange={(e) => setPass(e.target.value)}
//                 hasError={!!errors.pass}
//               />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>

//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {/* ── CREATE PASSWORD PANEL ── */}
//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>
//               Kindly provide the CNIC number and DOB used during TITAN course registration.
//             </div>

//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>

//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>

//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput
//                 value={cpPass}
//                 onChange={(e) => setCpPass(e.target.value)}
//                 hasError={!!cpErrors.pass}
//               />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>

//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) alert("Trainer login successful! ✓");
//   };

//   return (
//     <div style={S.page}>
//       {/* Logo */}
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src="imagespl/titan.png" alt="TITAN" style={S.logoImg}
//             onError={(e) => (e.target.style.display = "none")} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       {/* Back link */}
//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       {/* Card */}
//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>
//           Kindly provide your email and password to access the trainer portal.
//         </div>

//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>

//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput
//             value={pass}
//             onChange={(e) => setPass(e.target.value)}
//             hasError={!!errors.pass}
//           />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>

//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow yahan hoga")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student"); // "student" | "trainer"

//   return (
//     <div style={S.body}>
//       {page === "student"
//         ? <StudentPortal onGoTrainer={() => setPage("trainer")} />
//         : <TrainerPortal onGoStudent={() => setPage("student")} />
//       }
//     </div>
//   );
// }




// import { useState } from "react";
// // import titanLogo from "./assets/titan.png";
// import StudentDashboard from "./StudentDashboard";
// import titanLogo from "./assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "12px",
//     marginBottom: "8px",
//   },
//   logoImg: { width: "90px", height: "90px", objectFit: "contain" },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");

//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) {
//       onLoginSuccess(); // ← Dashboard par jao
//     }
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>
//               Kindly provide the CNIC number and password used during TITAN course registration.
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input type="text" value={cnic} maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)} />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>
//               Kindly provide the CNIC number and DOB used during TITAN course registration.
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input type="text" value={cpCnic} maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)} />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input type="date" value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)} />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) alert("Trainer login successful! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>
//           Kindly provide your email and password to access the trainer portal.
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input type="email" value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)} />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow yahan hoga")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   // "student" | "trainer" | "dashboard"
//   const [page, setPage] = useState("student");

//   if (page === "dashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student"
//         ? <StudentPortal
//             onGoTrainer={() => setPage("trainer")}
//             onLoginSuccess={() => setPage("dashboard")}
//           />
//         : <TrainerPortal onGoStudent={() => setPage("student")} />
//       }
//     </div>
//   );
// }



// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── TITAN Logo SVG (no image file needed) ──────────────────
// const TitanLogo = () => (
//   <svg viewBox="0 0 100 120" width="80" height="100" xmlns="http://www.w3.org/2000/svg">
//     <path d="M50 5 L90 20 L90 65 Q90 95 50 115 Q10 95 10 65 L10 20 Z"
//       fill="#1a2d6e" stroke="#c9a227" strokeWidth="2.5"/>
//     <path d="M50 12 L83 25 L83 63 Q83 90 50 108 Q17 90 17 63 L17 25 Z"
//       fill="none" stroke="#c9a227" strokeWidth="1.5"/>
//     <rect x="33" y="52" width="34" height="26" rx="2" fill="#fff" opacity="0.15"/>
//     <path d="M50 54 L50 78" stroke="#fff" strokeWidth="1.5"/>
//     <path d="M34 56 Q42 53 50 56" stroke="#fff" strokeWidth="1.5" fill="none"/>
//     <path d="M50 56 Q58 53 66 56" stroke="#fff" strokeWidth="1.5" fill="none"/>
//     <path d="M34 61 Q42 58 50 61" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <path d="M50 61 Q58 58 66 61" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <path d="M34 66 Q42 63 50 66" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <path d="M50 66 Q58 63 66 66" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <text x="50" y="48" textAnchor="middle" fontSize="11" fontWeight="bold"
//       fill="#c9a227" fontFamily="Arial, sans-serif">TITAN</text>
//     <text x="50" y="85" textAnchor="middle" fontSize="6" fill="#c9a227"
//       fontFamily="Arial, sans-serif">SINCE 2020</text>
//     <path d="M15 55 Q8 50 10 43 Q14 48 15 55Z" fill="#c9a227"/>
//     <path d="M13 62 Q5 59 6 51 Q11 56 13 62Z" fill="#c9a227"/>
//     <path d="M13 69 Q5 68 7 60 Q12 64 13 69Z" fill="#c9a227"/>
//     <path d="M15 76 Q8 76 11 68 Q15 72 15 76Z" fill="#c9a227"/>
//     <path d="M85 55 Q92 50 90 43 Q86 48 85 55Z" fill="#c9a227"/>
//     <path d="M87 62 Q95 59 94 51 Q89 56 87 62Z" fill="#c9a227"/>
//     <path d="M87 69 Q95 68 93 60 Q88 64 87 69Z" fill="#c9a227"/>
//     <path d="M85 76 Q92 76 89 68 Q85 72 85 76Z" fill="#c9a227"/>
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "12px",
//     marginBottom: "8px",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}><TitanLogo /></div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input type="text" value={cnic} maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)} />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input type="text" value={cpCnic} maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)} />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input type="date" value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)} />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) alert("Trainer login successful! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}><TitanLogo /></div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input type="email" value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)} />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow yahan hoga")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "dashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student"
//         ? <StudentPortal
//             onGoTrainer={() => setPage("trainer")}
//             onLoginSuccess={() => setPage("dashboard")}
//           />
//         : <TrainerPortal onGoStudent={() => setPage("student")} />
//       }
//     </div>
//   );
// }





// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── TITAN Logo SVG ─────────────────────────────────────────
// const TitanLogo = () => (
//   <svg viewBox="0 0 100 120" width="80" height="100" xmlns="http://www.w3.org/2000/svg">
//     <path d="M50 5 L90 20 L90 65 Q90 95 50 115 Q10 95 10 65 L10 20 Z"
//       fill="#1a2d6e" stroke="#c9a227" strokeWidth="2.5"/>
//     <path d="M50 12 L83 25 L83 63 Q83 90 50 108 Q17 90 17 63 L17 25 Z"
//       fill="none" stroke="#c9a227" strokeWidth="1.5"/>
//     <rect x="33" y="52" width="34" height="26" rx="2" fill="#fff" opacity="0.15"/>
//     <path d="M50 54 L50 78" stroke="#fff" strokeWidth="1.5"/>
//     <path d="M34 56 Q42 53 50 56" stroke="#fff" strokeWidth="1.5" fill="none"/>
//     <path d="M50 56 Q58 53 66 56" stroke="#fff" strokeWidth="1.5" fill="none"/>
//     <path d="M34 61 Q42 58 50 61" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <path d="M50 61 Q58 58 66 61" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <path d="M34 66 Q42 63 50 66" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <path d="M50 66 Q58 63 66 66" stroke="#fff" strokeWidth="1.2" fill="none"/>
//     <text x="50" y="48" textAnchor="middle" fontSize="11" fontWeight="bold"
//       fill="#c9a227" fontFamily="Arial, sans-serif">TITAN</text>
//     <text x="50" y="85" textAnchor="middle" fontSize="6" fill="#c9a227"
//       fontFamily="Arial, sans-serif">SINCE 2020</text>
//     <path d="M15 55 Q8 50 10 43 Q14 48 15 55Z" fill="#c9a227"/>
//     <path d="M13 62 Q5 59 6 51 Q11 56 13 62Z" fill="#c9a227"/>
//     <path d="M13 69 Q5 68 7 60 Q12 64 13 69Z" fill="#c9a227"/>
//     <path d="M15 76 Q8 76 11 68 Q15 72 15 76Z" fill="#c9a227"/>
//     <path d="M85 55 Q92 50 90 43 Q86 48 85 55Z" fill="#c9a227"/>
//     <path d="M87 62 Q95 59 94 51 Q89 56 87 62Z" fill="#c9a227"/>
//     <path d="M87 69 Q95 68 93 60 Q88 64 87 69Z" fill="#c9a227"/>
//     <path d="M85 76 Q92 76 89 68 Q85 72 85 76Z" fill="#c9a227"/>
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "12px",
//     marginBottom: "8px",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   // ✅ LOGIN button click — validation pass hone par dashboard par bhejo
//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) {
//       onLoginSuccess(); // 👈 yeh dashboard par le jata hai
//     }
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}><TitanLogo /></div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) alert("Trainer login successful! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}><TitanLogo /></div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student"); // "student" | "trainer" | "dashboard"

//   // ✅ Dashboard page — logout karo to wapas student login
//   if (page === "dashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("dashboard")} // ✅ login hone par dashboard
//         />
//       ) : (
//         <TrainerPortal
//           onGoStudent={() => setPage("student")}
//         />
//       )}
//     </div>
//   );
// }






// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";
// import titanLogo from "../assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "10px",
//     marginBottom: "8px",
//   },
//   logoImg: {
//     width: "95px",
//     height: "95px",
//     objectFit: "contain",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) alert("Trainer login successful! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "dashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("dashboard")}
//         />
//       ) : (
//         <TrainerPortal onGoStudent={() => setPage("student")} />
//       )}
//     </div>
//   );
// }






// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";
// import TeacherDashboard from "./TeacherDashboard";
// import titanLogo from "../assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "10px",
//     marginBottom: "8px",
//   },
//   logoImg: {
//     width: "95px",
//     height: "95px",
//     objectFit: "contain",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent, onLoginSuccess }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "studentDashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   if (page === "teacherDashboard") {
//     return <TeacherDashboard onLogout={() => setPage("trainer")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("studentDashboard")}
//         />
//       ) : (
//         <TrainerPortal
//           onGoStudent={() => setPage("student")}
//           onLoginSuccess={() => setPage("teacherDashboard")}
//         />
//       )}
//     </div>
//   );
// }



// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";
// import TeacherDashboard from "./TeacherDashboard";
// import titanLogo from "../assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "10px",
//     marginBottom: "8px",
//   },
//   logoImg: {
//     width: "95px",
//     height: "95px",
//     objectFit: "contain",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent, onLoginSuccess }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "studentDashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   if (page === "teacherDashboard") {
//     return <TeacherDashboard onLogout={() => setPage("trainer")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("studentDashboard")}
//         />
//       ) : (
//         <TrainerPortal
//           onGoStudent={() => setPage("student")}
//           onLoginSuccess={() => setPage("teacherDashboard")}
//         />
//       )}
//     </div>
//   );
// }




// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";
// import TeacherDashboards from "./TeacherDashboards";
// import titanLogo from "../assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "10px",
//     marginBottom: "8px",
//   },
//   logoImg: {
//     width: "95px",
//     height: "95px",
//     objectFit: "contain",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent, onLoginSuccess }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "studentDashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   if (page === "teacherDashboard") {
//     return <TeacherDashboard onLogout={() => setPage("trainer")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("studentDashboard")}
//         />
//       ) : (
//         <TrainerPortal
//           onGoStudent={() => setPage("student")}
//           onLoginSuccess={() => setPage("teacherDashboard")}
//         />
//       )}
//     </div>
//   );
// }




// import { useState } from "react";
// import StudentDashboards from "./StudentDashboards";
// import TeacherDashboard from "./TeacherDashboards";
// import titanLogo from "../assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "10px",
//     marginBottom: "8px",
//   },
//   logoImg: {
//     width: "95px",
//     height: "95px",
//     objectFit: "contain",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent, onLoginSuccess }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "studentDashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   if (page === "teacherDashboard") {
//     return <TeacherDashboard onLogout={() => setPage("trainer")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("studentDashboard")}
//         />
//       ) : (
//         <TrainerPortal
//           onGoStudent={() => setPage("student")}
//           onLoginSuccess={() => setPage("teacherDashboard")}
//         />
//       )}
//     </div>
//   );
// }



// import { useState } from "react";
// import StudentDashboard from "./StudentDashboard";
// import TeacherDashboard from "../teacherportal/TeacherDashboard";
// import titanLogo from "../assets/titan.png";

// // ── SVG Icons ──────────────────────────────────────────────
// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
//     stroke="currentColor" strokeWidth="1.8" width="20" height="20">
//     <path strokeLinecap="round" strokeLinejoin="round"
//       d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
//   </svg>
// );

// const ChevronLeft = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
//     viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//   </svg>
// );

// // ── Styles ─────────────────────────────────────────────────
// const S = {
//   body: {
//     fontFamily: "'Segoe UI', Arial, sans-serif",
//     background: "#e8e8e8",
//     minHeight: "100vh",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//     padding: "40px 16px",
//   },
//   page: {
//     width: "100%",
//     maxWidth: "360px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   },
//   logoArea: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginBottom: "14px",
//   },
//   logoBox: {
//     width: "120px",
//     height: "120px",
//     background: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: "10px",
//     marginBottom: "8px",
//   },
//   logoImg: {
//     width: "95px",
//     height: "95px",
//     objectFit: "contain",
//   },
//   portalTitle: {
//     fontSize: "22px",
//     fontWeight: "700",
//     color: "#111",
//     marginTop: "2px",
//     letterSpacing: "0.2px",
//   },
//   tabs: {
//     display: "flex",
//     width: "100%",
//     background: "#ebebeb",
//     borderRadius: "10px",
//     padding: "4px",
//     marginBottom: "12px",
//     gap: "4px",
//   },
//   tab: (active) => ({
//     flex: 1,
//     padding: "10px 0",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "15px",
//     fontWeight: "500",
//     cursor: "pointer",
//     background: active ? "#fff" : "transparent",
//     color: active ? "#111" : "#888",
//     boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
//     transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
//   }),
//   card: {
//     background: "#fff",
//     borderRadius: "14px",
//     padding: "22px 22px 20px",
//     width: "100%",
//     boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
//     marginBottom: "12px",
//     textAlign: "left",
//   },
//   cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
//   cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
//   field: { marginBottom: "14px", textAlign: "left" },
//   label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
//   required: { color: "#e74c3c" },
//   inputWrap: { position: "relative" },
//   input: (hasError) => ({
//     width: "100%",
//     padding: "10px 12px",
//     border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
//     borderRadius: "8px",
//     fontSize: "14px",
//     background: "#fff",
//     color: "#222",
//     outline: "none",
//     boxSizing: "border-box",
//   }),
//   toggleBtn: {
//     position: "absolute",
//     right: "10px",
//     top: "50%",
//     transform: "translateY(-50%)",
//     background: "none",
//     border: "none",
//     cursor: "pointer",
//     color: "#aaa",
//     display: "flex",
//     alignItems: "center",
//     padding: 0,
//   },
//   errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
//   btnPrimary: {
//     width: "100%",
//     padding: "11px",
//     background: "#2f3d7e",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "14px",
//     fontWeight: "700",
//     letterSpacing: "1.5px",
//     cursor: "pointer",
//     marginTop: "4px",
//   },
//   btnSecondary: {
//     width: "100%",
//     padding: "11px",
//     background: "#fff",
//     color: "#222",
//     border: "1.5px solid #ddd",
//     borderRadius: "10px",
//     fontSize: "14px",
//     fontWeight: "500",
//     cursor: "pointer",
//   },
//   forgotLink: {
//     display: "block",
//     textAlign: "center",
//     marginTop: "12px",
//     fontSize: "14px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     background: "none",
//     border: "none",
//     fontFamily: "inherit",
//     width: "100%",
//   },
//   backLink: {
//     display: "flex",
//     alignItems: "center",
//     gap: "6px",
//     fontSize: "13px",
//     color: "#2f3d7e",
//     cursor: "pointer",
//     marginBottom: "12px",
//     alignSelf: "flex-start",
//     background: "none",
//     border: "none",
//     padding: 0,
//     fontFamily: "inherit",
//   },
// };

// // ── Reusable PasswordInput ─────────────────────────────────
// function PasswordInput({ value, onChange, hasError }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={S.inputWrap}>
//       <input
//         type={show ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         style={{ ...S.input(hasError), paddingRight: "38px" }}
//       />
//       <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
//         {show ? <EyeOffIcon /> : <EyeIcon />}
//       </button>
//     </div>
//   );
// }

// // ── Student Portal ─────────────────────────────────────────
// function StudentPortal({ onGoTrainer, onLoginSuccess }) {
//   const [activeTab, setActiveTab] = useState("login");
//   const [cnic, setCnic] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});
//   const [cpCnic, setCpCnic] = useState("");
//   const [cpDob, setCpDob] = useState("");
//   const [cpPass, setCpPass] = useState("");
//   const [cpErrors, setCpErrors] = useState({});

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

//   const handleLogin = () => {
//     const e = {};
//     if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   const handleCreate = () => {
//     const e = {};
//     if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
//     if (!cpDob) e.dob = "Date of birth is required";
//     if (!cpPass.trim()) e.pass = "Password is required";
//     setCpErrors(e);
//     if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Student Portal</div>
//       </div>

//       <div style={S.tabs}>
//         <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
//         <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
//       </div>

//       <div style={S.card}>
//         {activeTab === "login" && (
//           <>
//             <div style={S.cardTitle}>Login</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cnic}
//                   maxLength={15}
//                   onChange={(e) => setCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!errors.cnic)}
//                 />
//               </div>
//               {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//               {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//           </>
//         )}

//         {activeTab === "create" && (
//           <>
//             <div style={S.cardTitle}>Create a Password</div>
//             <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
//             <div style={S.field}>
//               <label style={S.label}>CNIC <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="text"
//                   value={cpCnic}
//                   maxLength={15}
//                   onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
//                   style={S.input(!!cpErrors.cnic)}
//                 />
//               </div>
//               {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>DOB <span style={S.required}>*</span></label>
//               <div style={S.inputWrap}>
//                 <input
//                   type="date"
//                   value={cpDob}
//                   onChange={(e) => setCpDob(e.target.value)}
//                   style={S.input(!!cpErrors.dob)}
//                 />
//               </div>
//               {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
//             </div>
//             <div style={S.field}>
//               <label style={S.label}>Password <span style={S.required}>*</span></label>
//               <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
//               {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
//             </div>
//             <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
//           </>
//         )}
//       </div>

//       <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
//     </div>
//   );
// }

// // ── Trainer Portal ─────────────────────────────────────────
// function TrainerPortal({ onGoStudent, onLoginSuccess }) {
//   const [email, setEmail] = useState("");
//   const [pass, setPass] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleLogin = () => {
//     const e = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
//     if (!pass.trim()) e.pass = "Password is required";
//     setErrors(e);
//     if (Object.keys(e).length === 0) onLoginSuccess();
//   };

//   return (
//     <div style={S.page}>
//       <div style={S.logoArea}>
//         <div style={S.logoBox}>
//           <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
//         </div>
//         <div style={S.portalTitle}>Trainer Portal</div>
//       </div>

//       <button style={S.backLink} onClick={onGoStudent}>
//         <ChevronLeft /> Back to Student Portal
//       </button>

//       <div style={S.card}>
//         <div style={S.cardTitle}>Login</div>
//         <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
//         <div style={S.field}>
//           <label style={S.label}>Email <span style={S.required}>*</span></label>
//           <div style={S.inputWrap}>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={S.input(!!errors.email)}
//             />
//           </div>
//           {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
//         </div>
//         <div style={S.field}>
//           <label style={S.label}>Password <span style={S.required}>*</span></label>
//           <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
//           {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
//         </div>
//         <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
//         <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
//           Forgot Password?
//         </button>
//       </div>

//       <button style={S.btnSecondary} onClick={onGoStudent}>Login as student</button>
//     </div>
//   );
// }

// // ── Main Export ────────────────────────────────────────────
// export default function TitanPortal() {
//   const [page, setPage] = useState("student");

//   if (page === "studentDashboard") {
//     return <StudentDashboard onLogout={() => setPage("student")} />;
//   }

//   if (page === "teacherDashboard") {
//     return <TeacherDashboard onLogout={() => setPage("trainer")} />;
//   }

//   return (
//     <div style={S.body}>
//       {page === "student" ? (
//         <StudentPortal
//           onGoTrainer={() => setPage("trainer")}
//           onLoginSuccess={() => setPage("studentDashboard")}
//         />
//       ) : (
//         <TrainerPortal
//           onGoStudent={() => setPage("student")}
//           onLoginSuccess={() => setPage("teacherDashboard")}
//         />
//       )}
//     </div>
//   );
// }




import { useState } from "react";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "../teacherportal/TeacherDashboard";

import titanLogo from "../assets/titan.png";

// ── SVG Icons ──────────────────────────────────────────────
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    stroke="currentColor" strokeWidth="1.8" width="20" height="20">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    stroke="currentColor" strokeWidth="1.8" width="20" height="20">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
  </svg>
);

const ChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
    viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

// ── Styles ─────────────────────────────────────────────────
const S = {
  body: {
    fontFamily: "'Segoe UI', Arial, sans-serif",
    background: "#e8e8e8",
    minHeight: "100vh",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "40px 16px",
  },
  page: {
    width: "100%",
    maxWidth: "360px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  logoArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "14px",
  },
  logoBox: {
    width: "120px",
    height: "120px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px",
    marginBottom: "8px",
  },
  logoImg: {
    width: "95px",
    height: "95px",
    objectFit: "contain",
  },
  portalTitle: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#111",
    marginTop: "2px",
    letterSpacing: "0.2px",
  },
  tabs: {
    display: "flex",
    width: "100%",
    background: "#ebebeb",
    borderRadius: "10px",
    padding: "4px",
    marginBottom: "12px",
    gap: "4px",
  },
  tab: (active) => ({
    flex: 1,
    padding: "10px 0",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    background: active ? "#fff" : "transparent",
    color: active ? "#111" : "#888",
    boxShadow: active ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
    transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
  }),
  card: {
    background: "#fff",
    borderRadius: "14px",
    padding: "22px 22px 20px",
    width: "100%",
    boxShadow: "0 1px 8px rgba(0,0,0,0.08)",
    marginBottom: "12px",
    textAlign: "left",
  },
  cardTitle: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "5px", textAlign: "left" },
  cardSubtitle: { fontSize: "13px", color: "#888", lineHeight: "1.5", marginBottom: "16px", textAlign: "left" },
  field: { marginBottom: "14px", textAlign: "left" },
  label: { display: "block", fontSize: "14px", fontWeight: "500", color: "#222", marginBottom: "6px", textAlign: "left" },
  required: { color: "#e74c3c" },
  inputWrap: { position: "relative" },
  input: (hasError) => ({
    width: "100%",
    padding: "10px 12px",
    border: `1.5px solid ${hasError ? "#e74c3c" : "#dde1ee"}`,
    borderRadius: "8px",
    fontSize: "14px",
    background: "#fff",
    color: "#222",
    outline: "none",
    boxSizing: "border-box",
  }),
  toggleBtn: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#aaa",
    display: "flex",
    alignItems: "center",
    padding: 0,
  },
  errorMsg: { fontSize: "12px", color: "#e74c3c", marginTop: "4px" },
  btnPrimary: {
    width: "100%",
    padding: "11px",
    background: "#2f3d7e",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    cursor: "pointer",
    marginTop: "4px",
  },
  btnSecondary: {
    width: "100%",
    padding: "11px",
    background: "#fff",
    color: "#222",
    border: "1.5px solid #ddd",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
  },
  forgotLink: {
    display: "block",
    textAlign: "center",
    marginTop: "12px",
    fontSize: "14px",
    color: "#2f3d7e",
    cursor: "pointer",
    background: "none",
    border: "none",
    fontFamily: "inherit",
    width: "100%",
  },
  backLink: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "#2f3d7e",
    cursor: "pointer",
    marginBottom: "12px",
    alignSelf: "flex-start",
    background: "none",
    border: "none",
    padding: 0,
    fontFamily: "inherit",
  },
};

// ── Reusable PasswordInput ─────────────────────────────────
function PasswordInput({ value, onChange, hasError }) {
  const [show, setShow] = useState(false);
  return (
    <div style={S.inputWrap}>
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        style={{ ...S.input(hasError), paddingRight: "38px" }}
      />
      <button type="button" style={S.toggleBtn} onClick={() => setShow(!show)}>
        {show ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}

// ── Student Portal ─────────────────────────────────────────
function StudentPortal({ onGoTrainer, onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState("login");
  const [cnic, setCnic] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});
  const [cpCnic, setCpCnic] = useState("");
  const [cpDob, setCpDob] = useState("");
  const [cpPass, setCpPass] = useState("");
  const [cpErrors, setCpErrors] = useState({});

  const formatCNIC = (val) => {
    let v = val.replace(/\D/g, "");
    if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
    else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
    return v;
  };

  const validCNIC = (v) => /^\d{5}-\d{7}-\d$/.test(v);

  const handleLogin = () => {
    const e = {};
    if (!validCNIC(cnic)) e.cnic = "Please enter a valid CNIC (e.g. 42101-1234567-1)";
    if (!pass.trim()) e.pass = "Password is required";
    setErrors(e);
    if (Object.keys(e).length === 0) onLoginSuccess();
  };

  const handleCreate = () => {
    const e = {};
    if (!validCNIC(cpCnic)) e.cnic = "Please enter a valid CNIC";
    if (!cpDob) e.dob = "Date of birth is required";
    if (!cpPass.trim()) e.pass = "Password is required";
    setCpErrors(e);
    if (Object.keys(e).length === 0) alert("Password created successfully! ✓");
  };

  return (
    <div style={S.page}>
      <div style={S.logoArea}>
        <div style={S.logoBox}>
          <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
        </div>
        <div style={S.portalTitle}>Student Portal</div>
      </div>

      <div style={S.tabs}>
        <button style={S.tab(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
        <button style={S.tab(activeTab === "create")} onClick={() => setActiveTab("create")}>Create Password</button>
      </div>

      <div style={S.card}>
        {activeTab === "login" && (
          <>
            <div style={S.cardTitle}>Login</div>
            <div style={S.cardSubtitle}>Kindly provide the CNIC number and password used during TITAN course registration.</div>
            <div style={S.field}>
              <label style={S.label}>CNIC <span style={S.required}>*</span></label>
              <div style={S.inputWrap}>
                <input
                  type="text"
                  value={cnic}
                  maxLength={15}
                  onChange={(e) => setCnic(formatCNIC(e.target.value))}
                  style={S.input(!!errors.cnic)}
                />
              </div>
              {errors.cnic && <div style={S.errorMsg}>{errors.cnic}</div>}
            </div>
            <div style={S.field}>
              <label style={S.label}>Password <span style={S.required}>*</span></label>
              <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
              {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
            </div>
            <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
          </>
        )}

        {activeTab === "create" && (
          <>
            <div style={S.cardTitle}>Create a Password</div>
            <div style={S.cardSubtitle}>Kindly provide the CNIC number and DOB used during TITAN course registration.</div>
            <div style={S.field}>
              <label style={S.label}>CNIC <span style={S.required}>*</span></label>
              <div style={S.inputWrap}>
                <input
                  type="text"
                  value={cpCnic}
                  maxLength={15}
                  onChange={(e) => setCpCnic(formatCNIC(e.target.value))}
                  style={S.input(!!cpErrors.cnic)}
                />
              </div>
              {cpErrors.cnic && <div style={S.errorMsg}>{cpErrors.cnic}</div>}
            </div>
            <div style={S.field}>
              <label style={S.label}>DOB <span style={S.required}>*</span></label>
              <div style={S.inputWrap}>
                <input
                  type="date"
                  value={cpDob}
                  onChange={(e) => setCpDob(e.target.value)}
                  style={S.input(!!cpErrors.dob)}
                />
              </div>
              {cpErrors.dob && <div style={S.errorMsg}>{cpErrors.dob}</div>}
            </div>
            <div style={S.field}>
              <label style={S.label}>Password <span style={S.required}>*</span></label>
              <PasswordInput value={cpPass} onChange={(e) => setCpPass(e.target.value)} hasError={!!cpErrors.pass} />
              {cpErrors.pass && <div style={S.errorMsg}>{cpErrors.pass}</div>}
            </div>
            <button style={S.btnPrimary} onClick={handleCreate}>SUBMIT</button>
          </>
        )}
      </div>

      <button style={S.btnSecondary} onClick={onGoTrainer}>Login as teacher</button>
    </div>
  );
}

// ── Trainer Portal ─────────────────────────────────────────
function TrainerPortal({ onGoStudent, onGoAdmin, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
    if (!pass.trim()) e.pass = "Password is required";
    setErrors(e);
    if (Object.keys(e).length === 0) onLoginSuccess();
  };

  return (
    <div style={S.page}>
      <div style={S.logoArea}>
        <div style={S.logoBox}>
          <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
        </div>
        <div style={S.portalTitle}>Trainer Portal</div>
      </div>

      <button style={S.backLink} onClick={onGoStudent}>
        <ChevronLeft /> Back to Student Portal
      </button>

      <div style={S.card}>
        <div style={S.cardTitle}>Login</div>
        <div style={S.cardSubtitle}>Kindly provide your email and password to access the trainer portal.</div>
        <div style={S.field}>
          <label style={S.label}>Email <span style={S.required}>*</span></label>
          <div style={S.inputWrap}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={S.input(!!errors.email)}
            />
          </div>
          {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
        </div>
        <div style={S.field}>
          <label style={S.label}>Password <span style={S.required}>*</span></label>
          <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
          {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
        </div>
        <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
        <button style={S.forgotLink} onClick={() => alert("Forgot password flow")}>
          Forgot Password?
        </button>
      </div>

      <button style={{ ...S.btnSecondary, marginBottom: "10px" }} onClick={onGoStudent}>Login as student</button>
      <button style={S.btnSecondary} onClick={onGoAdmin}>Login as office/admin</button>
    </div>
  );
}

// ── Admin (Office) Portal — Super Admin / Sub Admin ─────────
function AdminPortal({ onGoTrainer, onLoginSuccess }) {
  const [role, setRole] = useState("super"); // "super" | "sub"
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email";
    if (!pass.trim()) e.pass = "Password is required";
    setErrors(e);
    if (Object.keys(e).length === 0) onLoginSuccess(role);
  };

  return (
    <div style={S.page}>
      <div style={S.logoArea}>
        <div style={S.logoBox}>
          <img src={titanLogo} alt="TITAN Logo" style={S.logoImg} />
        </div>
        <div style={S.portalTitle}>Office Portal</div>
      </div>

      <button style={S.backLink} onClick={onGoTrainer}>
        <ChevronLeft /> Back to Trainer Portal
      </button>

      <div style={S.tabs}>
        <button style={S.tab(role === "super")} onClick={() => setRole("super")}>Super Admin</button>
        <button style={S.tab(role === "sub")} onClick={() => setRole("sub")}>Sub Admin</button>
      </div>

      <div style={S.card}>
        <div style={S.cardTitle}>Login</div>
        <div style={S.cardSubtitle}>
          {role === "super"
            ? "Full access — all campuses, students, trainers and slots."
            : "Campus-restricted access — manage your own campus only."}
        </div>
        <div style={S.field}>
          <label style={S.label}>Email <span style={S.required}>*</span></label>
          <div style={S.inputWrap}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={S.input(!!errors.email)}
            />
          </div>
          {errors.email && <div style={S.errorMsg}>{errors.email}</div>}
        </div>
        <div style={S.field}>
          <label style={S.label}>Password <span style={S.required}>*</span></label>
          <PasswordInput value={pass} onChange={(e) => setPass(e.target.value)} hasError={!!errors.pass} />
          {errors.pass && <div style={S.errorMsg}>{errors.pass}</div>}
        </div>
        <button style={S.btnPrimary} onClick={handleLogin}>LOGIN</button>
        <button style={S.forgotLink} onClick={() => alert("Password reset link bhej diya gaya email par.")}>
          Forgot Password?
        </button>
      </div>
    </div>
  );
}

// ── Main Export ────────────────────────────────────────────
export default function TitanPortal() {
  const [page, setPage] = useState("student"); // student | trainer | admin | studentDashboard | teacherDashboard | adminDashboard
  const [adminRole, setAdminRole] = useState("super");

  if (page === "studentDashboard") {
    return <StudentDashboard onLogout={() => setPage("student")} />;
  }

  if (page === "teacherDashboard") {
    return <TeacherDashboard onLogout={() => setPage("trainer")} />;
  }

  if (page === "adminDashboard") {
    return <AdminDashboard role={adminRole} onLogout={() => setPage("admin")} />;
  }

  return (
    <div style={S.body}>
      {page === "student" && (
        <StudentPortal
          onGoTrainer={() => setPage("trainer")}
          onLoginSuccess={() => setPage("studentDashboard")}
        />
      )}
      {page === "trainer" && (
        <TrainerPortal
          onGoStudent={() => setPage("student")}
          onGoAdmin={() => setPage("admin")}
          onLoginSuccess={() => setPage("teacherDashboard")}
        />
      )}
      {page === "admin" && (
        <AdminPortal
          onGoTrainer={() => setPage("trainer")}
          onLoginSuccess={(role) => {
            setAdminRole(role);
            setPage("adminDashboard");
          }}
        />
      )}
    </div>
  );
}