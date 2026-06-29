// // import smitLogo from "./assets/smit.png

// export default function StudentDashboard({ onLogout }) {
//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//   };

//   const S = {
//     page: {
//       fontFamily: "'Segoe UI', Arial, sans-serif",
//       background: "#f5f7fa",
//       minHeight: "100vh",
//     },
//     // ── Navbar ──
//     navbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "10px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     logo: { height: "36px", objectFit: "contain" },
//     logoFallback: {
//       fontSize: "22px",
//       fontWeight: "800",
//       color: "#1a73e8",
//       letterSpacing: "1px",
//     },
//     searchWrap: {
//       display: "flex",
//       alignItems: "center",
//       background: "#f5f5f5",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       gap: "8px",
//       width: "260px",
//       border: "1px solid #e0e0e0",
//     },
//     searchInput: {
//       border: "none",
//       background: "transparent",
//       outline: "none",
//       fontSize: "14px",
//       color: "#333",
//       width: "100%",
//     },
//     enrolledBadge: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       fontSize: "14px",
//       fontWeight: "500",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//     },
//     navRight: { display: "flex", alignItems: "center", gap: "16px" },
//     feedbackBtn: {
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 18px",
//       fontSize: "14px",
//       background: "#fff",
//       cursor: "pointer",
//       color: "#333",
//     },
//     logoutBtn: {
//       background: "#1a1a2e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "8px 12px",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//     },
//     // ── Body ──
//     body: { padding: "28px" },
//     // ── Card ──
//     card: {
//       background: "#fff",
//       borderRadius: "12px",
//       padding: "24px",
//       maxWidth: "740px",
//       boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
//       border: "1px solid #ebebeb",
//     },
//     cardHeader: {
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "flex-start",
//       marginBottom: "4px",
//     },
//     courseTitle: { fontSize: "20px", fontWeight: "700", color: "#111" },
//     enrolledTag: {
//       border: "1px solid #bbb",
//       borderRadius: "6px",
//       padding: "3px 12px",
//       fontSize: "12px",
//       fontWeight: "600",
//       color: "#333",
//       letterSpacing: "0.5px",
//     },
//     courseCode: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       fontSize: "13px",
//       color: "#666",
//       marginBottom: "16px",
//     },
//     // ── Progress ──
//     progressRow: {
//       display: "flex",
//       justifyContent: "space-between",
//       fontSize: "13px",
//       color: "#555",
//       marginBottom: "6px",
//     },
//     progressTrack: {
//       background: "#e0e0e0",
//       borderRadius: "99px",
//       height: "8px",
//       marginBottom: "18px",
//       overflow: "hidden",
//     },
//     progressFill: {
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${student.progress}%`,
//       transition: "width 0.6s ease",
//     },
//     // ── Meta grid ──
//     metaGrid: {
//       display: "grid",
//       gridTemplateColumns: "1fr 1fr",
//       gap: "8px 0",
//       marginBottom: "18px",
//     },
//     metaItem: {
//       display: "flex",
//       alignItems: "center",
//       gap: "7px",
//       fontSize: "14px",
//       color: "#333",
//     },
//     metaIcon: { color: "#555", fontSize: "15px" },
//     metaLabel: { color: "#888" },
//     metaValue: { fontWeight: "500", color: "#111" },
//     // ── View Details btn ──
//     viewBtn: {
//       width: "100%",
//       padding: "11px",
//       background: "#fff",
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       fontSize: "14px",
//       fontWeight: "500",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: "8px",
//       color: "#222",
//     },
//   };

//   return (
//     <div style={S.page}>
//       {/* Navbar */}
//       <div style={S.navbar}>
//         {/* Logo */}
//         <img
//           src={smitLogo}
//           alt="SMIT"
//           style={S.logo}
//           onError={(e) => {
//             e.target.style.display = "none";
//             e.target.nextSibling.style.display = "block";
//           }}
//         />
//         <span style={{ ...S.logoFallback, display: "none" }}>SMiT</span>

//         {/* Search */}
//         <div style={S.searchWrap}>
//           <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
//             stroke="#999" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//           </svg>
//           <input style={S.searchInput} placeholder="Search Course" />
//         </div>

//         {/* Enrolled filter */}
//         <div style={S.enrolledBadge}>
//           ENROLLED
//           <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
//             stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//           </svg>
//         </div>

//         {/* Right side */}
//         <div style={S.navRight}>
//           <button style={S.feedbackBtn}>Feedback</button>
//           <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//             <svg width="18" height="18" fill="none" viewBox="0 0 24 24"
//               stroke="currentColor" strokeWidth="2">
//               <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//               <polyline points="16 17 21 12 16 7" />
//               <line x1="21" y1="12" x2="9" y2="12" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Body */}
//       <div style={S.body}>
//         <div style={S.card}>
//           {/* Header */}
//           <div style={S.cardHeader}>
//             <div style={S.courseTitle}>{student.course}</div>
//             <div style={S.enrolledTag}>ENROLLED</div>
//           </div>

//           {/* Course code */}
//           <div style={S.courseCode}>
//             <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
//               stroke="currentColor" strokeWidth="2">
//               <rect x="3" y="3" width="18" height="18" rx="2" />
//               <path d="M3 9h18M9 21V9" />
//             </svg>
//             {student.code}
//           </div>

//           {/* Progress */}
//           <div style={S.progressRow}>
//             <span>Progress</span>
//             <span>{student.progress}% Completed</span>
//           </div>
//           <div style={S.progressTrack}>
//             <div style={S.progressFill} />
//           </div>

//           {/* Meta */}
//           <div style={S.metaGrid}>
//             <div style={S.metaItem}>
//               <span style={S.metaIcon}>#</span>
//               <span style={S.metaLabel}>Batch:</span>
//               <span style={S.metaValue}>{student.batch}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
//                 stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="8" r="4" />
//                 <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//               </svg>
//               <span style={S.metaLabel}>Roll:</span>
//               <span style={S.metaValue}>{student.roll}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
//                 stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>Campus:</span>
//               <span style={S.metaValue}>{student.campus}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24"
//                 stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>City:</span>
//               <span style={S.metaValue}>{student.city}</span>
//             </div>
//           </div>

//           {/* View Details */}
//           <button style={S.viewBtn}>
//             <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
//               stroke="currentColor" strokeWidth="2">
//               <circle cx="12" cy="12" r="3" />
//               <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//             </svg>
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// export default function StudentDashboard({ onLogout }) {
//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//   };

//   const S = {
//     page: {
//       fontFamily: "'Segoe UI', Arial, sans-serif",
//       background: "#f5f7fa",
//       minHeight: "100vh",
//     },
//     navbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "10px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     logoText: {
//       fontSize: "22px",
//       fontWeight: "800",
//       letterSpacing: "1px",
//     },
//     searchWrap: {
//       display: "flex",
//       alignItems: "center",
//       background: "#f5f5f5",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       gap: "8px",
//       width: "260px",
//       border: "1px solid #e0e0e0",
//     },
//     searchInput: {
//       border: "none",
//       background: "transparent",
//       outline: "none",
//       fontSize: "14px",
//       color: "#333",
//       width: "100%",
//     },
//     enrolledBadge: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       fontSize: "14px",
//       fontWeight: "500",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//     },
//     navRight: { display: "flex", alignItems: "center", gap: "16px" },
//     feedbackBtn: {
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 18px",
//       fontSize: "14px",
//       background: "#fff",
//       cursor: "pointer",
//       color: "#333",
//     },
//     logoutBtn: {
//       background: "#1a1a2e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "8px 12px",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//     },
//     body: { padding: "28px" },
//     card: {
//       background: "#fff",
//       borderRadius: "12px",
//       padding: "24px",
//       maxWidth: "740px",
//       boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
//       border: "1px solid #ebebeb",
//     },
//     cardHeader: {
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "flex-start",
//       marginBottom: "4px",
//     },
//     courseTitle: { fontSize: "20px", fontWeight: "700", color: "#111" },
//     enrolledTag: {
//       border: "1px solid #bbb",
//       borderRadius: "6px",
//       padding: "3px 12px",
//       fontSize: "12px",
//       fontWeight: "600",
//       color: "#333",
//       letterSpacing: "0.5px",
//     },
//     courseCode: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       fontSize: "13px",
//       color: "#666",
//       marginBottom: "16px",
//     },
//     progressRow: {
//       display: "flex",
//       justifyContent: "space-between",
//       fontSize: "13px",
//       color: "#555",
//       marginBottom: "6px",
//     },
//     progressTrack: {
//       background: "#e0e0e0",
//       borderRadius: "99px",
//       height: "8px",
//       marginBottom: "18px",
//       overflow: "hidden",
//     },
//     progressFill: {
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${student.progress}%`,
//     },
//     metaGrid: {
//       display: "grid",
//       gridTemplateColumns: "1fr 1fr",
//       gap: "8px 0",
//       marginBottom: "18px",
//     },
//     metaItem: {
//       display: "flex",
//       alignItems: "center",
//       gap: "7px",
//       fontSize: "14px",
//       color: "#333",
//     },
//     metaLabel: { color: "#888" },
//     metaValue: { fontWeight: "500", color: "#111" },
//     viewBtn: {
//       width: "100%",
//       padding: "11px",
//       background: "#fff",
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       fontSize: "14px",
//       fontWeight: "500",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: "8px",
//       color: "#222",
//     },
//   };

