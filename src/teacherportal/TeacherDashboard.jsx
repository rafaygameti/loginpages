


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
// import titanLogo from "../assets/titan.png";

// export default function TeacherDashboard({ onLogout }) {
//   // "home" | "batches" | "students" | "attendance" | "assignments" | "quizzes" | "announcements"
//   const [view, setView] = useState("home");
//   const [selectedBatch, setSelectedBatch] = useState(null);
//   const [attendanceMap, setAttendanceMap] = useState({});
//   const [announcementText, setAnnouncementText] = useState("");
//   const [announcements, setAnnouncements] = useState([
//     { id: 1, title: "Mongodb assignment due", body: "Please submit the MongoDB assignment before July 15.", date: "Jul 10, 2026", batch: "Batch 1" },
//     { id: 2, title: "Quiz rescheduled", body: "JavaScript Quiz-4 has been moved to next Monday.", date: "Jul 8, 2026", batch: "Batch 1" },
//   ]);

//   const trainer = {
//     name: "Sir Ahsan Raza",
//     email: "ahsan.raza@saylani.edu.pk",
//     role: "Trainer",
//     course: "Modern Web Application Development",
//     campus: "Titan Sukkur Campus",
//   };

//   const stats = {
//     totalStudents: 42,
//     totalBatches: 2,
//     pendingAssignments: 15,
//     todayClasses: 1,
//   };

//   const batches = [
//     { id: "b1", name: "Batch 1 - Evening", students: 42, timing: "Mon/Wed/Fri 02:00 - 04:00 PM", progress: 80 },
//     { id: "b2", name: "Batch 2 - Morning", students: 36, timing: "Tue/Thu/Sat 10:00 - 12:00 PM", progress: 64 },
//   ];

//   const students = [
//     { roll: 469955, name: "Abdul Rafay", batch: "Batch 1 - Evening", attendance: 84, progress: 83, status: "Active" },
//     { roll: 469812, name: "Hamza Khan", batch: "Batch 1 - Evening", attendance: 91, progress: 76, status: "Active" },
//     { roll: 470021, name: "Ayesha Siddiqui", batch: "Batch 1 - Evening", attendance: 77, progress: 68, status: "Active" },
//     { roll: 470103, name: "Bilal Ahmed", batch: "Batch 2 - Morning", attendance: 65, progress: 40, status: "Warning" },
//     { roll: 470220, name: "Sana Malik", batch: "Batch 2 - Morning", attendance: 95, progress: 90, status: "Active" },
//   ];

//   const assignments = [
//     { id: 1, title: "Mongodb Assignment", batch: "Batch 1 - Evening", due: "July 15, 2026", submitted: 12, total: 42 },
//     { id: 2, title: "React Routing Assignment", batch: "Batch 1 - Evening", due: "July 1, 2026", submitted: 38, total: 42 },
//     { id: 3, title: "Gallery App API Assignment", batch: "Batch 2 - Morning", due: "June 20, 2026", submitted: 30, total: 36 },
//   ];

//   const quizzes = [
//     { id: 1, title: "JavaScript (Quiz-4)", batch: "Batch 1 - Evening", questions: 40, attempted: 20, avgScore: "62%" },
//     { id: 2, title: "JavaScript (Quiz-3)", batch: "Batch 1 - Evening", questions: 40, attempted: 40, avgScore: "78%" },
//     { id: 3, title: "React Basics Quiz", batch: "Batch 2 - Morning", questions: 25, attempted: 30, avgScore: "71%" },
//   ];

//   const getAttendance = (roll) => attendanceMap[roll] ?? null;
//   const setAttendance = (roll, status) =>
//     setAttendanceMap((prev) => ({ ...prev, [roll]: status }));

//   const S = {
//     page: { fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f5f7fa", minHeight: "100vh" },
//     shell: { display: "flex", alignItems: "stretch", minHeight: "100vh" },
//     sidebar: {
//       width: "230px",
//       height: "100vh",
//       position: "sticky",
//       top: 0,
//       background: "#fff",
//       borderRight: "1px solid #eee",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "space-between",
//       padding: "18px 0",
//       boxSizing: "border-box",
//     },
//     sidebarTop: { padding: "0 16px" },
//     logoRow: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "26px" },
//     logoImg: { height: 32, width: "auto", objectFit: "contain" },
//     logoText: { fontSize: "17px", fontWeight: "800", letterSpacing: "-0.3px", color: "#111" },
//     navList: { display: "flex", flexDirection: "column", gap: "2px", marginTop: "10px" },
//     navItem: (active) => ({
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "10px 20px",
//       fontSize: "14px",
//       fontWeight: active ? "600" : "500",
//       color: active ? "#2f3d7e" : "#555",
//       background: active ? "#eef0fb" : "transparent",
//       borderRight: active ? "3px solid #2f3d7e" : "3px solid transparent",
//       cursor: "pointer",
//     }),
//     sidebarUser: { display: "flex", alignItems: "center", gap: "10px", padding: "12px 20px", borderTop: "1px solid #eee" },
//     avatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", border: "1px solid #ddd", flexShrink: 0 },
//     main: { flex: 1, minWidth: 0 },
//     topbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "16px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     pageTitle: { fontSize: "18px", fontWeight: "700", color: "#111" },
//     logoutBtn: {
//       background: "#1a1a2e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "8px 14px",
//       fontSize: "13px",
//       fontWeight: "600",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//     },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
//     statCard: {
//       width: "220px",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 18px",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//     },
//     statValue: { fontSize: "22px", fontWeight: "700", color: "#111" },
//     statLabel: { fontSize: "13px", color: "#888", marginTop: "2px" },
//     statIcon: (bg, color) => ({
//       width: "38px", height: "38px", borderRadius: "50%", background: bg, color,
//       display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//     }),
//     pageBody: { padding: "20px 28px" },
//     sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     batchGrid: { display: "flex", gap: "18px", flexWrap: "wrap" },
//     batchCard: {
//       width: "300px",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "18px 20px",
//       cursor: "pointer",
//     },
//     batchName: { fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "6px" },
//     batchMeta: { fontSize: "12px", color: "#888", marginBottom: "12px" },
//     progressTrack: { background: "#e0e0e0", borderRadius: "99px", height: "8px", marginBottom: "6px", overflow: "hidden" },
//     progressFill: (pct) => ({ height: "100%", background: "#22c55e", borderRadius: "99px", width: `${pct}%` }),
//     progressLabel: { fontSize: "12px", color: "#555" },
//     table: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     th: { textAlign: "left", color: "#888", fontWeight: "500", padding: "10px", borderBottom: "1px solid #eee" },
//     td: { padding: "12px 10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
//     badge: (kind) => {
//       const map = {
//         active: { bg: "#e9fbef", color: "#1ca64c" },
//         warning: { bg: "#fff7e0", color: "#e0a500" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         absent: { bg: "#fdeaea", color: "#e0473e" },
//       };
//       const s = map[kind] || map.active;
//       return { background: s.bg, color: s.color, borderRadius: "6px", padding: "4px 10px", fontSize: "12px", fontWeight: "600", display: "inline-block" };
//     },
//     filterRow: { display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" },
//     select: { border: "1px solid #ddd", borderRadius: "8px", padding: "9px 14px", fontSize: "13px", color: "#333", background: "#fff", cursor: "pointer" },
//     attendanceRow: {
//       display: "flex", alignItems: "center", justifyContent: "space-between",
//       background: "#fff", border: "1px solid #ebebeb", borderRadius: "10px",
//       padding: "12px 16px", marginBottom: "10px",
//     },
//     attStudentName: { fontSize: "14px", fontWeight: "600", color: "#111" },
//     attStudentRoll: { fontSize: "12px", color: "#888" },
//     attBtnGroup: { display: "flex", gap: "8px" },
//     attBtn: (active, kind) => ({
//       border: `1.5px solid ${active ? (kind === "present" ? "#22c55e" : "#e0473e") : "#ddd"}`,
//       background: active ? (kind === "present" ? "#e9fbef" : "#fdeaea") : "#fff",
//       color: active ? (kind === "present" ? "#1ca64c" : "#e0473e") : "#555",
//       borderRadius: "8px",
//       padding: "7px 16px",
//       fontSize: "13px",
//       fontWeight: "600",
//       cursor: "pointer",
//     }),
//     saveBtn: {
//       background: "#2f3d7e", color: "#fff", border: "none", borderRadius: "8px",
//       padding: "11px 24px", fontSize: "14px", fontWeight: "600", cursor: "pointer", marginTop: "14px",
//     },
//     addBtn: {
//       background: "#3b6fe0", color: "#fff", border: "none", borderRadius: "8px",
//       padding: "10px 18px", fontSize: "13px", fontWeight: "600", cursor: "pointer",
//     },
//     announcementCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "16px 18px", marginBottom: "14px" },
//     annTitle: { fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "4px" },
//     annBody: { fontSize: "13px", color: "#555", marginBottom: "8px" },
//     annMeta: { fontSize: "11px", color: "#999" },
//     textarea: {
//       width: "100%", border: "1px solid #ddd", borderRadius: "8px", padding: "12px",
//       fontSize: "13px", fontFamily: "inherit", resize: "vertical", minHeight: "80px", boxSizing: "border-box",
//     },
//   };

//   const ICONS = {
//     dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
//     batches: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /></>,
//     students: <><circle cx="9" cy="8" r="3" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><circle cx="18" cy="9" r="2.3" /><path d="M15.5 14.2c2.7.2 5 2.1 5 5.8" /></>,
//     attendance: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="M9 15l2 2 4-4" /></>,
//     assignments: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /><path d="M9 12h6M9 16h4" /></>,
//     quizzes: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//     announcements: <><path d="M3 11l18-7v16l-18-7z" /><path d="M8 13v5a2 2 0 002 2h1" /></>,
//     check: <path d="M20 6L9 17l-5-5" />,
//     logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
//   };

//   const NavIcon = ({ name, size = 17 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "home", label: "Dashboard", icon: "dashboard" },
//     { key: "batches", label: "My Batches", icon: "batches" },
//     { key: "students", label: "Students", icon: "students" },
//     { key: "attendance", label: "Attendance", icon: "attendance" },
//     { key: "assignments", label: "Assignments", icon: "assignments" },
//     { key: "quizzes", label: "Quizzes", icon: "quizzes" },
//     { key: "announcements", label: "Announcements", icon: "announcements" },
//   ];

//   const titleMap = {
//     home: "Dashboard",
//     batches: "My Batches",
//     students: "Students",
//     attendance: "Mark Attendance",
//     assignments: "Assignments",
//     quizzes: "Quizzes",
//     announcements: "Announcements",
//   };

//   const Shell = ({ children }) => (
//     <div style={S.shell}>
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.logoRow}>
//               <img src={titanLogo} alt="TITAN" style={S.logoImg} />
//               <span style={S.logoText}>TITAN</span>
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div key={item.key} style={S.navItem(item.key === view)} onClick={() => setView(item.key)}>
//                 <NavIcon name={item.icon} />
//                 {item.label}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={S.sidebarUser}>
//           <div style={S.avatar} />
//           <div>
//             <div style={{ fontSize: "13px", fontWeight: "600", color: "#222" }}>{trainer.name}</div>
//             <div style={{ fontSize: "11px", color: "#999" }}>{trainer.role}</div>
//           </div>
//         </div>
//       </div>

//       <div style={S.main}>
//         <div style={S.topbar}>
//           <div style={S.pageTitle}>{titleMap[view]}</div>
//           <button style={S.logoutBtn} onClick={onLogout}>
//             <NavIcon name="logout" size={15} />
//             Logout
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );

//   // ── HOME / DASHBOARD ──
//   if (view === "home") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.statsRow}>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.totalStudents}</div>
//                 <div style={S.statLabel}>Total Students</div>
//               </div>
//               <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><NavIcon name="students" size={18} /></div>
//             </div>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.totalBatches}</div>
//                 <div style={S.statLabel}>Active Batches</div>
//               </div>
//               <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><NavIcon name="batches" size={18} /></div>
//             </div>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.pendingAssignments}</div>
//                 <div style={S.statLabel}>Pending Reviews</div>
//               </div>
//               <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="assignments" size={18} /></div>
//             </div>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.todayClasses}</div>
//                 <div style={S.statLabel}>Today's Classes</div>
//               </div>
//               <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="attendance" size={18} /></div>
//             </div>
//           </div>

//           <div style={S.pageBody}>
//             <div style={S.sectionLabel}>My Batches</div>
//             <div style={S.batchGrid}>
//               {batches.map((b) => (
//                 <div
//                   key={b.id}
//                   style={S.batchCard}
//                   onClick={() => {
//                     setSelectedBatch(b.name);
//                     setView("students");
//                   }}
//                 >
//                   <div style={S.batchName}>{b.name}</div>
//                   <div style={S.batchMeta}>{b.students} Students · {b.timing}</div>
//                   <div style={S.progressTrack}><div style={S.progressFill(b.progress)} /></div>
//                   <div style={S.progressLabel}>{b.progress}% Course Progress</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── BATCHES ──
//   if (view === "batches") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.pageBody}>
//             <div style={S.batchGrid}>
//               {batches.map((b) => (
//                 <div
//                   key={b.id}
//                   style={S.batchCard}
//                   onClick={() => {
//                     setSelectedBatch(b.name);
//                     setView("students");
//                   }}
//                 >
//                   <div style={S.batchName}>{b.name}</div>
//                   <div style={S.batchMeta}>{b.students} Students · {b.timing}</div>
//                   <div style={S.progressTrack}><div style={S.progressFill(b.progress)} /></div>
//                   <div style={S.progressLabel}>{b.progress}% Course Progress</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── STUDENTS ──
//   if (view === "students") {
//     const filtered = selectedBatch ? students.filter((s) => s.batch === selectedBatch) : students;
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.pageBody}>
//             <div style={S.filterRow}>
//               <select
//                 style={S.select}
//                 value={selectedBatch || ""}
//                 onChange={(e) => setSelectedBatch(e.target.value || null)}
//               >
//                 <option value="">All Batches</option>
//                 {batches.map((b) => (
//                   <option key={b.id} value={b.name}>{b.name}</option>
//                 ))}
//               </select>
//             </div>
//             <div style={S.wideCard}>
//               <table style={S.table}>
//                 <thead>
//                   <tr>
//                     <th style={S.th}>Roll</th>
//                     <th style={S.th}>Name</th>
//                     <th style={S.th}>Batch</th>
//                     <th style={S.th}>Attendance</th>
//                     <th style={S.th}>Progress</th>
//                     <th style={S.th}>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filtered.map((s) => (
//                     <tr key={s.roll}>
//                       <td style={S.td}>{s.roll}</td>
//                       <td style={S.td}>{s.name}</td>
//                       <td style={S.td}>{s.batch}</td>
//                       <td style={S.td}>{s.attendance}%</td>
//                       <td style={S.td}>{s.progress}%</td>
//                       <td style={S.td}>
//                         <span style={S.badge(s.status === "Active" ? "active" : "warning")}>{s.status}</span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── ATTENDANCE ──
//   if (view === "attendance") {
//     const batchName = selectedBatch || batches[0].name;
//     const batchStudents = students.filter((s) => s.batch === batchName);
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.pageBody}>
//             <div style={S.filterRow}>
//               <select style={S.select} value={batchName} onChange={(e) => setSelectedBatch(e.target.value)}>
//                 {batches.map((b) => (
//                   <option key={b.id} value={b.name}>{b.name}</option>
//                 ))}
//               </select>
//               <span style={{ fontSize: "13px", color: "#888", alignSelf: "center" }}>
//                 Marking attendance for {new Date().toDateString()}
//               </span>
//             </div>

//             {batchStudents.map((s) => (
//               <div key={s.roll} style={S.attendanceRow}>
//                 <div>
//                   <div style={S.attStudentName}>{s.name}</div>
//                   <div style={S.attStudentRoll}>Roll: {s.roll}</div>
//                 </div>
//                 <div style={S.attBtnGroup}>
//                   <button
//                     style={S.attBtn(getAttendance(s.roll) === "present", "present")}
//                     onClick={() => setAttendance(s.roll, "present")}
//                   >
//                     Present
//                   </button>
//                   <button
//                     style={S.attBtn(getAttendance(s.roll) === "absent", "absent")}
//                     onClick={() => setAttendance(s.roll, "absent")}
//                   >
//                     Absent
//                   </button>
//                 </div>
//               </div>
//             ))}

//             <button style={S.saveBtn} onClick={() => alert("Attendance saved successfully! ✓")}>
//               Save Attendance
//             </button>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── ASSIGNMENTS ──
//   if (view === "assignments") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.pageBody}>
//             <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
//               <button style={S.addBtn} onClick={() => alert("Create assignment form goes here")}>
//                 + New Assignment
//               </button>
//             </div>
//             <div style={S.wideCard}>
//               <table style={S.table}>
//                 <thead>
//                   <tr>
//                     <th style={S.th}>Title</th>
//                     <th style={S.th}>Batch</th>
//                     <th style={S.th}>Due Date</th>
//                     <th style={S.th}>Submissions</th>
//                     <th style={S.th}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {assignments.map((a) => (
//                     <tr key={a.id}>
//                       <td style={S.td}>{a.title}</td>
//                       <td style={S.td}>{a.batch}</td>
//                       <td style={S.td}>{a.due}</td>
//                       <td style={S.td}>{a.submitted}/{a.total}</td>
//                       <td style={S.td}>
//                         <button style={{ ...S.addBtn, padding: "6px 14px", fontSize: "12px" }} onClick={() => alert(`Viewing submissions for ${a.title}`)}>
//                           Review
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── QUIZZES ──
//   if (view === "quizzes") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.pageBody}>
//             <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
//               <button style={S.addBtn} onClick={() => alert("Create quiz form goes here")}>
//                 + New Quiz
//               </button>
//             </div>
//             <div style={S.wideCard}>
//               <table style={S.table}>
//                 <thead>
//                   <tr>
//                     <th style={S.th}>Title</th>
//                     <th style={S.th}>Batch</th>
//                     <th style={S.th}>Questions</th>
//                     <th style={S.th}>Attempted</th>
//                     <th style={S.th}>Avg. Score</th>
//                     <th style={S.th}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {quizzes.map((q) => (
//                     <tr key={q.id}>
//                       <td style={S.td}>{q.title}</td>
//                       <td style={S.td}>{q.batch}</td>
//                       <td style={S.td}>{q.questions}</td>
//                       <td style={S.td}>{q.attempted}</td>
//                       <td style={S.td}>{q.avgScore}</td>
//                       <td style={S.td}>
//                         <button style={{ ...S.addBtn, padding: "6px 14px", fontSize: "12px" }} onClick={() => alert(`Viewing results for ${q.title}`)}>
//                           Results
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── ANNOUNCEMENTS ──
//   if (view === "announcements") {
//     const handlePost = () => {
//       if (!announcementText.trim()) return;
//       setAnnouncements((prev) => [
//         { id: Date.now(), title: "New Announcement", body: announcementText, date: new Date().toDateString(), batch: selectedBatch || "All Batches" },
//         ...prev,
//       ]);
//       setAnnouncementText("");
//     };

//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.pageBody}>
//             <div style={S.wideCard}>
//               <div style={S.sectionLabel}>Post New Announcement</div>
//               <textarea
//                 style={S.textarea}
//                 placeholder="Write an announcement for your students..."
//                 value={announcementText}
//                 onChange={(e) => setAnnouncementText(e.target.value)}
//               />
//               <button style={S.saveBtn} onClick={handlePost}>Post Announcement</button>
//             </div>

//             <div style={{ marginTop: "24px" }}>
//               <div style={S.sectionLabel}>Recent Announcements</div>
//               {announcements.map((a) => (
//                 <div key={a.id} style={S.announcementCard}>
//                   <div style={S.annTitle}>{a.title}</div>
//                   <div style={S.annBody}>{a.body}</div>
//                   <div style={S.annMeta}>{a.batch} · {a.date}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   return null;
// }







// import { useState } from "react";
// import titanLogo from "../assets/titan.png";

// export default function TeacherDashboard({ onLogout }) {
//   // top-level: "dashboard" | "calendar" | "attendance" | "profile" | "course" | "student"
//   const [view, setView] = useState("dashboard");
//   const [courseTab, setCourseTab] = useState("students");
//   const [studentTab, setStudentTab] = useState("attendance");
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [selectedAssignment, setSelectedAssignment] = useState(null);
//   const [selectedSubmission, setSelectedSubmission] = useState(null);
//   const [selectedQuiz, setSelectedQuiz] = useState(null);
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);
//   const [compareProgress, setCompareProgress] = useState(false);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [attendanceEdits, setAttendanceEdits] = useState({});
//   const [calendarMonth, setCalendarMonth] = useState("June 2026");

//   // ── Static data ──
//   const trainer = {
//     name: "Sir Yasir Ali (SUK)",
//     role: "Trainer",
//     email: "yasirlashari131@gmail.com",
//     employeeId: "15353",
//     hourlyRate: "2500/hr",
//     phone: "03033742231",
//   };

//   const stats = { activeCourses: 6, enrolledStudents: 102, totalAssignments: 0 };

//   const teachingSchedule = [
//     { day: "Sun", date: 14 },
//     { day: "Mon", date: 15, active: true },
//     { day: "Tue", date: 16 },
//     { day: "Wed", date: 17, active: true },
//     { day: "Thu", date: 18 },
//     { day: "Fri", date: 19, active: true },
//     { day: "Sat", date: 20, active: true },
//   ];

//   const courses = [
//     { id: "c1", name: "Little Geniuses: Coding, Design & AI Fun Lab", type: "LAB", gender: "Male", campus: "SMIT Ghotki Campus (Ghotki)", batch: 1, progress: 0, enrolled: 4, schedule: "Sat 04:00 PM - 06:00 PM | Sun 04:00 PM - 06:00 PM", started: "1 Jun 2026", color: "#e7f8ee" },
//     { id: "c2", name: "Little Geniuses: Coding, Design & AI Fun Lab", type: "LAB", gender: "Female", campus: "SMIT Ghotki Campus (Ghotki)", batch: 1, progress: 0, enrolled: 8, schedule: "Sat 12:00 PM - 02:00 PM | Sun 12:00 PM - 02:00 PM", started: "1 Jun 2026", color: "#eaf0fb" },
//     { id: "c3", name: "Little Geniuses: Coding, Design & AI Fun Lab", type: "LAB", gender: "Female", campus: "SMIT Ghotki Campus (Ghotki)", batch: 1, progress: 0, enrolled: 0, schedule: "Sat 10:00 AM - 12:00 PM | Sun 10:00 AM - 12:00 PM", started: "1 Jun 2026", color: "#f0f0f0" },
//     { id: "c4", name: "Modern Web Application Development", type: "LAB", gender: "Female", campus: "SMIT Ghotki Campus (Ghotki)", batch: 3, progress: 25, enrolled: 30, schedule: "Sat 08:00 AM - 10:00 AM | Sun 08:00 AM - 10:00 AM", started: "1 Jan 2026", color: "#fdeceb" },
//     { id: "c5", name: "Modern Web Application Development", type: "LAB", gender: "Male", campus: "SMIT Ghotki Campus (Ghotki)", batch: 3, progress: 0, enrolled: 0, schedule: "-", started: "-", color: "#e6f7fb" },
//     { id: "c6", name: "Modern Web Application Development", type: "LAB", gender: "Male", campus: "Saylani TITAN Sukkur Campus (Sukkur)", batch: 1, progress: 80, enrolled: 42, schedule: "Mon 02:00 PM - 04:00 PM | Wed 02:00 PM - 04:00 PM | Fri 02:00 PM - 04:00 PM", started: "1 Jan 2026", color: "#eef0fb" },
//   ];

//   const studentsList = [
//     { roll: 477526, name: "Abdul Jabbar", email: "abjabbargopang@gmail.com", status: "ENROLLED" },
//     { roll: 469955, name: "Abdul rafay", email: "rafaygameti0345@gmail.com", status: "ENROLLED" },
//     { roll: 475436, name: "Abdul salam shaikh", email: "abdulsalam06699@gmail.com", status: "ENROLLED" },
//     { roll: 470278, name: "Abdullah Khan", email: "ak1636802@gmail.com", status: "ENROLLED" },
//     { roll: 467789, name: "Abdullah indhar", email: "indharabdullah30@gmail.com", status: "ENROLLED" },
//     { roll: 472623, name: "Ajmal", email: "dharejoajmal7@gmail.com", status: "ENROLLED" },
//     { roll: 468526, name: "Alyan Mehmood Shah Syed", email: "alyaly3036@gmail.com", status: "ENROLLED" },
//     { roll: 472345, name: "Ashraf Ali", email: "Hamad@1947gmail.com", status: "ENROLLED" },
//     { roll: 525033, name: "Ayan Arain", email: "msayanarain846@gmai.com", status: "ENROLLED" },
//     { roll: 468384, name: "Faizan khan", email: "faizanlala712@gmail.com", status: "ENROLLED" },
//   ];

//   const studentDetailData = {
//     attendance: { total: 125, present: 111, leave: 5, absent: 9, pct: 89, good: true },
//     records: [
//       { date: "Mon, Jun 1, 2026", status: "Present" },
//       { date: "Wed, Jun 3, 2026", status: "Present" },
//       { date: "Fri, Jun 5, 2026", status: "Present" },
//       { date: "Mon, Jun 8, 2026", status: "Present" },
//       { date: "Wed, Jun 10, 2026", status: "Present" },
//       { date: "Fri, Jun 12, 2026", status: "Present" },
//       { date: "Mon, Jun 15, 2026", status: "Present" },
//       { date: "Wed, Jun 17, 2026", status: "Present" },
//     ],
//     assignmentStats: { total: 16, submitted: 16, approved: 16, notApproved: 0 },
//     assignments: [
//       { title: "File managment vs dbms (theory)", due: "Fri, Jun 12, 2026", status: "Approved", feedback: "—" },
//       { title: "Galary_App_API_ASSIGNMENT", due: "Tue, Jun 2, 2026", status: "Approved", feedback: "—" },
//       { title: "React js Assignment Using Routing", due: "Thu, May 7, 2026", status: "Approved", feedback: "—" },
//       { title: "REACT JS ASSIGNMENT", due: "Wed, Apr 8, 2026", status: "Approved", feedback: "—" },
//       { title: "JAVASCRIPT DOM", due: "Sat, Mar 14, 2026", status: "Approved", feedback: "—" },
//       { title: "Web & App Hackathon", due: "Sat, Dec 27, 2025", status: "Approved", feedback: "—", hackathon: true },
//       { title: "java script assesment test", due: "Mon, Dec 1, 2025", status: "Not Submitted", feedback: "—" },
//       { title: "If else 8 questions java script", due: "Fri, Nov 28, 2025", status: "Approved", feedback: "—" },
//       { title: "HTML Assignmwnt 3 sep", due: "Mon, Oct 27, 2025", status: "Approved", feedback: "very good work" },
//     ],
//     quizzes: [
//       { title: "Javascript (Quiz-4)", score: 33, total: 40, pct: 83, attempts: 1, status: "Passed", date: "Mon, Jun 15, 2026" },
//       { title: "Javascript (Quiz-3)", score: 32, total: 40, pct: 80, attempts: 1, status: "Passed", date: "Fri, May 22, 2026" },
//       { title: "Javascript (Quiz-2)", score: 32, total: 40, pct: 80, attempts: 1, status: "Passed", date: "Fri, May 8, 2026" },
//       { title: "Javascript (Quiz-1)", score: 28, total: 40, pct: 70, attempts: 1, status: "Passed", date: "Fri, May 8, 2026" },
//       { title: "HTML Quiz", score: 29, total: 40, pct: 73, attempts: 1, status: "Passed", date: "Wed, Nov 12, 2025" },
//       { title: "CSS Quiz", score: 28, total: 40, pct: 70, attempts: 1, status: "Passed", date: "Wed, Nov 12, 2025" },
//     ],
//   };