//   // SMiT SVG Logo
//   const SmitLogo = () => (
//     <svg width="80" height="36" viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
//       <text x="0" y="28" fontSize="28" fontWeight="900" fontFamily="Arial, sans-serif">
//         <tspan fill="#00aaff">S</tspan>
//         <tspan fill="#333">M</tspan>
//         <tspan fill="#ff4444">i</tspan>
//         <tspan fill="#333">T</tspan>
//       </text>
//     </svg>
//   );

//   return (
//     <div style={S.page}>
//       {/* Navbar */}
//       <div style={S.navbar}>
//         <SmitLogo />

//         <div style={S.searchWrap}>
//           <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//           </svg>
//           <input style={S.searchInput} placeholder="Search Course" />
//         </div>

//         <div style={S.enrolledBadge}>
//           ENROLLED
//           <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//           </svg>
//         </div>

//         <div style={S.navRight}>
//           <button style={S.feedbackBtn}>Feedback</button>
//           <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//             <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//               <polyline points="16 17 21 12 16 7" />
//               <line x1="21" y1="12" x2="9" y2="12" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Body */}
//       <div style={S.body}>
//         <div style={S.card}>
//           <div style={S.cardHeader}>
//             <div style={S.courseTitle}>{student.course}</div>
//             <div style={S.enrolledTag}>ENROLLED</div>
//           </div>

//           <div style={S.courseCode}>
//             <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <rect x="3" y="3" width="18" height="18" rx="2" />
//               <path d="M3 9h18M9 21V9" />
//             </svg>
//             {student.code}
//           </div>

//           <div style={S.progressRow}>
//             <span>Progress</span>
//             <span>{student.progress}% Completed</span>
//           </div>
//           <div style={S.progressTrack}>
//             <div style={S.progressFill} />
//           </div>

//           <div style={S.metaGrid}>
//             <div style={S.metaItem}>
//               <span style={{ color: "#555" }}>#</span>
//               <span style={S.metaLabel}>Batch:</span>
//               <span style={S.metaValue}>{student.batch}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="8" r="4" />
//                 <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//               </svg>
//               <span style={S.metaLabel}>Roll:</span>
//               <span style={S.metaValue}>{student.roll}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>Campus:</span>
//               <span style={S.metaValue}>{student.campus}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>City:</span>
//               <span style={S.metaValue}>{student.city}</span>
//             </div>
//           </div>

//           <button style={S.viewBtn}>
//             <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <circle cx="12" cy="12" r="3" />
//               <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//             </svg>
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }





// export default function StudentDashboard({ onLogout }) {
//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//   };

//   const S = {
//     page: {
//       fontFamily: "'Segoe UI', Arial, sans-serif",
//       background: "#f5f7fa",
//       minHeight: "100vh",
//     },
//     navbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "10px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     logoText: {
//       fontSize: "22px",
//       fontWeight: "800",
//       letterSpacing: "1px",
//     },
//     searchWrap: {
//       display: "flex",
//       alignItems: "center",
//       background: "#f5f5f5",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       gap: "8px",
//       width: "260px",
//       border: "1px solid #e0e0e0",
//     },
//     searchInput: {
//       border: "none",
//       background: "transparent",
//       outline: "none",
//       fontSize: "14px",
//       color: "#333",
//       width: "100%",
//     },
//     enrolledBadge: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       fontSize: "14px",
//       fontWeight: "500",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//     },
//     navRight: { display: "flex", alignItems: "center", gap: "16px" },
//     feedbackBtn: {
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 18px",
//       fontSize: "14px",
//       background: "#fff",
//       cursor: "pointer",
//       color: "#333",
//     },
//     logoutBtn: {
//       background: "#1a1a2e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "8px 12px",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//     },
//     body: { padding: "28px" },
//     card: {
//       background: "#fff",
//       borderRadius: "12px",
//       padding: "24px",
//       maxWidth: "740px",
//       boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
//       border: "1px solid #ebebeb",
//     },
//     cardHeader: {
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "flex-start",
//       marginBottom: "4px",
//     },
//     courseTitle: { fontSize: "20px", fontWeight: "700", color: "#111" },
//     enrolledTag: {
//       border: "1px solid #bbb",
//       borderRadius: "6px",
//       padding: "3px 12px",
//       fontSize: "12px",
//       fontWeight: "600",
//       color: "#333",
//       letterSpacing: "0.5px",
//     },
//     courseCode: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       fontSize: "13px",
//       color: "#666",
//       marginBottom: "16px",
//     },
//     progressRow: {
//       display: "flex",
//       justifyContent: "space-between",
//       fontSize: "13px",
//       color: "#555",
//       marginBottom: "6px",
//     },
//     progressTrack: {
//       background: "#e0e0e0",
//       borderRadius: "99px",
//       height: "8px",
//       marginBottom: "18px",
//       overflow: "hidden",
//     },
//     progressFill: {
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${student.progress}%`,
//     },
//     metaGrid: {
//       display: "grid",
//       gridTemplateColumns: "1fr 1fr",
//       gap: "8px 0",
//       marginBottom: "18px",
//     },
//     metaItem: {
//       display: "flex",
//       alignItems: "center",
//       gap: "7px",
//       fontSize: "14px",
//       color: "#333",
//     },
//     metaLabel: { color: "#888" },
//     metaValue: { fontWeight: "500", color: "#111" },
//     viewBtn: {
//       width: "100%",
//       padding: "11px",
//       background: "#fff",
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       fontSize: "14px",
//       fontWeight: "500",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: "8px",
//       color: "#222",
//     },
//   };

//   // SMiT SVG Logo
//   const SmitLogo = () => (
//     <svg width="80" height="36" viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
//       <text x="0" y="28" fontSize="28" fontWeight="900" fontFamily="Arial, sans-serif">
//         <tspan fill="#00aaff">S</tspan>
//         <tspan fill="#333">M</tspan>
//         <tspan fill="#ff4444">i</tspan>
//         <tspan fill="#333">T</tspan>
//       </text>
//     </svg>
//   );

//   return (
//     <div style={S.page}>
//       {/* Navbar */}
//       <div style={S.navbar}>
//         <SmitLogo />

//         <div style={S.searchWrap}>
//           <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//           </svg>
//           <input style={S.searchInput} placeholder="Search Course" />
//         </div>

//         <div style={S.enrolledBadge}>
//           ENROLLED
//           <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//           </svg>
//         </div>

//         <div style={S.navRight}>
//           <button style={S.feedbackBtn}>Feedback</button>
//           {/* ✅ Logout button — wapas student login par */}
//           <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//             <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//               <polyline points="16 17 21 12 16 7" />
//               <line x1="21" y1="12" x2="9" y2="12" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Body */}
//       <div style={S.body}>
//         <div style={S.card}>
//           <div style={S.cardHeader}>
//             <div style={S.courseTitle}>{student.course}</div>
//             <div style={S.enrolledTag}>ENROLLED</div>
//           </div>

//           <div style={S.courseCode}>
//             <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <rect x="3" y="3" width="18" height="18" rx="2" />
//               <path d="M3 9h18M9 21V9" />
//             </svg>
//             {student.code}
//           </div>

//           <div style={S.progressRow}>
//             <span>Progress</span>
//             <span>{student.progress}% Completed</span>
//           </div>
//           <div style={S.progressTrack}>
//             <div style={S.progressFill} />
//           </div>

//           <div style={S.metaGrid}>
//             <div style={S.metaItem}>
//               <span style={{ color: "#555" }}>#</span>
//               <span style={S.metaLabel}>Batch:</span>
//               <span style={S.metaValue}>{student.batch}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="8" r="4" />
//                 <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//               </svg>
//               <span style={S.metaLabel}>Roll:</span>
//               <span style={S.metaValue}>{student.roll}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>Campus:</span>
//               <span style={S.metaValue}>{student.campus}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>City:</span>
//               <span style={S.metaValue}>{student.city}</span>
//             </div>
//           </div>

//           <button style={S.viewBtn}>
//             <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <circle cx="12" cy="12" r="3" />
//               <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//             </svg>
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }export default function StudentDashboard({ onLogout }) {
//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//   };

//   const S = {
//     page: {
//       fontFamily: "'Segoe UI', Arial, sans-serif",
//       background: "#f5f7fa",
//       minHeight: "100vh",
//     },
//     navbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "10px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     logoText: {
//       fontSize: "22px",
//       fontWeight: "800",
//       letterSpacing: "1px",
//     },
//     searchWrap: {
//       display: "flex",
//       alignItems: "center",
//       background: "#f5f5f5",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       gap: "8px",
//       width: "260px",
//       border: "1px solid #e0e0e0",
//     },
//     searchInput: {
//       border: "none",
//       background: "transparent",
//       outline: "none",
//       fontSize: "14px",
//       color: "#333",
//       width: "100%",
//     },
//     enrolledBadge: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 14px",
//       fontSize: "14px",
//       fontWeight: "500",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//     },
//     navRight: { display: "flex", alignItems: "center", gap: "16px" },
//     feedbackBtn: {
//       border: "1px solid #ccc",
//       borderRadius: "8px",
//       padding: "7px 18px",
//       fontSize: "14px",
//       background: "#fff",
//       cursor: "pointer",
//       color: "#333",
//     },
//     logoutBtn: {
//       background: "#1a1a2e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "8px 12px",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//     },
//     body: { padding: "28px" },
//     card: {
//       background: "#fff",
//       borderRadius: "12px",
//       padding: "24px",
//       maxWidth: "740px",
//       boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
//       border: "1px solid #ebebeb",
//     },
//     cardHeader: {
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "flex-start",
//       marginBottom: "4px",
//     },
//     courseTitle: { fontSize: "20px", fontWeight: "700", color: "#111" },
//     enrolledTag: {
//       border: "1px solid #bbb",
//       borderRadius: "6px",
//       padding: "3px 12px",
//       fontSize: "12px",
//       fontWeight: "600",
//       color: "#333",
//       letterSpacing: "0.5px",
//     },
//     courseCode: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       fontSize: "13px",
//       color: "#666",
//       marginBottom: "16px",
//     },
//     progressRow: {
//       display: "flex",
//       justifyContent: "space-between",
//       fontSize: "13px",
//       color: "#555",
//       marginBottom: "6px",
//     },
//     progressTrack: {
//       background: "#e0e0e0",
//       borderRadius: "99px",
//       height: "8px",
//       marginBottom: "18px",
//       overflow: "hidden",
//     },
//     progressFill: {
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${student.progress}%`,
//     },
//     metaGrid: {
//       display: "grid",
//       gridTemplateColumns: "1fr 1fr",
//       gap: "8px 0",
//       marginBottom: "18px",
//     },
//     metaItem: {
//       display: "flex",
//       alignItems: "center",
//       gap: "7px",
//       fontSize: "14px",
//       color: "#333",
//     },
//     metaLabel: { color: "#888" },
//     metaValue: { fontWeight: "500", color: "#111" },
//     viewBtn: {
//       width: "100%",
//       padding: "11px",
//       background: "#fff",
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       fontSize: "14px",
//       fontWeight: "500",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: "8px",
//       color: "#222",
//     },
//   };