//   const courseAttendanceStats = { total: 37, present: 30, leave: 0, absent: 7 };
//   const courseAttendanceList = [
//     { roll: 382282, name: "Waqar Ali", status: "PRESENT" },
//     { roll: 463342, name: "Qaimudin Khuwaja", status: "NOT MARKED" },
//     { roll: 464127, name: "Muhammad yaseen", status: "PRESENT" },
//     { roll: 465184, name: "Muhammad Masood", status: "PRESENT" },
//     { roll: 465921, name: "Muhammad Bin Azam", status: "NOT MARKED" },
//     { roll: 466584, name: "Shoaib Ahmed", status: "PRESENT" },
//     { roll: 466824, name: "Muhammad Hassan Memon", status: "PRESENT" },
//     { roll: 467551, name: "Shahbaz Ali", status: "PRESENT" },
//     { roll: 467643, name: "Syed Hasnain Zaidi", status: "PRESENT" },
//     { roll: 467709, name: "M.Mujtaba khan", status: "PRESENT" },
//     { roll: 467789, name: "Abdullah indhar", status: "PRESENT" },
//     { roll: 468384, name: "Faizan khan", status: "PRESENT" },
//     { roll: 468491, name: "Tanveer", status: "PRESENT" },
//     { roll: 468526, name: "Alyan Mehmood Shah Syed", status: "PRESENT" },
//   ];

//   const courseAssignments = [
//     { title: "File managment vs dbms (theory...", desc: "theory assignment", topics: "No topics", due: "Jun 12, 2026" },
//     { title: "Galary_App_API_ASSIGNMENT", desc: "Tasks to Complete Add Loading State...", topics: "No topics", due: "Jun 2, 2026" },
//     { title: "React js Assignment Using Rout...", desc: "Home About...", topics: "No topics", due: "May 7, 2026" },
//     { title: "REACT JS ASSIGNMENT", desc: "https://drive.google.com/file/d/...", topics: "No topics", due: "Apr 8, 2026" },
//     { title: "JAVASCRIPT DOM", desc: "https://drive.google.com/file/d/...", topics: "No topics", due: "Mar 14, 2026" },
//     { title: "Web & App Hackathon", tag: "HACKATHON", desc: "Hackathon Guide: View Your Task and Submit Your Work...", topics: "No topics", due: "Dec 27, 2025" },
//     { title: "java script assesment test", desc: "Check air for share and start your test", topics: "No topics", due: "Dec 1, 2025" },
//     { title: "If else 8 questions java scrip...", desc: "Practice if else conditions", topics: "No topics", due: "Nov 28, 2025" },
//   ];

//   const submissionsList = [
//     { name: "Muhammad Talha", status: "Late Submitted" },
//     { name: "Waqar Ali", status: "Late Submitted" },
//     { name: "Syed Dawood hashmi", status: "Late Submitted" },
//     { name: "Salman khan", status: "Approved" },
//     { name: "Qaimudin Khuwaja", status: "Not Approved" },
//     { name: "Saqib Ali", status: "Approved" },
//     { name: "Abdul Jabbar", status: "Approved" },
//     { name: "Nawaz Ali Shah", status: "Approved" },
//   ];

//   const submissionDetail = {
//     name: "M Hussain",
//     email: "Salmantapali70@gmail.com",
//     status: "Not Approved",
//     link: "https://drive.google.com/file/d/1nynPyrL5Y_JlCwTL56Yutuy6CZsns-Fn/view?usp=drive_link",
//     description: "dbms",
//   };

//   const courseQuizzes = [
//     { title: "Javascript (Quiz-4)", courses: "Modern Web Application Development, Web and Mobile App Development", date: "Jun 15, 2026", expiry: "Jun 15, 2026", status: "ACTIVE" },
//     { title: "Javascript (Quiz-3)", courses: "Modern Web Application Development, Web and Mobile App Development", date: "May 22, 2026", expiry: "May 22, 2026", status: "ACTIVE" },
//     { title: "Javascript (Quiz-1)", courses: "Modern Web Application Development, Web and Mobile App Development, JavaScript Crash Course", date: "May 8, 2026", expiry: "May 8, 2026", status: "ACTIVE" },
//     { title: "Javascript (Quiz-2)", courses: "Modern Web Application Development, Web and Mobile App Development", date: "May 8, 2026", expiry: "May 8, 2026", status: "ACTIVE" },
//     { title: "HTML Quiz", courses: "Modern Web Application Development, Web & Mobile Application Development (Female), Web and Mobile App Development, Techno Kids Course", date: "Nov 12, 2025", expiry: "Nov 12, 2025", status: "ACTIVE" },
//     { title: "CSS Quiz", courses: "Modern Web Application Development, Web & Mobile Application Development (Female), Web and Mobile App Development, Techno Kids Course", date: "Nov 12, 2025", expiry: "Nov 12, 2025", status: "ACTIVE" },
//   ];

//   const quizResults = [
//     { name: "Shahbaz Ali", email: "Ahmedshahbazsoomro@gmail.com", status: "FAILED", score: 10, total: 40, attempts: 1, date: "Jun 15, 2026, 3:57:02 PM" },
//     { name: "Ayan Arain", email: "msayanarain846@gmail.com", status: "FAILED", score: 11, total: 40, attempts: 1, date: "Jun 15, 2026, 3:56:51 PM" },
//     { name: "Abdul Jabbar", email: "abjabbargopang@gmail.com", status: "FAILED", score: 7, total: 40, attempts: 1, date: "Jun 15, 2026, 3:56:45 PM" },
//     { name: "Alyan Mehmood Shah Syed", email: "alyaly3036@gmail.com", status: "FAILED", score: 22, total: 40, attempts: 1, date: "Jun 15, 2026, 3:56:40 PM" },
//     { name: "Muhammad Hassan Memon", email: "hm0078275@gmail.com", status: "FAILED", score: 17, total: 40, attempts: 1, date: "Jun 15, 2026, 3:53:25 PM" },
//     { name: "Ashraf Ali", email: "Hamad@1947gmail.com", status: "FAILED", score: 16, total: 40, attempts: 1, date: "Jun 15, 2026, 3:52:44 PM" },
//     { name: "Hameed Ud din", email: "hameeduddinbuttsuk@gmail.com", status: "FAILED", score: 9, total: 40, attempts: 1, date: "Jun 15, 2026, 3:52:33 PM" },
//     { name: "Shoaib Ahmed", email: "shoaibahmedlaghari134@gmail.com", status: "FAILED", score: 20, total: 40, attempts: 1, date: "Jun 15, 2026, 3:52:25 PM" },
//     { name: "Muhammad badal", email: "my4089082@gemail.com", status: "FAILED", score: 9, total: 40, attempts: 1, date: "Jun 15, 2026, 3:52:09 PM" },
//     { name: "Syed Hasnain Zaidi", email: "drzaidi156@gmail.com", status: "FAILED", score: 10, total: 40, attempts: 1, date: "Jun 15, 2026, 3:48:53 PM" },
//   ];

//   const progressModules = [
//     { name: "Web Designing Module", done: 20, total: 20, pct: 100, complete: true },
//     { name: "Front-End Development", done: 31, total: 31, pct: 100, complete: true },
//     { name: "Modern Front-End Development", done: 13, total: 14, pct: 93, complete: false },
//     { name: "Back-End Development", done: 1, total: 16, pct: 6, complete: false },
//   ];

//   const otherBatches = [
//     { name: "Sir SAMMAR ABBAS (SUK) - Saylani TIT...", time: "SS 02PM-04PM", covered: 60, total: 81, pct: 74 },
//     { name: "Sir Rajesh Kumar(SUK) - Saylani TITAN...", time: "MWF 04PM-06PM", covered: 22, total: 81, pct: 27 },
//   ];

//   const calendarWeeks = [
//     [null, 1, 2, 3, 4, 5, 6],
//     [7, 8, 9, 10, 11, 12, 13],
//     [14, 15, 16, 17, 18, 19, 20],
//     [21, 22, 23, 24, 25, 26, 27],
//     [28, 29, 30, null, null, null, null],
//   ];
//   const calendarEventDays = { 1: "modern", 3: "modern", 5: "modern", 6: "little", 8: "modern", 10: "modern", 12: "modern", 13: "little", 15: "modern", 17: "modern", 19: "modern", 20: "little", 22: "modern", 24: "modern", 26: "modern", 27: "little", 29: "modern" };

//   const overallAttendanceStats = { total: 0, timeServed: "0m", lateTime: "0m" };

//   // ── Attendance interaction (course-level marking) ──
//   const getMarked = (roll, fallback) => attendanceEdits[roll] ?? fallback;
//   const markAttendance = (roll, status) => setAttendanceEdits((prev) => ({ ...prev, [roll]: status }));

//   // ── Styles ──
//   const S = {
//     page: { fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f7f8fa", minHeight: "100vh" },
//     shell: { display: "flex", alignItems: "stretch", minHeight: "100vh" },
//     sidebar: {
//       width: sidebarCollapsed ? "72px" : "220px",
//       height: "100vh",
//       position: "sticky",
//       top: 0,
//       background: "#fff",
//       borderRight: "1px solid #eee",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "space-between",
//       padding: "18px 0",
//       boxSizing: "border-box",
//       transition: "width 0.15s",
//       flexShrink: 0,
//     },
//     sidebarTop: { padding: "0 16px" },
//     logoRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "26px" },
//     logoImg: { height: 30, width: "auto", objectFit: "contain" },
//     collapseBtn: {
//       width: "22px", height: "22px", borderRadius: "50%", border: "1px solid #e2e2e2", background: "#fff",
//       display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#888", flexShrink: 0,
//     },
//     navList: { display: "flex", flexDirection: "column", gap: "2px", marginTop: "10px" },
//     navItem: (active) => ({
//       display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", fontSize: "14px",
//       fontWeight: active ? "600" : "500", color: active ? "#2f3d7e" : "#666",
//       background: active ? "#eef0fb" : "transparent", borderRadius: "8px", margin: "0 8px", cursor: "pointer",
//       whiteSpace: "nowrap", overflow: "hidden",
//     }),
//     sidebarUser: { position: "relative", padding: "12px 16px", borderTop: "1px solid #eee" },
//     sidebarUserRow: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" },
//     avatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", border: "1px solid #ddd", flexShrink: 0, overflow: "hidden" },
//     avatarImg: { width: "100%", height: "100%", objectFit: "cover" },
//     profileMenu: {
//       position: "absolute", bottom: "62px", left: "12px", background: "#fff", border: "1px solid #eee",
//       borderRadius: "10px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", padding: "6px", width: "160px", zIndex: 10,
//     },
//     profileMenuItem: { display: "flex", alignItems: "center", gap: "8px", padding: "9px 10px", fontSize: "13px", color: "#333", cursor: "pointer", borderRadius: "6px" },
//     main: { flex: 1, minWidth: 0 },
//     topRow: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 28px 0" },
//     pageTitle: { fontSize: "26px", fontWeight: "700", color: "#111" },
//     breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#999", padding: "20px 28px 0" },
//     breadcrumbLink: { cursor: "pointer", color: "#999" },
//     breadcrumbActive: { color: "#222", fontWeight: "600" },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
//     statCard: {
//       minWidth: "220px", background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "16px 18px",
//       display: "flex", alignItems: "center", justifyContent: "space-between",
//     },
//     statValue: { fontSize: "24px", fontWeight: "700", color: "#111" },
//     statLabel: { fontSize: "13px", color: "#888", marginTop: "2px" },
//     statIcon: (bg, color) => ({
//       width: "38px", height: "38px", borderRadius: "50%", background: bg, color,
//       display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//     }),
//     pageBody: { padding: "20px 28px 40px" },
//     sectionLabel: { fontSize: "18px", fontWeight: "700", color: "#111", marginBottom: "14px" },
//     courseGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
//     courseCard: (bg) => ({ background: bg, borderRadius: "12px", padding: "18px 20px", cursor: "pointer" }),
//     courseCardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2px" },
//     courseCardName: { fontSize: "17px", fontWeight: "700", color: "#1a1a1a" },
//     courseCardBatch: { fontSize: "12px", color: "#888", fontWeight: "600" },
//     courseCardMeta: { fontSize: "12px", color: "#777", marginBottom: "14px" },
//     courseProgressRow: { display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#555", marginBottom: "6px" },
//     progressTrack: { background: "rgba(0,0,0,0.08)", borderRadius: "99px", height: "7px", marginBottom: "14px", overflow: "hidden" },
//     progressFill: (pct) => ({ height: "100%", background: pct > 0 ? "#22c55e" : "transparent", borderRadius: "99px", width: `${pct}%` }),
//     courseCardInfoLine: { display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#555", marginBottom: "6px" },
//     scheduleCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "16px 18px", minWidth: "260px" },
//     scheduleTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     scheduleGrid: { display: "flex", gap: "8px", flexWrap: "wrap" },
//     scheduleDay: (active) => ({
//       width: "42px", height: "42px", borderRadius: "8px", background: active ? "#22c55e" : "#f2f2f2",
//       color: active ? "#fff" : "#555", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
//       fontSize: "11px", fontWeight: "600",
//     }),
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     table: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     th: { textAlign: "left", color: "#888", fontWeight: "500", padding: "10px", borderBottom: "1px solid #eee", whiteSpace: "nowrap" },
//     td: { padding: "12px 10px", borderBottom: "1px solid #f3f3f3", color: "#222", verticalAlign: "top" },
//     badge: (kind) => {
//       const map = {
//         enrolled: { bg: "#fff", color: "#2f3d7e", border: "1px solid #c7ccee" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         notmarked: { bg: "#fff", color: "#555", border: "1px solid #ddd" },
//         approved: { bg: "#e9fbef", color: "#1ca64c" },
//         notapproved: { bg: "#fdeaea", color: "#e0473e" },
//         late: { bg: "#e6f0ff", color: "#3b6fe0" },
//         failed: { bg: "#fdeaea", color: "#e0473e" },
//         passed: { bg: "#e9fbef", color: "#1ca64c" },
//         active: { bg: "#e9fbef", color: "#1ca64c" },
//         hackathon: { bg: "#f1ecfd", color: "#8b5cf6" },
//         notsubmitted: { bg: "#fff", color: "#999", border: "1px solid #eee" },
//       };
//       const s = map[kind] || map.notmarked;
//       return { background: s.bg, color: s.color, border: s.border || "none", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "700", display: "inline-block", whiteSpace: "nowrap" };
//     },
//     filterRow: { display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" },
//     searchInput: { border: "1px solid #ddd", borderRadius: "8px", padding: "9px 14px", fontSize: "13px", width: "220px" },
//     select: { border: "1px solid #ddd", borderRadius: "8px", padding: "9px 14px", fontSize: "13px", color: "#333", background: "#fff", cursor: "pointer" },
//     tabsRow: { display: "flex", gap: "22px", borderBottom: "1px solid #eee", marginBottom: "20px", flexWrap: "wrap" },
//     tabItem: (active) => ({
//       display: "flex", alignItems: "center", gap: "6px", padding: "10px 2px", fontSize: "14px",
//       fontWeight: active ? "700" : "500", color: active ? "#2f3d7e" : "#888",
//       borderBottom: active ? "2px solid #2f3d7e" : "2px solid transparent", cursor: "pointer",
//     }),
//     addBtn: { background: "#3b6fe0", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 18px", fontSize: "13px", fontWeight: "600", cursor: "pointer" },
//     outlineBtn: { background: "#fff", color: "#333", border: "1px solid #ddd", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
//     saveBtn: { background: "#2f3d7e", color: "#fff", border: "none", borderRadius: "8px", padding: "11px 24px", fontSize: "14px", fontWeight: "600", cursor: "pointer", marginTop: "14px" },
//     actionIcon: { cursor: "pointer", color: "#666", marginRight: "12px", display: "inline-flex" },
//     attRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 10px", borderBottom: "1px solid #f3f3f3" },
//     attBtnGroup: { display: "flex", gap: "8px" },
//     attBtn: (active, kind) => ({
//       border: `1.5px solid ${active ? (kind === "present" ? "#22c55e" : "#e0473e") : "#ddd"}`,
//       background: active ? (kind === "present" ? "#e9fbef" : "#fdeaea") : "#fff",
//       color: active ? (kind === "present" ? "#1ca64c" : "#e0473e") : "#555",
//       borderRadius: "8px", padding: "6px 14px", fontSize: "12px", fontWeight: "600", cursor: "pointer",
//     }),
//     twoCol: { display: "grid", gridTemplateColumns: "300px 1fr", gap: "18px", alignItems: "start" },
//     submissionListItem: (active) => ({
//       display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px",
//       border: `1px solid ${active ? "#2f3d7e" : "#eee"}`, borderRadius: "10px", marginBottom: "8px", cursor: "pointer",
//       background: active ? "#f5f6fd" : "#fff",
//     }),
//     submissionAvatar: { width: "30px", height: "30px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", flexShrink: 0 },
//     calendarGrid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", border: "1px solid #eee", borderRadius: "12px", overflow: "hidden" },
//     calHeaderCell: { padding: "10px", fontSize: "13px", fontWeight: "600", color: "#888", background: "#fafafa", textAlign: "center", borderBottom: "1px solid #eee" },
//     calCell: { minHeight: "80px", border: "1px solid #f3f3f3", padding: "6px", fontSize: "12px", color: "#333" },
//     calEventPill: (kind) => ({
//       background: kind === "little" ? "#e9fbef" : "#eaf5ee", color: kind === "little" ? "#1ca64c" : "#1ca64c",
//       borderRadius: "5px", padding: "2px 6px", fontSize: "9px", fontWeight: "700", marginTop: "3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
//     }),
//     calNav: { display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" },
//     calNavBtn: { width: "28px", height: "28px", borderRadius: "50%", border: "1px solid #ddd", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
//     profileBanner: { height: "140px", background: "linear-gradient(120deg,#4f5fd6,#2f3d7e)", borderRadius: "14px 14px 0 0", position: "relative" },
//     profileCardWrap: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "14px", overflow: "visible", marginBottom: "20px" },
//     profileAvatarBig: { width: "90px", height: "90px", borderRadius: "50%", border: "4px solid #fff", position: "absolute", left: "28px", bottom: "-40px", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", overflow: "hidden" },
//     profileInfoRow: { padding: "50px 28px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" },
//     profileName: { fontSize: "22px", fontWeight: "700", color: "#111" },
//     profileRoleTag: { display: "inline-block", background: "#f0f0f0", color: "#555", fontSize: "12px", fontWeight: "600", borderRadius: "6px", padding: "3px 10px", marginTop: "6px" },
//     profileBtnRow: { display: "flex", gap: "10px" },
//     profileBtnPrimary: { background: "#3b6fe0", color: "#fff", border: "none", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
//     profileBtnDark: { background: "#111", color: "#fff", border: "none", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
//     profileGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
//     infoCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px", marginBottom: "18px" },
//     infoCardTitle: { fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px" },
//     infoLine: { display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "16px" },
//     infoLineLabel: { fontSize: "12px", color: "#999" },
//     infoLineValue: { fontSize: "14px", color: "#222", fontWeight: "500" },
//     compareRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" },
//     compareTop: { fontSize: "11px", color: "#999", fontWeight: "700", letterSpacing: "0.5px" },
//     compareTitle: { fontSize: "17px", fontWeight: "700", color: "#111", marginTop: "2px" },
//     myProgressCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "18px 20px" },
//     moduleRow: {
//       display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff",
//       border: "1px solid #ebebeb", borderRadius: "10px", padding: "14px 16px", marginTop: "12px",
//     },
//     otherBatchCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "16px 18px", marginBottom: "12px" },
//     pagination: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "8px", marginTop: "16px", fontSize: "13px", color: "#666" },
//     pageBtn: (active) => ({
//       width: "28px", height: "28px", borderRadius: "6px", border: `1px solid ${active ? "#2f3d7e" : "#ddd"}`,
//       background: active ? "#eef0fb" : "#fff", color: active ? "#2f3d7e" : "#555", fontSize: "12px", cursor: "pointer",
//     }),
//   };

//   const ICONS = {
//     dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     attendance: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" /></>,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     students: <><circle cx="9" cy="8" r="3" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><circle cx="18" cy="9" r="2.3" /><path d="M15.5 14.2c2.7.2 5 2.1 5 5.8" /></>,
//     edit: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
//     quiz: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//     progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
//     check: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
//     clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//     home: <><path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" /></>,
//     chevronLeft: <path d="M15 19l-7-7 7-7" />,
//     chevronRight: <path d="M9 5l7 7-7 7" />,
//     chevronDown: <path d="M6 9l6 6 6-6" />,
//     eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
//     trash: <><path d="M3 6h18" /><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6" /></>,
//     search: <><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></>,
//     plus: <path d="M12 5v14M5 12h14" />,
//     download: <><path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 21h14" /></>,
//     user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" /></>,
//     logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
//     mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 6l10 7 10-7" /></>,
//     id: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2" /><path d="M13 10h6M13 14h4" /></>,
//     phone: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.4 2.1L8 9.9a16 16 0 006 6l1.4-1.4a2 2 0 012.1-.4c.9.3 1.8.5 2.7.6a2 2 0 011.8 2z" />,
//     compare: <><rect x="3" y="4" width="7" height="16" rx="1" /><rect x="14" y="4" width="7" height="16" rx="1" /></>,
//     key: <><circle cx="8" cy="15" r="4" /><path d="M10.5 12.5L20 3M17 6l3 3M14 9l2 2" /></>,
//     link: <><path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1" /><path d="M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1" /></>,
//   };

//   const Icon = ({ name, size = 17, strokeWidth = 2 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "dashboard", label: "Dashboard", icon: "dashboard" },
//     { key: "calendar", label: "Calendar", icon: "calendar" },
//     { key: "attendance", label: "Attendance", icon: "attendance" },
//   ];

//   const isTopActive = (key) => {
//     if (key === "dashboard") return view === "dashboard" || view === "course" || view === "student";
//     return view === key;
//   };

//   const goCourse = (course) => {
//     setSelectedCourse(course);
//     setCourseTab("students");
//     setView("course");
//   };
//   const goStudent = (student) => {
//     setSelectedStudent(student);
//     setStudentTab("attendance");
//     setView("student");
//   };

//   // ── Shell wrapper (sidebar + topbar) ──
//   const Shell = ({ children }) => (
//     <div style={S.shell}>
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.logoRow}>
//               <img src={titanLogo} alt="TITAN" style={S.logoImg} />
//               {!sidebarCollapsed && (
//                 <div style={S.collapseBtn} onClick={() => setSidebarCollapsed(true)}>
//                   <Icon name="chevronLeft" size={13} />
//                 </div>
//               )}
//               {sidebarCollapsed && (
//                 <div style={{ ...S.collapseBtn, marginLeft: "auto" }} onClick={() => setSidebarCollapsed(false)}>
//                   <Icon name="chevronRight" size={13} />
//                 </div>
//               )}
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div key={item.key} style={S.navItem(isTopActive(item.key))} onClick={() => setView(item.key)}>
//                 <Icon name={item.icon} />
//                 {!sidebarCollapsed && item.label}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={S.sidebarUser}>
//           {profileMenuOpen && (
//             <div style={S.profileMenu}>
//               <div style={S.profileMenuItem} onClick={() => { setView("profile"); setProfileMenuOpen(false); }}>
//                 <Icon name="user" size={15} /> Profile
//               </div>
//               <div style={S.profileMenuItem} onClick={onLogout}>
//                 <Icon name="logout" size={15} /> Log out
//               </div>
//             </div>
//           )}
//           <div style={S.sidebarUserRow} onClick={() => setProfileMenuOpen((v) => !v)}>
//             <div style={S.avatar} />
//             {!sidebarCollapsed && (
//               <div>
//                 <div style={{ fontSize: "13px", fontWeight: "600", color: "#222" }}>{trainer.name}</div>
//                 <div style={{ fontSize: "11px", color: "#999" }}>{trainer.role}</div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div style={S.main}>{children}</div>
//     </div>
//   );