//   // SMiT SVG Logo
//   const SmitLogo = () => (
//     <svg width="80" height="36" viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
//       <text x="0" y="28" fontSize="28" fontWeight="900" fontFamily="Arial, sans-serif">
//         <tspan fill="#00aaff">S</tspan>
//         <tspan fill="#333">M</tspan>
//         <tspan fill="#ff4444">i</tspan>
//         <tspan fill="#333">T</tspan>
//       </text>
//     </svg>
//   );

//   return (
//     <div style={S.page}>
//       {/* Navbar */}
//       <div style={S.navbar}>
//         <SmitLogo />

//         <div style={S.searchWrap}>
//           <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//           </svg>
//           <input style={S.searchInput} placeholder="Search Course" />
//         </div>

//         <div style={S.enrolledBadge}>
//           ENROLLED
//           <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//           </svg>
//         </div>

//         <div style={S.navRight}>
//           <button style={S.feedbackBtn}>Feedback</button>
//           {/* ✅ Logout button — wapas student login par */}
//           <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//             <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//               <polyline points="16 17 21 12 16 7" />
//               <line x1="21" y1="12" x2="9" y2="12" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Body */}
//       <div style={S.body}>
//         <div style={S.card}>
//           <div style={S.cardHeader}>
//             <div style={S.courseTitle}>{student.course}</div>
//             <div style={S.enrolledTag}>ENROLLED</div>
//           </div>

//           <div style={S.courseCode}>
//             <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <rect x="3" y="3" width="18" height="18" rx="2" />
//               <path d="M3 9h18M9 21V9" />
//             </svg>
//             {student.code}
//           </div>

//           <div style={S.progressRow}>
//             <span>Progress</span>
//             <span>{student.progress}% Completed</span>
//           </div>
//           <div style={S.progressTrack}>
//             <div style={S.progressFill} />
//           </div>

//           <div style={S.metaGrid}>
//             <div style={S.metaItem}>
//               <span style={{ color: "#555" }}>#</span>
//               <span style={S.metaLabel}>Batch:</span>
//               <span style={S.metaValue}>{student.batch}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="8" r="4" />
//                 <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//               </svg>
//               <span style={S.metaLabel}>Roll:</span>
//               <span style={S.metaValue}>{student.roll}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>Campus:</span>
//               <span style={S.metaValue}>{student.campus}</span>
//             </div>
//             <div style={S.metaItem}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                 <circle cx="12" cy="9" r="2.5" />
//               </svg>
//               <span style={S.metaLabel}>City:</span>
//               <span style={S.metaValue}>{student.city}</span>
//             </div>
//           </div>

//           <button style={S.viewBtn}>
//             <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <circle cx="12" cy="12" r="3" />
//               <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//             </svg>
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }






export default function StudentDashboard({ onLogout }) {
  const student = {
    course: "Modern Web Application Development",
    code: "WMA",
    batch: 1,
    roll: 477692,
    campus: "Saylani TITAN Sukkur Campus",
    city: "Sukkur",
    progress: 80,
  };

  const S = {
    page: {
      fontFamily: "'Segoe UI', Arial, sans-serif",
      background: "#f5f7fa",
      minHeight: "100vh",
    },
    navbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 28px",
      background: "#fff",
      borderBottom: "1px solid #eee",
    },
    logoText: {
      fontSize: "22px",
      fontWeight: "800",
      letterSpacing: "1px",
    },
    searchWrap: {
      display: "flex",
      alignItems: "center",
      background: "#f5f5f5",
      borderRadius: "8px",
      padding: "7px 14px",
      gap: "8px",
      width: "260px",
      border: "1px solid #e0e0e0",
    },
    searchInput: {
      border: "none",
      background: "transparent",
      outline: "none",
      fontSize: "14px",
      color: "#333",
      width: "100%",
    },
    enrolledBadge: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "7px 14px",
      fontSize: "14px",
      fontWeight: "500",
      color: "#333",
      background: "#fff",
      cursor: "pointer",
    },
    navRight: { display: "flex", alignItems: "center", gap: "16px" },
    feedbackBtn: {
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "7px 18px",
      fontSize: "14px",
      background: "#fff",
      cursor: "pointer",
      color: "#333",
    },
    logoutBtn: {
      background: "#1a1a2e",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "8px 12px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    body: { padding: "28px" },
    card: {
      background: "#fff",
      borderRadius: "12px",
      padding: "24px",
      maxWidth: "740px",
      boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
      border: "1px solid #ebebeb",
    },
    cardHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "4px",
    },
    courseTitle: { fontSize: "20px", fontWeight: "700", color: "#111" },
    enrolledTag: {
      border: "1px solid #bbb",
      borderRadius: "6px",
      padding: "3px 12px",
      fontSize: "12px",
      fontWeight: "600",
      color: "#333",
      letterSpacing: "0.5px",
    },
    courseCode: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "13px",
      color: "#666",
      marginBottom: "16px",
    },
    progressRow: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: "13px",
      color: "#555",
      marginBottom: "6px",
    },
    progressTrack: {
      background: "#e0e0e0",
      borderRadius: "99px",
      height: "8px",
      marginBottom: "18px",
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      background: "#22c55e",
      borderRadius: "99px",
      width: `${student.progress}%`,
    },
    metaGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "8px 0",
      marginBottom: "18px",
    },
    metaItem: {
      display: "flex",
      alignItems: "center",
      gap: "7px",
      fontSize: "14px",
      color: "#333",
    },
    metaLabel: { color: "#888" },
    metaValue: { fontWeight: "500", color: "#111" },
    viewBtn: {
      width: "100%",
      padding: "11px",
      background: "#fff",
      border: "1px solid #ddd",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      color: "#222",
    },
  };

  // SMiT SVG Logo
  const SmitLogo = () => (
    <svg width="80" height="36" viewBox="0 0 80 36" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="28" fontSize="28" fontWeight="900" fontFamily="Arial, sans-serif">
        <tspan>T</tspan>
        <tspan>I</tspan>
        <tspan>T</tspan>
        <tspan>A</tspan>
        <tspan>N</tspan>

        {/* <h1>Titan</h1> */}
      </text>
    </svg>
  );

  return (
    <div style={S.page}>
      {/* Navbar */}
      <div style={S.navbar}>
        <SmitLogo />

        <div style={S.searchWrap}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
          </svg>
          <input style={S.searchInput} placeholder="Search Course" />
        </div>

        <div style={S.enrolledBadge}>
          ENROLLED
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <div style={S.navRight}>
          <button style={S.feedbackBtn}>Feedback</button>
          {/* ✅ Logout button — wapas student login par */}
          <button style={S.logoutBtn} onClick={onLogout} title="Logout">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={S.body}>
        <div style={S.card}>
          <div style={S.cardHeader}>
            <div style={S.courseTitle}>{student.course}</div>
            <div style={S.enrolledTag}>ENROLLED</div>
          </div>

          <div style={S.courseCode}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
            {student.code}
          </div>

          <div style={S.progressRow}>
            <span>Progress</span>
            <span>{student.progress}% Completed</span>
          </div>
          <div style={S.progressTrack}>
            <div style={S.progressFill} />
          </div>

          <div style={S.metaGrid}>
            <div style={S.metaItem}>
              <span style={{ color: "#555" }}>#</span>
              <span style={S.metaLabel}>Batch:</span>
              <span style={S.metaValue}>{student.batch}</span>
            </div>
            <div style={S.metaItem}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <span style={S.metaLabel}>Roll:</span>
              <span style={S.metaValue}>{student.roll}</span>
            </div>
            <div style={S.metaItem}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span style={S.metaLabel}>Campus:</span>
              <span style={S.metaValue}>{student.campus}</span>
            </div>
            <div style={S.metaItem}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span style={S.metaLabel}>City:</span>
              <span style={S.metaValue}>{student.city}</span>
            </div>
          </div>

          <button style={S.viewBtn}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            </svg>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}