//   // ── DASHBOARD ──
//   if (view === "dashboard") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.topRow}>
//             <div style={S.pageTitle}>Dashboard</div>
//           </div>
//           <div style={S.statsRow}>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.activeCourses}</div>
//                 <div style={S.statLabel}>Active Courses</div>
//               </div>
//               <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="book" size={18} /></div>
//             </div>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.enrolledStudents}</div>
//                 <div style={S.statLabel}>Enrolled Students</div>
//               </div>
//               <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="user" size={18} /></div>
//             </div>
//             <div style={S.statCard}>
//               <div>
//                 <div style={S.statValue}>{stats.totalAssignments}</div>
//                 <div style={S.statLabel}>Total Assignments</div>
//               </div>
//               <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><Icon name="edit" size={18} /></div>
//             </div>
//             <div style={S.scheduleCard}>
//               <div style={S.scheduleTitle}><Icon name="calendar" size={15} /> Teaching Schedule</div>
//               <div style={S.scheduleGrid}>
//                 {teachingSchedule.map((d, i) => (
//                   <div key={i} style={S.scheduleDay(d.active)}>
//                     <span>{d.day}</span>
//                     <span>{d.date}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div style={S.pageBody}>
//             <div style={S.sectionLabel}>Active Courses</div>
//             <div style={S.courseGrid}>
//               {courses.map((c) => (
//                 <div key={c.id} style={S.courseCard(c.color)} onClick={() => goCourse(c)}>
//                   <div style={S.courseCardTop}>
//                     <div style={S.courseCardName}>{c.name}</div>
//                     <div style={S.courseCardBatch}>Batch {c.batch}</div>
//                   </div>
//                   <div style={S.courseCardMeta}>{c.type} | {c.gender}</div>
//                   <div style={S.courseCardInfoLine}>{c.campus}</div>
//                   <div style={S.courseProgressRow}>
//                     <span>Progress</span>
//                     <span>{c.progress}% Completed</span>
//                   </div>
//                   <div style={S.progressTrack}><div style={S.progressFill(c.progress)} /></div>
//                   <div style={S.courseCardInfoLine}><Icon name="user" size={13} /> Enrolled : {c.enrolled} students</div>
//                   <div style={S.courseCardInfoLine}><Icon name="clock" size={13} /> Schedule: {c.schedule}</div>
//                   <div style={S.courseCardInfoLine}><Icon name="calendar" size={13} /> Started On: {c.started}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── CALENDAR ──
//   if (view === "calendar") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.topRow}>
//             <div style={S.pageTitle}>Calendar</div>
//           </div>
//           <div style={S.pageBody}>
//             <div style={S.calNav}>
//               <div style={S.calNavBtn} onClick={() => alert("Previous month")}><Icon name="chevronLeft" size={14} /></div>
//               <div style={{ fontSize: "16px", fontWeight: "700", color: "#111" }}>{calendarMonth}</div>
//               <div style={S.calNavBtn} onClick={() => alert("Next month")}><Icon name="chevronRight" size={14} /></div>
//             </div>
//             <div style={S.calendarGrid}>
//               {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
//                 <div key={d} style={S.calHeaderCell}>{d}</div>
//               ))}
//               {calendarWeeks.flat().map((day, i) => (
//                 <div key={i} style={S.calCell}>
//                   {day && (
//                     <>
//                       <div>{day}</div>
//                       {calendarEventDays[day] === "modern" && <div style={S.calEventPill("modern")}>MODERN WEB APP...</div>}
//                       {calendarEventDays[day] === "little" && (
//                         <>
//                           <div style={S.calEventPill("little")}>LITTLE GENIUSES: COD...</div>
//                           <div style={S.calEventPill("little")}>LITTLE GENIUSES: COD...</div>
//                         </>
//                       )}
//                     </>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── OVERALL ATTENDANCE (sidebar) ──
//   if (view === "attendance") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.topRow}>
//             <div style={S.pageTitle}>Attendance</div>
//             <div style={S.select}>
//               {courses[0].name.slice(0, 28)}... <Icon name="chevronDown" size={13} />
//             </div>
//           </div>
//           <div style={S.pageBody}>
//             <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "4px" }}>Overall Stats</div>
//             <div style={{ fontSize: "13px", color: "#999", marginBottom: "16px" }}>20 May 2026 — 20 Jun 2026</div>
//             <div style={{ display: "flex", gap: "18px", marginBottom: "24px", flexWrap: "wrap" }}>
//               <div style={S.statCard}>
//                 <div>
//                   <div style={S.statValue}>{overallAttendanceStats.total}</div>
//                   <div style={S.statLabel}>Total Classes</div>
//                 </div>
//                 <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="calendar" size={18} /></div>
//               </div>
//               <div style={S.statCard}>
//                 <div>
//                   <div style={S.statValue}>{overallAttendanceStats.timeServed}</div>
//                   <div style={S.statLabel}>Total Time Served</div>
//                 </div>
//                 <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="clock" size={18} /></div>
//               </div>
//               <div style={S.statCard}>
//                 <div>
//                   <div style={S.statValue}>{overallAttendanceStats.lateTime}</div>
//                   <div style={S.statLabel}>Total Late Time</div>
//                 </div>
//                 <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="clock" size={18} /></div>
//               </div>
//             </div>

//             <div style={S.wideCard}>
//               <div style={S.filterRow}>
//                 <div>
//                   <div style={{ fontSize: "15px", fontWeight: "700", color: "#111" }}>Attendance Records</div>
//                   <div style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>
//                     Course: {courses[0].name} - {courses[0].schedule}
//                   </div>
//                 </div>
//                 <div style={{ display: "flex", gap: "10px" }}>
//                   <div style={S.select}>May 20 <Icon name="calendar" size={13} /></div>
//                   <div style={S.select}>Jun 20 <Icon name="calendar" size={13} /></div>
//                 </div>
//               </div>
//               <div style={{ padding: "24px 0", color: "#999", fontSize: "13px" }}>No attendance records found.</div>
//               <div style={S.pagination}>
//                 <span>Showing 1-0 of 0 records</span>
//                 <span style={{ marginLeft: "16px" }}>Previous</span>
//                 <div style={S.pageBtn(true)}>1</div>
//                 <span>Next</span>
//               </div>
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── PROFILE ──
//   if (view === "profile") {
//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={{ padding: "24px 28px 40px" }}>
//             <div style={S.profileCardWrap}>
//               <div style={S.profileBanner}>
//                 <div style={S.profileAvatarBig} />
//               </div>
//               <div style={S.profileInfoRow}>
//                 <div>
//                   <div style={S.profileName}>{trainer.name}</div>
//                   <div style={S.profileRoleTag}>{trainer.role}</div>
//                 </div>
//                 <div style={S.profileBtnRow}>
//                   <button style={S.profileBtnPrimary} onClick={() => alert("Edit profile form goes here")}>
//                     <Icon name="user" size={14} /> Edit Profile
//                   </button>
//                   <button style={S.profileBtnDark} onClick={() => alert("Downloading card...")}>
//                     <Icon name="download" size={14} /> Download Card
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <div style={S.profileGrid}>
//               <div>
//                 <div style={S.infoCard}>
//                   <div style={S.infoCardTitle}>Personal Information</div>
//                   <div style={S.infoLine}>
//                     <Icon name="mail" size={16} />
//                     <div>
//                       <div style={S.infoLineLabel}>Email</div>
//                       <div style={S.infoLineValue}>{trainer.email}</div>
//                     </div>
//                   </div>
//                   <div style={S.infoLine}>
//                     <Icon name="id" size={16} />
//                     <div>
//                       <div style={S.infoLineLabel}>Employee ID</div>
//                       <div style={S.infoLineValue}>{trainer.employeeId}</div>
//                     </div>
//                   </div>
//                   <div style={S.infoLine}>
//                     <Icon name="clock" size={16} />
//                     <div>
//                       <div style={S.infoLineLabel}>Hourly Rate</div>
//                       <div style={S.infoLineValue}>{trainer.hourlyRate}</div>
//                     </div>
//                   </div>
//                   <div style={S.infoLine}>
//                     <Icon name="phone" size={16} />
//                     <div>
//                       <div style={S.infoLineLabel}>Phone</div>
//                       <div style={S.infoLineValue}>{trainer.phone}</div>
//                     </div>
//                   </div>
//                 </div>

//                 <div style={S.infoCard}>
//                   <div style={S.infoCardTitle}>Security</div>
//                   <button style={S.outlineBtn} onClick={() => alert("Update password form goes here")}>
//                     <Icon name="key" size={14} /> Update Password
//                   </button>
//                 </div>
//               </div>

//               <div>
//                 <div style={S.infoCard}>
//                   <div style={S.infoCardTitle}>Bio</div>
//                   <div style={{ fontSize: "13px", color: "#999", fontStyle: "italic" }}>No bio added yet.</div>
//                 </div>
//                 <div style={S.infoCard}>
//                   <div style={{ ...S.infoCardTitle, display: "flex", alignItems: "center", gap: "6px" }}>
//                     <Icon name="link" size={15} /> Social Links
//                   </div>
//                   <div style={{ fontSize: "13px", color: "#999", fontStyle: "italic" }}>No social links added yet.</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── COURSE DETAIL ──
//   if (view === "course" && selectedCourse) {
//     const courseTabs = [
//       { key: "students", label: "Students", icon: "students" },
//       { key: "attendance", label: "Attendance", icon: "attendance" },
//       { key: "assignments", label: "Assignments", icon: "edit" },
//       { key: "quizzes", label: "Quizzes", icon: "quiz" },
//       { key: "progress", label: "Course Progress", icon: "progress" },
//     ];

//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.breadcrumb}>
//             <span style={S.breadcrumbLink} onClick={() => setView("dashboard")}>
//               <Icon name="home" size={13} />
//             </span>
//             <span>›</span>
//             <span style={S.breadcrumbActive}>{selectedCourse.name}</span>
//           </div>
//           <div style={S.topRow}>
//             <div style={S.pageTitle}>{selectedCourse.name}</div>
//             {courseTab === "assignments" && (
//               <button style={S.addBtn} onClick={() => alert("New assignment form goes here")}>
//                 <Icon name="plus" size={14} /> New Assignment
//               </button>
//             )}
//             {courseTab === "students" && (
//               <div style={{ display: "flex", gap: "10px" }}>
//                 <div style={S.searchInput}><Icon name="search" size={13} /> Search students...</div>
//                 <div style={S.select}>All <Icon name="chevronDown" size={13} /></div>
//               </div>
//             )}
//           </div>

//           <div style={{ padding: "16px 28px 0" }}>
//             <div style={S.tabsRow}>
//               {courseTabs.map((t) => (
//                 <div key={t.key} style={S.tabItem(courseTab === t.key)} onClick={() => setCourseTab(t.key)}>
//                   <Icon name={t.icon} size={15} /> {t.label}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div style={S.pageBody}>
//             {courseTab === "students" && (
//               <div style={S.wideCard}>
//                 <table style={S.table}>
//                   <thead>
//                     <tr>
//                       <th style={S.th}>Name</th>
//                       <th style={S.th}>Roll Number</th>
//                       <th style={S.th}>Email</th>
//                       <th style={S.th}>Status</th>
//                       <th style={S.th}>Action</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {studentsList.map((s) => (
//                       <tr key={s.roll}>
//                         <td style={S.td}>
//                           <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                             <div style={S.submissionAvatar} />
//                             {s.name}
//                           </div>
//                         </td>
//                         <td style={S.td}>{s.roll}</td>
//                         <td style={S.td}>{s.email}</td>
//                         <td style={S.td}><span style={S.badge("enrolled")}>{s.status}</span></td>
//                         <td style={S.td}>
//                           <span style={S.actionIcon} onClick={() => goStudent(s)}><Icon name="eye" size={16} /></span>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//                 <div style={S.pagination}>
//                   <span>Showing 1-10 of 106 records</span>
//                   <span>Previous</span>
//                   <div style={S.pageBtn(true)}>1</div>
//                   <div style={S.pageBtn(false)}>2</div>
//                   <span>…</span>
//                   <div style={S.pageBtn(false)}>11</div>
//                   <span>Next</span>
//                 </div>
//               </div>
//             )}

//             {courseTab === "attendance" && (
//               <>
//                 <div style={{ marginBottom: "18px" }}>
//                   <div style={{ fontSize: "13px", fontWeight: "600", color: "#333", marginBottom: "8px" }}>Select a Date</div>
//                   <div style={{ ...S.select, width: "220px" }}>Wed Jun 17 2026</div>
//                 </div>
//                 <div style={{ display: "flex", gap: "18px", marginBottom: "18px", flexWrap: "wrap" }}>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{courseAttendanceStats.total}</div><div style={S.statLabel}>Total Students</div></div>
//                     <div style={S.statIcon("#f2f2f2", "#555")}><Icon name="calendar" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{courseAttendanceStats.present}</div><div style={S.statLabel}>Present</div></div>
//                     <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{courseAttendanceStats.leave}</div><div style={S.statLabel}>Leave</div></div>
//                     <div style={S.statIcon("#fff7e0", "#e0a500")}><Icon name="x" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{courseAttendanceStats.absent}</div><div style={S.statLabel}>Absent</div></div>
//                     <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//                   </div>
//                 </div>
//                 <div style={S.wideCard}>
//                   <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", textAlign: "center", marginBottom: "14px" }}>
//                     Attendance for Wed Jun 17 2026
//                   </div>
//                   <table style={S.table}>
//                     <thead>
//                       <tr>
//                         <th style={S.th}>Roll #</th>
//                         <th style={S.th}>Full Name</th>
//                         <th style={{ ...S.th, textAlign: "right" }}>Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {courseAttendanceList.map((s) => {
//                         const marked = getMarked(s.roll, s.status === "PRESENT" ? "present" : "unmarked");
//                         return (
//                           <tr key={s.roll}>
//                             <td style={S.td}>{s.roll}</td>
//                             <td style={S.td}>{s.name}</td>
//                             <td style={{ ...S.td, textAlign: "right" }}>
//                               <div style={{ display: "inline-flex", ...S.attBtnGroup }}>
//                                 <button style={S.attBtn(marked === "present", "present")} onClick={() => markAttendance(s.roll, "present")}>Present</button>
//                                 <button style={S.attBtn(marked === "absent", "absent")} onClick={() => markAttendance(s.roll, "absent")}>Absent</button>
//                               </div>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                   <button style={S.saveBtn} onClick={() => alert("Attendance saved successfully! ✓")}>Save Attendance</button>
//                 </div>
//               </>
//             )}

//             {courseTab === "assignments" && !selectedAssignment && (
//               <div style={S.wideCard}>
//                 <table style={S.table}>
//                   <thead>
//                     <tr>
//                       <th style={S.th}>Title</th>
//                       <th style={S.th}>Description</th>
//                       <th style={S.th}>Topics</th>
//                       <th style={S.th}>Due Date</th>
//                       <th style={S.th}>View</th>
//                       <th style={S.th}>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {courseAssignments.map((a, i) => (
//                       <tr key={i}>
//                         <td style={S.td}>
//                           <span style={{ color: a.tag ? "#8b5cf6" : "#222", fontWeight: a.tag ? "700" : "500" }}>{a.title}</span>
//                           {a.tag && <span style={{ ...S.badge("hackathon"), marginLeft: "8px" }}>{a.tag}</span>}
//                         </td>
//                         <td style={{ ...S.td, maxWidth: "260px" }}>{a.desc}</td>
//                         <td style={S.td}>{a.topics}</td>
//                         <td style={S.td}>{a.due}</td>
//                         <td style={S.td}>
//                           <span style={S.actionIcon} onClick={() => { setSelectedAssignment(a); setSelectedSubmission(submissionDetail); }}>
//                             <Icon name="eye" size={16} />
//                           </span>
//                         </td>
//                         <td style={S.td}>
//                           <span style={S.actionIcon}><Icon name="edit" size={15} /></span>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//                 <div style={S.pagination}>
//                   <span>Showing 1-8 of 16 records</span>
//                   <span>Previous</span>
//                   <div style={S.pageBtn(true)}>1</div>
//                   <div style={S.pageBtn(false)}>2</div>
//                   <span>Next</span>
//                 </div>
//               </div>
//             )}

//             {courseTab === "assignments" && selectedAssignment && (
//               <>
//                 <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px", cursor: "pointer", color: "#2f3d7e", fontSize: "13px", fontWeight: "600" }}
//                   onClick={() => { setSelectedAssignment(null); setSelectedSubmission(null); }}>
//                   <Icon name="chevronLeft" size={14} /> Back to Assignments
//                 </div>
//                 <div style={{ fontSize: "22px", fontWeight: "700", color: "#111", marginBottom: "2px" }}>Assignment Submissions</div>
//                 <div style={{ fontSize: "13px", color: "#888", marginBottom: "18px" }}>{selectedAssignment.title}.</div>
//                 <div style={{ display: "flex", gap: "18px", marginBottom: "18px", flexWrap: "wrap" }}>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>22</div><div style={S.statLabel}>Submissions</div></div>
//                     <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="edit" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>17</div><div style={S.statLabel}>Approved</div></div>
//                     <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>2</div><div style={S.statLabel}>Not Approved</div></div>
//                     <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//                   </div>
//                 </div>
//                 <div style={S.twoCol}>
//                   <div style={S.wideCard}>
//                     <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "12px" }}>Submissions</div>
//                     {submissionsList.map((s, i) => (
//                       <div key={i} style={S.submissionListItem(i === 0)}>
//                         <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                           <div style={S.submissionAvatar} />
//                           <span style={{ fontSize: "13px", fontWeight: "500" }}>{s.name}</span>
//                         </div>
//                         <span style={S.badge(s.status === "Approved" ? "approved" : s.status === "Not Approved" ? "notapproved" : "late")}>{s.status}</span>
//                       </div>
//                     ))}
//                   </div>
//                   <div style={S.wideCard}>
//                     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "18px" }}>
//                       <div>
//                         <div style={{ fontSize: "17px", fontWeight: "700" }}>{selectedSubmission.name}</div>
//                         <div style={{ fontSize: "13px", color: "#888" }}>{selectedSubmission.email}</div>
//                       </div>
//                       <div style={{ display: "flex", gap: "8px" }}>
//                         <span style={S.badge("notapproved")}>Not Approved</span>
//                         <button style={{ ...S.addBtn, padding: "6px 14px" }}>Feedback</button>
//                       </div>
//                     </div>
//                     <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "6px" }}>Submission</div>
//                     <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
//                       <span style={S.badge("approved")}>Approved</span>
//                       <span style={S.badge("notapproved")}>Not Approved</span>
//                     </div>
//                     <div style={{ fontSize: "12px", color: "#999", marginBottom: "4px" }}>Link</div>
//                     <a href={selectedSubmission.link} style={{ fontSize: "13px", color: "#3b6fe0", wordBreak: "break-all" }} target="_blank" rel="noreferrer">
//                       {selectedSubmission.link}
//                     </a>
//                     <div style={{ fontSize: "12px", color: "#999", margin: "16px 0 4px" }}>Description</div>
//                     <div style={{ background: "#f7f7f7", borderRadius: "8px", padding: "10px", fontSize: "13px" }}>{selectedSubmission.description}</div>
//                     <div style={{ fontSize: "12px", color: "#999", margin: "16px 0 4px" }}>Files</div>
//                     <div style={{ textAlign: "center", color: "#999", fontSize: "13px", padding: "24px 0" }}>No files found for this submission.</div>
//                   </div>
//                 </div>
//               </>
//             )}

//             {courseTab === "quizzes" && !selectedQuiz && (
//               <div style={S.wideCard}>
//                 <table style={S.table}>
//                   <thead>
//                     <tr>
//                       <th style={S.th}>Quiz</th>
//                       <th style={S.th}>Course(s)</th>
//                       <th style={S.th}>Date</th>
//                       <th style={S.th}>Expiry</th>
//                       <th style={S.th}>Status</th>
//                       <th style={S.th}>Action</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {courseQuizzes.map((q, i) => (
//                       <tr key={i}>
//                         <td style={S.td}>{q.title}</td>
//                         <td style={{ ...S.td, maxWidth: "280px" }}>{q.courses}</td>
//                         <td style={S.td}>{q.date}</td>
//                         <td style={S.td}>{q.expiry}</td>
//                         <td style={S.td}><span style={S.badge("active")}>{q.status}</span></td>
//                         <td style={S.td}>
//                           <span style={S.actionIcon}><Icon name="edit" size={15} /></span>
//                           <span style={S.actionIcon} onClick={() => setSelectedQuiz(q)}><Icon name="eye" size={16} /></span>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}

//             {courseTab === "quizzes" && selectedQuiz && (
//               <>
//                 <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px", cursor: "pointer", color: "#2f3d7e", fontSize: "13px", fontWeight: "600" }}
//                   onClick={() => setSelectedQuiz(null)}>
//                   <Icon name="chevronLeft" size={14} /> Back to Quizzes
//                 </div>
//                 <div style={{ fontSize: "22px", fontWeight: "700", color: "#111", marginBottom: "14px" }}>Quiz Results</div>
//                 <div style={S.wideCard}>
//                   <table style={S.table}>
//                     <thead>
//                       <tr>
//                         <th style={S.th}>Name</th>
//                         <th style={S.th}>Email</th>
//                         <th style={S.th}>Quiz Title</th>
//                         <th style={S.th}>Status</th>
//                         <th style={S.th}>Score</th>
//                         <th style={S.th}>Attempts</th>
//                         <th style={S.th}>Date</th>
//                         <th style={S.th}>Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {quizResults.map((r, i) => (
//                         <tr key={i}>
//                           <td style={S.td}>{r.name}</td>
//                           <td style={S.td}>{r.email}</td>
//                           <td style={S.td}>{selectedQuiz.title}</td>
//                           <td style={S.td}><span style={S.badge("failed")}>{r.status}</span></td>
//                           <td style={S.td}>{r.score} / {r.total}</td>
//                           <td style={S.td}>{r.attempts}</td>
//                           <td style={S.td}>{r.date}</td>
//                           <td style={S.td}><span style={S.actionIcon}><Icon name="trash" size={15} /></span></td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                   <div style={S.pagination}>
//                     <span>Showing 1-10 of 10 records</span>
//                     <span>Previous</span>
//                     <div style={S.pageBtn(true)}>1</div>
//                     <div style={S.pageBtn(false)}>2</div>
//                     <div style={S.pageBtn(false)}>3</div>
//                     <div style={S.pageBtn(false)}>4</div>
//                     <span>Next</span>
//                   </div>
//                 </div>
//               </>
//             )}

//             {courseTab === "progress" && (
//               <>
//                 <div style={S.compareRow}>
//                   <div>
//                     <div style={S.compareTop}>COMPARE PROGRESS</div>
//                     <div style={S.compareTitle}>Course Progress Overview</div>
//                   </div>
//                   <button style={S.outlineBtn} onClick={() => setCompareProgress((v) => !v)}>
//                     <Icon name="compare" size={14} /> {compareProgress ? "Only My Progress" : "Show Comparison"}
//                   </button>
//                 </div>
//                 <div style={{ display: "grid", gridTemplateColumns: compareProgress ? "1fr 1fr" : "1fr", gap: "18px" }}>
//                   <div style={S.myProgressCard}>
//                     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
//                       <div>
//                         <div style={{ fontSize: "11px", color: "#999", fontWeight: "700" }}>MY PROGRESS</div>
//                         <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginTop: "2px" }}>Sir Yasir Ali (SUK) - Saylani TITAN Sukkur Campus <span style={{ fontSize: "11px", background: "#f0f0f0", padding: "2px 8px", borderRadius: "6px", fontWeight: "600" }}>Batch 1</span></div>
//                         <div style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>Mon 02:00 PM - 04:00 PM | Wed 02:00 PM - 04:00 PM | Fri 02:00 PM - 04:00 PM</div>
//                       </div>
//                       <span style={{ ...S.badge("enrolled"), background: "#eef0fb" }}>Topics: 65/81</span>
//                     </div>
//                     <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#555", margin: "16px 0 6px" }}>
//                       <span>Overall progress</span>
//                       <span style={{ color: "#2f3d7e", fontWeight: "700" }}>80%</span>
//                     </div>
//                     <div style={S.progressTrack}><div style={{ ...S.progressFill(80), background: "#3b4ec7" }} /></div>

//                     {progressModules.map((m, i) => (
//                       <div key={i} style={S.moduleRow}>
//                         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//                           <div style={{
//                             width: "26px", height: "26px", borderRadius: "50%",
//                             background: m.complete ? "#e9fbef" : "#fff7e0", color: m.complete ? "#1ca64c" : "#e0a500",
//                             display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//                           }}>
//                             <Icon name={m.complete ? "check" : "clock"} size={14} />
//                           </div>
//                           <div>
//                             <div style={{ fontSize: "14px", fontWeight: "700", color: "#111" }}>{m.name}</div>
//                             <div style={{ fontSize: "12px", color: "#888" }}>Topics: {m.done}/{m.total}</div>
//                           </div>
//                         </div>
//                         <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                           <span style={{ fontSize: "12px", fontWeight: "700", color: "#3b4ec7", border: "2px solid #3b4ec7", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}>{m.pct}%</span>
//                           <Icon name="chevronDown" size={14} />
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {compareProgress && (
//                     <div>
//                       <div style={{ fontSize: "11px", color: "#999", fontWeight: "700", marginBottom: "10px" }}>OTHER SLOTS OF BATCH 1</div>
//                       {otherBatches.map((b, i) => (
//                         <div key={i} style={S.otherBatchCard}>
//                           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
//                             <div>
//                               <div style={{ fontSize: "13px", fontWeight: "700", color: "#111" }}>{b.name}</div>
//                               <div style={{ fontSize: "11px", color: "#999", marginTop: "2px" }}>{b.time}</div>
//                             </div>
//                             <span style={{ ...S.badge("enrolled"), background: "#eef0fb" }}>{b.pct}%</span>
//                           </div>
//                           <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#888", margin: "10px 0 4px" }}>
//                             <span>Covered topics</span>
//                             <span>{b.covered}/{b.total}</span>
//                           </div>
//                           <div style={S.progressTrack}><div style={{ ...S.progressFill((b.covered / b.total) * 100), background: "#3b4ec7" }} /></div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </>
//             )}
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   // ── STUDENT DETAIL ──
//   if (view === "student" && selectedStudent) {
//     const studentTabs = [
//       { key: "attendance", label: "Attendance", icon: "attendance" },
//       { key: "assignments", label: "Assignments", icon: "book" },
//       { key: "quizzes", label: "Quizzes", icon: "quiz" },
//     ];

//     return (
//       <div style={S.page}>
//         <Shell>
//           <div style={S.breadcrumb}>
//             <span style={S.breadcrumbLink} onClick={() => setView("dashboard")}><Icon name="home" size={13} /></span>
//             <span>›</span>
//             <span style={S.breadcrumbLink} onClick={() => setView("course")}>{selectedCourse?.name}</span>
//             <span>›</span>
//             <span style={S.breadcrumbActive}>{selectedStudent.name}</span>
//           </div>

//           <div style={{ padding: "16px 28px 0" }}>
//             <div style={S.tabsRow}>
//               {studentTabs.map((t) => (
//                 <div key={t.key} style={S.tabItem(studentTab === t.key)} onClick={() => setStudentTab(t.key)}>
//                   <Icon name={t.icon} size={15} /> {t.label}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div style={S.pageBody}>
//             {studentTab === "attendance" && (
//               <>
//                 <div style={{ display: "flex", gap: "18px", marginBottom: "18px", flexWrap: "wrap" }}>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.attendance.total}</div><div style={S.statLabel}>Total Classes</div></div>
//                     <div style={S.statIcon("#f2f2f2", "#555")}><Icon name="calendar" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.attendance.present}</div><div style={S.statLabel}>Present</div></div>
//                     <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.attendance.leave}</div><div style={S.statLabel}>Leave</div></div>
//                     <div style={S.statIcon("#fff7e0", "#e0a500")}><Icon name="x" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.attendance.absent}</div><div style={S.statLabel}>Absent</div></div>
//                     <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//                   </div>
//                 </div>
//                 <div style={S.wideCard}>
//                   <div style={{ fontSize: "15px", fontWeight: "700", marginBottom: "4px" }}>Attendance Overview</div>
//                   <div style={{ fontSize: "13px", color: studentDetailData.attendance.good ? "#1ca64c" : "#e0473e", marginBottom: "12px" }}>
//                     {studentDetailData.attendance.good ? "Your attendance is good. Keep it up!" : "Attendance is below 75%. Please improve."}
//                   </div>
//                   <div style={S.progressTrack}><div style={{ ...S.progressFill(studentDetailData.attendance.pct), background: studentDetailData.attendance.good ? "#22c55e" : "#e0473e" }} /></div>

//                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "20px 0 10px" }}>
//                     <div style={{ fontSize: "15px", fontWeight: "700" }}>Attendance: Jun 2026</div>
//                     <div style={S.select}>Jun 2026 <Icon name="chevronDown" size={13} /></div>
//                   </div>
//                   <table style={S.table}>
//                     <thead>
//                       <tr><th style={S.th}>Date</th><th style={{ ...S.th, textAlign: "right" }}>Status</th></tr>
//                     </thead>
//                     <tbody>
//                       {studentDetailData.records.map((r, i) => (
//                         <tr key={i}>
//                           <td style={S.td}>{r.date}</td>
//                           <td style={{ ...S.td, textAlign: "right" }}><span style={S.badge("present")}>{r.status}</span></td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </>
//             )}

//             {studentTab === "assignments" && (
//               <>
//                 <div style={{ display: "flex", gap: "18px", marginBottom: "18px", flexWrap: "wrap" }}>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.assignmentStats.total}</div><div style={S.statLabel}>Total Assignments</div></div>
//                     <div style={S.statIcon("#f2f2f2", "#555")}><Icon name="book" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.assignmentStats.submitted}</div><div style={S.statLabel}>Submitted</div></div>
//                     <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.assignmentStats.approved}</div><div style={S.statLabel}>Approved</div></div>
//                     <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
//                   </div>
//                   <div style={S.statCard}>
//                     <div><div style={S.statValue}>{studentDetailData.assignmentStats.notApproved}</div><div style={S.statLabel}>Not Approved</div></div>
//                     <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//                   </div>
//                 </div>
//                 <div style={S.wideCard}>
//                   <div style={{ fontSize: "15px", fontWeight: "700", marginBottom: "14px" }}>Assignments</div>
//                   <table style={S.table}>
//                     <thead>
//                       <tr>
//                         <th style={S.th}>#</th><th style={S.th}>Title</th><th style={S.th}>Due Date</th>
//                         <th style={S.th}>Submission</th><th style={S.th}>Feedback</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {studentDetailData.assignments.map((a, i) => (
//                         <tr key={i}>
//                           <td style={S.td}>{i + 1}</td>
//                           <td style={S.td}>
//                             {a.title}{a.hackathon && <span style={{ ...S.badge("hackathon"), marginLeft: "8px" }}>Hackathon</span>}
//                           </td>
//                           <td style={S.td}>{a.due}</td>
//                           <td style={S.td}><span style={S.badge(a.status === "Approved" ? "approved" : "notsubmitted")}>{a.status}</span></td>
//                           <td style={S.td}>{a.feedback}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </>
//             )}

//             {studentTab === "quizzes" && (
//               <div style={S.wideCard}>
//                 <div style={{ fontSize: "15px", fontWeight: "700", marginBottom: "14px" }}>Quiz Results</div>
//                 <table style={S.table}>
//                   <thead>
//                     <tr>
//                       <th style={S.th}>#</th><th style={S.th}>Quiz Title</th><th style={S.th}>Score</th>
//                       <th style={S.th}>Total Questions</th><th style={S.th}>Percentage</th>
//                       <th style={S.th}>Attempts</th><th style={S.th}>Status</th><th style={S.th}>Date</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {studentDetailData.quizzes.map((q, i) => (
//                       <tr key={i}>
//                         <td style={S.td}>{i + 1}</td>
//                         <td style={S.td}>{q.title}</td>
//                         <td style={S.td}>{q.score}</td>
//                         <td style={S.td}>{q.total}</td>
//                         <td style={{ ...S.td, color: "#1ca64c", fontWeight: "700" }}>{q.pct}%</td>
//                         <td style={S.td}>{q.attempts}</td>
//                         <td style={S.td}><span style={S.badge("passed")}>{q.status}</span></td>
//                         <td style={S.td}>{q.date}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         </Shell>
//       </div>
//     );
//   }

//   return null;
// }




// import { useState, useMemo } from "react";
// import titanLogo from "../assets/titan.png";

// export default function AdminDashboard({ role = "super", onLogout }) {
//   // "dashboard" | "students" | "attendance" | "administration" | "trainers" | "updation" | "profile"
//   const [view, setView] = useState("dashboard");
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   const [campusSort, setCampusSort] = useState("desc");
//   const [campusPage, setCampusPage] = useState(1);
//   const [courseSort, setCourseSort] = useState("desc");
//   const [coursePage, setCoursePage] = useState(1);
//   const PAGE_SIZE = 5;

//   // ── Static / mock data ──
//   const admin = {
//     name: role === "super" ? "Super Admin" : "Campus Admin",
//     role: role === "super" ? "Super Admin" : "Sub Admin (Campus Staff)",
//     email: role === "super" ? "admin@saylani.org" : "campus.admin@saylani.org",
//     campus: role === "sub" ? "Saylani TITAN Sukkur Campus" : null,
//   };

//   const allCampusData = [
//     { campus: "Saylani TITAN Sukkur Campus", city: "Sukkur", students: 412 },
//     { campus: "SMIT Ghotki Campus", city: "Ghotki", students: 287 },
//     { campus: "SMIT Karachi Campus", city: "Karachi", students: 964 },
//     { campus: "SMIT Lahore Campus", city: "Lahore", students: 731 },
//     { campus: "SMIT Hyderabad Campus", city: "Hyderabad", students: 198 },
//     { campus: "SMIT Multan Campus", city: "Multan", students: 156 },
//     { campus: "SMIT Islamabad Campus", city: "Islamabad", students: 344 },
//   ];

//   const allCourseData = [
//     { course: "Modern Web Application Development", students: 812 },
//     { course: "Little Geniuses: Coding, Design & AI Fun Lab", students: 210 },
//     { course: "Graphic Designing", students: 388 },
//     { course: "Cyber Security", students: 276 },
//     { course: "Amazon Virtual Assistant", students: 190 },
//     { course: "App Development", students: 249 },
//     { course: "Digital Marketing", students: 305 },
//   ];

//   // Sub admin only sees their own campus' numbers
//   const campusData = role === "sub"
//     ? allCampusData.filter((c) => c.campus === admin.campus)
//     : allCampusData;

//   const summary = useMemo(() => {
//     const totalStudents = campusData.reduce((s, c) => s + c.students, 0);
//     return {
//       totalStudents,
//       enrolledStudents: Math.round(totalStudents * 0.92),
//       courses: role === "sub" ? 6 : allCourseData.length,
//       cities: role === "sub" ? 1 : new Set(allCampusData.map((c) => c.city)).size,
//       campuses: campusData.length,
//       trainers: role === "sub" ? 9 : 47,
//       activeSlots: role === "sub" ? 14 : 96,
//       openSlots: role === "sub" ? 3 : 22,
//     };
//   }, [campusData, role]);

//   const sortedCampus = [...campusData].sort((a, b) =>
//     campusSort === "desc" ? b.students - a.students : a.students - b.students
//   );
//   const sortedCourse = [...allCourseData].sort((a, b) =>
//     courseSort === "desc" ? b.students - a.students : a.students - b.students
//   );

//   const paginate = (arr, page) => arr.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
//   const campusPageData = paginate(sortedCampus, campusPage);
//   const coursePageData = paginate(sortedCourse, coursePage);
//   const campusMaxPage = Math.max(1, Math.ceil(sortedCampus.length / PAGE_SIZE));
//   const courseMaxPage = Math.max(1, Math.ceil(sortedCourse.length / PAGE_SIZE));

//   const maxCampusVal = Math.max(...allCampusData.map((c) => c.students));
//   const maxCourseVal = Math.max(...allCourseData.map((c) => c.students));

//   // ══════════════════════════════════════════════════════════════
//   // ── STUDENTS module ──
//   // ══════════════════════════════════════════════════════════════
//   const [studentsData, setStudentsData] = useState([
//     { roll: 477692, name: "Abdul Rafay", father: "Abdul Sattar", cnic: "45102-1234567-1", contact: "0300-1234567", email: "rafaygameti0345@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
//     { roll: 477526, name: "Abdul Jabbar", father: "Ghulam Rasool", cnic: "45102-2234567-3", contact: "0301-2234567", email: "abjabbargopang@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
//     { roll: 475436, name: "Abdul Salam Shaikh", father: "Noor Ahmed", cnic: "45102-3234567-5", contact: "0302-3234567", email: "abdulsalam06699@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
//     { roll: 470278, name: "Abdullah Khan", father: "Aslam Khan", cnic: "45102-4234567-7", contact: "0303-4234567", email: "ak1636802@gmail.com", campus: "SMIT Karachi Campus", course: "Cyber Security", batch: 4, status: "Pending" },
//     { roll: 467789, name: "Abdullah Indhar", father: "Rasool Bux", cnic: "45102-5234567-9", contact: "0304-5234567", email: "indharabdullah30@gmail.com", campus: "SMIT Lahore Campus", course: "Digital Marketing", batch: 2, status: "Enrolled" },
//     { roll: 472623, name: "Ajmal Dharejo", father: "Haji Dharejo", cnic: "45102-6234567-1", contact: "0305-6234567", email: "dharejoajmal7@gmail.com", campus: "SMIT Ghotki Campus", course: "App Development", batch: 2, status: "Dropped" },
//     { roll: 468526, name: "Alyan Mehmood Shah Syed", father: "Mehmood Shah", cnic: "45102-7234567-3", contact: "0306-7234567", email: "alyaly3036@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
//     { roll: 472345, name: "Ashraf Ali", father: "Muhammad Ali", cnic: "45102-8234567-5", contact: "0307-8234567", email: "hamad1947@gmail.com", campus: "SMIT Hyderabad Campus", course: "Graphic Designing", batch: 3, status: "Enrolled" },
//     { roll: 525033, name: "Ayan Arain", father: "Sarfraz Arain", cnic: "45102-9234567-7", contact: "0308-9234567", email: "msayanarain846@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
//     { roll: 468384, name: "Faizan Khan", father: "Sikandar Khan", cnic: "45102-1334567-9", contact: "0309-1334567", email: "faizanlala712@gmail.com", campus: "SMIT Multan Campus", course: "Amazon Virtual Assistant", batch: 1, status: "Pending" },
//     { roll: 469120, name: "Hameed Ud Din", father: "Wali Muhammad", cnic: "45102-2334567-1", contact: "0310-2334567", email: "hameeduddinbuttsuk@gmail.com", campus: "SMIT Islamabad Campus", course: "Digital Marketing", batch: 2, status: "Enrolled" },
//     { roll: 469231, name: "Shoaib Ahmed", father: "Nazeer Ahmed", cnic: "45102-3334567-3", contact: "0311-3334567", email: "shoaibahmedlaghari134@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
//     { roll: 469342, name: "Syed Hasnain Zaidi", father: "Syed Iqbal Zaidi", cnic: "45102-4334567-5", contact: "0312-4334567", email: "drzaidi156@gmail.com", campus: "SMIT Karachi Campus", course: "Cyber Security", batch: 4, status: "Dropped" },
//     { roll: 469453, name: "Muhammad Badal", father: "Ghulam Nabi", cnic: "45102-5334567-7", contact: "0313-5334567", email: "my4089082@gmail.com", campus: "SMIT Lahore Campus", course: "App Development", batch: 2, status: "Enrolled" },
//   ]);
//   const [studentView, setStudentView] = useState("list"); // "list" | "add" | "detail"
//   const [selectedAdminStudent, setSelectedAdminStudent] = useState(null);
//   const [studentSearch, setStudentSearch] = useState("");
//   const [studentCampusFilter, setStudentCampusFilter] = useState(role === "sub" ? admin.campus : "All");
//   const [studentCourseFilter, setStudentCourseFilter] = useState("All");
//   const [studentStatusFilter, setStudentStatusFilter] = useState("All");
//   const [studentPage, setStudentPage] = useState(1);
//   const STUDENT_PAGE_SIZE = 6;
//   const [newStudent, setNewStudent] = useState({
//     name: "", father: "", cnic: "", dob: "", gender: "Male", contact: "", email: "",
//     campus: role === "sub" ? admin.campus : allCampusData[0].campus,
//     course: allCourseData[0].course, batch: 1,
//   });

//   const studentCampusOptions = role === "sub" ? [admin.campus] : allCampusData.map((c) => c.campus);

//   const filteredStudents = studentsData.filter((s) => {
//     if (role === "sub" && s.campus !== admin.campus) return false;
//     if (studentCampusFilter !== "All" && s.campus !== studentCampusFilter) return false;
//     if (studentCourseFilter !== "All" && s.course !== studentCourseFilter) return false;
//     if (studentStatusFilter !== "All" && s.status !== studentStatusFilter) return false;
//     if (studentSearch.trim()) {
//       const q = studentSearch.toLowerCase();
//       if (!s.name.toLowerCase().includes(q) && !String(s.roll).includes(q) && !s.cnic.includes(q)) return false;
//     }
//     return true;
//   });
//   const studentMaxPage = Math.max(1, Math.ceil(filteredStudents.length / STUDENT_PAGE_SIZE));
//   const studentPageData = filteredStudents.slice((studentPage - 1) * STUDENT_PAGE_SIZE, studentPage * STUDENT_PAGE_SIZE);

//   const formatCNIC = (val) => {
//     let v = val.replace(/\D/g, "");
//     if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
//     else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
//     return v;
//   };

//   const handleAddStudent = () => {
//     if (!newStudent.name.trim() || !newStudent.cnic.trim() || !newStudent.contact.trim()) {
//       alert("Kindly fill Name, CNIC and Contact fields.");
//       return;
//     }
//     const roll = 500000 + studentsData.length + 1;
//     setStudentsData((prev) => [{ ...newStudent, roll, status: "Pending" }, ...prev]);
//     setNewStudent({
//       name: "", father: "", cnic: "", dob: "", gender: "Male", contact: "", email: "",
//       campus: role === "sub" ? admin.campus : allCampusData[0].campus,
//       course: allCourseData[0].course, batch: 1,
//     });
//     setStudentView("list");
//     alert("Student added successfully! ✓");
//   };

//   const removeStudent = (roll) => {
//     if (confirm("Remove this student record?")) {
//       setStudentsData((prev) => prev.filter((s) => s.roll !== roll));
//     }
//   };

//   // ══════════════════════════════════════════════════════════════
//   // ── ATTENDANCE module ──
//   // ══════════════════════════════════════════════════════════════
//   const [attCampus, setAttCampus] = useState(role === "sub" ? admin.campus : "All");
//   const [attCourse, setAttCourse] = useState("All");
//   const [attDate, setAttDate] = useState("2026-07-29");
//   const [attEdits, setAttEdits] = useState({});

//   const attendanceStudents = studentsData.filter((s) => {
//     if (role === "sub" && s.campus !== admin.campus) return false;
//     if (attCampus !== "All" && s.campus !== attCampus) return false;
//     if (attCourse !== "All" && s.course !== attCourse) return false;
//     return s.status === "Enrolled";
//   });
//   const getAttMark = (roll) => attEdits[roll] ?? "unmarked";
//   const markAtt = (roll, val) => setAttEdits((p) => ({ ...p, [roll]: val }));
//   const attPresentCount = attendanceStudents.filter((s) => getAttMark(s.roll) === "present").length;
//   const attAbsentCount = attendanceStudents.filter((s) => getAttMark(s.roll) === "absent").length;
//   const attLeaveCount = attendanceStudents.filter((s) => getAttMark(s.roll) === "leave").length;

//   // ══════════════════════════════════════════════════════════════
//   // ── ADMINISTRATION (Slots) module ──
//   // ══════════════════════════════════════════════════════════════
//   const [slotsData, setSlotsData] = useState([
//     { id: 1, course: "Modern Web Application Development", campus: "Saylani TITAN Sukkur Campus", batch: 1, gender: "Male", schedule: "Mon/Wed/Fri 02:00 PM - 04:00 PM", capacity: 45, enrolled: 42, status: "Closed" },
//     { id: 2, course: "Modern Web Application Development", campus: "SMIT Ghotki Campus", batch: 3, gender: "Female", schedule: "Sat/Sun 08:00 AM - 10:00 AM", capacity: 30, enrolled: 30, status: "Closed" },
//     { id: 3, course: "Little Geniuses: Coding, Design & AI Fun Lab", campus: "SMIT Ghotki Campus", batch: 1, gender: "Male", schedule: "Sat/Sun 04:00 PM - 06:00 PM", capacity: 15, enrolled: 4, status: "Open" },
//     { id: 4, course: "Cyber Security", campus: "SMIT Karachi Campus", batch: 4, gender: "Male", schedule: "Tue/Thu 10:00 AM - 12:00 PM", capacity: 35, enrolled: 18, status: "Open" },
//     { id: 5, course: "Digital Marketing", campus: "SMIT Lahore Campus", batch: 2, gender: "Female", schedule: "Mon/Wed 12:00 PM - 02:00 PM", capacity: 25, enrolled: 25, status: "Closed" },
//     { id: 6, course: "Graphic Designing", campus: "SMIT Hyderabad Campus", batch: 3, gender: "Female", schedule: "Sat/Sun 10:00 AM - 12:00 PM", capacity: 20, enrolled: 6, status: "Open" },
//     { id: 7, course: "Amazon Virtual Assistant", campus: "SMIT Multan Campus", batch: 1, gender: "Male", schedule: "Mon/Wed/Fri 04:00 PM - 06:00 PM", capacity: 25, enrolled: 9, status: "Open" },
//     { id: 8, course: "App Development", campus: "SMIT Islamabad Campus", batch: 2, gender: "Male", schedule: "Tue/Thu 02:00 PM - 04:00 PM", capacity: 30, enrolled: 30, status: "Closed" },
//   ]);
//   const [slotCampusFilter, setSlotCampusFilter] = useState(role === "sub" ? admin.campus : "All");
//   const [slotStatusFilter, setSlotStatusFilter] = useState("All");
//   const [showAddSlot, setShowAddSlot] = useState(false);
//   const [newSlot, setNewSlot] = useState({
//     course: allCourseData[0].course, campus: role === "sub" ? admin.campus : allCampusData[0].campus,
//     batch: 1, gender: "Male", schedule: "", capacity: 30,
//   });

//   const filteredSlots = slotsData.filter((s) => {
//     if (role === "sub" && s.campus !== admin.campus) return false;
//     if (slotCampusFilter !== "All" && s.campus !== slotCampusFilter) return false;
//     if (slotStatusFilter !== "All" && s.status !== slotStatusFilter) return false;
//     return true;
//   });

//   const toggleSlotStatus = (id) => {
//     setSlotsData((prev) => prev.map((s) => s.id === id ? { ...s, status: s.status === "Open" ? "Closed" : "Open" } : s));
//   };

//   const handleAddSlot = () => {
//     if (!newSlot.schedule.trim()) { alert("Kindly enter the schedule."); return; }
//     setSlotsData((prev) => [{ ...newSlot, id: prev.length + 1, enrolled: 0, status: "Open" }, ...prev]);
//     setNewSlot({ course: allCourseData[0].course, campus: role === "sub" ? admin.campus : allCampusData[0].campus, batch: 1, gender: "Male", schedule: "", capacity: 30 });
//     setShowAddSlot(false);
//     alert("New slot created! ✓");
//   };

//   // ══════════════════════════════════════════════════════════════
//   // ── TRAINERS module ──
//   // ══════════════════════════════════════════════════════════════
//   const [trainersData, setTrainersData] = useState([
//     { id: 1, name: "Sir Yasir Ali", email: "yasirlashari131@gmail.com", phone: "0303-3742231", campus: "Saylani TITAN Sukkur Campus", courses: "Modern Web Application Development", rate: "Rs 2500/hr", status: "Active" },
//     { id: 2, name: "Sir Sammar Abbas", email: "sammar.abbas@saylani.org", phone: "0300-1112233", campus: "Saylani TITAN Sukkur Campus", courses: "Modern Web Application Development", rate: "Rs 2300/hr", status: "Active" },
//     { id: 3, name: "Sir Rajesh Kumar", email: "rajesh.kumar@saylani.org", phone: "0301-2223344", campus: "Saylani TITAN Sukkur Campus", courses: "Modern Web Application Development", rate: "Rs 2300/hr", status: "Active" },
//     { id: 4, name: "Miss Sana Malik", email: "sana.malik@saylani.org", phone: "0302-3334455", campus: "SMIT Ghotki Campus", courses: "Little Geniuses Fun Lab", rate: "Rs 1800/hr", status: "Active" },
//     { id: 5, name: "Sir Bilal Ahmed", email: "bilal.ahmed@saylani.org", phone: "0303-4445566", campus: "SMIT Karachi Campus", courses: "Cyber Security", rate: "Rs 3000/hr", status: "Active" },
//     { id: 6, name: "Miss Ayesha Noor", email: "ayesha.noor@saylani.org", phone: "0304-5556677", campus: "SMIT Lahore Campus", courses: "Digital Marketing", rate: "Rs 2200/hr", status: "Inactive" },
//     { id: 7, name: "Sir Kamran Iqbal", email: "kamran.iqbal@saylani.org", phone: "0305-6667788", campus: "SMIT Hyderabad Campus", courses: "Graphic Designing", rate: "Rs 2000/hr", status: "Active" },
//     { id: 8, name: "Sir Waqas Sheikh", email: "waqas.sheikh@saylani.org", phone: "0306-7778899", campus: "SMIT Multan Campus", courses: "Amazon Virtual Assistant", rate: "Rs 1900/hr", status: "Active" },
//   ]);
//   const [trainerView, setTrainerView] = useState("list"); // "list" | "add"
//   const [trainerSearch, setTrainerSearch] = useState("");
//   const [trainerCampusFilter, setTrainerCampusFilter] = useState(role === "sub" ? admin.campus : "All");
//   const [newTrainer, setNewTrainer] = useState({
//     name: "", email: "", phone: "", campus: role === "sub" ? admin.campus : allCampusData[0].campus,
//     courses: allCourseData[0].course, rate: "",
//   });

//   const filteredTrainers = trainersData.filter((t) => {
//     if (role === "sub" && t.campus !== admin.campus) return false;
//     if (trainerCampusFilter !== "All" && t.campus !== trainerCampusFilter) return false;
//     if (trainerSearch.trim() && !t.name.toLowerCase().includes(trainerSearch.toLowerCase())) return false;
//     return true;
//   });

//   const handleAddTrainer = () => {
//     if (!newTrainer.name.trim() || !newTrainer.email.trim()) { alert("Kindly fill Name and Email."); return; }
//     setTrainersData((prev) => [{ ...newTrainer, id: prev.length + 1, status: "Active" }, ...prev]);
//     setNewTrainer({ name: "", email: "", phone: "", campus: role === "sub" ? admin.campus : allCampusData[0].campus, courses: allCourseData[0].course, rate: "" });
//     setTrainerView("list");
//     alert("Trainer added successfully! ✓");
//   };

//   const toggleTrainerStatus = (id) => {
//     setTrainersData((prev) => prev.map((t) => t.id === id ? { ...t, status: t.status === "Active" ? "Inactive" : "Active" } : t));
//   };

//   // ══════════════════════════════════════════════════════════════
//   // ── UPDATION module (pending record-change requests) ──
//   // ══════════════════════════════════════════════════════════════
//   const [updationData, setUpdationData] = useState([
//     { id: 1, roll: 469955, name: "Abdul Rafay", field: "Contact Number", oldValue: "0300-1112233", newValue: "0300-1234567", date: "Jul 25, 2026", status: "Pending" },
//     { id: 2, roll: 467789, name: "Abdullah Indhar", field: "Email Address", oldValue: "abdullah.old@gmail.com", newValue: "indharabdullah30@gmail.com", date: "Jul 24, 2026", status: "Pending" },
//     { id: 3, roll: 468526, name: "Alyan Mehmood Shah Syed", field: "Home Address", oldValue: "Old City, Sukkur", newValue: "New Housing Society, Sukkur", date: "Jul 22, 2026", status: "Approved" },
//     { id: 4, roll: 472623, name: "Ajmal Dharejo", field: "Campus Transfer", oldValue: "SMIT Ghotki Campus", newValue: "Saylani TITAN Sukkur Campus", date: "Jul 20, 2026", status: "Rejected" },
//     { id: 5, roll: 470278, name: "Abdullah Khan", field: "CNIC Correction", oldValue: "45102-0000000-0", newValue: "45102-4234567-7", date: "Jul 19, 2026", status: "Pending" },
//     { id: 6, roll: 525033, name: "Ayan Arain", field: "Batch Change", oldValue: "Batch 2", newValue: "Batch 1", date: "Jul 17, 2026", status: "Approved" },
//   ]);
//   const [updationStatusFilter, setUpdationStatusFilter] = useState("All");

//   const filteredUpdations = updationData.filter((u) => updationStatusFilter === "All" || u.status === updationStatusFilter);

//   const resolveUpdation = (id, status) => {
//     setUpdationData((prev) => prev.map((u) => u.id === id ? { ...u, status } : u));
//   };

//   // ══════════════════════════════════════════════════════════════

//   const doLogout = () => {
//     onLogout && onLogout();
//   };

//   // ── Styles ──
//   const S = {
//     page: { fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f7f8fa", minHeight: "100vh" },

//     // Shell
//     shell: { display: "flex", alignItems: "stretch", minHeight: "100vh" },
//     sidebar: {
//       width: sidebarCollapsed ? "72px" : "230px", height: "100vh", position: "sticky", top: 0,
//       background: "#fff", borderRight: "1px solid #eee", display: "flex", flexDirection: "column",
//       justifyContent: "space-between", padding: "18px 0", boxSizing: "border-box", transition: "width 0.15s", flexShrink: 0,
//     },
//     sidebarTop: { padding: "0 16px" },
//     logoRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" },
//     logoImg: { height: 30, width: "auto", objectFit: "contain" },
//     collapseBtn: {
//       width: "22px", height: "22px", borderRadius: "50%", border: "1px solid #e2e2e2", background: "#fff",
//       display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#888", flexShrink: 0,
//     },
//     roleBadge: {
//       margin: "0 16px 16px", padding: "6px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "700",
//       textAlign: "center", background: role === "super" ? "#eaf0fb" : "#fff7e0",
//       color: role === "super" ? "#2f3d7e" : "#8a6d00",
//     },
//     navList: { display: "flex", flexDirection: "column", gap: "2px", marginTop: "4px" },
//     navItem: (active) => ({
//       display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", fontSize: "14px",
//       fontWeight: active ? "600" : "500", color: active ? "#2f3d7e" : "#666",
//       background: active ? "#eef0fb" : "transparent", borderRadius: "8px", margin: "0 8px", cursor: "pointer",
//       whiteSpace: "nowrap", overflow: "hidden",
//     }),
//     sidebarUser: { position: "relative", padding: "12px 16px", borderTop: "1px solid #eee" },
//     sidebarUserRow: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" },
//     avatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", border: "1px solid #ddd", flexShrink: 0 },
//     profileMenu: {
//       position: "absolute", bottom: "62px", left: "12px", background: "#fff", border: "1px solid #eee",
//       borderRadius: "10px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", padding: "6px", width: "160px", zIndex: 10,
//     },
//     profileMenuItem: { display: "flex", alignItems: "center", gap: "8px", padding: "9px 10px", fontSize: "13px", color: "#333", cursor: "pointer", borderRadius: "6px" },
//     main: { flex: 1, minWidth: 0 },
//     topRow: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 28px 0", flexWrap: "wrap", gap: "12px" },
//     pageTitle: { fontSize: "26px", fontWeight: "700", color: "#111" },
//     pageSub: { fontSize: "13px", color: "#999", marginTop: "4px" },

//     statsRow: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", padding: "20px 28px 0" },
//     statCard: {
//       background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "16px 18px",
//       display: "flex", alignItems: "center", justifyContent: "space-between",
//     },
//     statValue: { fontSize: "22px", fontWeight: "700", color: "#111" },
//     statLabel: { fontSize: "12px", color: "#888", marginTop: "2px" },
//     statIcon: (bg, color) => ({
//       width: "36px", height: "36px", borderRadius: "50%", background: bg, color,
//       display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//     }),

//     pageBody: { padding: "24px 28px 40px" },
//     chartsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
//     chartCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     chartHeaderRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
//     chartTitle: { fontSize: "15px", fontWeight: "700", color: "#111" },
//     sortBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", color: "#555", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
//     barRow: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" },
//     barLabel: { width: "150px", fontSize: "12px", color: "#333", flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
//     barTrack: { flex: 1, background: "#f2f2f2", borderRadius: "6px", height: "18px", overflow: "hidden" },
//     barFill: (pct, color) => ({ height: "100%", width: `${pct}%`, background: color, borderRadius: "6px" }),
//     barValue: { width: "40px", textAlign: "right", fontSize: "12px", fontWeight: "700", color: "#111", flexShrink: 0 },
//     pagination: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px", marginTop: "14px", fontSize: "12px", color: "#666" },
//     pageBtn: (disabled) => ({
//       border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 10px", fontSize: "12px",
//       cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1,
//     }),

//     placeholderWrap: { padding: "60px 28px", textAlign: "center", color: "#999" },
//     placeholderCard: { background: "#fff", border: "1px dashed #ddd", borderRadius: "14px", padding: "60px 30px", maxWidth: "520px", margin: "0 auto" },

//     // ── shared module styles (Students / Attendance / Administration / Trainers / Updation / Profile) ──
//     filterRow: { display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" },
//     searchInput: {
//       display: "flex", alignItems: "center", gap: "8px", border: "1px solid #ddd", borderRadius: "8px",
//       padding: "9px 14px", fontSize: "13px", width: "220px", color: "#333", background: "#fff",
//     },
//     searchInputField: { border: "none", outline: "none", fontSize: "13px", width: "100%", background: "transparent" },
//     select: { border: "1px solid #ddd", borderRadius: "8px", padding: "9px 12px", fontSize: "13px", color: "#333", background: "#fff", cursor: "pointer" },
//     addBtn: { background: "#3b6fe0", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 18px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" },
//     outlineBtn: { background: "#fff", color: "#333", border: "1px solid #ddd", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     table: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     th: { textAlign: "left", color: "#888", fontWeight: "500", padding: "10px", borderBottom: "1px solid #eee", whiteSpace: "nowrap" },
//     td: { padding: "12px 10px", borderBottom: "1px solid #f3f3f3", color: "#222", verticalAlign: "middle" },
//     actionIcon: { cursor: "pointer", color: "#666", marginRight: "12px", display: "inline-flex" },
//     badge: (kind) => {
//       const map = {
//         enrolled: { bg: "#e9fbef", color: "#1ca64c" },
//         pending: { bg: "#fff7e0", color: "#8a6d00" },
//         dropped: { bg: "#fdeaea", color: "#e0473e" },
//         active: { bg: "#e9fbef", color: "#1ca64c" },
//         inactive: { bg: "#f2f2f2", color: "#777" },
//         open: { bg: "#e9fbef", color: "#1ca64c" },
//         closed: { bg: "#fdeaea", color: "#e0473e" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         absent: { bg: "#fdeaea", color: "#e0473e" },
//         leave: { bg: "#fff7e0", color: "#8a6d00" },
//         approved: { bg: "#e9fbef", color: "#1ca64c" },
//         rejected: { bg: "#fdeaea", color: "#e0473e" },
//       };
//       const s = map[kind.toLowerCase()] || map.pending;
//       return { background: s.bg, color: s.color, borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "700", display: "inline-block", whiteSpace: "nowrap" };
//     },
//     modalOverlay: { position: "fixed", inset: 0, background: "rgba(15,18,30,0.45)", display: "flex", alignItems: "flex-start", justifyContent: "center", zIndex: 50, padding: "40px 16px", overflowY: "auto" },
//     modalCard: { background: "#fff", borderRadius: "14px", padding: "26px", width: "100%", maxWidth: "640px", boxShadow: "0 10px 40px rgba(0,0,0,0.2)" },
//     modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" },
//     modalTitle: { fontSize: "18px", fontWeight: "700", color: "#111" },
//     closeBtn: { border: "none", background: "#f2f2f2", borderRadius: "50%", width: "28px", height: "28px", cursor: "pointer", color: "#555", display: "flex", alignItems: "center", justifyContent: "center" },
//     formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
//     field: { display: "flex", flexDirection: "column", gap: "6px" },
//     label: { fontSize: "13px", fontWeight: "600", color: "#333" },
//     input: { border: "1px solid #ddd", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", color: "#222", outline: "none", boxSizing: "border-box" },
//     formActions: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" },
//     btnPrimary: { background: "#2f3d7e", color: "#fff", border: "none", borderRadius: "8px", padding: "11px 22px", fontSize: "14px", fontWeight: "700", cursor: "pointer" },
//     btnSecondary: { background: "#fff", color: "#333", border: "1px solid #ddd", borderRadius: "8px", padding: "11px 22px", fontSize: "14px", fontWeight: "600", cursor: "pointer" },
//     sectionCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px", marginBottom: "18px" },
//     metaGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" },
//     metaItem: { display: "flex", justifyContent: "space-between", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #f3f3f3" },
//     metaLabel: { color: "#888" },
//     metaValue: { color: "#111", fontWeight: "600" },
//     backLink: { display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#2f3d7e", cursor: "pointer", marginBottom: "14px" },
//     attBtnGroup: { display: "flex", gap: "6px" },
//     attBtn: (active, kind) => {
//       const colors = { present: "#22c55e", absent: "#e0473e", leave: "#e0a500" };
//       const c = colors[kind];
//       return {
//         border: `1.5px solid ${active ? c : "#ddd"}`, background: active ? `${c}18` : "#fff", color: active ? c : "#555",
//         borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: "700", cursor: "pointer",
//       };
//     },
//     profileBanner: { height: "130px", background: "linear-gradient(120deg,#4f5fd6,#2f3d7e)", borderRadius: "14px 14px 0 0", position: "relative" },
//     profileCardWrap: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "14px", overflow: "visible", marginBottom: "20px" },
//     profileAvatarBig: { width: "88px", height: "88px", borderRadius: "50%", border: "4px solid #fff", position: "absolute", left: "28px", bottom: "-38px", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)" },
//     profileInfoRow: { padding: "48px 28px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" },
//     profileName: { fontSize: "21px", fontWeight: "700", color: "#111" },
//     profileRoleTag: { display: "inline-block", background: "#f0f0f0", color: "#555", fontSize: "12px", fontWeight: "600", borderRadius: "6px", padding: "3px 10px", marginTop: "6px" },
//     profileBtnRow: { display: "flex", gap: "10px" },
//     profileGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
//     infoLine: { display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "16px" },
//     infoLineLabel: { fontSize: "12px", color: "#999" },
//     infoLineValue: { fontSize: "14px", color: "#222", fontWeight: "500" },
//     tinyAvatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", flexShrink: 0 },
//   };

//   const ICONS = {
//     dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
//     students: <><circle cx="9" cy="8" r="3" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><circle cx="18" cy="9" r="2.3" /><path d="M15.5 14.2c2.7.2 5 2.1 5 5.8" /></>,
//     attendance: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" /></>,
//     admin: <><path d="M12 2l8 4v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-4z" /><path d="M9 12l2 2 4-4" /></>,
//     trainers: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>,
//     updation: <><path d="M21 12a9 9 0 11-3-6.7" /><path d="M21 3v6h-6" /></>,
//     profile: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" /></>,
//     user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" /></>,
//     logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
//     chevronLeft: <path d="M15 19l-7-7 7-7" />,
//     chevronRight: <path d="M9 5l7 7-7 7" />,
//     sort: <path d="M8 9l4-5 4 5M8 15l4 5 4-5" />,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     city: <><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></>,
//     campus: <><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M8 21V8M16 21V8M12 21V3l6 5" /></>,
//     slot: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//     open: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     search: <><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></>,
//     plus: <path d="M12 5v14M5 12h14" />,
//     x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
//     check: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
//     edit: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
//     trash: <><path d="M3 6h18" /><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6" /></>,
//     mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 6l10 7 10-7" /></>,
//     phone: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.4 2.1L8 9.9a16 16 0 006 6l1.4-1.4a2 2 0 012.1-.4c.9.3 1.8.5 2.7.6a2 2 0 011.8 2z" />,
//     id: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2" /><path d="M13 10h6M13 14h4" /></>,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     key: <><circle cx="8" cy="15" r="4" /><path d="M10.5 12.5L20 3M17 6l3 3M14 9l2 2" /></>,
//     clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//   };

//   const Icon = ({ name, size = 17, strokeWidth = 2 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "dashboard", label: "Dashboard", icon: "dashboard" },
//     { key: "students", label: "Students", icon: "students" },
//     { key: "attendance", label: "Attendance", icon: "attendance" },
//     { key: "administration", label: "Administration", icon: "admin" },
//     { key: "trainers", label: "Trainers", icon: "trainers" },
//     { key: "updation", label: "Updation", icon: "updation" },
//   ];

//   const doLogoutClick = () => {
//     doLogout();
//   };

//   // ── SHELL ──
//   const Shell = ({ children, title, sub }) => (
//     <div style={S.page}>
//       <div style={S.shell}>
//         <div style={S.sidebar}>
//           <div>
//             <div style={S.sidebarTop}>
//               <div style={S.logoRow}>
//                 <img src={titanLogo} alt="TITAN" style={S.logoImg} />
//                 {!sidebarCollapsed && (
//                   <div style={S.collapseBtn} onClick={() => setSidebarCollapsed(true)}>
//                     <Icon name="chevronLeft" size={13} />
//                   </div>
//                 )}
//                 {sidebarCollapsed && (
//                   <div style={{ ...S.collapseBtn, marginLeft: "auto" }} onClick={() => setSidebarCollapsed(false)}>
//                     <Icon name="chevronRight" size={13} />
//                   </div>
//                 )}
//               </div>
//             </div>

//             {!sidebarCollapsed && (
//               <div style={S.roleBadge}>{admin.role}</div>
//             )}

//             <div style={S.navList}>
//               {navItems.map((item) => (
//                 <div key={item.key} style={S.navItem(view === item.key)} onClick={() => setView(item.key)}>
//                   <Icon name={item.icon} />
//                   {!sidebarCollapsed && item.label}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div style={S.sidebarUser}>
//             {profileMenuOpen && (
//               <div style={S.profileMenu}>
//                 <div style={S.profileMenuItem} onClick={() => { setView("profile"); setProfileMenuOpen(false); }}>
//                   <Icon name="user" size={15} /> Profile
//                 </div>
//                 <div style={S.profileMenuItem} onClick={doLogoutClick}>
//                   <Icon name="logout" size={15} /> Log out
//                 </div>
//               </div>
//             )}
//             <div style={S.sidebarUserRow} onClick={() => setProfileMenuOpen((v) => !v)}>
//               <div style={S.avatar} />
//               {!sidebarCollapsed && (
//                 <div>
//                   <div style={{ fontSize: "13px", fontWeight: "600", color: "#222" }}>{admin.name}</div>
//                   <div style={{ fontSize: "11px", color: "#999" }}>{admin.role}</div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <div style={S.main}>
//           <div style={S.topRow}>
//             <div>
//               <div style={S.pageTitle}>{title}</div>
//               {sub && <div style={S.pageSub}>{sub}</div>}
//             </div>
//           </div>
//           {children}
//         </div>
//       </div>
//     </div>
//   );

//   // ── DASHBOARD ──
//   if (view === "dashboard") {
//     return (
//       <Shell
//         title="Dashboard"
//         sub={role === "sub" ? `Showing data for ${admin.campus}` : "Organization-wide overview"}
//       >
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.totalStudents.toLocaleString()}</div><div style={S.statLabel}>Total Students</div></div>
//             <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="students" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.enrolledStudents.toLocaleString()}</div><div style={S.statLabel}>Enrolled Students</div></div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="user" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.courses}</div><div style={S.statLabel}>Courses</div></div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><Icon name="book" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.cities}</div><div style={S.statLabel}>Cities</div></div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><Icon name="city" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.campuses}</div><div style={S.statLabel}>Campuses</div></div>
//             <div style={S.statIcon("#eaf0fb", "#2f3d7e")}><Icon name="campus" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.trainers}</div><div style={S.statLabel}>Trainers</div></div>
//             <div style={S.statIcon("#fdeceb", "#e0473e")}><Icon name="trainers" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.activeSlots}</div><div style={S.statLabel}>Active Slots</div></div>
//             <div style={S.statIcon("#e6f7fb", "#0aa5c2")}><Icon name="slot" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{summary.openSlots}</div><div style={S.statLabel}>Registration Open</div></div>
//             <div style={S.statIcon("#e9fbef", "#1ca64c")}><Icon name="open" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.chartsGrid}>
//             {/* Students per campus */}
//             <div style={S.chartCard}>
//               <div style={S.chartHeaderRow}>
//                 <div style={S.chartTitle}>Students per Campus</div>
//                 {role === "super" && (
//                   <button style={S.sortBtn} onClick={() => setCampusSort((s) => (s === "desc" ? "asc" : "desc"))}>
//                     <Icon name="sort" size={13} /> {campusSort === "desc" ? "High → Low" : "Low → High"}
//                   </button>
//                 )}
//               </div>
//               {campusPageData.map((c, i) => (
//                 <div key={i} style={S.barRow}>
//                   <span style={S.barLabel} title={c.campus}>{c.campus}</span>
//                   <div style={S.barTrack}>
//                     <div style={S.barFill((c.students / maxCampusVal) * 100, "#3b6fe0")} />
//                   </div>
//                   <span style={S.barValue}>{c.students}</span>
//                 </div>
//               ))}
//               {role === "super" && (
//                 <div style={S.pagination}>
//                   <span>Page {campusPage} of {campusMaxPage}</span>
//                   <button style={S.pageBtn(campusPage === 1)} disabled={campusPage === 1} onClick={() => setCampusPage((p) => Math.max(1, p - 1))}>Prev</button>
//                   <button style={S.pageBtn(campusPage === campusMaxPage)} disabled={campusPage === campusMaxPage} onClick={() => setCampusPage((p) => Math.min(campusMaxPage, p + 1))}>Next</button>
//                 </div>
//               )}
//             </div>

//             {/* Students per course */}
//             <div style={S.chartCard}>
//               <div style={S.chartHeaderRow}>
//                 <div style={S.chartTitle}>Students per Course</div>
//                 <button style={S.sortBtn} onClick={() => setCourseSort((s) => (s === "desc" ? "asc" : "desc"))}>
//                   <Icon name="sort" size={13} /> {courseSort === "desc" ? "High → Low" : "Low → High"}
//                 </button>
//               </div>
//               {coursePageData.map((c, i) => (
//                 <div key={i} style={S.barRow}>
//                   <span style={S.barLabel} title={c.course}>{c.course}</span>
//                   <div style={S.barTrack}>
//                     <div style={S.barFill((c.students / maxCourseVal) * 100, "#8b5cf6")} />
//                   </div>
//                   <span style={S.barValue}>{c.students}</span>
//                 </div>
//               ))}
//               <div style={S.pagination}>
//                 <span>Page {coursePage} of {courseMaxPage}</span>
//                 <button style={S.pageBtn(coursePage === 1)} disabled={coursePage === 1} onClick={() => setCoursePage((p) => Math.max(1, p - 1))}>Prev</button>
//                 <button style={S.pageBtn(coursePage === courseMaxPage)} disabled={coursePage === courseMaxPage} onClick={() => setCoursePage((p) => Math.min(courseMaxPage, p + 1))}>Next</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ══════════════════════════════════════════════════════════════
//   // ── STUDENTS VIEW ──
//   // ══════════════════════════════════════════════════════════════
//   if (view === "students") {
//     return (
//       <Shell title="Students" sub={role === "sub" ? `Showing data for ${admin.campus}` : "All campuses"}>
//         <div style={{ padding: "20px 28px 0" }}>
//           <div style={{ ...S.topRow, padding: 0, marginBottom: "16px" }}>
//             <div style={S.filterRow}>
//               <div style={S.searchInput}>
//                 <Icon name="search" size={14} />
//                 <input
//                   style={S.searchInputField}
//                   placeholder="Search name, roll or CNIC"
//                   value={studentSearch}
//                   onChange={(e) => { setStudentSearch(e.target.value); setStudentPage(1); }}
//                 />
//               </div>
//               {role === "super" && (
//                 <select style={S.select} value={studentCampusFilter} onChange={(e) => { setStudentCampusFilter(e.target.value); setStudentPage(1); }}>
//                   <option value="All">All Campuses</option>
//                   {studentCampusOptions.map((c) => <option key={c} value={c}>{c}</option>)}
//                 </select>
//               )}
//               <select style={S.select} value={studentCourseFilter} onChange={(e) => { setStudentCourseFilter(e.target.value); setStudentPage(1); }}>
//                 <option value="All">All Courses</option>
//                 {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
//               </select>
//               <select style={S.select} value={studentStatusFilter} onChange={(e) => { setStudentStatusFilter(e.target.value); setStudentPage(1); }}>
//                 <option value="All">All Status</option>
//                 <option value="Enrolled">Enrolled</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Dropped">Dropped</option>
//               </select>
//             </div>
//             <button style={S.addBtn} onClick={() => setStudentView("add")}>
//               <Icon name="plus" size={14} /> Add Student
//             </button>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.table}>
//               <thead>
//                 <tr>
//                   <th style={S.th}>Name</th>
//                   <th style={S.th}>Roll #</th>
//                   <th style={S.th}>CNIC</th>
//                   <th style={S.th}>Contact</th>
//                   {role === "super" && <th style={S.th}>Campus</th>}
//                   <th style={S.th}>Course</th>
//                   <th style={S.th}>Batch</th>
//                   <th style={S.th}>Status</th>
//                   <th style={S.th}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {studentPageData.map((s) => (
//                   <tr key={s.roll}>
//                     <td style={S.td}>
//                       <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                         <div style={S.tinyAvatar} />
//                         {s.name}
//                       </div>
//                     </td>
//                     <td style={S.td}>{s.roll}</td>
//                     <td style={S.td}>{s.cnic}</td>
//                     <td style={S.td}>{s.contact}</td>
//                     {role === "super" && <td style={S.td}>{s.campus}</td>}
//                     <td style={S.td}>{s.course}</td>
//                     <td style={S.td}>{s.batch}</td>
//                     <td style={S.td}><span style={S.badge(s.status)}>{s.status}</span></td>
//                     <td style={S.td}>
//                       <span style={S.actionIcon} onClick={() => { setSelectedAdminStudent(s); setStudentView("detail"); }}><Icon name="eye" size={16} /></span>
//                       <span style={S.actionIcon} onClick={() => removeStudent(s.roll)}><Icon name="trash" size={15} /></span>
//                     </td>
//                   </tr>
//                 ))}
//                 {studentPageData.length === 0 && (
//                   <tr><td colSpan={9} style={{ ...S.td, textAlign: "center", color: "#999" }}>No students found for these filters.</td></tr>
//                 )}
//               </tbody>
//             </table>
//             <div style={S.pagination}>
//               <span>Showing {studentPageData.length ? (studentPage - 1) * STUDENT_PAGE_SIZE + 1 : 0}-{(studentPage - 1) * STUDENT_PAGE_SIZE + studentPageData.length} of {filteredStudents.length} records</span>
//               <button style={S.pageBtn(studentPage === 1)} disabled={studentPage === 1} onClick={() => setStudentPage((p) => Math.max(1, p - 1))}>Prev</button>
//               <span>Page {studentPage} of {studentMaxPage}</span>
//               <button style={S.pageBtn(studentPage === studentMaxPage)} disabled={studentPage === studentMaxPage} onClick={() => setStudentPage((p) => Math.min(studentMaxPage, p + 1))}>Next</button>
//             </div>
//           </div>
//         </div>

//         {/* Add Student modal */}
//         {studentView === "add" && (
//           <div style={S.modalOverlay} onClick={() => setStudentView("list")}>
//             <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
//               <div style={S.modalHeader}>
//                 <div style={S.modalTitle}>Add New Student</div>
//                 <button style={S.closeBtn} onClick={() => setStudentView("list")}><Icon name="x" size={14} /></button>
//               </div>
//               <div style={S.formGrid}>
//                 <div style={S.field}>
//                   <label style={S.label}>Full Name *</label>
//                   <input style={S.input} value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Father Name</label>
//                   <input style={S.input} value={newStudent.father} onChange={(e) => setNewStudent({ ...newStudent, father: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>CNIC *</label>
//                   <input style={S.input} maxLength={15} value={newStudent.cnic} onChange={(e) => setNewStudent({ ...newStudent, cnic: formatCNIC(e.target.value) })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Date of Birth</label>
//                   <input type="date" style={S.input} value={newStudent.dob} onChange={(e) => setNewStudent({ ...newStudent, dob: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Gender</label>
//                   <select style={S.input} value={newStudent.gender} onChange={(e) => setNewStudent({ ...newStudent, gender: e.target.value })}>
//                     <option>Male</option><option>Female</option>
//                   </select>
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Contact *</label>
//                   <input style={S.input} value={newStudent.contact} onChange={(e) => setNewStudent({ ...newStudent, contact: e.target.value })} placeholder="03XX-XXXXXXX" />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Email</label>
//                   <input type="email" style={S.input} value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Campus</label>
//                   <select style={S.input} disabled={role === "sub"} value={newStudent.campus} onChange={(e) => setNewStudent({ ...newStudent, campus: e.target.value })}>
//                     {studentCampusOptions.map((c) => <option key={c} value={c}>{c}</option>)}
//                   </select>
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Course</label>
//                   <select style={S.input} value={newStudent.course} onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}>
//                     {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
//                   </select>
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Batch</label>
//                   <input type="number" min={1} style={S.input} value={newStudent.batch} onChange={(e) => setNewStudent({ ...newStudent, batch: e.target.value })} />
//                 </div>
//               </div>
//               <div style={S.formActions}>
//                 <button style={S.btnSecondary} onClick={() => setStudentView("list")}>Cancel</button>
//                 <button style={S.btnPrimary} onClick={handleAddStudent}>Add Student</button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Student detail modal */}
//         {studentView === "detail" && selectedAdminStudent && (
//           <div style={S.modalOverlay} onClick={() => setStudentView("list")}>
//             <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
//               <div style={S.modalHeader}>
//                 <div style={S.modalTitle}>{selectedAdminStudent.name}</div>
//                 <button style={S.closeBtn} onClick={() => setStudentView("list")}><Icon name="x" size={14} /></button>
//               </div>
//               <div style={S.metaGrid}>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Roll Number</span><span style={S.metaValue}>{selectedAdminStudent.roll}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Father Name</span><span style={S.metaValue}>{selectedAdminStudent.father || "—"}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>CNIC</span><span style={S.metaValue}>{selectedAdminStudent.cnic}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Contact</span><span style={S.metaValue}>{selectedAdminStudent.contact}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Email</span><span style={S.metaValue}>{selectedAdminStudent.email || "—"}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Campus</span><span style={S.metaValue}>{selectedAdminStudent.campus}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Course</span><span style={S.metaValue}>{selectedAdminStudent.course}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Batch</span><span style={S.metaValue}>{selectedAdminStudent.batch}</span></div>
//                 <div style={S.metaItem}><span style={S.metaLabel}>Status</span><span style={S.badge(selectedAdminStudent.status)}>{selectedAdminStudent.status}</span></div>
//               </div>
//               <div style={S.formActions}>
//                 <button style={S.btnSecondary} onClick={() => setStudentView("list")}>Close</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </Shell>
//     );
//   }

//   // ══════════════════════════════════════════════════════════════
//   // ── ATTENDANCE VIEW ──
//   // ══════════════════════════════════════════════════════════════
//   if (view === "attendance") {
//     return (
//       <Shell title="Attendance" sub={role === "sub" ? `Showing data for ${admin.campus}` : "All campuses"}>
//         <div style={{ padding: "20px 28px 0" }}>
//           <div style={S.filterRow}>
//             {role === "super" && (
//               <select style={S.select} value={attCampus} onChange={(e) => setAttCampus(e.target.value)}>
//                 <option value="All">All Campuses</option>
//                 {allCampusData.map((c) => <option key={c.campus} value={c.campus}>{c.campus}</option>)}
//               </select>
//             )}
//             <select style={S.select} value={attCourse} onChange={(e) => setAttCourse(e.target.value)}>
//               <option value="All">All Courses</option>
//               {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
//             </select>
//             <input type="date" style={S.select} value={attDate} onChange={(e) => setAttDate(e.target.value)} />
//           </div>
//         </div>

//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{attendanceStudents.length}</div><div style={S.statLabel}>Total Students</div></div>
//             <div style={S.statIcon("#f2f2f2", "#555")}><Icon name="students" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{attPresentCount}</div><div style={S.statLabel}>Present</div></div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{attLeaveCount}</div><div style={S.statLabel}>Leave</div></div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><Icon name="clock" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{attAbsentCount}</div><div style={S.statLabel}>Absent</div></div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px", textAlign: "center" }}>
//               Attendance for {attDate} {attCourse !== "All" ? `— ${attCourse}` : ""}
//             </div>
//             <table style={S.table}>
//               <thead>
//                 <tr>
//                   <th style={S.th}>Roll #</th>
//                   <th style={S.th}>Name</th>
//                   {role === "super" && attCampus === "All" && <th style={S.th}>Campus</th>}
//                   <th style={S.th}>Course</th>
//                   <th style={{ ...S.th, textAlign: "right" }}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {attendanceStudents.map((s) => (
//                   <tr key={s.roll}>
//                     <td style={S.td}>{s.roll}</td>
//                     <td style={S.td}>{s.name}</td>
//                     {role === "super" && attCampus === "All" && <td style={S.td}>{s.campus}</td>}
//                     <td style={S.td}>{s.course}</td>
//                     <td style={{ ...S.td, textAlign: "right" }}>
//                       <div style={{ display: "inline-flex", ...S.attBtnGroup }}>
//                         <button style={S.attBtn(getAttMark(s.roll) === "present", "present")} onClick={() => markAtt(s.roll, "present")}>Present</button>
//                         <button style={S.attBtn(getAttMark(s.roll) === "leave", "leave")} onClick={() => markAtt(s.roll, "leave")}>Leave</button>
//                         <button style={S.attBtn(getAttMark(s.roll) === "absent", "absent")} onClick={() => markAtt(s.roll, "absent")}>Absent</button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//                 {attendanceStudents.length === 0 && (
//                   <tr><td colSpan={5} style={{ ...S.td, textAlign: "center", color: "#999" }}>No enrolled students for these filters.</td></tr>
//                 )}
//               </tbody>
//             </table>
//             {attendanceStudents.length > 0 && (
//               <button style={{ ...S.btnPrimary, marginTop: "16px" }} onClick={() => alert("Attendance saved successfully! ✓")}>Save Attendance</button>
//             )}
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ══════════════════════════════════════════════════════════════
//   // ── ADMINISTRATION (Slots) VIEW ──
//   // ══════════════════════════════════════════════════════════════
//   if (view === "administration") {
//     return (
//       <Shell title="Administration" sub="Manage course slots and registration status">
//         <div style={{ padding: "20px 28px 0" }}>
//           <div style={{ ...S.topRow, padding: 0, marginBottom: "16px" }}>
//             <div style={S.filterRow}>
//               {role === "super" && (
//                 <select style={S.select} value={slotCampusFilter} onChange={(e) => setSlotCampusFilter(e.target.value)}>
//                   <option value="All">All Campuses</option>
//                   {allCampusData.map((c) => <option key={c.campus} value={c.campus}>{c.campus}</option>)}
//                 </select>
//               )}
//               <select style={S.select} value={slotStatusFilter} onChange={(e) => setSlotStatusFilter(e.target.value)}>
//                 <option value="All">All Status</option>
//                 <option value="Open">Open</option>
//                 <option value="Closed">Closed</option>
//               </select>
//             </div>
//             <button style={S.addBtn} onClick={() => setShowAddSlot(true)}>
//               <Icon name="plus" size={14} /> Add New Slot
//             </button>
//           </div>
//         </div>

//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{filteredSlots.length}</div><div style={S.statLabel}>Total Slots</div></div>
//             <div style={S.statIcon("#eaf0fb", "#2f3d7e")}><Icon name="slot" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{filteredSlots.filter((s) => s.status === "Open").length}</div><div style={S.statLabel}>Registration Open</div></div>
//             <div style={S.statIcon("#e9fbef", "#1ca64c")}><Icon name="open" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{filteredSlots.filter((s) => s.status === "Closed").length}</div><div style={S.statLabel}>Closed</div></div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{filteredSlots.reduce((s, c) => s + c.enrolled, 0)}</div><div style={S.statLabel}>Total Enrolled</div></div>
//             <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="students" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.table}>
//               <thead>
//                 <tr>
//                   <th style={S.th}>Course</th>
//                   {role === "super" && <th style={S.th}>Campus</th>}
//                   <th style={S.th}>Batch</th>
//                   <th style={S.th}>Gender</th>
//                   <th style={S.th}>Schedule</th>
//                   <th style={S.th}>Enrolled / Capacity</th>
//                   <th style={S.th}>Status</th>
//                   <th style={S.th}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredSlots.map((s) => (
//                   <tr key={s.id}>
//                     <td style={S.td}>{s.course}</td>
//                     {role === "super" && <td style={S.td}>{s.campus}</td>}
//                     <td style={S.td}>{s.batch}</td>
//                     <td style={S.td}>{s.gender}</td>
//                     <td style={S.td}>{s.schedule}</td>
//                     <td style={S.td}>{s.enrolled} / {s.capacity}</td>
//                     <td style={S.td}><span style={S.badge(s.status)}>{s.status}</span></td>
//                     <td style={S.td}>
//                       <button style={S.outlineBtn} onClick={() => toggleSlotStatus(s.id)}>
//                         {s.status === "Open" ? "Close" : "Reopen"}
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//                 {filteredSlots.length === 0 && (
//                   <tr><td colSpan={8} style={{ ...S.td, textAlign: "center", color: "#999" }}>No slots found for these filters.</td></tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {showAddSlot && (
//           <div style={S.modalOverlay} onClick={() => setShowAddSlot(false)}>
//             <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
//               <div style={S.modalHeader}>
//                 <div style={S.modalTitle}>Add New Slot</div>
//                 <button style={S.closeBtn} onClick={() => setShowAddSlot(false)}><Icon name="x" size={14} /></button>
//               </div>
//               <div style={S.formGrid}>
//                 <div style={S.field}>
//                   <label style={S.label}>Course</label>
//                   <select style={S.input} value={newSlot.course} onChange={(e) => setNewSlot({ ...newSlot, course: e.target.value })}>
//                     {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
//                   </select>
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Campus</label>
//                   <select style={S.input} disabled={role === "sub"} value={newSlot.campus} onChange={(e) => setNewSlot({ ...newSlot, campus: e.target.value })}>
//                     {(role === "sub" ? [admin.campus] : allCampusData.map((c) => c.campus)).map((c) => <option key={c} value={c}>{c}</option>)}
//                   </select>
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Batch</label>
//                   <input type="number" min={1} style={S.input} value={newSlot.batch} onChange={(e) => setNewSlot({ ...newSlot, batch: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Gender</label>
//                   <select style={S.input} value={newSlot.gender} onChange={(e) => setNewSlot({ ...newSlot, gender: e.target.value })}>
//                     <option>Male</option><option>Female</option>
//                   </select>
//                 </div>
//                 <div style={{ ...S.field, gridColumn: "1 / -1" }}>
//                   <label style={S.label}>Schedule</label>
//                   <input style={S.input} placeholder="e.g. Mon/Wed/Fri 02:00 PM - 04:00 PM" value={newSlot.schedule} onChange={(e) => setNewSlot({ ...newSlot, schedule: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Capacity</label>
//                   <input type="number" min={1} style={S.input} value={newSlot.capacity} onChange={(e) => setNewSlot({ ...newSlot, capacity: e.target.value })} />
//                 </div>
//               </div>
//               <div style={S.formActions}>
//                 <button style={S.btnSecondary} onClick={() => setShowAddSlot(false)}>Cancel</button>
//                 <button style={S.btnPrimary} onClick={handleAddSlot}>Create Slot</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </Shell>
//     );
//   }

//   // ══════════════════════════════════════════════════════════════
//   // ── TRAINERS VIEW ──
//   // ══════════════════════════════════════════════════════════════
//   if (view === "trainers") {
//     return (
//       <Shell title="Trainers" sub={role === "sub" ? `Showing data for ${admin.campus}` : "All campuses"}>
//         <div style={{ padding: "20px 28px 0" }}>
//           <div style={{ ...S.topRow, padding: 0, marginBottom: "16px" }}>
//             <div style={S.filterRow}>
//               <div style={S.searchInput}>
//                 <Icon name="search" size={14} />
//                 <input style={S.searchInputField} placeholder="Search trainer name" value={trainerSearch} onChange={(e) => setTrainerSearch(e.target.value)} />
//               </div>
//               {role === "super" && (
//                 <select style={S.select} value={trainerCampusFilter} onChange={(e) => setTrainerCampusFilter(e.target.value)}>
//                   <option value="All">All Campuses</option>
//                   {allCampusData.map((c) => <option key={c.campus} value={c.campus}>{c.campus}</option>)}
//                 </select>
//               )}
//             </div>
//             <button style={S.addBtn} onClick={() => setTrainerView("add")}>
//               <Icon name="plus" size={14} /> Add Trainer
//             </button>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.table}>
//               <thead>
//                 <tr>
//                   <th style={S.th}>Name</th>
//                   <th style={S.th}>Email</th>
//                   <th style={S.th}>Phone</th>
//                   {role === "super" && <th style={S.th}>Campus</th>}
//                   <th style={S.th}>Course(s)</th>
//                   <th style={S.th}>Hourly Rate</th>
//                   <th style={S.th}>Status</th>
//                   <th style={S.th}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredTrainers.map((t) => (
//                   <tr key={t.id}>
//                     <td style={S.td}>
//                       <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                         <div style={S.tinyAvatar} />
//                         {t.name}
//                       </div>
//                     </td>
//                     <td style={S.td}>{t.email}</td>
//                     <td style={S.td}>{t.phone}</td>
//                     {role === "super" && <td style={S.td}>{t.campus}</td>}
//                     <td style={S.td}>{t.courses}</td>
//                     <td style={S.td}>{t.rate}</td>
//                     <td style={S.td}><span style={S.badge(t.status)}>{t.status}</span></td>
//                     <td style={S.td}>
//                       <button style={S.outlineBtn} onClick={() => toggleTrainerStatus(t.id)}>
//                         {t.status === "Active" ? "Deactivate" : "Activate"}
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//                 {filteredTrainers.length === 0 && (
//                   <tr><td colSpan={8} style={{ ...S.td, textAlign: "center", color: "#999" }}>No trainers found.</td></tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {trainerView === "add" && (
//           <div style={S.modalOverlay} onClick={() => setTrainerView("list")}>
//             <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
//               <div style={S.modalHeader}>
//                 <div style={S.modalTitle}>Add New Trainer</div>
//                 <button style={S.closeBtn} onClick={() => setTrainerView("list")}><Icon name="x" size={14} /></button>
//               </div>
//               <div style={S.formGrid}>
//                 <div style={S.field}>
//                   <label style={S.label}>Full Name *</label>
//                   <input style={S.input} value={newTrainer.name} onChange={(e) => setNewTrainer({ ...newTrainer, name: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Email *</label>
//                   <input type="email" style={S.input} value={newTrainer.email} onChange={(e) => setNewTrainer({ ...newTrainer, email: e.target.value })} />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Phone</label>
//                   <input style={S.input} value={newTrainer.phone} onChange={(e) => setNewTrainer({ ...newTrainer, phone: e.target.value })} placeholder="03XX-XXXXXXX" />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Hourly Rate</label>
//                   <input style={S.input} value={newTrainer.rate} onChange={(e) => setNewTrainer({ ...newTrainer, rate: e.target.value })} placeholder="Rs 2000/hr" />
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Campus</label>
//                   <select style={S.input} disabled={role === "sub"} value={newTrainer.campus} onChange={(e) => setNewTrainer({ ...newTrainer, campus: e.target.value })}>
//                     {(role === "sub" ? [admin.campus] : allCampusData.map((c) => c.campus)).map((c) => <option key={c} value={c}>{c}</option>)}
//                   </select>
//                 </div>
//                 <div style={S.field}>
//                   <label style={S.label}>Course</label>
//                   <select style={S.input} value={newTrainer.courses} onChange={(e) => setNewTrainer({ ...newTrainer, courses: e.target.value })}>
//                     {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
//                   </select>
//                 </div>
//               </div>
//               <div style={S.formActions}>
//                 <button style={S.btnSecondary} onClick={() => setTrainerView("list")}>Cancel</button>
//                 <button style={S.btnPrimary} onClick={handleAddTrainer}>Add Trainer</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </Shell>
//     );
//   }

//   // ══════════════════════════════════════════════════════════════
//   // ── UPDATION VIEW (pending record-change requests) ──
//   // ══════════════════════════════════════════════════════════════
//   if (view === "updation") {
//     return (
//       <Shell title="Updation" sub="Review and resolve student record change requests">
//         <div style={{ padding: "20px 28px 0" }}>
//           <div style={S.filterRow}>
//             <select style={S.select} value={updationStatusFilter} onChange={(e) => setUpdationStatusFilter(e.target.value)}>
//               <option value="All">All Status</option>
//               <option value="Pending">Pending</option>
//               <option value="Approved">Approved</option>
//               <option value="Rejected">Rejected</option>
//             </select>
//           </div>
//         </div>

//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{updationData.filter((u) => u.status === "Pending").length}</div><div style={S.statLabel}>Pending Requests</div></div>
//             <div style={S.statIcon("#fff7e0", "#8a6d00")}><Icon name="clock" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{updationData.filter((u) => u.status === "Approved").length}</div><div style={S.statLabel}>Approved</div></div>
//             <div style={S.statIcon("#e9fbef", "#1ca64c")}><Icon name="check" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{updationData.filter((u) => u.status === "Rejected").length}</div><div style={S.statLabel}>Rejected</div></div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div><div style={S.statValue}>{updationData.length}</div><div style={S.statLabel}>Total Requests</div></div>
//             <div style={S.statIcon("#eaf0fb", "#2f3d7e")}><Icon name="updation" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.table}>
//               <thead>
//                 <tr>
//                   <th style={S.th}>Student</th>
//                   <th style={S.th}>Roll #</th>
//                   <th style={S.th}>Field</th>
//                   <th style={S.th}>Old Value</th>
//                   <th style={S.th}>New Value</th>
//                   <th style={S.th}>Date</th>
//                   <th style={S.th}>Status</th>
//                   <th style={S.th}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredUpdations.map((u) => (
//                   <tr key={u.id}>
//                     <td style={S.td}>{u.name}</td>
//                     <td style={S.td}>{u.roll}</td>
//                     <td style={S.td}>{u.field}</td>
//                     <td style={{ ...S.td, color: "#999" }}>{u.oldValue}</td>
//                     <td style={S.td}>{u.newValue}</td>
//                     <td style={S.td}>{u.date}</td>
//                     <td style={S.td}><span style={S.badge(u.status)}>{u.status}</span></td>
//                     <td style={S.td}>
//                       {u.status === "Pending" ? (
//                         <>
//                           <span style={{ ...S.actionIcon, color: "#1ca64c" }} onClick={() => resolveUpdation(u.id, "Approved")}><Icon name="check" size={16} /></span>
//                           <span style={{ ...S.actionIcon, color: "#e0473e" }} onClick={() => resolveUpdation(u.id, "Rejected")}><Icon name="x" size={16} /></span>
//                         </>
//                       ) : (
//                         <span style={{ color: "#bbb", fontSize: "12px" }}>Resolved</span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//                 {filteredUpdations.length === 0 && (
//                   <tr><td colSpan={8} style={{ ...S.td, textAlign: "center", color: "#999" }}>No requests found.</td></tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ══════════════════════════════════════════════════════════════
//   // ── PROFILE VIEW ──
//   // ══════════════════════════════════════════════════════════════
//   if (view === "profile") {
//     return (
//       <Shell title="Profile">
//         <div style={{ padding: "24px 28px 40px" }}>
//           <div style={S.profileCardWrap}>
//             <div style={S.profileBanner}>
//               <div style={S.profileAvatarBig} />
//             </div>
//             <div style={S.profileInfoRow}>
//               <div>
//                 <div style={S.profileName}>{admin.name}</div>
//                 <div style={S.profileRoleTag}>{admin.role}</div>
//               </div>
//               <div style={S.profileBtnRow}>
//                 <button style={{ ...S.addBtn }} onClick={() => alert("Edit profile form goes here")}>
//                   <Icon name="user" size={14} /> Edit Profile
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div style={S.profileGrid}>
//             <div style={S.sectionCard}>
//               <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px" }}>Personal Information</div>
//               <div style={S.infoLine}>
//                 <Icon name="mail" size={16} />
//                 <div>
//                   <div style={S.infoLineLabel}>Email</div>
//                   <div style={S.infoLineValue}>{admin.email}</div>
//                 </div>
//               </div>
//               <div style={S.infoLine}>
//                 <Icon name="id" size={16} />
//                 <div>
//                   <div style={S.infoLineLabel}>Role</div>
//                   <div style={S.infoLineValue}>{admin.role}</div>
//                 </div>
//               </div>
//               {role === "sub" && (
//                 <div style={S.infoLine}>
//                   <Icon name="campus" size={16} />
//                   <div>
//                     <div style={S.infoLineLabel}>Campus</div>
//                     <div style={S.infoLineValue}>{admin.campus}</div>
//                   </div>
//                 </div>
//               )}
//               {role === "super" && (
//                 <div style={S.infoLine}>
//                   <Icon name="city" size={16} />
//                   <div>
//                     <div style={S.infoLineLabel}>Access Scope</div>
//                     <div style={S.infoLineValue}>All campuses ({allCampusData.length})</div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div style={S.sectionCard}>
//               <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px" }}>Security</div>
//               <button style={S.outlineBtn} onClick={() => alert("Update password form goes here")}>
//                 <Icon name="key" size={14} /> Update Password
//               </button>
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   return null;
// }





import { useState, useMemo } from "react";
import titanLogo from "../assets/titan.png";

export default function AdminDashboard({ role = "super", onLogout }) {
  // "dashboard" | "students" | "attendance" | "administration" | "trainers" | "updation" | "profile"
  const [view, setView] = useState("dashboard");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [campusSort, setCampusSort] = useState("desc");
  const [campusPage, setCampusPage] = useState(1);
  const [courseSort, setCourseSort] = useState("desc");
  const [coursePage, setCoursePage] = useState(1);
  const PAGE_SIZE = 5;

  // ── Static / mock data ──
  const admin = {
    name: role === "super" ? "Super Admin" : "Campus Admin",
    role: role === "super" ? "Super Admin" : "Sub Admin (Campus Staff)",
    email: role === "super" ? "admin@saylani.org" : "campus.admin@saylani.org",
    campus: role === "sub" ? "Saylani TITAN Sukkur Campus" : null,
  };

  const allCampusData = [
    { campus: "Saylani TITAN Sukkur Campus", city: "Sukkur", students: 412 },
    { campus: "SMIT Ghotki Campus", city: "Ghotki", students: 287 },
    { campus: "SMIT Karachi Campus", city: "Karachi", students: 964 },
    { campus: "SMIT Lahore Campus", city: "Lahore", students: 731 },
    { campus: "SMIT Hyderabad Campus", city: "Hyderabad", students: 198 },
    { campus: "SMIT Multan Campus", city: "Multan", students: 156 },
    { campus: "SMIT Islamabad Campus", city: "Islamabad", students: 344 },
  ];

  const allCourseData = [
    { course: "Modern Web Application Development", students: 812 },
    { course: "Little Geniuses: Coding, Design & AI Fun Lab", students: 210 },
    { course: "Graphic Designing", students: 388 },
    { course: "Cyber Security", students: 276 },
    { course: "Amazon Virtual Assistant", students: 190 },
    { course: "App Development", students: 249 },
    { course: "Digital Marketing", students: 305 },
  ];

  // Sub admin only sees their own campus' numbers
  const campusData = role === "sub"
    ? allCampusData.filter((c) => c.campus === admin.campus)
    : allCampusData;

  const summary = useMemo(() => {
    const totalStudents = campusData.reduce((s, c) => s + c.students, 0);
    return {
      totalStudents,
      enrolledStudents: Math.round(totalStudents * 0.92),
      courses: role === "sub" ? 6 : allCourseData.length,
      cities: role === "sub" ? 1 : new Set(allCampusData.map((c) => c.city)).size,
      campuses: campusData.length,
      trainers: role === "sub" ? 9 : 47,
      activeSlots: role === "sub" ? 14 : 96,
      openSlots: role === "sub" ? 3 : 22,
    };
  }, [campusData, role]);

  const sortedCampus = [...campusData].sort((a, b) =>
    campusSort === "desc" ? b.students - a.students : a.students - b.students
  );
  const sortedCourse = [...allCourseData].sort((a, b) =>
    courseSort === "desc" ? b.students - a.students : a.students - b.students
  );

  const paginate = (arr, page) => arr.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const campusPageData = paginate(sortedCampus, campusPage);
  const coursePageData = paginate(sortedCourse, coursePage);
  const campusMaxPage = Math.max(1, Math.ceil(sortedCampus.length / PAGE_SIZE));
  const courseMaxPage = Math.max(1, Math.ceil(sortedCourse.length / PAGE_SIZE));

  const maxCampusVal = Math.max(...allCampusData.map((c) => c.students));
  const maxCourseVal = Math.max(...allCourseData.map((c) => c.students));

  // ══════════════════════════════════════════════════════════════
  // ── STUDENTS module ──
  // ══════════════════════════════════════════════════════════════
  const [studentsData, setStudentsData] = useState([
    { roll: 477692, name: "Abdul Rafay", father: "Abdul Sattar", cnic: "45102-1234567-1", contact: "0300-1234567", email: "rafaygameti0345@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
    { roll: 477526, name: "Abdul Jabbar", father: "Ghulam Rasool", cnic: "45102-2234567-3", contact: "0301-2234567", email: "abjabbargopang@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
    { roll: 475436, name: "Abdul Salam Shaikh", father: "Noor Ahmed", cnic: "45102-3234567-5", contact: "0302-3234567", email: "abdulsalam06699@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
    { roll: 470278, name: "Abdullah Khan", father: "Aslam Khan", cnic: "45102-4234567-7", contact: "0303-4234567", email: "ak1636802@gmail.com", campus: "SMIT Karachi Campus", course: "Cyber Security", batch: 4, status: "Pending" },
    { roll: 467789, name: "Abdullah Indhar", father: "Rasool Bux", cnic: "45102-5234567-9", contact: "0304-5234567", email: "indharabdullah30@gmail.com", campus: "SMIT Lahore Campus", course: "Digital Marketing", batch: 2, status: "Enrolled" },
    { roll: 472623, name: "Ajmal Dharejo", father: "Haji Dharejo", cnic: "45102-6234567-1", contact: "0305-6234567", email: "dharejoajmal7@gmail.com", campus: "SMIT Ghotki Campus", course: "App Development", batch: 2, status: "Dropped" },
    { roll: 468526, name: "Alyan Mehmood Shah Syed", father: "Mehmood Shah", cnic: "45102-7234567-3", contact: "0306-7234567", email: "alyaly3036@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
    { roll: 472345, name: "Ashraf Ali", father: "Muhammad Ali", cnic: "45102-8234567-5", contact: "0307-8234567", email: "hamad1947@gmail.com", campus: "SMIT Hyderabad Campus", course: "Graphic Designing", batch: 3, status: "Enrolled" },
    { roll: 525033, name: "Ayan Arain", father: "Sarfraz Arain", cnic: "45102-9234567-7", contact: "0308-9234567", email: "msayanarain846@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
    { roll: 468384, name: "Faizan Khan", father: "Sikandar Khan", cnic: "45102-1334567-9", contact: "0309-1334567", email: "faizanlala712@gmail.com", campus: "SMIT Multan Campus", course: "Amazon Virtual Assistant", batch: 1, status: "Pending" },
    { roll: 469120, name: "Hameed Ud Din", father: "Wali Muhammad", cnic: "45102-2334567-1", contact: "0310-2334567", email: "hameeduddinbuttsuk@gmail.com", campus: "SMIT Islamabad Campus", course: "Digital Marketing", batch: 2, status: "Enrolled" },
    { roll: 469231, name: "Shoaib Ahmed", father: "Nazeer Ahmed", cnic: "45102-3334567-3", contact: "0311-3334567", email: "shoaibahmedlaghari134@gmail.com", campus: "Saylani TITAN Sukkur Campus", course: "Modern Web Application Development", batch: 1, status: "Enrolled" },
    { roll: 469342, name: "Syed Hasnain Zaidi", father: "Syed Iqbal Zaidi", cnic: "45102-4334567-5", contact: "0312-4334567", email: "drzaidi156@gmail.com", campus: "SMIT Karachi Campus", course: "Cyber Security", batch: 4, status: "Dropped" },
    { roll: 469453, name: "Muhammad Badal", father: "Ghulam Nabi", cnic: "45102-5334567-7", contact: "0313-5334567", email: "my4089082@gmail.com", campus: "SMIT Lahore Campus", course: "App Development", batch: 2, status: "Enrolled" },
  ]);
  const [studentView, setStudentView] = useState("list"); // "list" | "add" | "detail"
  const [selectedAdminStudent, setSelectedAdminStudent] = useState(null);
  const [studentSearch, setStudentSearch] = useState("");
  const [studentCampusFilter, setStudentCampusFilter] = useState(role === "sub" ? admin.campus : "All");
  const [studentCourseFilter, setStudentCourseFilter] = useState("All");
  const [studentStatusFilter, setStudentStatusFilter] = useState("All");
  const [studentPage, setStudentPage] = useState(1);
  const STUDENT_PAGE_SIZE = 6;
  const [newStudent, setNewStudent] = useState({
    name: "", father: "", cnic: "", dob: "", gender: "Male", contact: "", email: "",
    campus: role === "sub" ? admin.campus : allCampusData[0].campus,
    course: allCourseData[0].course, batch: 1,
  });

  const studentCampusOptions = role === "sub" ? [admin.campus] : allCampusData.map((c) => c.campus);

  const filteredStudents = studentsData.filter((s) => {
    if (role === "sub" && s.campus !== admin.campus) return false;
    if (studentCampusFilter !== "All" && s.campus !== studentCampusFilter) return false;
    if (studentCourseFilter !== "All" && s.course !== studentCourseFilter) return false;
    if (studentStatusFilter !== "All" && s.status !== studentStatusFilter) return false;
    if (studentSearch.trim()) {
      const q = studentSearch.toLowerCase();
      if (!s.name.toLowerCase().includes(q) && !String(s.roll).includes(q) && !s.cnic.includes(q)) return false;
    }
    return true;
  });
  const studentMaxPage = Math.max(1, Math.ceil(filteredStudents.length / STUDENT_PAGE_SIZE));
  const studentPageData = filteredStudents.slice((studentPage - 1) * STUDENT_PAGE_SIZE, studentPage * STUDENT_PAGE_SIZE);

  const formatCNIC = (val) => {
    let v = val.replace(/\D/g, "");
    if (v.length > 12) v = v.slice(0, 5) + "-" + v.slice(5, 12) + "-" + v.slice(12, 13);
    else if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
    return v;
  };

  const handleAddStudent = () => {
    if (!newStudent.name.trim() || !newStudent.cnic.trim() || !newStudent.contact.trim()) {
      alert("Kindly fill Name, CNIC and Contact fields.");
      return;
    }
    const roll = 500000 + studentsData.length + 1;
    setStudentsData((prev) => [{ ...newStudent, roll, status: "Pending" }, ...prev]);
    setNewStudent({
      name: "", father: "", cnic: "", dob: "", gender: "Male", contact: "", email: "",
      campus: role === "sub" ? admin.campus : allCampusData[0].campus,
      course: allCourseData[0].course, batch: 1,
    });
    setStudentView("list");
    alert("Student added successfully! ✓");
  };

  const removeStudent = (roll) => {
    if (confirm("Remove this student record?")) {
      setStudentsData((prev) => prev.filter((s) => s.roll !== roll));
    }
  };

  // ══════════════════════════════════════════════════════════════
  // ── ATTENDANCE module ──
  // ══════════════════════════════════════════════════════════════
  const [attCampus, setAttCampus] = useState(role === "sub" ? admin.campus : "All");
  const [attCourse, setAttCourse] = useState("All");
  const [attDate, setAttDate] = useState("2026-07-29");
  const [attEdits, setAttEdits] = useState({});

  const attendanceStudents = studentsData.filter((s) => {
    if (role === "sub" && s.campus !== admin.campus) return false;
    if (attCampus !== "All" && s.campus !== attCampus) return false;
    if (attCourse !== "All" && s.course !== attCourse) return false;
    return s.status === "Enrolled";
  });
  const getAttMark = (roll) => attEdits[roll] ?? "unmarked";
  const markAtt = (roll, val) => setAttEdits((p) => ({ ...p, [roll]: val }));
  const attPresentCount = attendanceStudents.filter((s) => getAttMark(s.roll) === "present").length;
  const attAbsentCount = attendanceStudents.filter((s) => getAttMark(s.roll) === "absent").length;
  const attLeaveCount = attendanceStudents.filter((s) => getAttMark(s.roll) === "leave").length;

  // ══════════════════════════════════════════════════════════════
  // ── ADMINISTRATION (Slots) module ──
  // ══════════════════════════════════════════════════════════════
  const [slotsData, setSlotsData] = useState([
    { id: 1, course: "Modern Web Application Development", campus: "Saylani TITAN Sukkur Campus", batch: 1, gender: "Male", schedule: "Mon/Wed/Fri 02:00 PM - 04:00 PM", capacity: 45, enrolled: 42, status: "Closed" },
    { id: 2, course: "Modern Web Application Development", campus: "SMIT Ghotki Campus", batch: 3, gender: "Female", schedule: "Sat/Sun 08:00 AM - 10:00 AM", capacity: 30, enrolled: 30, status: "Closed" },
    { id: 3, course: "Little Geniuses: Coding, Design & AI Fun Lab", campus: "SMIT Ghotki Campus", batch: 1, gender: "Male", schedule: "Sat/Sun 04:00 PM - 06:00 PM", capacity: 15, enrolled: 4, status: "Open" },
    { id: 4, course: "Cyber Security", campus: "SMIT Karachi Campus", batch: 4, gender: "Male", schedule: "Tue/Thu 10:00 AM - 12:00 PM", capacity: 35, enrolled: 18, status: "Open" },
    { id: 5, course: "Digital Marketing", campus: "SMIT Lahore Campus", batch: 2, gender: "Female", schedule: "Mon/Wed 12:00 PM - 02:00 PM", capacity: 25, enrolled: 25, status: "Closed" },
    { id: 6, course: "Graphic Designing", campus: "SMIT Hyderabad Campus", batch: 3, gender: "Female", schedule: "Sat/Sun 10:00 AM - 12:00 PM", capacity: 20, enrolled: 6, status: "Open" },
    { id: 7, course: "Amazon Virtual Assistant", campus: "SMIT Multan Campus", batch: 1, gender: "Male", schedule: "Mon/Wed/Fri 04:00 PM - 06:00 PM", capacity: 25, enrolled: 9, status: "Open" },
    { id: 8, course: "App Development", campus: "SMIT Islamabad Campus", batch: 2, gender: "Male", schedule: "Tue/Thu 02:00 PM - 04:00 PM", capacity: 30, enrolled: 30, status: "Closed" },
  ]);
  const [slotCampusFilter, setSlotCampusFilter] = useState(role === "sub" ? admin.campus : "All");
  const [slotStatusFilter, setSlotStatusFilter] = useState("All");
  const [showAddSlot, setShowAddSlot] = useState(false);
  const [newSlot, setNewSlot] = useState({
    course: allCourseData[0].course, campus: role === "sub" ? admin.campus : allCampusData[0].campus,
    batch: 1, gender: "Male", schedule: "", capacity: 30,
  });

  const filteredSlots = slotsData.filter((s) => {
    if (role === "sub" && s.campus !== admin.campus) return false;
    if (slotCampusFilter !== "All" && s.campus !== slotCampusFilter) return false;
    if (slotStatusFilter !== "All" && s.status !== slotStatusFilter) return false;
    return true;
  });

  const toggleSlotStatus = (id) => {
    setSlotsData((prev) => prev.map((s) => s.id === id ? { ...s, status: s.status === "Open" ? "Closed" : "Open" } : s));
  };

  const handleAddSlot = () => {
    if (!newSlot.schedule.trim()) { alert("Kindly enter the schedule."); return; }
    setSlotsData((prev) => [{ ...newSlot, id: prev.length + 1, enrolled: 0, status: "Open" }, ...prev]);
    setNewSlot({ course: allCourseData[0].course, campus: role === "sub" ? admin.campus : allCampusData[0].campus, batch: 1, gender: "Male", schedule: "", capacity: 30 });
    setShowAddSlot(false);
    alert("New slot created! ✓");
  };

  // ══════════════════════════════════════════════════════════════
  // ── TRAINERS module ──
  // ══════════════════════════════════════════════════════════════
  const [trainersData, setTrainersData] = useState([
    { id: 1, name: "Sir Yasir Ali", email: "yasirlashari131@gmail.com", phone: "0303-3742231", campus: "Saylani TITAN Sukkur Campus", courses: "Modern Web Application Development", rate: "Rs 2500/hr", status: "Active" },
    { id: 2, name: "Sir Sammar Abbas", email: "sammar.abbas@saylani.org", phone: "0300-1112233", campus: "Saylani TITAN Sukkur Campus", courses: "Modern Web Application Development", rate: "Rs 2300/hr", status: "Active" },
    { id: 3, name: "Sir Rajesh Kumar", email: "rajesh.kumar@saylani.org", phone: "0301-2223344", campus: "Saylani TITAN Sukkur Campus", courses: "Modern Web Application Development", rate: "Rs 2300/hr", status: "Active" },
    { id: 4, name: "Miss Sana Malik", email: "sana.malik@saylani.org", phone: "0302-3334455", campus: "SMIT Ghotki Campus", courses: "Little Geniuses Fun Lab", rate: "Rs 1800/hr", status: "Active" },
    { id: 5, name: "Sir Bilal Ahmed", email: "bilal.ahmed@saylani.org", phone: "0303-4445566", campus: "SMIT Karachi Campus", courses: "Cyber Security", rate: "Rs 3000/hr", status: "Active" },
    { id: 6, name: "Miss Ayesha Noor", email: "ayesha.noor@saylani.org", phone: "0304-5556677", campus: "SMIT Lahore Campus", courses: "Digital Marketing", rate: "Rs 2200/hr", status: "Inactive" },
    { id: 7, name: "Sir Kamran Iqbal", email: "kamran.iqbal@saylani.org", phone: "0305-6667788", campus: "SMIT Hyderabad Campus", courses: "Graphic Designing", rate: "Rs 2000/hr", status: "Active" },
    { id: 8, name: "Sir Waqas Sheikh", email: "waqas.sheikh@saylani.org", phone: "0306-7778899", campus: "SMIT Multan Campus", courses: "Amazon Virtual Assistant", rate: "Rs 1900/hr", status: "Active" },
  ]);
  const [trainerView, setTrainerView] = useState("list"); // "list" | "add"
  const [trainerSearch, setTrainerSearch] = useState("");
  const [trainerCampusFilter, setTrainerCampusFilter] = useState(role === "sub" ? admin.campus : "All");
  const [newTrainer, setNewTrainer] = useState({
    name: "", email: "", phone: "", campus: role === "sub" ? admin.campus : allCampusData[0].campus,
    courses: allCourseData[0].course, rate: "",
  });

  const filteredTrainers = trainersData.filter((t) => {
    if (role === "sub" && t.campus !== admin.campus) return false;
    if (trainerCampusFilter !== "All" && t.campus !== trainerCampusFilter) return false;
    if (trainerSearch.trim() && !t.name.toLowerCase().includes(trainerSearch.toLowerCase())) return false;
    return true;
  });

  const handleAddTrainer = () => {
    if (!newTrainer.name.trim() || !newTrainer.email.trim()) { alert("Kindly fill Name and Email."); return; }
    setTrainersData((prev) => [{ ...newTrainer, id: prev.length + 1, status: "Active" }, ...prev]);
    setNewTrainer({ name: "", email: "", phone: "", campus: role === "sub" ? admin.campus : allCampusData[0].campus, courses: allCourseData[0].course, rate: "" });
    setTrainerView("list");
    alert("Trainer added successfully! ✓");
  };

  const toggleTrainerStatus = (id) => {
    setTrainersData((prev) => prev.map((t) => t.id === id ? { ...t, status: t.status === "Active" ? "Inactive" : "Active" } : t));
  };

  // ══════════════════════════════════════════════════════════════
  // ── UPDATION module (pending record-change requests) ──
  // ══════════════════════════════════════════════════════════════
  const [updationData, setUpdationData] = useState([
    { id: 1, roll: 469955, name: "Abdul Rafay", field: "Contact Number", oldValue: "0300-1112233", newValue: "0300-1234567", date: "Jul 25, 2026", status: "Pending" },
    { id: 2, roll: 467789, name: "Abdullah Indhar", field: "Email Address", oldValue: "abdullah.old@gmail.com", newValue: "indharabdullah30@gmail.com", date: "Jul 24, 2026", status: "Pending" },
    { id: 3, roll: 468526, name: "Alyan Mehmood Shah Syed", field: "Home Address", oldValue: "Old City, Sukkur", newValue: "New Housing Society, Sukkur", date: "Jul 22, 2026", status: "Approved" },
    { id: 4, roll: 472623, name: "Ajmal Dharejo", field: "Campus Transfer", oldValue: "SMIT Ghotki Campus", newValue: "Saylani TITAN Sukkur Campus", date: "Jul 20, 2026", status: "Rejected" },
    { id: 5, roll: 470278, name: "Abdullah Khan", field: "CNIC Correction", oldValue: "45102-0000000-0", newValue: "45102-4234567-7", date: "Jul 19, 2026", status: "Pending" },
    { id: 6, roll: 525033, name: "Ayan Arain", field: "Batch Change", oldValue: "Batch 2", newValue: "Batch 1", date: "Jul 17, 2026", status: "Approved" },
  ]);
  const [updationStatusFilter, setUpdationStatusFilter] = useState("All");

  const filteredUpdations = updationData.filter((u) => updationStatusFilter === "All" || u.status === updationStatusFilter);

  const resolveUpdation = (id, status) => {
    setUpdationData((prev) => prev.map((u) => u.id === id ? { ...u, status } : u));
  };

  // ══════════════════════════════════════════════════════════════

  const doLogout = () => {
    onLogout && onLogout();
  };

  // ── Styles ──
  const S = {
    page: { fontFamily: "'Segoe UI', Arial, sans-serif", background: "#f7f8fa", minHeight: "100vh" },

    // Shell
    shell: { display: "flex", alignItems: "stretch", minHeight: "100vh" },
    sidebar: {
      width: sidebarCollapsed ? "72px" : "230px", height: "100vh", position: "sticky", top: 0,
      background: "#fff", borderRight: "1px solid #eee", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "18px 0", boxSizing: "border-box", transition: "width 0.15s", flexShrink: 0,
    },
    sidebarTop: { padding: "0 16px" },
    logoRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "22px" },
    logoImg: { height: 30, width: "auto", objectFit: "contain" },
    collapseBtn: {
      width: "22px", height: "22px", borderRadius: "50%", border: "1px solid #e2e2e2", background: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#888", flexShrink: 0,
    },
    roleBadge: {
      margin: "0 16px 16px", padding: "6px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: "700",
      textAlign: "center", background: role === "super" ? "#eaf0fb" : "#fff7e0",
      color: role === "super" ? "#2f3d7e" : "#8a6d00",
    },
    navList: { display: "flex", flexDirection: "column", gap: "2px", marginTop: "4px" },
    navItem: (active) => ({
      display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", fontSize: "14px",
      fontWeight: active ? "600" : "500", color: active ? "#2f3d7e" : "#666",
      background: active ? "#eef0fb" : "transparent", borderRadius: "8px", margin: "0 8px", cursor: "pointer",
      whiteSpace: "nowrap", overflow: "hidden",
    }),
    sidebarUser: { position: "relative", padding: "12px 16px", borderTop: "1px solid #eee" },
    sidebarUserRow: { display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" },
    avatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", border: "1px solid #ddd", flexShrink: 0 },
    profileMenu: {
      position: "absolute", bottom: "62px", left: "12px", background: "#fff", border: "1px solid #eee",
      borderRadius: "10px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", padding: "6px", width: "160px", zIndex: 10,
    },
    profileMenuItem: { display: "flex", alignItems: "center", gap: "8px", padding: "9px 10px", fontSize: "13px", color: "#333", cursor: "pointer", borderRadius: "6px" },
    main: { flex: 1, minWidth: 0 },
    topRow: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 28px 0", flexWrap: "wrap", gap: "12px" },
    pageTitle: { fontSize: "26px", fontWeight: "700", color: "#111" },
    pageSub: { fontSize: "13px", color: "#999", marginTop: "4px" },

    statsRow: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", padding: "20px 28px 0" },
    statCard: {
      background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "16px 18px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    },
    statValue: { fontSize: "22px", fontWeight: "700", color: "#111" },
    statLabel: { fontSize: "12px", color: "#888", marginTop: "2px" },
    statIcon: (bg, color) => ({
      width: "36px", height: "36px", borderRadius: "50%", background: bg, color,
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }),

    pageBody: { padding: "24px 28px 40px" },
    chartsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
    chartCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
    chartHeaderRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
    chartTitle: { fontSize: "15px", fontWeight: "700", color: "#111" },
    sortBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", color: "#555", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
    barRow: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" },
    barLabel: { width: "150px", fontSize: "12px", color: "#333", flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    barTrack: { flex: 1, background: "#f2f2f2", borderRadius: "6px", height: "18px", overflow: "hidden" },
    barFill: (pct, color) => ({ height: "100%", width: `${pct}%`, background: color, borderRadius: "6px" }),
    barValue: { width: "40px", textAlign: "right", fontSize: "12px", fontWeight: "700", color: "#111", flexShrink: 0 },
    pagination: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px", marginTop: "14px", fontSize: "12px", color: "#666" },
    pageBtn: (disabled) => ({
      border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 10px", fontSize: "12px",
      cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1,
    }),

    placeholderWrap: { padding: "60px 28px", textAlign: "center", color: "#999" },
    placeholderCard: { background: "#fff", border: "1px dashed #ddd", borderRadius: "14px", padding: "60px 30px", maxWidth: "520px", margin: "0 auto" },

    // ── shared module styles (Students / Attendance / Administration / Trainers / Updation / Profile) ──
    filterRow: { display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" },
    searchInput: {
      display: "flex", alignItems: "center", gap: "8px", border: "1px solid #ddd", borderRadius: "8px",
      padding: "9px 14px", fontSize: "13px", width: "220px", color: "#333", background: "#fff",
    },
    searchInputField: { border: "none", outline: "none", fontSize: "13px", width: "100%", background: "transparent" },
    select: { border: "1px solid #ddd", borderRadius: "8px", padding: "9px 12px", fontSize: "13px", color: "#333", background: "#fff", cursor: "pointer" },
    addBtn: { background: "#3b6fe0", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 18px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" },
    outlineBtn: { background: "#fff", color: "#333", border: "1px solid #ddd", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" },
    wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
    table: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
    th: { textAlign: "left", color: "#888", fontWeight: "500", padding: "10px", borderBottom: "1px solid #eee", whiteSpace: "nowrap" },
    td: { padding: "12px 10px", borderBottom: "1px solid #f3f3f3", color: "#222", verticalAlign: "middle" },
    actionIcon: { cursor: "pointer", color: "#666", marginRight: "12px", display: "inline-flex" },
    badge: (kind) => {
      const map = {
        enrolled: { bg: "#e9fbef", color: "#1ca64c" },
        pending: { bg: "#fff7e0", color: "#8a6d00" },
        dropped: { bg: "#fdeaea", color: "#e0473e" },
        active: { bg: "#e9fbef", color: "#1ca64c" },
        inactive: { bg: "#f2f2f2", color: "#777" },
        open: { bg: "#e9fbef", color: "#1ca64c" },
        closed: { bg: "#fdeaea", color: "#e0473e" },
        present: { bg: "#e9fbef", color: "#1ca64c" },
        absent: { bg: "#fdeaea", color: "#e0473e" },
        leave: { bg: "#fff7e0", color: "#8a6d00" },
        approved: { bg: "#e9fbef", color: "#1ca64c" },
        rejected: { bg: "#fdeaea", color: "#e0473e" },
      };
      const s = map[kind.toLowerCase()] || map.pending;
      return { background: s.bg, color: s.color, borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "700", display: "inline-block", whiteSpace: "nowrap" };
    },
    modalOverlay: { position: "fixed", inset: 0, background: "rgba(15,18,30,0.45)", display: "flex", alignItems: "flex-start", justifyContent: "center", zIndex: 50, padding: "40px 16px", overflowY: "auto" },
    modalCard: { background: "#fff", borderRadius: "14px", padding: "26px", width: "100%", maxWidth: "640px", boxShadow: "0 10px 40px rgba(0,0,0,0.2)" },
    modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" },
    modalTitle: { fontSize: "18px", fontWeight: "700", color: "#111" },
    closeBtn: { border: "none", background: "#f2f2f2", borderRadius: "50%", width: "28px", height: "28px", cursor: "pointer", color: "#555", display: "flex", alignItems: "center", justifyContent: "center" },
    formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
    field: { display: "flex", flexDirection: "column", gap: "6px" },
    label: { fontSize: "13px", fontWeight: "600", color: "#333" },
    input: { border: "1px solid #ddd", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", color: "#222", outline: "none", boxSizing: "border-box" },
    formActions: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" },
    btnPrimary: { background: "#2f3d7e", color: "#fff", border: "none", borderRadius: "8px", padding: "11px 22px", fontSize: "14px", fontWeight: "700", cursor: "pointer" },
    btnSecondary: { background: "#fff", color: "#333", border: "1px solid #ddd", borderRadius: "8px", padding: "11px 22px", fontSize: "14px", fontWeight: "600", cursor: "pointer" },
    sectionCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px", marginBottom: "18px" },
    metaGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" },
    metaItem: { display: "flex", justifyContent: "space-between", fontSize: "13px", padding: "8px 0", borderBottom: "1px solid #f3f3f3" },
    metaLabel: { color: "#888" },
    metaValue: { color: "#111", fontWeight: "600" },
    backLink: { display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#2f3d7e", cursor: "pointer", marginBottom: "14px" },
    attBtnGroup: { display: "flex", gap: "6px" },
    attBtn: (active, kind) => {
      const colors = { present: "#22c55e", absent: "#e0473e", leave: "#e0a500" };
      const c = colors[kind];
      return {
        border: `1.5px solid ${active ? c : "#ddd"}`, background: active ? `${c}18` : "#fff", color: active ? c : "#555",
        borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: "700", cursor: "pointer",
      };
    },
    profileBanner: { height: "130px", background: "linear-gradient(120deg,#4f5fd6,#2f3d7e)", borderRadius: "14px 14px 0 0", position: "relative" },
    profileCardWrap: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "14px", overflow: "visible", marginBottom: "20px" },
    profileAvatarBig: { width: "88px", height: "88px", borderRadius: "50%", border: "4px solid #fff", position: "absolute", left: "28px", bottom: "-38px", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)" },
    profileInfoRow: { padding: "48px 28px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" },
    profileName: { fontSize: "21px", fontWeight: "700", color: "#111" },
    profileRoleTag: { display: "inline-block", background: "#f0f0f0", color: "#555", fontSize: "12px", fontWeight: "600", borderRadius: "6px", padding: "3px 10px", marginTop: "6px" },
    profileBtnRow: { display: "flex", gap: "10px" },
    profileGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
    infoLine: { display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "16px" },
    infoLineLabel: { fontSize: "12px", color: "#999" },
    infoLineValue: { fontSize: "14px", color: "#222", fontWeight: "500" },
    tinyAvatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#cfd9e8,#aab8cf)", flexShrink: 0 },
  };

  const ICONS = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    students: <><circle cx="9" cy="8" r="3" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><circle cx="18" cy="9" r="2.3" /><path d="M15.5 14.2c2.7.2 5 2.1 5 5.8" /></>,
    attendance: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" /></>,
    admin: <><path d="M12 2l8 4v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-4z" /><path d="M9 12l2 2 4-4" /></>,
    trainers: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>,
    updation: <><path d="M21 12a9 9 0 11-3-6.7" /><path d="M21 3v6h-6" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" /></>,
    logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
    chevronLeft: <path d="M15 19l-7-7 7-7" />,
    chevronRight: <path d="M9 5l7 7-7 7" />,
    sort: <path d="M8 9l4-5 4 5M8 15l4 5 4-5" />,
    book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
    city: <><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></>,
    campus: <><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M8 21V8M16 21V8M12 21V3l6 5" /></>,
    slot: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
    open: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
    search: <><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
    eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
    edit: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
    trash: <><path d="M3 6h18" /><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 6l10 7 10-7" /></>,
    phone: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.4 2.1L8 9.9a16 16 0 006 6l1.4-1.4a2 2 0 012.1-.4c.9.3 1.8.5 2.7.6a2 2 0 011.8 2z" />,
    id: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2" /><path d="M13 10h6M13 14h4" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    key: <><circle cx="8" cy="15" r="4" /><path d="M10.5 12.5L20 3M17 6l3 3M14 9l2 2" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
  };

  const Icon = ({ name, size = 17, strokeWidth = 2 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: "dashboard" },
    { key: "students", label: "Students", icon: "students" },
    { key: "attendance", label: "Attendance", icon: "attendance" },
    { key: "administration", label: "Administration", icon: "admin" },
    { key: "trainers", label: "Trainers", icon: "trainers" },
    { key: "updation", label: "Updation", icon: "updation" },
  ];

  const doLogoutClick = () => {
    doLogout();
  };

  // ── SHELL ──
  const Shell = ({ children, title, sub }) => (
    <div style={S.page}>
      <div style={S.shell}>
        <div style={S.sidebar}>
          <div>
            <div style={S.sidebarTop}>
              <div style={S.logoRow}>
                <img src={titanLogo} alt="TITAN" style={S.logoImg} />
                {!sidebarCollapsed && (
                  <div style={S.collapseBtn} onClick={() => setSidebarCollapsed(true)}>
                    <Icon name="chevronLeft" size={13} />
                  </div>
                )}
                {sidebarCollapsed && (
                  <div style={{ ...S.collapseBtn, marginLeft: "auto" }} onClick={() => setSidebarCollapsed(false)}>
                    <Icon name="chevronRight" size={13} />
                  </div>
                )}
              </div>
            </div>

            {!sidebarCollapsed && (
              <div style={S.roleBadge}>{admin.role}</div>
            )}

            <div style={S.navList}>
              {navItems.map((item) => (
                <div key={item.key} style={S.navItem(view === item.key)} onClick={() => setView(item.key)}>
                  <Icon name={item.icon} />
                  {!sidebarCollapsed && item.label}
                </div>
              ))}
            </div>
          </div>

          <div style={S.sidebarUser}>
            {profileMenuOpen && (
              <div style={S.profileMenu}>
                <div style={S.profileMenuItem} onClick={() => { setView("profile"); setProfileMenuOpen(false); }}>
                  <Icon name="user" size={15} /> Profile
                </div>
                <div style={S.profileMenuItem} onClick={doLogoutClick}>
                  <Icon name="logout" size={15} /> Log out
                </div>
              </div>
            )}
            <div style={S.sidebarUserRow} onClick={() => setProfileMenuOpen((v) => !v)}>
              <div style={S.avatar} />
              {!sidebarCollapsed && (
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "600", color: "#222" }}>{admin.name}</div>
                  <div style={{ fontSize: "11px", color: "#999" }}>{admin.role}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={S.main}>
          <div style={S.topRow}>
            <div>
              <div style={S.pageTitle}>{title}</div>
              {sub && <div style={S.pageSub}>{sub}</div>}
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );

  // ── DASHBOARD ──
  if (view === "dashboard") {
    return (
      <Shell
        title="Dashboard"
        sub={role === "sub" ? `Showing data for ${admin.campus}` : "Organization-wide overview"}
      >
        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.totalStudents.toLocaleString()}</div><div style={S.statLabel}>Total Students</div></div>
            <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="students" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.enrolledStudents.toLocaleString()}</div><div style={S.statLabel}>Enrolled Students</div></div>
            <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="user" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.courses}</div><div style={S.statLabel}>Courses</div></div>
            <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><Icon name="book" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.cities}</div><div style={S.statLabel}>Cities</div></div>
            <div style={S.statIcon("#fff7e0", "#e0a500")}><Icon name="city" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.campuses}</div><div style={S.statLabel}>Campuses</div></div>
            <div style={S.statIcon("#eaf0fb", "#2f3d7e")}><Icon name="campus" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.trainers}</div><div style={S.statLabel}>Trainers</div></div>
            <div style={S.statIcon("#fdeceb", "#e0473e")}><Icon name="trainers" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.activeSlots}</div><div style={S.statLabel}>Active Slots</div></div>
            <div style={S.statIcon("#e6f7fb", "#0aa5c2")}><Icon name="slot" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{summary.openSlots}</div><div style={S.statLabel}>Registration Open</div></div>
            <div style={S.statIcon("#e9fbef", "#1ca64c")}><Icon name="open" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.chartsGrid}>
            {/* Students per campus */}
            <div style={S.chartCard}>
              <div style={S.chartHeaderRow}>
                <div style={S.chartTitle}>Students per Campus</div>
                {role === "super" && (
                  <button style={S.sortBtn} onClick={() => setCampusSort((s) => (s === "desc" ? "asc" : "desc"))}>
                    <Icon name="sort" size={13} /> {campusSort === "desc" ? "High → Low" : "Low → High"}
                  </button>
                )}
              </div>
              {campusPageData.map((c, i) => (
                <div key={i} style={S.barRow}>
                  <span style={S.barLabel} title={c.campus}>{c.campus}</span>
                  <div style={S.barTrack}>
                    <div style={S.barFill((c.students / maxCampusVal) * 100, "#3b6fe0")} />
                  </div>
                  <span style={S.barValue}>{c.students}</span>
                </div>
              ))}
              {role === "super" && (
                <div style={S.pagination}>
                  <span>Page {campusPage} of {campusMaxPage}</span>
                  <button style={S.pageBtn(campusPage === 1)} disabled={campusPage === 1} onClick={() => setCampusPage((p) => Math.max(1, p - 1))}>Prev</button>
                  <button style={S.pageBtn(campusPage === campusMaxPage)} disabled={campusPage === campusMaxPage} onClick={() => setCampusPage((p) => Math.min(campusMaxPage, p + 1))}>Next</button>
                </div>
              )}
            </div>

            {/* Students per course */}
            <div style={S.chartCard}>
              <div style={S.chartHeaderRow}>
                <div style={S.chartTitle}>Students per Course</div>
                <button style={S.sortBtn} onClick={() => setCourseSort((s) => (s === "desc" ? "asc" : "desc"))}>
                  <Icon name="sort" size={13} /> {courseSort === "desc" ? "High → Low" : "Low → High"}
                </button>
              </div>
              {coursePageData.map((c, i) => (
                <div key={i} style={S.barRow}>
                  <span style={S.barLabel} title={c.course}>{c.course}</span>
                  <div style={S.barTrack}>
                    <div style={S.barFill((c.students / maxCourseVal) * 100, "#8b5cf6")} />
                  </div>
                  <span style={S.barValue}>{c.students}</span>
                </div>
              ))}
              <div style={S.pagination}>
                <span>Page {coursePage} of {courseMaxPage}</span>
                <button style={S.pageBtn(coursePage === 1)} disabled={coursePage === 1} onClick={() => setCoursePage((p) => Math.max(1, p - 1))}>Prev</button>
                <button style={S.pageBtn(coursePage === courseMaxPage)} disabled={coursePage === courseMaxPage} onClick={() => setCoursePage((p) => Math.min(courseMaxPage, p + 1))}>Next</button>
              </div>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ── STUDENTS VIEW ──
  // ══════════════════════════════════════════════════════════════
  if (view === "students") {
    return (
      <Shell title="Students" sub={role === "sub" ? `Showing data for ${admin.campus}` : "All campuses"}>
        <div style={{ padding: "20px 28px 0" }}>
          <div style={{ ...S.topRow, padding: 0, marginBottom: "16px" }}>
            <div style={S.filterRow}>
              <div style={S.searchInput}>
                <Icon name="search" size={14} />
                <input
                  style={S.searchInputField}
                  placeholder="Search name, roll or CNIC"
                  value={studentSearch}
                  onChange={(e) => { setStudentSearch(e.target.value); setStudentPage(1); }}
                />
              </div>
              {role === "super" && (
                <select style={S.select} value={studentCampusFilter} onChange={(e) => { setStudentCampusFilter(e.target.value); setStudentPage(1); }}>
                  <option value="All">All Campuses</option>
                  {studentCampusOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              )}
              <select style={S.select} value={studentCourseFilter} onChange={(e) => { setStudentCourseFilter(e.target.value); setStudentPage(1); }}>
                <option value="All">All Courses</option>
                {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
              </select>
              <select style={S.select} value={studentStatusFilter} onChange={(e) => { setStudentStatusFilter(e.target.value); setStudentPage(1); }}>
                <option value="All">All Status</option>
                <option value="Enrolled">Enrolled</option>
                <option value="Pending">Pending</option>
                <option value="Dropped">Dropped</option>
              </select>
            </div>
            <button style={S.addBtn} onClick={() => setStudentView("add")}>
              <Icon name="plus" size={14} /> Add Student
            </button>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.th}>Name</th>
                  <th style={S.th}>Roll #</th>
                  <th style={S.th}>CNIC</th>
                  <th style={S.th}>Contact</th>
                  {role === "super" && <th style={S.th}>Campus</th>}
                  <th style={S.th}>Course</th>
                  <th style={S.th}>Batch</th>
                  <th style={S.th}>Status</th>
                  <th style={S.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {studentPageData.map((s) => (
                  <tr key={s.roll}>
                    <td style={S.td}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={S.tinyAvatar} />
                        {s.name}
                      </div>
                    </td>
                    <td style={S.td}>{s.roll}</td>
                    <td style={S.td}>{s.cnic}</td>
                    <td style={S.td}>{s.contact}</td>
                    {role === "super" && <td style={S.td}>{s.campus}</td>}
                    <td style={S.td}>{s.course}</td>
                    <td style={S.td}>{s.batch}</td>
                    <td style={S.td}><span style={S.badge(s.status)}>{s.status}</span></td>
                    <td style={S.td}>
                      <span style={S.actionIcon} onClick={() => { setSelectedAdminStudent(s); setStudentView("detail"); }}><Icon name="eye" size={16} /></span>
                      <span style={S.actionIcon} onClick={() => removeStudent(s.roll)}><Icon name="trash" size={15} /></span>
                    </td>
                  </tr>
                ))}
                {studentPageData.length === 0 && (
                  <tr><td colSpan={9} style={{ ...S.td, textAlign: "center", color: "#999" }}>No students found for these filters.</td></tr>
                )}
              </tbody>
            </table>
            <div style={S.pagination}>
              <span>Showing {studentPageData.length ? (studentPage - 1) * STUDENT_PAGE_SIZE + 1 : 0}-{(studentPage - 1) * STUDENT_PAGE_SIZE + studentPageData.length} of {filteredStudents.length} records</span>
              <button style={S.pageBtn(studentPage === 1)} disabled={studentPage === 1} onClick={() => setStudentPage((p) => Math.max(1, p - 1))}>Prev</button>
              <span>Page {studentPage} of {studentMaxPage}</span>
              <button style={S.pageBtn(studentPage === studentMaxPage)} disabled={studentPage === studentMaxPage} onClick={() => setStudentPage((p) => Math.min(studentMaxPage, p + 1))}>Next</button>
            </div>
          </div>
        </div>

        {/* Add Student modal */}
        {studentView === "add" && (
          <div style={S.modalOverlay} onClick={() => setStudentView("list")}>
            <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
              <div style={S.modalHeader}>
                <div style={S.modalTitle}>Add New Student</div>
                <button style={S.closeBtn} onClick={() => setStudentView("list")}><Icon name="x" size={14} /></button>
              </div>
              <div style={S.formGrid}>
                <div style={S.field}>
                  <label style={S.label}>Full Name *</label>
                  <input style={S.input} value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Father Name</label>
                  <input style={S.input} value={newStudent.father} onChange={(e) => setNewStudent({ ...newStudent, father: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>CNIC *</label>
                  <input style={S.input} maxLength={15} value={newStudent.cnic} onChange={(e) => setNewStudent({ ...newStudent, cnic: formatCNIC(e.target.value) })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Date of Birth</label>
                  <input type="date" style={S.input} value={newStudent.dob} onChange={(e) => setNewStudent({ ...newStudent, dob: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Gender</label>
                  <select style={S.input} value={newStudent.gender} onChange={(e) => setNewStudent({ ...newStudent, gender: e.target.value })}>
                    <option>Male</option><option>Female</option>
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Contact *</label>
                  <input style={S.input} value={newStudent.contact} onChange={(e) => setNewStudent({ ...newStudent, contact: e.target.value })} placeholder="03XX-XXXXXXX" />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Email</label>
                  <input type="email" style={S.input} value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Campus</label>
                  <select style={S.input} disabled={role === "sub"} value={newStudent.campus} onChange={(e) => setNewStudent({ ...newStudent, campus: e.target.value })}>
                    {studentCampusOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Course</label>
                  <select style={S.input} value={newStudent.course} onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}>
                    {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Batch</label>
                  <input type="number" min={1} style={S.input} value={newStudent.batch} onChange={(e) => setNewStudent({ ...newStudent, batch: e.target.value })} />
                </div>
              </div>
              <div style={S.formActions}>
                <button style={S.btnSecondary} onClick={() => setStudentView("list")}>Cancel</button>
                <button style={S.btnPrimary} onClick={handleAddStudent}>Add Student</button>
              </div>
            </div>
          </div>
        )}

        {/* Student detail modal */}
        {studentView === "detail" && selectedAdminStudent && (
          <div style={S.modalOverlay} onClick={() => setStudentView("list")}>
            <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
              <div style={S.modalHeader}>
                <div style={S.modalTitle}>{selectedAdminStudent.name}</div>
                <button style={S.closeBtn} onClick={() => setStudentView("list")}><Icon name="x" size={14} /></button>
              </div>
              <div style={S.metaGrid}>
                <div style={S.metaItem}><span style={S.metaLabel}>Roll Number</span><span style={S.metaValue}>{selectedAdminStudent.roll}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Father Name</span><span style={S.metaValue}>{selectedAdminStudent.father || "—"}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>CNIC</span><span style={S.metaValue}>{selectedAdminStudent.cnic}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Contact</span><span style={S.metaValue}>{selectedAdminStudent.contact}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Email</span><span style={S.metaValue}>{selectedAdminStudent.email || "—"}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Campus</span><span style={S.metaValue}>{selectedAdminStudent.campus}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Course</span><span style={S.metaValue}>{selectedAdminStudent.course}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Batch</span><span style={S.metaValue}>{selectedAdminStudent.batch}</span></div>
                <div style={S.metaItem}><span style={S.metaLabel}>Status</span><span style={S.badge(selectedAdminStudent.status)}>{selectedAdminStudent.status}</span></div>
              </div>
              <div style={S.formActions}>
                <button style={S.btnSecondary} onClick={() => setStudentView("list")}>Close</button>
              </div>
            </div>
          </div>
        )}
      </Shell>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ── ATTENDANCE VIEW ──
  // ══════════════════════════════════════════════════════════════
  if (view === "attendance") {
    return (
      <Shell title="Attendance" sub={role === "sub" ? `Showing data for ${admin.campus}` : "All campuses"}>
        <div style={{ padding: "20px 28px 0" }}>
          <div style={S.filterRow}>
            {role === "super" && (
              <select style={S.select} value={attCampus} onChange={(e) => setAttCampus(e.target.value)}>
                <option value="All">All Campuses</option>
                {allCampusData.map((c) => <option key={c.campus} value={c.campus}>{c.campus}</option>)}
              </select>
            )}
            <select style={S.select} value={attCourse} onChange={(e) => setAttCourse(e.target.value)}>
              <option value="All">All Courses</option>
              {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
            </select>
            <input type="date" style={S.select} value={attDate} onChange={(e) => setAttDate(e.target.value)} />
          </div>
        </div>

        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{attendanceStudents.length}</div><div style={S.statLabel}>Total Students</div></div>
            <div style={S.statIcon("#f2f2f2", "#555")}><Icon name="students" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{attPresentCount}</div><div style={S.statLabel}>Present</div></div>
            <div style={S.statIcon("#e7f8ee", "#22c55e")}><Icon name="check" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{attLeaveCount}</div><div style={S.statLabel}>Leave</div></div>
            <div style={S.statIcon("#fff7e0", "#e0a500")}><Icon name="clock" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{attAbsentCount}</div><div style={S.statLabel}>Absent</div></div>
            <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px", textAlign: "center" }}>
              Attendance for {attDate} {attCourse !== "All" ? `— ${attCourse}` : ""}
            </div>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.th}>Roll #</th>
                  <th style={S.th}>Name</th>
                  {role === "super" && attCampus === "All" && <th style={S.th}>Campus</th>}
                  <th style={S.th}>Course</th>
                  <th style={{ ...S.th, textAlign: "right" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceStudents.map((s) => (
                  <tr key={s.roll}>
                    <td style={S.td}>{s.roll}</td>
                    <td style={S.td}>{s.name}</td>
                    {role === "super" && attCampus === "All" && <td style={S.td}>{s.campus}</td>}
                    <td style={S.td}>{s.course}</td>
                    <td style={{ ...S.td, textAlign: "right" }}>
                      <div style={{ display: "inline-flex", ...S.attBtnGroup }}>
                        <button style={S.attBtn(getAttMark(s.roll) === "present", "present")} onClick={() => markAtt(s.roll, "present")}>Present</button>
                        <button style={S.attBtn(getAttMark(s.roll) === "leave", "leave")} onClick={() => markAtt(s.roll, "leave")}>Leave</button>
                        <button style={S.attBtn(getAttMark(s.roll) === "absent", "absent")} onClick={() => markAtt(s.roll, "absent")}>Absent</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {attendanceStudents.length === 0 && (
                  <tr><td colSpan={5} style={{ ...S.td, textAlign: "center", color: "#999" }}>No enrolled students for these filters.</td></tr>
                )}
              </tbody>
            </table>
            {attendanceStudents.length > 0 && (
              <button style={{ ...S.btnPrimary, marginTop: "16px" }} onClick={() => alert("Attendance saved successfully! ✓")}>Save Attendance</button>
            )}
          </div>
        </div>
      </Shell>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ── ADMINISTRATION (Slots) VIEW ──
  // ══════════════════════════════════════════════════════════════
  if (view === "administration") {
    return (
      <Shell title="Administration" sub="Manage course slots and registration status">
        <div style={{ padding: "20px 28px 0" }}>
          <div style={{ ...S.topRow, padding: 0, marginBottom: "16px" }}>
            <div style={S.filterRow}>
              {role === "super" && (
                <select style={S.select} value={slotCampusFilter} onChange={(e) => setSlotCampusFilter(e.target.value)}>
                  <option value="All">All Campuses</option>
                  {allCampusData.map((c) => <option key={c.campus} value={c.campus}>{c.campus}</option>)}
                </select>
              )}
              <select style={S.select} value={slotStatusFilter} onChange={(e) => setSlotStatusFilter(e.target.value)}>
                <option value="All">All Status</option>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            <button style={S.addBtn} onClick={() => setShowAddSlot(true)}>
              <Icon name="plus" size={14} /> Add New Slot
            </button>
          </div>
        </div>

        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{filteredSlots.length}</div><div style={S.statLabel}>Total Slots</div></div>
            <div style={S.statIcon("#eaf0fb", "#2f3d7e")}><Icon name="slot" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{filteredSlots.filter((s) => s.status === "Open").length}</div><div style={S.statLabel}>Registration Open</div></div>
            <div style={S.statIcon("#e9fbef", "#1ca64c")}><Icon name="open" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{filteredSlots.filter((s) => s.status === "Closed").length}</div><div style={S.statLabel}>Closed</div></div>
            <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{filteredSlots.reduce((s, c) => s + c.enrolled, 0)}</div><div style={S.statLabel}>Total Enrolled</div></div>
            <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><Icon name="students" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.th}>Course</th>
                  {role === "super" && <th style={S.th}>Campus</th>}
                  <th style={S.th}>Batch</th>
                  <th style={S.th}>Gender</th>
                  <th style={S.th}>Schedule</th>
                  <th style={S.th}>Enrolled / Capacity</th>
                  <th style={S.th}>Status</th>
                  <th style={S.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSlots.map((s) => (
                  <tr key={s.id}>
                    <td style={S.td}>{s.course}</td>
                    {role === "super" && <td style={S.td}>{s.campus}</td>}
                    <td style={S.td}>{s.batch}</td>
                    <td style={S.td}>{s.gender}</td>
                    <td style={S.td}>{s.schedule}</td>
                    <td style={S.td}>{s.enrolled} / {s.capacity}</td>
                    <td style={S.td}><span style={S.badge(s.status)}>{s.status}</span></td>
                    <td style={S.td}>
                      <button style={S.outlineBtn} onClick={() => toggleSlotStatus(s.id)}>
                        {s.status === "Open" ? "Close" : "Reopen"}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredSlots.length === 0 && (
                  <tr><td colSpan={8} style={{ ...S.td, textAlign: "center", color: "#999" }}>No slots found for these filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showAddSlot && (
          <div style={S.modalOverlay} onClick={() => setShowAddSlot(false)}>
            <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
              <div style={S.modalHeader}>
                <div style={S.modalTitle}>Add New Slot</div>
                <button style={S.closeBtn} onClick={() => setShowAddSlot(false)}><Icon name="x" size={14} /></button>
              </div>
              <div style={S.formGrid}>
                <div style={S.field}>
                  <label style={S.label}>Course</label>
                  <select style={S.input} value={newSlot.course} onChange={(e) => setNewSlot({ ...newSlot, course: e.target.value })}>
                    {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Campus</label>
                  <select style={S.input} disabled={role === "sub"} value={newSlot.campus} onChange={(e) => setNewSlot({ ...newSlot, campus: e.target.value })}>
                    {(role === "sub" ? [admin.campus] : allCampusData.map((c) => c.campus)).map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Batch</label>
                  <input type="number" min={1} style={S.input} value={newSlot.batch} onChange={(e) => setNewSlot({ ...newSlot, batch: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Gender</label>
                  <select style={S.input} value={newSlot.gender} onChange={(e) => setNewSlot({ ...newSlot, gender: e.target.value })}>
                    <option>Male</option><option>Female</option>
                  </select>
                </div>
                <div style={{ ...S.field, gridColumn: "1 / -1" }}>
                  <label style={S.label}>Schedule</label>
                  <input style={S.input} placeholder="e.g. Mon/Wed/Fri 02:00 PM - 04:00 PM" value={newSlot.schedule} onChange={(e) => setNewSlot({ ...newSlot, schedule: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Capacity</label>
                  <input type="number" min={1} style={S.input} value={newSlot.capacity} onChange={(e) => setNewSlot({ ...newSlot, capacity: e.target.value })} />
                </div>
              </div>
              <div style={S.formActions}>
                <button style={S.btnSecondary} onClick={() => setShowAddSlot(false)}>Cancel</button>
                <button style={S.btnPrimary} onClick={handleAddSlot}>Create Slot</button>
              </div>
            </div>
          </div>
        )}
      </Shell>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ── TRAINERS VIEW ──
  // ══════════════════════════════════════════════════════════════
  if (view === "trainers") {
    return (
      <Shell title="Trainers" sub={role === "sub" ? `Showing data for ${admin.campus}` : "All campuses"}>
        <div style={{ padding: "20px 28px 0" }}>
          <div style={{ ...S.topRow, padding: 0, marginBottom: "16px" }}>
            <div style={S.filterRow}>
              <div style={S.searchInput}>
                <Icon name="search" size={14} />
                <input style={S.searchInputField} placeholder="Search trainer name" value={trainerSearch} onChange={(e) => setTrainerSearch(e.target.value)} />
              </div>
              {role === "super" && (
                <select style={S.select} value={trainerCampusFilter} onChange={(e) => setTrainerCampusFilter(e.target.value)}>
                  <option value="All">All Campuses</option>
                  {allCampusData.map((c) => <option key={c.campus} value={c.campus}>{c.campus}</option>)}
                </select>
              )}
            </div>
            <button style={S.addBtn} onClick={() => setTrainerView("add")}>
              <Icon name="plus" size={14} /> Add Trainer
            </button>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.th}>Name</th>
                  <th style={S.th}>Email</th>
                  <th style={S.th}>Phone</th>
                  {role === "super" && <th style={S.th}>Campus</th>}
                  <th style={S.th}>Course(s)</th>
                  <th style={S.th}>Hourly Rate</th>
                  <th style={S.th}>Status</th>
                  <th style={S.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrainers.map((t) => (
                  <tr key={t.id}>
                    <td style={S.td}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={S.tinyAvatar} />
                        {t.name}
                      </div>
                    </td>
                    <td style={S.td}>{t.email}</td>
                    <td style={S.td}>{t.phone}</td>
                    {role === "super" && <td style={S.td}>{t.campus}</td>}
                    <td style={S.td}>{t.courses}</td>
                    <td style={S.td}>{t.rate}</td>
                    <td style={S.td}><span style={S.badge(t.status)}>{t.status}</span></td>
                    <td style={S.td}>
                      <button style={S.outlineBtn} onClick={() => toggleTrainerStatus(t.id)}>
                        {t.status === "Active" ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredTrainers.length === 0 && (
                  <tr><td colSpan={8} style={{ ...S.td, textAlign: "center", color: "#999" }}>No trainers found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {trainerView === "add" && (
          <div style={S.modalOverlay} onClick={() => setTrainerView("list")}>
            <div style={S.modalCard} onClick={(e) => e.stopPropagation()}>
              <div style={S.modalHeader}>
                <div style={S.modalTitle}>Add New Trainer</div>
                <button style={S.closeBtn} onClick={() => setTrainerView("list")}><Icon name="x" size={14} /></button>
              </div>
              <div style={S.formGrid}>
                <div style={S.field}>
                  <label style={S.label}>Full Name *</label>
                  <input style={S.input} value={newTrainer.name} onChange={(e) => setNewTrainer({ ...newTrainer, name: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Email *</label>
                  <input type="email" style={S.input} value={newTrainer.email} onChange={(e) => setNewTrainer({ ...newTrainer, email: e.target.value })} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Phone</label>
                  <input style={S.input} value={newTrainer.phone} onChange={(e) => setNewTrainer({ ...newTrainer, phone: e.target.value })} placeholder="03XX-XXXXXXX" />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Hourly Rate</label>
                  <input style={S.input} value={newTrainer.rate} onChange={(e) => setNewTrainer({ ...newTrainer, rate: e.target.value })} placeholder="Rs 2000/hr" />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Campus</label>
                  <select style={S.input} disabled={role === "sub"} value={newTrainer.campus} onChange={(e) => setNewTrainer({ ...newTrainer, campus: e.target.value })}>
                    {(role === "sub" ? [admin.campus] : allCampusData.map((c) => c.campus)).map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div style={S.field}>
                  <label style={S.label}>Course</label>
                  <select style={S.input} value={newTrainer.courses} onChange={(e) => setNewTrainer({ ...newTrainer, courses: e.target.value })}>
                    {allCourseData.map((c) => <option key={c.course} value={c.course}>{c.course}</option>)}
                  </select>
                </div>
              </div>
              <div style={S.formActions}>
                <button style={S.btnSecondary} onClick={() => setTrainerView("list")}>Cancel</button>
                <button style={S.btnPrimary} onClick={handleAddTrainer}>Add Trainer</button>
              </div>
            </div>
          </div>
        )}
      </Shell>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ── UPDATION VIEW (pending record-change requests) ──
  // ══════════════════════════════════════════════════════════════
  if (view === "updation") {
    return (
      <Shell title="Updation" sub="Review and resolve student record change requests">
        <div style={{ padding: "20px 28px 0" }}>
          <div style={S.filterRow}>
            <select style={S.select} value={updationStatusFilter} onChange={(e) => setUpdationStatusFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{updationData.filter((u) => u.status === "Pending").length}</div><div style={S.statLabel}>Pending Requests</div></div>
            <div style={S.statIcon("#fff7e0", "#8a6d00")}><Icon name="clock" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{updationData.filter((u) => u.status === "Approved").length}</div><div style={S.statLabel}>Approved</div></div>
            <div style={S.statIcon("#e9fbef", "#1ca64c")}><Icon name="check" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{updationData.filter((u) => u.status === "Rejected").length}</div><div style={S.statLabel}>Rejected</div></div>
            <div style={S.statIcon("#fdeaea", "#e0473e")}><Icon name="x" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div><div style={S.statValue}>{updationData.length}</div><div style={S.statLabel}>Total Requests</div></div>
            <div style={S.statIcon("#eaf0fb", "#2f3d7e")}><Icon name="updation" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <table style={S.table}>
              <thead>
                <tr>
                  <th style={S.th}>Student</th>
                  <th style={S.th}>Roll #</th>
                  <th style={S.th}>Field</th>
                  <th style={S.th}>Old Value</th>
                  <th style={S.th}>New Value</th>
                  <th style={S.th}>Date</th>
                  <th style={S.th}>Status</th>
                  <th style={S.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUpdations.map((u) => (
                  <tr key={u.id}>
                    <td style={S.td}>{u.name}</td>
                    <td style={S.td}>{u.roll}</td>
                    <td style={S.td}>{u.field}</td>
                    <td style={{ ...S.td, color: "#999" }}>{u.oldValue}</td>
                    <td style={S.td}>{u.newValue}</td>
                    <td style={S.td}>{u.date}</td>
                    <td style={S.td}><span style={S.badge(u.status)}>{u.status}</span></td>
                    <td style={S.td}>
                      {u.status === "Pending" ? (
                        <>
                          <span style={{ ...S.actionIcon, color: "#1ca64c" }} onClick={() => resolveUpdation(u.id, "Approved")}><Icon name="check" size={16} /></span>
                          <span style={{ ...S.actionIcon, color: "#e0473e" }} onClick={() => resolveUpdation(u.id, "Rejected")}><Icon name="x" size={16} /></span>
                        </>
                      ) : (
                        <span style={{ color: "#bbb", fontSize: "12px" }}>Resolved</span>
                      )}
                    </td>
                  </tr>
                ))}
                {filteredUpdations.length === 0 && (
                  <tr><td colSpan={8} style={{ ...S.td, textAlign: "center", color: "#999" }}>No requests found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Shell>
    );
  }

  // ══════════════════════════════════════════════════════════════
  // ── PROFILE VIEW ──
  // ══════════════════════════════════════════════════════════════
  if (view === "profile") {
    return (
      <Shell title="Profile">
        <div style={{ padding: "24px 28px 40px" }}>
          <div style={S.profileCardWrap}>
            <div style={S.profileBanner}>
              <div style={S.profileAvatarBig} />
            </div>
            <div style={S.profileInfoRow}>
              <div>
                <div style={S.profileName}>{admin.name}</div>
                <div style={S.profileRoleTag}>{admin.role}</div>
              </div>
              <div style={S.profileBtnRow}>
                <button style={{ ...S.addBtn }} onClick={() => alert("Edit profile form goes here")}>
                  <Icon name="user" size={14} /> Edit Profile
                </button>
              </div>
            </div>
          </div>

          <div style={S.profileGrid}>
            <div style={S.sectionCard}>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px" }}>Personal Information</div>
              <div style={S.infoLine}>
                <Icon name="mail" size={16} />
                <div>
                  <div style={S.infoLineLabel}>Email</div>
                  <div style={S.infoLineValue}>{admin.email}</div>
                </div>
              </div>
              <div style={S.infoLine}>
                <Icon name="id" size={16} />
                <div>
                  <div style={S.infoLineLabel}>Role</div>
                  <div style={S.infoLineValue}>{admin.role}</div>
                </div>
              </div>
              {role === "sub" && (
                <div style={S.infoLine}>
                  <Icon name="campus" size={16} />
                  <div>
                    <div style={S.infoLineLabel}>Campus</div>
                    <div style={S.infoLineValue}>{admin.campus}</div>
                  </div>
                </div>
              )}
              {role === "super" && (
                <div style={S.infoLine}>
                  <Icon name="city" size={16} />
                  <div>
                    <div style={S.infoLineLabel}>Access Scope</div>
                    <div style={S.infoLineValue}>All campuses ({allCampusData.length})</div>
                  </div>
                </div>
              )}
            </div>

            <div style={S.sectionCard}>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#111", marginBottom: "14px" }}>Security</div>
              <button style={S.outlineBtn} onClick={() => alert("Update password form goes here")}>
                <Icon name="key" size={14} /> Update Password
              </button>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  return null;
}