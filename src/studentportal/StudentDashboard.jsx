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






// export default function StudentDashboard({ onLogout }) {
//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "TITAN Sukkur Campus",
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
//         <tspan>T</tspan>
//         <tspan>I</tspan>
//         <tspan>T</tspan>
//         <tspan>A</tspan>
//         <tspan>N</tspan>

//         {/* <h1>Titan</h1> */}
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









// import { useState } from "react";

// export default function StudentDashboard({ onLogout }) {
//   const [view, setView] = useState("home"); // "home" | "details"

//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//     name: "Abdul Rafay",
//   };

//   const detail = {
//     attendancePresent: 87,
//     attendanceTotal: 104,
//     assignmentDone: 2,
//     assignmentTotal: 16,
//     progress: 83,
//     roll: 469955,
//     schedule: [
//       { day: "Sun", date: "28", active: false },
//       { day: "Mon", date: "29", active: true },
//       { day: "Tue", date: "30", active: false },
//       { day: "Wed", date: "01", active: true },
//       { day: "Thu", date: "02", active: false },
//       { day: "Fri", date: "03", active: true },
//       { day: "Sat", date: "04", active: false },
//     ],
//     fee: {
//       month: "Jun 2026",
//       amount: "Rs: 1000 /-",
//       type: "Monthly",
//       dueDate: "08-Jun-2026",
//       voucherId: "202606469955",
//       status: "PAID",
//     },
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
//     progressFill: (pct) => ({
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${pct}%`,
//     }),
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

//     // ── Details / Dashboard layout ──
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
//     sidebarLogoRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: "26px",
//     },
//     collapseBtn: {
//       width: "22px",
//       height: "22px",
//       borderRadius: "50%",
//       border: "1px solid #e2e2e2",
//       background: "#fff",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       cursor: "pointer",
//       color: "#888",
//       flexShrink: 0,
//     },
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
//     sidebarUser: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 20px",
//       borderTop: "1px solid #eee",
//     },
//     avatar: {
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       objectFit: "cover",
//       background: "linear-gradient(135deg,#cfd9e8,#aab8cf)",
//       border: "1px solid #ddd",
//       flexShrink: 0,
//     },
//     main: { flex: 1, minWidth: 0 },
//     topbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "16px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#888" },
//     breadcrumbActive: { color: "#222", fontWeight: "600" },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0" },
//     statCard: {
//       width: "230px",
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
//       width: "38px",
//       height: "38px",
//       borderRadius: "50%",
//       background: bg,
//       color,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//     }),
//     contentRow: { display: "flex", gap: "18px", padding: "20px 28px", alignItems: "flex-start" },
//     leftCol: { flex: 1 },
//     rightCol: { width: "300px", display: "flex", flexDirection: "column", gap: "18px" },
//     sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "10px" },
//     courseCard: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//     },
//     timeChips: { display: "flex", gap: "10px", margin: "12px 0 16px" },
//     timeChip: {
//       background: "#fff",
//       border: "1px solid #dde",
//       borderRadius: "8px",
//       padding: "6px 12px",
//       fontSize: "12px",
//       color: "#333",
//     },
//     sideCard: {
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 18px",
//     },
//     sideCardTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     dayGrid: { display: "flex", flexWrap: "wrap", gap: "8px" },
//     dayCell: (active) => ({
//       width: "44px",
//       height: "44px",
//       borderRadius: "8px",
//       background: active ? "#22c55e" : "#f2f2f2",
//       color: active ? "#fff" : "#555",
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       fontSize: "11px",
//       fontWeight: "600",
//     }),
//     tabRow: { display: "flex", gap: "4px", background: "#f5f5f5", borderRadius: "8px", padding: "4px", marginBottom: "12px" },
//     tabBtn: (active) => ({
//       flex: 1,
//       padding: "8px 0",
//       fontSize: "13px",
//       fontWeight: "500",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//       background: active ? "#fff" : "transparent",
//       color: active ? "#111" : "#888",
//       boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
//     }),
//     emptyState: { textAlign: "center", color: "#999", fontSize: "13px", padding: "16px 0" },
//     feeTable: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     feeTh: { textAlign: "left", color: "#888", fontWeight: "500", padding: "8px 10px", borderBottom: "1px solid #eee" },
//     feeTd: { padding: "10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
//     statusPaid: { background: "#e9fbef", color: "#1ca64c", borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
//     copyBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 8px", cursor: "pointer" },
//   };

//   // ── SMIT logo ──
//   const SmitLogo = () => (
//     <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
//       <span style={{ fontSize: "22px", fontWeight: "900", color: "#2f8fdb", fontFamily: "Arial" }}>
//         SM<span style={{ color: "#22c55e" }}>i</span>T
//       </span>
//       <span style={{ fontSize: "8px", letterSpacing: "1px", color: "#888", fontWeight: "600" }}>
//         SAYLANI MASS IT TRAINING
//       </span>
//     </div>
//   );

//   // ── TITAN text logo (home navbar) ──
//   const TitanTextLogo = () => (
//     <span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.5px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//       TITAN
//     </span>
//   );

//   const ICONS = {
//     dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
//     progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
//     clipboard: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /></>,
//     check: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//   };

//   const NavIcon = ({ name }) => (
//     <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "dashboard", label: "Dashboard", icon: "dashboard" },
//     { key: "progress", label: "Progress", icon: "progress" },
//     { key: "attendance", label: "Attendance", icon: "calendar" },
//     { key: "payment", label: "Payment", icon: "money" },
//     { key: "assignment", label: "Assignment", icon: "clipboard" },
//     { key: "quiz", label: "Quiz", icon: "check" },
//   ];

//   // ── Topbar shared across home/details ──
//   const Topbar = ({ logo = "titan" }) => (
//     <div style={S.navbar}>
//       {logo === "titan" ? <TitanTextLogo /> : <SmitLogo />}
//       <div style={S.searchWrap}>
//         <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//           <circle cx="11" cy="11" r="8" />
//           <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//         </svg>
//         <input style={S.searchInput} placeholder="Search Course" />
//       </div>
//       <div style={S.enrolledBadge}>
//         ENROLLED
//         <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//           <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//         </svg>
//       </div>
//       <div style={S.navRight}>
//         <button style={S.feedbackBtn}>Feedback</button>
//         <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//           <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//             <polyline points="16 17 21 12 16 7" />
//             <line x1="21" y1="12" x2="9" y2="12" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );

//   // ── HOME VIEW ──
//   if (view === "home") {
//     return (
//       <div style={S.page}>
//         <Topbar />
//         <div style={S.body}>
//           <div style={S.card}>
//             <div style={S.cardHeader}>
//               <div style={S.courseTitle}>{student.course}</div>
//               <div style={S.enrolledTag}>ENROLLED</div>
//             </div>

//             <div style={S.courseCode}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <path d="M3 9h18M9 21V9" />
//               </svg>
//               {student.code}
//             </div>

//             <div style={S.progressRow}>
//               <span>Progress</span>
//               <span>{student.progress}% Completed</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(student.progress)} />
//             </div>

//             <div style={S.metaGrid}>
//               <div style={S.metaItem}>
//                 <span style={{ color: "#555" }}>#</span>
//                 <span style={S.metaLabel}>Batch:</span>
//                 <span style={S.metaValue}>{student.batch}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <circle cx="12" cy="8" r="4" />
//                   <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                 </svg>
//                 <span style={S.metaLabel}>Roll:</span>
//                 <span style={S.metaValue}>{student.roll}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>Campus:</span>
//                 <span style={S.metaValue}>{student.campus}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>City:</span>
//                 <span style={S.metaValue}>{student.city}</span>
//               </div>
//             </div>

//             <button style={S.viewBtn} onClick={() => setView("details")}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="12" r="3" />
//                 <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//               </svg>
//               View Details
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── DETAILS VIEW (Dashboard with sidebar) ──
//   return (
//     <div style={S.shell}>
//       {/* Sidebar */}
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.sidebarLogoRow}>
//               <SmitLogo />
//               <div style={S.collapseBtn}>
//                 <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div
//                 key={item.key}
//                 style={S.navItem(item.key === "dashboard")}
//                 onClick={() => item.key === "dashboard" && setView("details")}
//               >
//                 <NavIcon name={item.icon} />
//                 {item.label}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={S.sidebarUser}>
//           <div style={S.avatar} />
//           <span style={{ fontSize: "13px", fontWeight: "500", color: "#222" }}>{student.name}</span>
//         </div>
//       </div>

//       {/* Main */}
//       <div style={S.main}>
//         <div style={S.topbar}>
//           <div style={S.breadcrumb}>
//             <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" />
//             </svg>
//             <span style={{ cursor: "pointer" }} onClick={() => setView("home")}>Home</span>
//             <span>›</span>
//             <span style={S.breadcrumbActive}>{student.course}</span>
//           </div>
//           <button style={S.feedbackBtn}>
//             <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M21 11.5a8.38 8.38 0 01-1.9 5.4A8.5 8.5 0 0112 20a8.38 8.38 0 01-5.4-1.9L3 19l1.5-3.6A8.38 8.38 0 013 12a8.5 8.5 0 014-7.1A8.38 8.38 0 0112 4a8.5 8.5 0 018.5 7.5z" />
//               </svg>
//               Feedback
//             </span>
//           </button>
//         </div>

//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{detail.attendancePresent}/{detail.attendanceTotal}</div>
//               <div style={S.statLabel}>Attendance</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}>
//               <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="12" r="9" />
//                 <path d="M12 7v5l3 3" />
//               </svg>
//             </div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{detail.assignmentDone}/{detail.assignmentTotal}</div>
//               <div style={S.statLabel}>Assignment</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}>
//               <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
//                 <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
//               </svg>
//             </div>
//           </div>
//         </div>

//         <div style={S.contentRow}>
//           <div style={S.leftCol}>
//             <div style={S.sectionLabel}>Active Course</div>
//             <div style={S.courseCard}>
//               <div style={S.cardHeader}>
//                 <div style={S.courseTitle}>{student.course}</div>
//                 <div style={{ ...S.enrolledTag, background: "#fff" }}>ENROLLED</div>
//               </div>
//               <div style={S.timeChips}>
//                 <span style={S.timeChip}>Mon 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Wed 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Fri 02:00 PM - 04:00 PM</span>
//               </div>

//               <div style={S.progressRow}>
//                 <span>Progress</span>
//                 <span>{detail.progress}% Completed</span>
//               </div>
//               <div style={S.progressTrack}>
//                 <div style={S.progressFill(detail.progress)} />
//               </div>

//               <div style={S.metaGrid}>
//                 <div style={S.metaItem}>
//                   <span style={{ color: "#555" }}>#</span>
//                   <span style={S.metaLabel}>Batch:</span>
//                   <span style={S.metaValue}>{student.batch}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <circle cx="12" cy="8" r="4" />
//                     <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                   </svg>
//                   <span style={S.metaLabel}>Roll:</span>
//                   <span style={S.metaValue}>{detail.roll}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>Campus:</span>
//                   <span style={S.metaValue}>{student.campus}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>City:</span>
//                   <span style={S.metaValue}>{student.city}</span>
//                 </div>
//               </div>
//             </div>

//             <div style={S.sectionLabel}>Fee</div>
//             <div style={S.sideCard}>
//               <table style={S.feeTable}>
//                 <thead>
//                   <tr>
//                     <th style={S.feeTh}>Month</th>
//                     <th style={S.feeTh}>Amount</th>
//                     <th style={S.feeTh}>Type</th>
//                     <th style={S.feeTh}>Due date</th>
//                     <th style={S.feeTh}>Voucher ID</th>
//                     <th style={S.feeTh}>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td style={S.feeTd}>{detail.fee.month}</td>
//                     <td style={S.feeTd}>{detail.fee.amount}</td>
//                     <td style={S.feeTd}>{detail.fee.type}</td>
//                     <td style={S.feeTd}>{detail.fee.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {detail.fee.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(detail.fee.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusPaid}>{detail.fee.status}</span>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div style={S.rightCol}>
//             <div style={S.sideCard}>
//               <div style={S.sideCardTitle}>
//                 <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <rect x="3" y="4" width="18" height="18" rx="2" />
//                   <path d="M16 2v4M8 2v4M3 10h18" />
//                 </svg>
//                 Class Schedule
//               </div>
//               <div style={S.dayGrid}>
//                 {detail.schedule.map((d, i) => (
//                   <div key={i} style={S.dayCell(d.active)}>
//                     <span>{d.day}</span>
//                     <span>{d.date}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div style={S.sideCard}>
//               <div style={S.tabRow}>
//                 <button style={S.tabBtn(false)}>Assignments</button>
//                 <button style={S.tabBtn(true)}>Quizzes</button>
//                 <button style={S.tabBtn(false)}>Events</button>
//               </div>
//               <div style={S.emptyState}>No upcoming quizzes</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }









// import { useState } from "react";

// export default function StudentDashboard({ onLogout }) {
//   // "home" | "details" | "progress" | "attendance" | "payment" | "assignment" | "quiz"
//   const [view, setView] = useState("home");

//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//     name: "Abdul Rafay",
//   };

//   const detail = {
//     attendancePresent: 87,
//     attendanceTotal: 104,
//     assignmentDone: 2,
//     assignmentTotal: 16,
//     progress: 83,
//     roll: 469955,
//     schedule: [
//       { day: "Sun", date: "28", active: false },
//       { day: "Mon", date: "29", active: true },
//       { day: "Tue", date: "30", active: false },
//       { day: "Wed", date: "01", active: true },
//       { day: "Thu", date: "02", active: false },
//       { day: "Fri", date: "03", active: true },
//       { day: "Sat", date: "04", active: false },
//     ],
//     fee: {
//       month: "Jun 2026",
//       amount: "Rs: 1000 /-",
//       type: "Monthly",
//       dueDate: "08-Jun-2026",
//       voucherId: "202606469955",
//       status: "PAID",
//     },
//   };

//   // ── Progress data ──
//   const progressStats = { total: 81, completed: 67, pending: 14 };
//   const progressModules = [
//     { name: "Web Designing Module", done: 20, total: 20, pct: 100, complete: true },
//     { name: "Front-End Development", done: 31, total: 31, pct: 100, complete: true },
//     { name: "Modern Front-End Development", done: 13, total: 14, pct: 93, complete: false },
//     { name: "Back-End Development", done: 3, total: 16, pct: 19, complete: false },
//   ];

//   // ── Attendance data ──
//   const attendanceStats = { total: 105, present: 88, leave: 0, absent: 17, pct: 84 };
//   const attendanceRows = [{ cls: 1, date: "Wed, Jul 1, 2026", status: "PRESENT" }];

//   // ── Payment / fee history ──
//   const feeHistory = [
//     { month: "Jun 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jun-2026", voucherId: "202606469955", status: "PAID" },
//     { month: "May 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "15-May-2026", voucherId: "202605469955", status: "PAID" },
//     { month: "Apr 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "18-Apr-2026", voucherId: "202604469955", status: "PAID" },
//     { month: "Mar 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Mar-2026", voucherId: "202603469955", status: "PAID" },
//     { month: "Feb 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Feb-2026", voucherId: "202602469955", status: "PAID" },
//     { month: "Jan 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jan-2026", voucherId: "202601469955", status: "PAID" },
//   ];

//   // ── Assignment data ──
//   const assignmentStats = { total: 17, submitted: 2, approved: 2, notApproved: 0 };
//   const assignments = [
//     { name: "Mongodb assignmnet", course: "Modern Web Application Development", due: "July 1, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "File managment vs dbms (theory)", course: "Modern Web Application Development", due: "June 12, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Galary_App_API_ASSIGNMENT", course: "Modern Web Application Development", due: "June 2, 2026", status: "APPROVED", hackathon: false },
//     { name: "React js Assignment Using Routing", course: "Modern Web Application Development", due: "May 7, 2026", status: "APPROVED", hackathon: false },
//     { name: "REACT JS ASSIGNMENT", course: "Modern Web Application Development", due: "April 8, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "JAVASCRIPT DOM", course: "Modern Web Application Development", due: "March 14, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Web & App Hackathon", course: "Modern Web Application Development", due: "December 27, 2025", status: "NOT SUBMITTED", hackathon: true },
//   ];

//   // ── Quiz data ──
//   const quizzes = [
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-4)", questions: 40, attempts: "2 / 3", score: 7, pct: 18, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-3)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-2)", questions: 40, attempts: "2 / 3", score: 19, pct: 48, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-1)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//   ];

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
//     progressFill: (pct) => ({
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${pct}%`,
//     }),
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

//     // ── Details / Dashboard layout ──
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
//     sidebarLogoRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: "26px",
//     },
//     collapseBtn: {
//       width: "22px",
//       height: "22px",
//       borderRadius: "50%",
//       border: "1px solid #e2e2e2",
//       background: "#fff",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       cursor: "pointer",
//       color: "#888",
//       flexShrink: 0,
//     },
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
//     sidebarUser: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 20px",
//       borderTop: "1px solid #eee",
//     },
//     avatar: {
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       objectFit: "cover",
//       background: "linear-gradient(135deg,#cfd9e8,#aab8cf)",
//       border: "1px solid #ddd",
//       flexShrink: 0,
//     },
//     main: { flex: 1, minWidth: 0 },
//     topbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "16px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#888" },
//     breadcrumbActive: { color: "#222", fontWeight: "600" },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
//     statCard: {
//       width: "230px",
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
//       width: "38px",
//       height: "38px",
//       borderRadius: "50%",
//       background: bg,
//       color,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     contentRow: { display: "flex", gap: "18px", padding: "20px 28px", alignItems: "flex-start" },
//     leftCol: { flex: 1 },
//     rightCol: { width: "300px", display: "flex", flexDirection: "column", gap: "18px" },
//     sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "10px" },
//     courseCard: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//     },
//     timeChips: { display: "flex", gap: "10px", margin: "12px 0 16px" },
//     timeChip: {
//       background: "#fff",
//       border: "1px solid #dde",
//       borderRadius: "8px",
//       padding: "6px 12px",
//       fontSize: "12px",
//       color: "#333",
//     },
//     sideCard: {
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 18px",
//     },
//     sideCardTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     dayGrid: { display: "flex", flexWrap: "wrap", gap: "8px" },
//     dayCell: (active) => ({
//       width: "44px",
//       height: "44px",
//       borderRadius: "8px",
//       background: active ? "#22c55e" : "#f2f2f2",
//       color: active ? "#fff" : "#555",
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       fontSize: "11px",
//       fontWeight: "600",
//     }),
//     tabRow: { display: "flex", gap: "4px", background: "#f5f5f5", borderRadius: "8px", padding: "4px", marginBottom: "12px" },
//     tabBtn: (active) => ({
//       flex: 1,
//       padding: "8px 0",
//       fontSize: "13px",
//       fontWeight: "500",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//       background: active ? "#fff" : "transparent",
//       color: active ? "#111" : "#888",
//       boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
//     }),
//     emptyState: { textAlign: "center", color: "#999", fontSize: "13px", padding: "16px 0" },
//     feeTable: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     feeTh: { textAlign: "left", color: "#888", fontWeight: "500", padding: "8px 10px", borderBottom: "1px solid #eee" },
//     feeTd: { padding: "10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
//     statusPaid: { background: "#e9fbef", color: "#1ca64c", borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
//     copyBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 8px", cursor: "pointer" },

//     // ── shared full-width page card (progress/attendance/payment/assignment/quiz) ──
//     pageBody: { padding: "20px 28px" },
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     moduleRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "14px",
//     },
//     moduleLeft: { display: "flex", alignItems: "center", gap: "14px" },
//     moduleIcon: (complete) => ({
//       width: "30px",
//       height: "30px",
//       borderRadius: "50%",
//       background: complete ? "#e9fbef" : "#fff7e0",
//       color: complete ? "#1ca64c" : "#e0a500",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     moduleName: { fontSize: "15px", fontWeight: "700", color: "#111" },
//     moduleTopics: { fontSize: "13px", color: "#888", marginTop: "2px" },
//     statusBadge: (kind) => {
//       const map = {
//         paid: { bg: "#e9fbef", color: "#1ca64c" },
//         notSubmitted: { bg: "#fff", color: "#555", border: "1px solid #ddd" },
//         approved: { bg: "#e9fbef", color: "#1ca64c" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         failed: { bg: "#fdeaea", color: "#e0473e" },
//         passed: { bg: "#e9fbef", color: "#1ca64c" },
//       };
//       const s = map[kind] || map.notSubmitted;
//       return {
//         background: s.bg,
//         color: s.color,
//         border: s.border || "none",
//         borderRadius: "6px",
//         padding: "4px 10px",
//         fontSize: "12px",
//         fontWeight: "600",
//         display: "inline-block",
//       };
//     },
//     hackathonTag: {
//       background: "#f1ecfd",
//       color: "#8b5cf6",
//       borderRadius: "6px",
//       padding: "2px 8px",
//       fontSize: "10px",
//       fontWeight: "700",
//       marginLeft: "8px",
//     },
//     actionIcon: { cursor: "pointer", color: "#666", marginRight: "10px" },
//     monthSelect: {
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       padding: "8px 14px",
//       fontSize: "13px",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     },
//     infoBox: {
//       background: "#fff7e0",
//       border: "1px solid #f3e3ad",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "20px",
//     },
//     infoTitle: { display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#8a6d00", marginBottom: "8px" },
//     infoList: { margin: 0, paddingLeft: "20px", color: "#7a6300", fontSize: "13px", lineHeight: 1.9 },
//     completedBtn: {
//       background: "#2f3d7e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "6px 16px",
//       fontSize: "12px",
//       fontWeight: "600",
//       cursor: "pointer",
//     },
//     paymentInstruct: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//       display: "flex",
//       justifyContent: "space-between",
//       gap: "20px",
//       flexWrap: "wrap",
//     },
//     generateBtn: {
//       background: "#3b6fe0",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "12px 20px",
//       fontSize: "14px",
//       fontWeight: "600",
//       cursor: "pointer",
//       marginBottom: "16px",
//     },
//   };

//   // ── SMIT logo ──
//   const SmitLogo = () => (
//     <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
//       <span style={{ fontSize: "22px", fontWeight: "900", color: "#2f8fdb", fontFamily: "Arial" }}>
//         SM<span style={{ color: "#22c55e" }}>i</span>T
//       </span>
//       <span style={{ fontSize: "8px", letterSpacing: "1px", color: "#888", fontWeight: "600" }}>
//         SAYLANI MASS IT TRAINING
//       </span>
//     </div>
//   );

//   // ── TITAN text logo (home navbar) ──
//   const TitanTextLogo = () => (
//     <span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.5px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//       TITAN
//     </span>
//   );

//   const ICONS = {
//     dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
//     progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
//     clipboard: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /></>,
//     check: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//     clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//     cap: <><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" /><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
//     doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
//     x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
//     checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
//     upload: <><path d="M12 16V4M6 10l6-6 6 6" /><path d="M4 20h16" /></>,
//     edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" /></>,
//     chevronDown: <path d="M6 9l6 6 6-6" />,
//   };

//   const NavIcon = ({ name, size = 17 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "details", label: "Dashboard", icon: "dashboard" },
//     { key: "progress", label: "Progress", icon: "progress" },
//     { key: "attendance", label: "Attendance", icon: "calendar" },
//     { key: "payment", label: "Payment", icon: "money" },
//     { key: "assignment", label: "Assignment", icon: "clipboard" },
//     { key: "quiz", label: "Quiz", icon: "check" },
//   ];

//   const crumbLabels = {
//     details: null, // shows course name as active crumb
//     progress: "Progress",
//     attendance: "Attendance",
//     payment: "Fee",
//     assignment: "Assignment",
//     quiz: "Quiz",
//   };

//   // ── Topbar shared across home/details ──
//   const Topbar = ({ logo = "titan" }) => (
//     <div style={S.navbar}>
//       {logo === "titan" ? <TitanTextLogo /> : <SmitLogo />}
//       <div style={S.searchWrap}>
//         <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//           <circle cx="11" cy="11" r="8" />
//           <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//         </svg>
//         <input style={S.searchInput} placeholder="Search Course" />
//       </div>
//       <div style={S.enrolledBadge}>
//         ENROLLED
//         <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//           <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//         </svg>
//       </div>
//       <div style={S.navRight}>
//         <button style={S.feedbackBtn}>Feedback</button>
//         <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//           <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//             <polyline points="16 17 21 12 16 7" />
//             <line x1="21" y1="12" x2="9" y2="12" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );

//   // ── Small circular percentage ring ──
//   const CircleProgress = ({ pct, complete }) => {
//     const r = 18;
//     const c = 2 * Math.PI * r;
//     const offset = c - (pct / 100) * c;
//     const color = complete ? "#3b6fe0" : pct > 50 ? "#3b6fe0" : "#c9c9c9";
//     return (
//       <svg width="46" height="46" viewBox="0 0 46 46">
//         <circle cx="23" cy="23" r={r} fill="none" stroke="#eee" strokeWidth="4" />
//         <circle
//           cx="23" cy="23" r={r} fill="none"
//           stroke={color} strokeWidth="4" strokeLinecap="round"
//           strokeDasharray={c} strokeDashoffset={offset}
//           transform="rotate(-90 23 23)"
//         />
//         <text x="23" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#333">{pct}%</text>
//       </svg>
//     );
//   };

//   // ── Shared sidebar + shell wrapper for all inner pages ──
//   const Shell = ({ activeKey, crumb, children }) => (
//     <div style={S.shell}>
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.sidebarLogoRow}>
//               <SmitLogo />
//               <div style={S.collapseBtn} onClick={() => setView("details")}>
//                 <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div
//                 key={item.key}
//                 style={S.navItem(item.key === activeKey)}
//                 onClick={() => setView(item.key)}
//               >
//                 <NavIcon name={item.icon} />
//                 {item.label}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={S.sidebarUser}>
//           <div style={S.avatar} />
//           <span style={{ fontSize: "13px", fontWeight: "500", color: "#222" }}>{student.name}</span>
//         </div>
//       </div>

//       <div style={S.main}>
//         <div style={S.topbar}>
//           <div style={S.breadcrumb}>
//             <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" />
//             </svg>
//             <span style={{ cursor: "pointer" }} onClick={() => setView("home")}>Home</span>
//             <span>›</span>
//             {crumb ? (
//               <>
//                 <span style={{ cursor: "pointer" }} onClick={() => setView("details")}>{student.course}</span>
//                 <span>›</span>
//                 <span style={S.breadcrumbActive}>{crumb}</span>
//               </>
//             ) : (
//               <span style={S.breadcrumbActive}>{student.course}</span>
//             )}
//           </div>
//           <button style={S.feedbackBtn}>
//             <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M21 11.5a8.38 8.38 0 01-1.9 5.4A8.5 8.5 0 0112 20a8.38 8.38 0 01-5.4-1.9L3 19l1.5-3.6A8.38 8.38 0 013 12a8.5 8.5 0 014-7.1A8.38 8.38 0 0112 4a8.5 8.5 0 018.5 7.5z" />
//               </svg>
//               Feedback
//             </span>
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );

//   // ── HOME VIEW ──
//   if (view === "home") {
//     return (
//       <div style={S.page}>
//         <Topbar />
//         <div style={S.body}>
//           <div style={S.card}>
//             <div style={S.cardHeader}>
//               <div style={S.courseTitle}>{student.course}</div>
//               <div style={S.enrolledTag}>ENROLLED</div>
//             </div>

//             <div style={S.courseCode}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <path d="M3 9h18M9 21V9" />
//               </svg>
//               {student.code}
//             </div>

//             <div style={S.progressRow}>
//               <span>Progress</span>
//               <span>{student.progress}% Completed</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(student.progress)} />
//             </div>

//             <div style={S.metaGrid}>
//               <div style={S.metaItem}>
//                 <span style={{ color: "#555" }}>#</span>
//                 <span style={S.metaLabel}>Batch:</span>
//                 <span style={S.metaValue}>{student.batch}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <circle cx="12" cy="8" r="4" />
//                   <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                 </svg>
//                 <span style={S.metaLabel}>Roll:</span>
//                 <span style={S.metaValue}>{student.roll}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>Campus:</span>
//                 <span style={S.metaValue}>{student.campus}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>City:</span>
//                 <span style={S.metaValue}>{student.city}</span>
//               </div>
//             </div>

//             <button style={S.viewBtn} onClick={() => setView("details")}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="12" r="3" />
//                 <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//               </svg>
//               View Details
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── DETAILS VIEW (Dashboard with sidebar) ──
//   if (view === "details") {
//     return (
//       <Shell activeKey="details" crumb={null}>
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{detail.attendancePresent}/{detail.attendanceTotal}</div>
//               <div style={S.statLabel}>Attendance</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}>
//               <NavIcon name="clock" size={18} />
//             </div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{detail.assignmentDone}/{detail.assignmentTotal}</div>
//               <div style={S.statLabel}>Assignment</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}>
//               <NavIcon name="cap" size={18} />
//             </div>
//           </div>
//         </div>

//         <div style={S.contentRow}>
//           <div style={S.leftCol}>
//             <div style={S.sectionLabel}>Active Course</div>
//             <div style={S.courseCard}>
//               <div style={S.cardHeader}>
//                 <div style={S.courseTitle}>{student.course}</div>
//                 <div style={{ ...S.enrolledTag, background: "#fff" }}>ENROLLED</div>
//               </div>
//               <div style={S.timeChips}>
//                 <span style={S.timeChip}>Mon 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Wed 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Fri 02:00 PM - 04:00 PM</span>
//               </div>

//               <div style={S.progressRow}>
//                 <span>Progress</span>
//                 <span>{detail.progress}% Completed</span>
//               </div>
//               <div style={S.progressTrack}>
//                 <div style={S.progressFill(detail.progress)} />
//               </div>

//               <div style={S.metaGrid}>
//                 <div style={S.metaItem}>
//                   <span style={{ color: "#555" }}>#</span>
//                   <span style={S.metaLabel}>Batch:</span>
//                   <span style={S.metaValue}>{student.batch}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <circle cx="12" cy="8" r="4" />
//                     <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                   </svg>
//                   <span style={S.metaLabel}>Roll:</span>
//                   <span style={S.metaValue}>{detail.roll}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>Campus:</span>
//                   <span style={S.metaValue}>{student.campus}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>City:</span>
//                   <span style={S.metaValue}>{student.city}</span>
//                 </div>
//               </div>
//             </div>

//             <div style={S.sectionLabel}>Fee</div>
//             <div style={S.sideCard}>
//               <table style={S.feeTable}>
//                 <thead>
//                   <tr>
//                     <th style={S.feeTh}>Month</th>
//                     <th style={S.feeTh}>Amount</th>
//                     <th style={S.feeTh}>Type</th>
//                     <th style={S.feeTh}>Due date</th>
//                     <th style={S.feeTh}>Voucher ID</th>
//                     <th style={S.feeTh}>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td style={S.feeTd}>{detail.fee.month}</td>
//                     <td style={S.feeTd}>{detail.fee.amount}</td>
//                     <td style={S.feeTd}>{detail.fee.type}</td>
//                     <td style={S.feeTd}>{detail.fee.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {detail.fee.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(detail.fee.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusPaid}>{detail.fee.status}</span>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div style={S.rightCol}>
//             <div style={S.sideCard}>
//               <div style={S.sideCardTitle}>
//                 <NavIcon name="calendar" size={15} />
//                 Class Schedule
//               </div>
//               <div style={S.dayGrid}>
//                 {detail.schedule.map((d, i) => (
//                   <div key={i} style={S.dayCell(d.active)}>
//                     <span>{d.day}</span>
//                     <span>{d.date}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div style={S.sideCard}>
//               <div style={S.tabRow}>
//                 <button style={S.tabBtn(false)}>Assignments</button>
//                 <button style={S.tabBtn(true)}>Quizzes</button>
//                 <button style={S.tabBtn(false)}>Events</button>
//               </div>
//               <div style={S.emptyState}>No upcoming quizzes</div>
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PROGRESS VIEW ──
//   if (view === "progress") {
//     return (
//       <Shell activeKey="progress" crumb="Progress">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.total}</div>
//               <div style={S.statLabel}>Total Topics</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="book" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.completed}</div>
//               <div style={S.statLabel}>Completed Topics</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><NavIcon name="cap" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.pending}</div>
//               <div style={S.statLabel}>Pending Topics</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="clock" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           {progressModules.map((m, i) => (
//             <div key={i} style={S.moduleRow}>
//               <div style={S.moduleLeft}>
//                 <div style={S.moduleIcon(m.complete)}>
//                   <NavIcon name={m.complete ? "checkCircle" : "clock"} size={17} />
//                 </div>
//                 <div>
//                   <div style={S.moduleName}>{m.name}</div>
//                   <div style={S.moduleTopics}>Topics: {m.done}/{m.total}</div>
//                 </div>
//               </div>
//               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                 <CircleProgress pct={m.pct} complete={m.complete} />
//                 <NavIcon name="chevronDown" size={16} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </Shell>
//     );
//   }

//   // ── ATTENDANCE VIEW ──
//   if (view === "attendance") {
//     return (
//       <Shell activeKey="attendance" crumb="Attendance">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.total}</div>
//               <div style={S.statLabel}>Total Classes</div>
//             </div>
//             <div style={S.statIcon("#f2f2f2", "#555")}><NavIcon name="calendar" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.present}</div>
//               <div style={S.statLabel}>Present</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.leave}</div>
//               <div style={S.statLabel}>Leave</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="x" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.absent}</div>
//               <div style={S.statLabel}>Absent</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <div style={{ fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "4px" }}>Attendance Overview</div>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0" }}>
//               <span style={{ fontSize: "13px", color: "#888" }}>Your attendance is good. Keep it up!</span>
//               <span style={{ fontSize: "18px", fontWeight: "700", color: "#22c55e" }}>{attendanceStats.pct}%</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(attendanceStats.pct)} />
//             </div>

//             <div style={{ display: "flex", justifyContent: "flex-end", margin: "18px 0 10px" }}>
//               <div style={S.monthSelect}>
//                 Jul 2026
//                 <NavIcon name="chevronDown" size={14} />
//               </div>
//             </div>

//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Class</th>
//                   <th style={S.feeTh}>Date</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {attendanceRows.map((r, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{r.cls}</td>
//                     <td style={S.feeTd}>{r.date}</td>
//                     <td style={S.feeTd}><span style={S.statusBadge("present")}>{r.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PAYMENT VIEW ──
//   if (view === "payment") {
//     return (
//       <Shell activeKey="payment" crumb="Fee">
//         <div style={S.pageBody}>
//           <div style={S.paymentInstruct}>
//             <div>
//               <div style={{ fontWeight: "700", color: "#1a2a5e", marginBottom: "10px" }}>To pay your fee via JazzCash:</div>
//               <ol style={{ margin: 0, paddingLeft: "18px", color: "#2f3d7e", fontSize: "13px", lineHeight: 2 }}>
//                 <li>Open JazzCash app</li>
//                 <li>Click on <b>More</b></li>
//                 <li>Go to <b>Education</b> tab</li>
//                 <li>Click <b>Universities</b></li>
//                 <li>Select <b>Saylani Education</b> from the list</li>
//                 <li>Paste your <b>Voucher ID</b></li>
//                 <li>Pay your fee</li>
//               </ol>
//             </div>
//             <div style={{
//               width: "160px", height: "220px", background: "#111", borderRadius: "18px",
//               display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//             }}>
//               <NavIcon name="money" size={40} />
//             </div>
//           </div>

//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button style={S.generateBtn}>Generate current month voucher</button>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Month</th>
//                   <th style={S.feeTh}>Amount</th>
//                   <th style={S.feeTh}>Type</th>
//                   <th style={S.feeTh}>Due date</th>
//                   <th style={S.feeTh}>Voucher ID</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {feeHistory.map((f, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{f.month}</td>
//                     <td style={S.feeTd}>{f.amount}</td>
//                     <td style={S.feeTd}>{f.type}</td>
//                     <td style={S.feeTd}>{f.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {f.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(f.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}><span style={S.statusPaid}>{f.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── ASSIGNMENT VIEW ──
//   if (view === "assignment") {
//     return (
//       <Shell activeKey="assignment" crumb="Assignment">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.total}</div>
//               <div style={S.statLabel}>Total</div>
//             </div>
//             <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><NavIcon name="clipboard" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.submitted}</div>
//               <div style={S.statLabel}>Submitted</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="edit" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.approved}</div>
//               <div style={S.statLabel}>Approved</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.notApproved}</div>
//               <div style={S.statLabel}>Not Approved</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Assignment</th>
//                   <th style={S.feeTh}>Course</th>
//                   <th style={S.feeTh}>Due Date</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {assignments.map((a, i) => (
//                   <tr key={i} style={a.hackathon ? { background: "#faf7ff" } : {}}>
//                     <td style={S.feeTd}>
//                       <span style={{ color: a.hackathon ? "#8b5cf6" : "#222", fontWeight: a.hackathon ? "600" : "400" }}>{a.name}</span>
//                       {a.hackathon && <span style={S.hackathonTag}>HACKATHON</span>}
//                     </td>
//                     <td style={S.feeTd}>{a.course}</td>
//                     <td style={S.feeTd}>{a.due}</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(a.status === "APPROVED" ? "approved" : "notSubmitted")}>{a.status}</span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.actionIcon}><NavIcon name="eye" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="upload" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="edit" size={16} /></span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── QUIZ VIEW ──
//   if (view === "quiz") {
//     return (
//       <Shell activeKey="quiz" crumb="Quiz">
//         <div style={S.pageBody}>
//           <div style={S.infoBox}>
//             <div style={S.infoTitle}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 9v4M12 17h.01" />
//                 <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
//               </svg>
//               Important Information
//             </div>
//             <ul style={S.infoList}>
//               <li>Once started, quizzes must be completed in one session</li>
//               <li>Switching tabs or leaving the window will be recorded</li>
//               <li>Ensure you have a stable internet connection</li>
//               <li>The quiz will open in fullscreen mode</li>
//             </ul>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Module</th>
//                   <th style={S.feeTh}>Title</th>
//                   <th style={S.feeTh}>Questions</th>
//                   <th style={S.feeTh}>Attempts</th>
//                   <th style={S.feeTh}>Score</th>
//                   <th style={S.feeTh}>Percentage</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Note</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {quizzes.map((q, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{q.module}</td>
//                     <td style={S.feeTd}>{q.title}</td>
//                     <td style={S.feeTd}>{q.questions}</td>
//                     <td style={S.feeTd}>{q.attempts}</td>
//                     <td style={S.feeTd}>{q.score}</td>
//                     <td style={S.feeTd}>{q.pct}%</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(q.status === "PASSED" ? "passed" : "failed")}>{q.status}</span>
//                     </td>
//                     <td style={S.feeTd}>—</td>
//                     <td style={S.feeTd}><button style={S.completedBtn}>Completed</button></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             <div style={{ textAlign: "center", color: "#999", fontSize: "13px", marginTop: "16px" }}>
//               Contact your instructor if you have any issues accessing your quizzes.
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   return null;
// }








// import { useState } from "react";

// export default function StudentDashboard({ onLogout }) {
//   // "home" | "details" | "progress" | "attendance" | "payment" | "assignment" | "quiz"
//   const [view, setView] = useState("home");

//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//     name: "Abdul Rafay",
//   };

//   const detail = {
//     attendancePresent: 87,
//     attendanceTotal: 104,
//     assignmentDone: 2,
//     assignmentTotal: 16,
//     progress: 83,
//     roll: 469955,
//     schedule: [
//       { day: "Sun", date: "28", active: false },
//       { day: "Mon", date: "29", active: true },
//       { day: "Tue", date: "30", active: false },
//       { day: "Wed", date: "01", active: true },
//       { day: "Thu", date: "02", active: false },
//       { day: "Fri", date: "03", active: true },
//       { day: "Sat", date: "04", active: false },
//     ],
//     fee: {
//       month: "Jun 2026",
//       amount: "Rs: 1000 /-",
//       type: "Monthly",
//       dueDate: "08-Jun-2026",
//       voucherId: "202606469955",
//       status: "PAID",
//     },
//   };

//   // ── Progress data ──
//   const progressStats = { total: 81, completed: 67, pending: 14 };
//   const progressModules = [
//     { name: "Web Designing Module", done: 20, total: 20, pct: 100, complete: true },
//     { name: "Front-End Development", done: 31, total: 31, pct: 100, complete: true },
//     { name: "Modern Front-End Development", done: 13, total: 14, pct: 93, complete: false },
//     { name: "Back-End Development", done: 3, total: 16, pct: 19, complete: false },
//   ];

//   // ── Attendance data ──
//   const attendanceStats = { total: 105, present: 88, leave: 0, absent: 17, pct: 84 };
//   const attendanceRows = [{ cls: 1, date: "Wed, Jul 1, 2026", status: "PRESENT" }];

//   // ── Payment / fee history ──
//   const feeHistory = [
//     { month: "Jun 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jun-2026", voucherId: "202606469955", status: "PAID" },
//     { month: "May 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "15-May-2026", voucherId: "202605469955", status: "PAID" },
//     { month: "Apr 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "18-Apr-2026", voucherId: "202604469955", status: "PAID" },
//     { month: "Mar 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Mar-2026", voucherId: "202603469955", status: "PAID" },
//     { month: "Feb 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Feb-2026", voucherId: "202602469955", status: "PAID" },
//     { month: "Jan 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jan-2026", voucherId: "202601469955", status: "PAID" },
//   ];

//   // ── Assignment data ──
//   const assignmentStats = { total: 17, submitted: 2, approved: 2, notApproved: 0 };
//   const assignments = [
//     { name: "Mongodb assignmnet", course: "Modern Web Application Development", due: "July 1, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "File managment vs dbms (theory)", course: "Modern Web Application Development", due: "June 12, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Galary_App_API_ASSIGNMENT", course: "Modern Web Application Development", due: "June 2, 2026", status: "APPROVED", hackathon: false },
//     { name: "React js Assignment Using Routing", course: "Modern Web Application Development", due: "May 7, 2026", status: "APPROVED", hackathon: false },
//     { name: "REACT JS ASSIGNMENT", course: "Modern Web Application Development", due: "April 8, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "JAVASCRIPT DOM", course: "Modern Web Application Development", due: "March 14, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Web & App Hackathon", course: "Modern Web Application Development", due: "December 27, 2025", status: "NOT SUBMITTED", hackathon: true },
//   ];

//   // ── Quiz data ──
//   const quizzes = [
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-4)", questions: 40, attempts: "2 / 3", score: 7, pct: 18, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-3)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-2)", questions: 40, attempts: "2 / 3", score: 19, pct: 48, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-1)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//   ];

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
//     progressFill: (pct) => ({
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${pct}%`,
//     }),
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

//     // ── Details / Dashboard layout ──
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
//     sidebarLogoRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: "26px",
//     },
//     collapseBtn: {
//       width: "22px",
//       height: "22px",
//       borderRadius: "50%",
//       border: "1px solid #e2e2e2",
//       background: "#fff",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       cursor: "pointer",
//       color: "#888",
//       flexShrink: 0,
//     },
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
//     sidebarUser: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 20px",
//       borderTop: "1px solid #eee",
//     },
//     avatar: {
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       objectFit: "cover",
//       background: "linear-gradient(135deg,#cfd9e8,#aab8cf)",
//       border: "1px solid #ddd",
//       flexShrink: 0,
//     },
//     main: { flex: 1, minWidth: 0 },
//     topbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "16px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#888" },
//     breadcrumbActive: { color: "#222", fontWeight: "600" },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
//     statCard: {
//       width: "230px",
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
//       width: "38px",
//       height: "38px",
//       borderRadius: "50%",
//       background: bg,
//       color,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     contentRow: { display: "flex", gap: "18px", padding: "20px 28px", alignItems: "flex-start" },
//     leftCol: { flex: 1 },
//     rightCol: { width: "300px", display: "flex", flexDirection: "column", gap: "18px" },
//     sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "10px" },
//     courseCard: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//     },
//     timeChips: { display: "flex", gap: "10px", margin: "12px 0 16px" },
//     timeChip: {
//       background: "#fff",
//       border: "1px solid #dde",
//       borderRadius: "8px",
//       padding: "6px 12px",
//       fontSize: "12px",
//       color: "#333",
//     },
//     sideCard: {
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 18px",
//     },
//     sideCardTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     dayGrid: { display: "flex", flexWrap: "wrap", gap: "8px" },
//     dayCell: (active) => ({
//       width: "44px",
//       height: "44px",
//       borderRadius: "8px",
//       background: active ? "#22c55e" : "#f2f2f2",
//       color: active ? "#fff" : "#555",
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       fontSize: "11px",
//       fontWeight: "600",
//     }),
//     tabRow: { display: "flex", gap: "4px", background: "#f5f5f5", borderRadius: "8px", padding: "4px", marginBottom: "12px" },
//     tabBtn: (active) => ({
//       flex: 1,
//       padding: "8px 0",
//       fontSize: "13px",
//       fontWeight: "500",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//       background: active ? "#fff" : "transparent",
//       color: active ? "#111" : "#888",
//       boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
//     }),
//     emptyState: { textAlign: "center", color: "#999", fontSize: "13px", padding: "16px 0" },
//     feeTable: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     feeTh: { textAlign: "left", color: "#888", fontWeight: "500", padding: "8px 10px", borderBottom: "1px solid #eee" },
//     feeTd: { padding: "10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
//     statusPaid: { background: "#e9fbef", color: "#1ca64c", borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
//     copyBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 8px", cursor: "pointer" },

//     // ── shared full-width page card (progress/attendance/payment/assignment/quiz) ──
//     pageBody: { padding: "20px 28px" },
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     moduleRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "14px",
//     },
//     moduleLeft: { display: "flex", alignItems: "center", gap: "14px" },
//     moduleIcon: (complete) => ({
//       width: "30px",
//       height: "30px",
//       borderRadius: "50%",
//       background: complete ? "#e9fbef" : "#fff7e0",
//       color: complete ? "#1ca64c" : "#e0a500",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     moduleName: { fontSize: "15px", fontWeight: "700", color: "#111" },
//     moduleTopics: { fontSize: "13px", color: "#888", marginTop: "2px" },
//     statusBadge: (kind) => {
//       const map = {
//         paid: { bg: "#e9fbef", color: "#1ca64c" },
//         notSubmitted: { bg: "#fff", color: "#555", border: "1px solid #ddd" },
//         approved: { bg: "#e9fbef", color: "#1ca64c" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         failed: { bg: "#fdeaea", color: "#e0473e" },
//         passed: { bg: "#e9fbef", color: "#1ca64c" },
//       };
//       const s = map[kind] || map.notSubmitted;
//       return {
//         background: s.bg,
//         color: s.color,
//         border: s.border || "none",
//         borderRadius: "6px",
//         padding: "4px 10px",
//         fontSize: "12px",
//         fontWeight: "600",
//         display: "inline-block",
//       };
//     },
//     hackathonTag: {
//       background: "#f1ecfd",
//       color: "#8b5cf6",
//       borderRadius: "6px",
//       padding: "2px 8px",
//       fontSize: "10px",
//       fontWeight: "700",
//       marginLeft: "8px",
//     },
//     actionIcon: { cursor: "pointer", color: "#666", marginRight: "10px" },
//     monthSelect: {
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       padding: "8px 14px",
//       fontSize: "13px",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     },
//     infoBox: {
//       background: "#fff7e0",
//       border: "1px solid #f3e3ad",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "20px",
//     },
//     infoTitle: { display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#8a6d00", marginBottom: "8px" },
//     infoList: { margin: 0, paddingLeft: "20px", color: "#7a6300", fontSize: "13px", lineHeight: 1.9 },
//     completedBtn: {
//       background: "#2f3d7e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "6px 16px",
//       fontSize: "12px",
//       fontWeight: "600",
//       cursor: "pointer",
//     },
//     paymentInstruct: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//       display: "flex",
//       justifyContent: "space-between",
//       gap: "20px",
//       flexWrap: "wrap",
//     },
//     generateBtn: {
//       background: "#3b6fe0",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "12px 20px",
//       fontSize: "14px",
//       fontWeight: "600",
//       cursor: "pointer",
//       marginBottom: "16px",
//     },
//   };

//   // ── SMIT logo ──
//   const SmitLogo = () => (
//     <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
//       <span style={{ fontSize: "22px", fontWeight: "900", color: "#2f8fdb", fontFamily: "Arial" }}>
//         SM<span style={{ color: "#22c55e" }}>i</span>T
//       </span>
//       <span style={{ fontSize: "8px", letterSpacing: "1px", color: "#888", fontWeight: "600" }}>
//         SAYLANI MASS IT TRAINING
//       </span>
//     </div>
//   );

//   // ── TITAN text logo (home navbar) ──
//   const TitanTextLogo = () => (
//     <span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.5px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//       TITAN
//     </span>
//   );

//   const ICONS = {
//     dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
//     progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
//     clipboard: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /></>,
//     check: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//     clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//     cap: <><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" /><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
//     doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
//     x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
//     checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
//     upload: <><path d="M12 16V4M6 10l6-6 6 6" /><path d="M4 20h16" /></>,
//     edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" /></>,
//     chevronDown: <path d="M6 9l6 6 6-6" />,
//   };

//   const NavIcon = ({ name, size = 17 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "details", label: "Dashboard", icon: "dashboard" },
//     { key: "progress", label: "Progress", icon: "progress" },
//     { key: "attendance", label: "Attendance", icon: "calendar" },
//     { key: "payment", label: "Payment", icon: "money" },
//     { key: "assignment", label: "Assignment", icon: "clipboard" },
//     { key: "quiz", label: "Quiz", icon: "check" },
//   ];

//   // ── Topbar shared across home/details ──
//   const Topbar = ({ logo = "titan" }) => (
//     <div style={S.navbar}>
//       {logo === "titan" ? <TitanTextLogo /> : <SmitLogo />}
//       <div style={S.searchWrap}>
//         <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//           <circle cx="11" cy="11" r="8" />
//           <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//         </svg>
//         <input style={S.searchInput} placeholder="Search Course" />
//       </div>
//       <div style={S.enrolledBadge}>
//         ENROLLED
//         <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//           <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//         </svg>
//       </div>
//       <div style={S.navRight}>
//         <button style={S.feedbackBtn}>Feedback</button>
//         <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//           <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//             <polyline points="16 17 21 12 16 7" />
//             <line x1="21" y1="12" x2="9" y2="12" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );

//   // ── Small circular percentage ring ──
//   const CircleProgress = ({ pct, complete }) => {
//     const r = 18;
//     const c = 2 * Math.PI * r;
//     const offset = c - (pct / 100) * c;
//     const color = complete ? "#3b6fe0" : pct > 50 ? "#3b6fe0" : "#c9c9c9";
//     return (
//       <svg width="46" height="46" viewBox="0 0 46 46">
//         <circle cx="23" cy="23" r={r} fill="none" stroke="#eee" strokeWidth="4" />
//         <circle
//           cx="23" cy="23" r={r} fill="none"
//           stroke={color} strokeWidth="4" strokeLinecap="round"
//           strokeDasharray={c} strokeDashoffset={offset}
//           transform="rotate(-90 23 23)"
//         />
//         <text x="23" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#333">{pct}%</text>
//       </svg>
//     );
//   };

//   // ── Shared sidebar + shell wrapper for all inner pages ──
//   const Shell = ({ activeKey, crumb, children }) => (
//     <div style={S.shell}>
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.sidebarLogoRow}>
//               <SmitLogo />
//               <div style={S.collapseBtn} onClick={() => setView("details")}>
//                 <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div
//                 key={item.key}
//                 style={S.navItem(item.key === activeKey)}
//                 onClick={() => setView(item.key)}
//               >
//                 <NavIcon name={item.icon} />
//                 {item.label}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={S.sidebarUser}>
//           <div style={S.avatar} />
//           <span style={{ fontSize: "13px", fontWeight: "500", color: "#222" }}>{student.name}</span>
//         </div>
//       </div>

//       <div style={S.main}>
//         <div style={S.topbar}>
//           <div style={S.breadcrumb}>
//             <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" />
//             </svg>
//             <span style={{ cursor: "pointer" }} onClick={() => setView("home")}>Home</span>
//             <span>›</span>
//             {crumb ? (
//               <>
//                 <span style={{ cursor: "pointer" }} onClick={() => setView("details")}>{student.course}</span>
//                 <span>›</span>
//                 <span style={S.breadcrumbActive}>{crumb}</span>
//               </>
//             ) : (
//               <span style={S.breadcrumbActive}>{student.course}</span>
//             )}
//           </div>
//           <button style={S.feedbackBtn}>
//             <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M21 11.5a8.38 8.38 0 01-1.9 5.4A8.5 8.5 0 0112 20a8.38 8.38 0 01-5.4-1.9L3 19l1.5-3.6A8.38 8.38 0 013 12a8.5 8.5 0 014-7.1A8.38 8.38 0 0112 4a8.5 8.5 0 018.5 7.5z" />
//               </svg>
//               Feedback
//             </span>
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );

//   // ── HOME VIEW ──
//   if (view === "home") {
//     return (
//       <div style={S.page}>
//         <Topbar />
//         <div style={S.body}>
//           <div style={S.card}>
//             <div style={S.cardHeader}>
//               <div style={S.courseTitle}>{student.course}</div>
//               <div style={S.enrolledTag}>ENROLLED</div>
//             </div>

//             <div style={S.courseCode}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <path d="M3 9h18M9 21V9" />
//               </svg>
//               {student.code}
//             </div>

//             <div style={S.progressRow}>
//               <span>Progress</span>
//               <span>{student.progress}% Completed</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(student.progress)} />
//             </div>

//             <div style={S.metaGrid}>
//               <div style={S.metaItem}>
//                 <span style={{ color: "#555" }}>#</span>
//                 <span style={S.metaLabel}>Batch:</span>
//                 <span style={S.metaValue}>{student.batch}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <circle cx="12" cy="8" r="4" />
//                   <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                 </svg>
//                 <span style={S.metaLabel}>Roll:</span>
//                 <span style={S.metaValue}>{student.roll}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>Campus:</span>
//                 <span style={S.metaValue}>{student.campus}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>City:</span>
//                 <span style={S.metaValue}>{student.city}</span>
//               </div>
//             </div>

//             <button style={S.viewBtn} onClick={() => setView("details")}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="12" r="3" />
//                 <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//               </svg>
//               View Details
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── DETAILS VIEW (Dashboard with sidebar) ──
//   if (view === "details") {
//     return (
//       <Shell activeKey="details" crumb={null}>
//         <div style={S.statsRow}>
//           <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("attendance")}>
//             <div>
//               <div style={S.statValue}>{detail.attendancePresent}/{detail.attendanceTotal}</div>
//               <div style={S.statLabel}>Attendance</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}>
//               <NavIcon name="clock" size={18} />
//             </div>
//           </div>
//           <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("assignment")}>
//             <div>
//               <div style={S.statValue}>{detail.assignmentDone}/{detail.assignmentTotal}</div>
//               <div style={S.statLabel}>Assignment</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}>
//               <NavIcon name="cap" size={18} />
//             </div>
//           </div>
//         </div>

//         <div style={S.contentRow}>
//           <div style={S.leftCol}>
//             <div style={S.sectionLabel}>Active Course</div>
//             <div style={S.courseCard}>
//               <div style={S.cardHeader}>
//                 <div style={S.courseTitle}>{student.course}</div>
//                 <div style={{ ...S.enrolledTag, background: "#fff" }}>ENROLLED</div>
//               </div>
//               <div style={S.timeChips}>
//                 <span style={S.timeChip}>Mon 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Wed 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Fri 02:00 PM - 04:00 PM</span>
//               </div>

//               <div style={S.progressRow}>
//                 <span>Progress</span>
//                 <span>{detail.progress}% Completed</span>
//               </div>
//               <div style={S.progressTrack}>
//                 <div style={S.progressFill(detail.progress)} />
//               </div>

//               <div style={S.metaGrid}>
//                 <div style={S.metaItem}>
//                   <span style={{ color: "#555" }}>#</span>
//                   <span style={S.metaLabel}>Batch:</span>
//                   <span style={S.metaValue}>{student.batch}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <circle cx="12" cy="8" r="4" />
//                     <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                   </svg>
//                   <span style={S.metaLabel}>Roll:</span>
//                   <span style={S.metaValue}>{detail.roll}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>Campus:</span>
//                   <span style={S.metaValue}>{student.campus}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>City:</span>
//                   <span style={S.metaValue}>{student.city}</span>
//                 </div>
//               </div>
//             </div>

//             <div style={S.sectionLabel}>Fee</div>
//             <div style={S.sideCard}>
//               <table style={S.feeTable}>
//                 <thead>
//                   <tr>
//                     <th style={S.feeTh}>Month</th>
//                     <th style={S.feeTh}>Amount</th>
//                     <th style={S.feeTh}>Type</th>
//                     <th style={S.feeTh}>Due date</th>
//                     <th style={S.feeTh}>Voucher ID</th>
//                     <th style={S.feeTh}>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td style={S.feeTd}>{detail.fee.month}</td>
//                     <td style={S.feeTd}>{detail.fee.amount}</td>
//                     <td style={S.feeTd}>{detail.fee.type}</td>
//                     <td style={S.feeTd}>{detail.fee.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {detail.fee.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(detail.fee.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusPaid}>{detail.fee.status}</span>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div style={S.rightCol}>
//             <div style={S.sideCard}>
//               <div style={S.sideCardTitle}>
//                 <NavIcon name="calendar" size={15} />
//                 Class Schedule
//               </div>
//               <div style={S.dayGrid}>
//                 {detail.schedule.map((d, i) => (
//                   <div key={i} style={S.dayCell(d.active)}>
//                     <span>{d.day}</span>
//                     <span>{d.date}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div style={S.sideCard}>
//               <div style={S.tabRow}>
//                 <button style={S.tabBtn(false)}>Assignments</button>
//                 <button style={S.tabBtn(true)}>Quizzes</button>
//                 <button style={S.tabBtn(false)}>Events</button>
//               </div>
//               <div style={S.emptyState}>No upcoming quizzes</div>
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PROGRESS VIEW ──
//   if (view === "progress") {
//     return (
//       <Shell activeKey="progress" crumb="Progress">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.total}</div>
//               <div style={S.statLabel}>Total Topics</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="book" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.completed}</div>
//               <div style={S.statLabel}>Completed Topics</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><NavIcon name="cap" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.pending}</div>
//               <div style={S.statLabel}>Pending Topics</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="clock" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           {progressModules.map((m, i) => (
//             <div key={i} style={S.moduleRow}>
//               <div style={S.moduleLeft}>
//                 <div style={S.moduleIcon(m.complete)}>
//                   <NavIcon name={m.complete ? "checkCircle" : "clock"} size={17} />
//                 </div>
//                 <div>
//                   <div style={S.moduleName}>{m.name}</div>
//                   <div style={S.moduleTopics}>Topics: {m.done}/{m.total}</div>
//                 </div>
//               </div>
//               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                 <CircleProgress pct={m.pct} complete={m.complete} />
//                 <NavIcon name="chevronDown" size={16} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </Shell>
//     );
//   }

//   // ── ATTENDANCE VIEW ──
//   if (view === "attendance") {
//     return (
//       <Shell activeKey="attendance" crumb="Attendance">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.total}</div>
//               <div style={S.statLabel}>Total Classes</div>
//             </div>
//             <div style={S.statIcon("#f2f2f2", "#555")}><NavIcon name="calendar" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.present}</div>
//               <div style={S.statLabel}>Present</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.leave}</div>
//               <div style={S.statLabel}>Leave</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="x" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.absent}</div>
//               <div style={S.statLabel}>Absent</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <div style={{ fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "4px" }}>Attendance Overview</div>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0" }}>
//               <span style={{ fontSize: "13px", color: "#888" }}>Your attendance is good. Keep it up!</span>
//               <span style={{ fontSize: "18px", fontWeight: "700", color: "#22c55e" }}>{attendanceStats.pct}%</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(attendanceStats.pct)} />
//             </div>

//             <div style={{ display: "flex", justifyContent: "flex-end", margin: "18px 0 10px" }}>
//               <div style={S.monthSelect}>
//                 Jul 2026
//                 <NavIcon name="chevronDown" size={14} />
//               </div>
//             </div>

//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Class</th>
//                   <th style={S.feeTh}>Date</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {attendanceRows.map((r, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{r.cls}</td>
//                     <td style={S.feeTd}>{r.date}</td>
//                     <td style={S.feeTd}><span style={S.statusBadge("present")}>{r.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PAYMENT VIEW ──
//   if (view === "payment") {
//     return (
//       <Shell activeKey="payment" crumb="Fee">
//         <div style={S.pageBody}>
//           <div style={S.paymentInstruct}>
//             <div>
//               <div style={{ fontWeight: "700", color: "#1a2a5e", marginBottom: "10px" }}>To pay your fee via JazzCash:</div>
//               <ol style={{ margin: 0, paddingLeft: "18px", color: "#2f3d7e", fontSize: "13px", lineHeight: 2 }}>
//                 <li>Open JazzCash app</li>
//                 <li>Click on <b>More</b></li>
//                 <li>Go to <b>Education</b> tab</li>
//                 <li>Click <b>Universities</b></li>
//                 <li>Select <b>Saylani Education</b> from the list</li>
//                 <li>Paste your <b>Voucher ID</b></li>
//                 <li>Pay your fee</li>
//               </ol>
//             </div>
//             <div style={{
//               width: "160px", height: "220px", background: "#111", borderRadius: "18px",
//               display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//             }}>
//               <NavIcon name="money" size={40} />
//             </div>
//           </div>

//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button style={S.generateBtn}>Generate current month voucher</button>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Month</th>
//                   <th style={S.feeTh}>Amount</th>
//                   <th style={S.feeTh}>Type</th>
//                   <th style={S.feeTh}>Due date</th>
//                   <th style={S.feeTh}>Voucher ID</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {feeHistory.map((f, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{f.month}</td>
//                     <td style={S.feeTd}>{f.amount}</td>
//                     <td style={S.feeTd}>{f.type}</td>
//                     <td style={S.feeTd}>{f.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {f.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(f.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}><span style={S.statusPaid}>{f.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── ASSIGNMENT VIEW ──
//   if (view === "assignment") {
//     return (
//       <Shell activeKey="assignment" crumb="Assignment">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.total}</div>
//               <div style={S.statLabel}>Total</div>
//             </div>
//             <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><NavIcon name="clipboard" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.submitted}</div>
//               <div style={S.statLabel}>Submitted</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="edit" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.approved}</div>
//               <div style={S.statLabel}>Approved</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.notApproved}</div>
//               <div style={S.statLabel}>Not Approved</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Assignment</th>
//                   <th style={S.feeTh}>Course</th>
//                   <th style={S.feeTh}>Due Date</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {assignments.map((a, i) => (
//                   <tr key={i} style={a.hackathon ? { background: "#faf7ff" } : {}}>
//                     <td style={S.feeTd}>
//                       <span style={{ color: a.hackathon ? "#8b5cf6" : "#222", fontWeight: a.hackathon ? "600" : "400" }}>{a.name}</span>
//                       {a.hackathon && <span style={S.hackathonTag}>HACKATHON</span>}
//                     </td>
//                     <td style={S.feeTd}>{a.course}</td>
//                     <td style={S.feeTd}>{a.due}</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(a.status === "APPROVED" ? "approved" : "notSubmitted")}>{a.status}</span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.actionIcon}><NavIcon name="eye" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="upload" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="edit" size={16} /></span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── QUIZ VIEW ──
//   if (view === "quiz") {
//     return (
//       <Shell activeKey="quiz" crumb="Quiz">
//         <div style={S.pageBody}>
//           <div style={S.infoBox}>
//             <div style={S.infoTitle}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 9v4M12 17h.01" />
//                 <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
//               </svg>
//               Important Information
//             </div>
//             <ul style={S.infoList}>
//               <li>Once started, quizzes must be completed in one session</li>
//               <li>Switching tabs or leaving the window will be recorded</li>
//               <li>Ensure you have a stable internet connection</li>
//               <li>The quiz will open in fullscreen mode</li>
//             </ul>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Module</th>
//                   <th style={S.feeTh}>Title</th>
//                   <th style={S.feeTh}>Questions</th>
//                   <th style={S.feeTh}>Attempts</th>
//                   <th style={S.feeTh}>Score</th>
//                   <th style={S.feeTh}>Percentage</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Note</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {quizzes.map((q, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{q.module}</td>
//                     <td style={S.feeTd}>{q.title}</td>
//                     <td style={S.feeTd}>{q.questions}</td>
//                     <td style={S.feeTd}>{q.attempts}</td>
//                     <td style={S.feeTd}>{q.score}</td>
//                     <td style={S.feeTd}>{q.pct}%</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(q.status === "PASSED" ? "passed" : "failed")}>{q.status}</span>
//                     </td>
//                     <td style={S.feeTd}>—</td>
//                     <td style={S.feeTd}><button style={S.completedBtn}>Completed</button></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             <div style={{ textAlign: "center", color: "#999", fontSize: "13px", marginTop: "16px" }}>
//               Contact your instructor if you have any issues accessing your quizzes.
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   return null;
// }



// import { useState } from "react";
// import titanLogo from "../assets/titan.png";

// export default function StudentDashboard({ onLogout }) {
//   // "home" | "details" | "progress" | "attendance" | "payment" | "assignment" | "quiz"
//   const [view, setView] = useState("home");

//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//     name: "Abdul Rafay",
//   };

//   const detail = {
//     attendancePresent: 87,
//     attendanceTotal: 104,
//     assignmentDone: 2,
//     assignmentTotal: 16,
//     progress: 83,
//     roll: 469955,
//     schedule: [
//       { day: "Sun", date: "28", active: false },
//       { day: "Mon", date: "29", active: true },
//       { day: "Tue", date: "30", active: false },
//       { day: "Wed", date: "01", active: true },
//       { day: "Thu", date: "02", active: false },
//       { day: "Fri", date: "03", active: true },
//       { day: "Sat", date: "04", active: false },
//     ],
//     fee: {
//       month: "Jun 2026",
//       amount: "Rs: 1000 /-",
//       type: "Monthly",
//       dueDate: "08-Jun-2026",
//       voucherId: "202606469955",
//       status: "PAID",
//     },
//   };

//   // ── Progress data ──
//   const progressStats = { total: 81, completed: 67, pending: 14 };
//   const progressModules = [
//     { name: "Web Designing Module", done: 20, total: 20, pct: 100, complete: true },
//     { name: "Front-End Development", done: 31, total: 31, pct: 100, complete: true },
//     { name: "Modern Front-End Development", done: 13, total: 14, pct: 93, complete: false },
//     { name: "Back-End Development", done: 3, total: 16, pct: 19, complete: false },
//   ];

//   // ── Attendance data ──
//   const attendanceStats = { total: 105, present: 88, leave: 0, absent: 17, pct: 84 };
//   const attendanceRows = [{ cls: 1, date: "Wed, Jul 1, 2026", status: "PRESENT" }];

//   // ── Payment / fee history ──
//   const feeHistory = [
//     { month: "Jun 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jun-2026", voucherId: "202606469955", status: "PAID" },
//     { month: "May 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "15-May-2026", voucherId: "202605469955", status: "PAID" },
//     { month: "Apr 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "18-Apr-2026", voucherId: "202604469955", status: "PAID" },
//     { month: "Mar 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Mar-2026", voucherId: "202603469955", status: "PAID" },
//     { month: "Feb 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Feb-2026", voucherId: "202602469955", status: "PAID" },
//     { month: "Jan 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jan-2026", voucherId: "202601469955", status: "PAID" },
//   ];

//   // ── Assignment data ──
//   const assignmentStats = { total: 17, submitted: 2, approved: 2, notApproved: 0 };
//   const assignments = [
//     { name: "Mongodb assignmnet", course: "Modern Web Application Development", due: "July 1, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "File managment vs dbms (theory)", course: "Modern Web Application Development", due: "June 12, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Galary_App_API_ASSIGNMENT", course: "Modern Web Application Development", due: "June 2, 2026", status: "APPROVED", hackathon: false },
//     { name: "React js Assignment Using Routing", course: "Modern Web Application Development", due: "May 7, 2026", status: "APPROVED", hackathon: false },
//     { name: "REACT JS ASSIGNMENT", course: "Modern Web Application Development", due: "April 8, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "JAVASCRIPT DOM", course: "Modern Web Application Development", due: "March 14, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Web & App Hackathon", course: "Modern Web Application Development", due: "December 27, 2025", status: "NOT SUBMITTED", hackathon: true },
//   ];

//   // ── Quiz data ──
//   const quizzes = [
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-4)", questions: 40, attempts: "2 / 3", score: 7, pct: 18, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-3)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-2)", questions: 40, attempts: "2 / 3", score: 19, pct: 48, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-1)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//   ];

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
//     progressFill: (pct) => ({
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${pct}%`,
//     }),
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

//     // ── Details / Dashboard layout ──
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
//     sidebarLogoRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: "26px",
//     },
//     collapseBtn: {
//       width: "22px",
//       height: "22px",
//       borderRadius: "50%",
//       border: "1px solid #e2e2e2",
//       background: "#fff",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       cursor: "pointer",
//       color: "#888",
//       flexShrink: 0,
//     },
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
//     sidebarUser: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 20px",
//       borderTop: "1px solid #eee",
//     },
//     avatar: {
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       objectFit: "cover",
//       background: "linear-gradient(135deg,#cfd9e8,#aab8cf)",
//       border: "1px solid #ddd",
//       flexShrink: 0,
//     },
//     main: { flex: 1, minWidth: 0 },
//     topbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "16px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#888" },
//     breadcrumbActive: { color: "#222", fontWeight: "600" },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
//     statCard: {
//       width: "230px",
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
//       width: "38px",
//       height: "38px",
//       borderRadius: "50%",
//       background: bg,
//       color,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     contentRow: { display: "flex", gap: "18px", padding: "20px 28px", alignItems: "flex-start" },
//     leftCol: { flex: 1 },
//     rightCol: { width: "300px", display: "flex", flexDirection: "column", gap: "18px" },
//     sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "10px" },
//     courseCard: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//     },
//     timeChips: { display: "flex", gap: "10px", margin: "12px 0 16px" },
//     timeChip: {
//       background: "#fff",
//       border: "1px solid #dde",
//       borderRadius: "8px",
//       padding: "6px 12px",
//       fontSize: "12px",
//       color: "#333",
//     },
//     sideCard: {
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 18px",
//     },
//     sideCardTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     dayGrid: { display: "flex", flexWrap: "wrap", gap: "8px" },
//     dayCell: (active) => ({
//       width: "44px",
//       height: "44px",
//       borderRadius: "8px",
//       background: active ? "#22c55e" : "#f2f2f2",
//       color: active ? "#fff" : "#555",
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       fontSize: "11px",
//       fontWeight: "600",
//     }),
//     tabRow: { display: "flex", gap: "4px", background: "#f5f5f5", borderRadius: "8px", padding: "4px", marginBottom: "12px" },
//     tabBtn: (active) => ({
//       flex: 1,
//       padding: "8px 0",
//       fontSize: "13px",
//       fontWeight: "500",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//       background: active ? "#fff" : "transparent",
//       color: active ? "#111" : "#888",
//       boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
//     }),
//     emptyState: { textAlign: "center", color: "#999", fontSize: "13px", padding: "16px 0" },
//     feeTable: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     feeTh: { textAlign: "left", color: "#888", fontWeight: "500", padding: "8px 10px", borderBottom: "1px solid #eee" },
//     feeTd: { padding: "10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
//     statusPaid: { background: "#e9fbef", color: "#1ca64c", borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
//     copyBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 8px", cursor: "pointer" },

//     // ── shared full-width page card (progress/attendance/payment/assignment/quiz) ──
//     pageBody: { padding: "20px 28px" },
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     moduleRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "14px",
//     },
//     moduleLeft: { display: "flex", alignItems: "center", gap: "14px" },
//     moduleIcon: (complete) => ({
//       width: "30px",
//       height: "30px",
//       borderRadius: "50%",
//       background: complete ? "#e9fbef" : "#fff7e0",
//       color: complete ? "#1ca64c" : "#e0a500",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     moduleName: { fontSize: "15px", fontWeight: "700", color: "#111" },
//     moduleTopics: { fontSize: "13px", color: "#888", marginTop: "2px" },
//     statusBadge: (kind) => {
//       const map = {
//         paid: { bg: "#e9fbef", color: "#1ca64c" },
//         notSubmitted: { bg: "#fff", color: "#555", border: "1px solid #ddd" },
//         approved: { bg: "#e9fbef", color: "#1ca64c" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         failed: { bg: "#fdeaea", color: "#e0473e" },
//         passed: { bg: "#e9fbef", color: "#1ca64c" },
//       };
//       const s = map[kind] || map.notSubmitted;
//       return {
//         background: s.bg,
//         color: s.color,
//         border: s.border || "none",
//         borderRadius: "6px",
//         padding: "4px 10px",
//         fontSize: "12px",
//         fontWeight: "600",
//         display: "inline-block",
//       };
//     },
//     hackathonTag: {
//       background: "#f1ecfd",
//       color: "#8b5cf6",
//       borderRadius: "6px",
//       padding: "2px 8px",
//       fontSize: "10px",
//       fontWeight: "700",
//       marginLeft: "8px",
//     },
//     actionIcon: { cursor: "pointer", color: "#666", marginRight: "10px" },
//     monthSelect: {
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       padding: "8px 14px",
//       fontSize: "13px",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     },
//     infoBox: {
//       background: "#fff7e0",
//       border: "1px solid #f3e3ad",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "20px",
//     },
//     infoTitle: { display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#8a6d00", marginBottom: "8px" },
//     infoList: { margin: 0, paddingLeft: "20px", color: "#7a6300", fontSize: "13px", lineHeight: 1.9 },
//     completedBtn: {
//       background: "#2f3d7e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "6px 16px",
//       fontSize: "12px",
//       fontWeight: "600",
//       cursor: "pointer",
//     },
//     paymentInstruct: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//       display: "flex",
//       justifyContent: "space-between",
//       gap: "20px",
//       flexWrap: "wrap",
//     },
//     generateBtn: {
//       background: "#3b6fe0",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "12px 20px",
//       fontSize: "14px",
//       fontWeight: "600",
//       cursor: "pointer",
//       marginBottom: "16px",
//     },
//   };

//   // ── SMIT logo ──
//   const SmitLogo = () => (
//     <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
//       <span style={{ fontSize: "22px", fontWeight: "900", color: "#2f8fdb", fontFamily: "Arial" }}>
//         SM<span style={{ color: "#22c55e" }}>i</span>T
//       </span>
//       <span style={{ fontSize: "8px", letterSpacing: "1px", color: "#888", fontWeight: "600" }}>
//         SAYLANI MASS IT TRAINING
//       </span>
//     </div>
//   );

//   // ── TITAN badge logo (image, used in sidebar) ──
//   const TitanBadgeLogo = ({ size = 42 }) => (
//     <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//       <img src={titanLogo} alt="TITAN" style={{ height: size, width: "auto", objectFit: "contain" }} />
//       <span style={{ fontSize: "17px", fontWeight: "800", letterSpacing: "-0.3px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//         TITAN
//       </span>
//     </div>
//   );

//   // ── TITAN text logo (home navbar) ──
//   const TitanTextLogo = () => (
//     <span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.5px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//       TITAN
//     </span>
//   );

//   const ICONS = {
//     dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
//     progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
//     clipboard: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /></>,
//     check: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//     clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//     cap: <><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" /><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
//     doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
//     x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
//     checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
//     upload: <><path d="M12 16V4M6 10l6-6 6 6" /><path d="M4 20h16" /></>,
//     edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" /></>,
//     chevronDown: <path d="M6 9l6 6 6-6" />,
//   };

//   const NavIcon = ({ name, size = 17 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "details", label: "Dashboard", icon: "dashboard" },
//     { key: "progress", label: "Progress", icon: "progress" },
//     { key: "attendance", label: "Attendance", icon: "calendar" },
//     { key: "payment", label: "Payment", icon: "money" },
//     { key: "assignment", label: "Assignment", icon: "clipboard" },
//     { key: "quiz", label: "Quiz", icon: "check" },
//   ];

//   // ── Topbar shared across home/details ──
//   const Topbar = ({ logo = "titan" }) => (
//     <div style={S.navbar}>
//       {logo === "titan" ? <TitanTextLogo /> : <SmitLogo />}
//       <div style={S.searchWrap}>
//         <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//           <circle cx="11" cy="11" r="8" />
//           <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//         </svg>
//         <input style={S.searchInput} placeholder="Search Course" />
//       </div>
//       <div style={S.enrolledBadge}>
//         ENROLLED
//         <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//           <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//         </svg>
//       </div>
//       <div style={S.navRight}>
//         <button style={S.feedbackBtn}>Feedback</button>
//         <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//           <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//             <polyline points="16 17 21 12 16 7" />
//             <line x1="21" y1="12" x2="9" y2="12" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );

//   // ── Small circular percentage ring ──
//   const CircleProgress = ({ pct, complete }) => {
//     const r = 18;
//     const c = 2 * Math.PI * r;
//     const offset = c - (pct / 100) * c;
//     const color = complete ? "#3b6fe0" : pct > 50 ? "#3b6fe0" : "#c9c9c9";
//     return (
//       <svg width="46" height="46" viewBox="0 0 46 46">
//         <circle cx="23" cy="23" r={r} fill="none" stroke="#eee" strokeWidth="4" />
//         <circle
//           cx="23" cy="23" r={r} fill="none"
//           stroke={color} strokeWidth="4" strokeLinecap="round"
//           strokeDasharray={c} strokeDashoffset={offset}
//           transform="rotate(-90 23 23)"
//         />
//         <text x="23" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#333">{pct}%</text>
//       </svg>
//     );
//   };

//   // ── Shared sidebar + shell wrapper for all inner pages ──
//   const Shell = ({ activeKey, crumb, children }) => (
//     <div style={S.shell}>
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.sidebarLogoRow}>
//               <TitanBadgeLogo />
//               <div style={S.collapseBtn} onClick={() => setView("details")}>
//                 <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div
//                 key={item.key}
//                 style={S.navItem(item.key === activeKey)}
//                 onClick={() => setView(item.key)}
//               >
//                 <NavIcon name={item.icon} />
//                 {item.label}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={S.sidebarUser}>
//           <div style={S.avatar} />
//           <span style={{ fontSize: "13px", fontWeight: "500", color: "#222" }}>{student.name}</span>
//         </div>
//       </div>

//       <div style={S.main}>
//         <div style={S.topbar}>
//           <div style={S.breadcrumb}>
//             <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" />
//             </svg>
//             <span style={{ cursor: "pointer" }} onClick={() => setView("home")}>Home</span>
//             <span>›</span>
//             {crumb ? (
//               <>
//                 <span style={{ cursor: "pointer" }} onClick={() => setView("details")}>{student.course}</span>
//                 <span>›</span>
//                 <span style={S.breadcrumbActive}>{crumb}</span>
//               </>
//             ) : (
//               <span style={S.breadcrumbActive}>{student.course}</span>
//             )}
//           </div>
//           <button style={S.feedbackBtn}>
//             <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M21 11.5a8.38 8.38 0 01-1.9 5.4A8.5 8.5 0 0112 20a8.38 8.38 0 01-5.4-1.9L3 19l1.5-3.6A8.38 8.38 0 013 12a8.5 8.5 0 014-7.1A8.38 8.38 0 0112 4a8.5 8.5 0 018.5 7.5z" />
//               </svg>
//               Feedback
//             </span>
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );

//   // ── HOME VIEW ──
//   if (view === "home") {
//     return (
//       <div style={S.page}>
//         <Topbar />
//         <div style={S.body}>
//           <div style={S.card}>
//             <div style={S.cardHeader}>
//               <div style={S.courseTitle}>{student.course}</div>
//               <div style={S.enrolledTag}>ENROLLED</div>
//             </div>

//             <div style={S.courseCode}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <path d="M3 9h18M9 21V9" />
//               </svg>
//               {student.code}
//             </div>

//             <div style={S.progressRow}>
//               <span>Progress</span>
//               <span>{student.progress}% Completed</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(student.progress)} />
//             </div>

//             <div style={S.metaGrid}>
//               <div style={S.metaItem}>
//                 <span style={{ color: "#555" }}>#</span>
//                 <span style={S.metaLabel}>Batch:</span>
//                 <span style={S.metaValue}>{student.batch}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <circle cx="12" cy="8" r="4" />
//                   <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                 </svg>
//                 <span style={S.metaLabel}>Roll:</span>
//                 <span style={S.metaValue}>{student.roll}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>Campus:</span>
//                 <span style={S.metaValue}>{student.campus}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>City:</span>
//                 <span style={S.metaValue}>{student.city}</span>
//               </div>
//             </div>

//             <button style={S.viewBtn} onClick={() => setView("details")}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="12" r="3" />
//                 <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//               </svg>
//               View Details
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── DETAILS VIEW (Dashboard with sidebar) ──
//   if (view === "details") {
//     return (
//       <Shell activeKey="details" crumb={null}>
//         <div style={S.statsRow}>
//           <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("attendance")}>
//             <div>
//               <div style={S.statValue}>{detail.attendancePresent}/{detail.attendanceTotal}</div>
//               <div style={S.statLabel}>Attendance</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}>
//               <NavIcon name="clock" size={18} />
//             </div>
//           </div>
//           <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("assignment")}>
//             <div>
//               <div style={S.statValue}>{detail.assignmentDone}/{detail.assignmentTotal}</div>
//               <div style={S.statLabel}>Assignment</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}>
//               <NavIcon name="cap" size={18} />
//             </div>
//           </div>
//         </div>

//         <div style={S.contentRow}>
//           <div style={S.leftCol}>
//             <div style={S.sectionLabel}>Active Course</div>
//             <div style={S.courseCard}>
//               <div style={S.cardHeader}>
//                 <div style={S.courseTitle}>{student.course}</div>
//                 <div style={{ ...S.enrolledTag, background: "#fff" }}>ENROLLED</div>
//               </div>
//               <div style={S.timeChips}>
//                 <span style={S.timeChip}>Mon 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Wed 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Fri 02:00 PM - 04:00 PM</span>
//               </div>

//               <div style={S.progressRow}>
//                 <span>Progress</span>
//                 <span>{detail.progress}% Completed</span>
//               </div>
//               <div style={S.progressTrack}>
//                 <div style={S.progressFill(detail.progress)} />
//               </div>

//               <div style={S.metaGrid}>
//                 <div style={S.metaItem}>
//                   <span style={{ color: "#555" }}>#</span>
//                   <span style={S.metaLabel}>Batch:</span>
//                   <span style={S.metaValue}>{student.batch}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <circle cx="12" cy="8" r="4" />
//                     <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                   </svg>
//                   <span style={S.metaLabel}>Roll:</span>
//                   <span style={S.metaValue}>{detail.roll}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>Campus:</span>
//                   <span style={S.metaValue}>{student.campus}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>City:</span>
//                   <span style={S.metaValue}>{student.city}</span>
//                 </div>
//               </div>
//             </div>

//             <div style={S.sectionLabel}>Fee</div>
//             <div style={S.sideCard}>
//               <table style={S.feeTable}>
//                 <thead>
//                   <tr>
//                     <th style={S.feeTh}>Month</th>
//                     <th style={S.feeTh}>Amount</th>
//                     <th style={S.feeTh}>Type</th>
//                     <th style={S.feeTh}>Due date</th>
//                     <th style={S.feeTh}>Voucher ID</th>
//                     <th style={S.feeTh}>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td style={S.feeTd}>{detail.fee.month}</td>
//                     <td style={S.feeTd}>{detail.fee.amount}</td>
//                     <td style={S.feeTd}>{detail.fee.type}</td>
//                     <td style={S.feeTd}>{detail.fee.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {detail.fee.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(detail.fee.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusPaid}>{detail.fee.status}</span>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div style={S.rightCol}>
//             <div style={S.sideCard}>
//               <div style={S.sideCardTitle}>
//                 <NavIcon name="calendar" size={15} />
//                 Class Schedule
//               </div>
//               <div style={S.dayGrid}>
//                 {detail.schedule.map((d, i) => (
//                   <div key={i} style={S.dayCell(d.active)}>
//                     <span>{d.day}</span>
//                     <span>{d.date}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div style={S.sideCard}>
//               <div style={S.tabRow}>
//                 <button style={S.tabBtn(false)}>Assignments</button>
//                 <button style={S.tabBtn(true)}>Quizzes</button>
//                 <button style={S.tabBtn(false)}>Events</button>
//               </div>
//               <div style={S.emptyState}>No upcoming quizzes</div>
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PROGRESS VIEW ──
//   if (view === "progress") {
//     return (
//       <Shell activeKey="progress" crumb="Progress">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.total}</div>
//               <div style={S.statLabel}>Total Topics</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="book" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.completed}</div>
//               <div style={S.statLabel}>Completed Topics</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><NavIcon name="cap" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.pending}</div>
//               <div style={S.statLabel}>Pending Topics</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="clock" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           {progressModules.map((m, i) => (
//             <div key={i} style={S.moduleRow}>
//               <div style={S.moduleLeft}>
//                 <div style={S.moduleIcon(m.complete)}>
//                   <NavIcon name={m.complete ? "checkCircle" : "clock"} size={17} />
//                 </div>
//                 <div>
//                   <div style={S.moduleName}>{m.name}</div>
//                   <div style={S.moduleTopics}>Topics: {m.done}/{m.total}</div>
//                 </div>
//               </div>
//               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                 <CircleProgress pct={m.pct} complete={m.complete} />
//                 <NavIcon name="chevronDown" size={16} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </Shell>
//     );
//   }

//   // ── ATTENDANCE VIEW ──
//   if (view === "attendance") {
//     return (
//       <Shell activeKey="attendance" crumb="Attendance">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.total}</div>
//               <div style={S.statLabel}>Total Classes</div>
//             </div>
//             <div style={S.statIcon("#f2f2f2", "#555")}><NavIcon name="calendar" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.present}</div>
//               <div style={S.statLabel}>Present</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.leave}</div>
//               <div style={S.statLabel}>Leave</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="x" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.absent}</div>
//               <div style={S.statLabel}>Absent</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <div style={{ fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "4px" }}>Attendance Overview</div>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0" }}>
//               <span style={{ fontSize: "13px", color: "#888" }}>Your attendance is good. Keep it up!</span>
//               <span style={{ fontSize: "18px", fontWeight: "700", color: "#22c55e" }}>{attendanceStats.pct}%</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(attendanceStats.pct)} />
//             </div>

//             <div style={{ display: "flex", justifyContent: "flex-end", margin: "18px 0 10px" }}>
//               <div style={S.monthSelect}>
//                 Jul 2026
//                 <NavIcon name="chevronDown" size={14} />
//               </div>
//             </div>

//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Class</th>
//                   <th style={S.feeTh}>Date</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {attendanceRows.map((r, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{r.cls}</td>
//                     <td style={S.feeTd}>{r.date}</td>
//                     <td style={S.feeTd}><span style={S.statusBadge("present")}>{r.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PAYMENT VIEW ──
//   if (view === "payment") {
//     return (
//       <Shell activeKey="payment" crumb="Fee">
//         <div style={S.pageBody}>
//           <div style={S.paymentInstruct}>
//             <div>
//               <div style={{ fontWeight: "700", color: "#1a2a5e", marginBottom: "10px" }}>To pay your fee via JazzCash:</div>
//               <ol style={{ margin: 0, paddingLeft: "18px", color: "#2f3d7e", fontSize: "13px", lineHeight: 2 }}>
//                 <li>Open JazzCash app</li>
//                 <li>Click on <b>More</b></li>
//                 <li>Go to <b>Education</b> tab</li>
//                 <li>Click <b>Universities</b></li>
//                 <li>Select <b>Saylani Education</b> from the list</li>
//                 <li>Paste your <b>Voucher ID</b></li>
//                 <li>Pay your fee</li>
//               </ol>
//             </div>
//             <div style={{
//               width: "160px", height: "220px", background: "#111", borderRadius: "18px",
//               display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//             }}>
//               <NavIcon name="money" size={40} />
//             </div>
//           </div>

//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button style={S.generateBtn}>Generate current month voucher</button>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Month</th>
//                   <th style={S.feeTh}>Amount</th>
//                   <th style={S.feeTh}>Type</th>
//                   <th style={S.feeTh}>Due date</th>
//                   <th style={S.feeTh}>Voucher ID</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {feeHistory.map((f, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{f.month}</td>
//                     <td style={S.feeTd}>{f.amount}</td>
//                     <td style={S.feeTd}>{f.type}</td>
//                     <td style={S.feeTd}>{f.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {f.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(f.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}><span style={S.statusPaid}>{f.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── ASSIGNMENT VIEW ──
//   if (view === "assignment") {
//     return (
//       <Shell activeKey="assignment" crumb="Assignment">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.total}</div>
//               <div style={S.statLabel}>Total</div>
//             </div>
//             <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><NavIcon name="clipboard" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.submitted}</div>
//               <div style={S.statLabel}>Submitted</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="edit" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.approved}</div>
//               <div style={S.statLabel}>Approved</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.notApproved}</div>
//               <div style={S.statLabel}>Not Approved</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Assignment</th>
//                   <th style={S.feeTh}>Course</th>
//                   <th style={S.feeTh}>Due Date</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {assignments.map((a, i) => (
//                   <tr key={i} style={a.hackathon ? { background: "#faf7ff" } : {}}>
//                     <td style={S.feeTd}>
//                       <span style={{ color: a.hackathon ? "#8b5cf6" : "#222", fontWeight: a.hackathon ? "600" : "400" }}>{a.name}</span>
//                       {a.hackathon && <span style={S.hackathonTag}>HACKATHON</span>}
//                     </td>
//                     <td style={S.feeTd}>{a.course}</td>
//                     <td style={S.feeTd}>{a.due}</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(a.status === "APPROVED" ? "approved" : "notSubmitted")}>{a.status}</span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.actionIcon}><NavIcon name="eye" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="upload" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="edit" size={16} /></span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── QUIZ VIEW ──
//   if (view === "quiz") {
//     return (
//       <Shell activeKey="quiz" crumb="Quiz">
//         <div style={S.pageBody}>
//           <div style={S.infoBox}>
//             <div style={S.infoTitle}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 9v4M12 17h.01" />
//                 <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
//               </svg>
//               Important Information
//             </div>
//             <ul style={S.infoList}>
//               <li>Once started, quizzes must be completed in one session</li>
//               <li>Switching tabs or leaving the window will be recorded</li>
//               <li>Ensure you have a stable internet connection</li>
//               <li>The quiz will open in fullscreen mode</li>
//             </ul>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Module</th>
//                   <th style={S.feeTh}>Title</th>
//                   <th style={S.feeTh}>Questions</th>
//                   <th style={S.feeTh}>Attempts</th>
//                   <th style={S.feeTh}>Score</th>
//                   <th style={S.feeTh}>Percentage</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Note</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {quizzes.map((q, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{q.module}</td>
//                     <td style={S.feeTd}>{q.title}</td>
//                     <td style={S.feeTd}>{q.questions}</td>
//                     <td style={S.feeTd}>{q.attempts}</td>
//                     <td style={S.feeTd}>{q.score}</td>
//                     <td style={S.feeTd}>{q.pct}%</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(q.status === "PASSED" ? "passed" : "failed")}>{q.status}</span>
//                     </td>
//                     <td style={S.feeTd}>—</td>
//                     <td style={S.feeTd}><button style={S.completedBtn}>Completed</button></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             <div style={{ textAlign: "center", color: "#999", fontSize: "13px", marginTop: "16px" }}>
//               Contact your instructor if you have any issues accessing your quizzes.
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   return null;
// }








// import { useState } from "react";
// import titanLogo from "../assets/titan.png";

// export default function StudentDashboard({ onLogout }) {
//   // "home" | "details" | "progress" | "attendance" | "payment" | "assignment" | "quiz"
//   const [view, setView] = useState("home");
//   const [dashTab, setDashTab] = useState("assignments");

//   const student = {
//     course: "Modern Web Application Development",
//     code: "WMA",
//     batch: 1,
//     roll: 477692,
//     campus: "Saylani TITAN Sukkur Campus",
//     city: "Sukkur",
//     progress: 80,
//     name: "Abdul Rafay",
//   };

//   const detail = {
//     attendancePresent: 87,
//     attendanceTotal: 104,
//     assignmentDone: 2,
//     assignmentTotal: 16,
//     progress: 83,
//     roll: 469955,
//     schedule: [
//       { day: "Sun", date: "28", active: false },
//       { day: "Mon", date: "29", active: true },
//       { day: "Tue", date: "30", active: false },
//       { day: "Wed", date: "01", active: true },
//       { day: "Thu", date: "02", active: false },
//       { day: "Fri", date: "03", active: true },
//       { day: "Sat", date: "04", active: false },
//     ],
//     fee: {
//       month: "Jun 2026",
//       amount: "Rs: 1000 /-",
//       type: "Monthly",
//       dueDate: "08-Jun-2026",
//       voucherId: "202606469955",
//       status: "PAID",
//     },
//   };

//   // ── Progress data ──
//   const progressStats = { total: 81, completed: 67, pending: 14 };
//   const progressModules = [
//     { name: "Web Designing Module", done: 20, total: 20, pct: 100, complete: true },
//     { name: "Front-End Development", done: 31, total: 31, pct: 100, complete: true },
//     { name: "Modern Front-End Development", done: 13, total: 14, pct: 93, complete: false },
//     { name: "Back-End Development", done: 3, total: 16, pct: 19, complete: false },
//   ];

//   // ── Attendance data ──
//   const attendanceStats = { total: 105, present: 88, leave: 0, absent: 17, pct: 84 };
//   const attendanceRows = [{ cls: 1, date: "Wed, Jul 1, 2026", status: "PRESENT" }];

//   // ── Payment / fee history ──
//   const feeHistory = [
//     { month: "Jun 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jun-2026", voucherId: "202606469955", status: "PAID" },
//     { month: "May 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "15-May-2026", voucherId: "202605469955", status: "PAID" },
//     { month: "Apr 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "18-Apr-2026", voucherId: "202604469955", status: "PAID" },
//     { month: "Mar 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Mar-2026", voucherId: "202603469955", status: "PAID" },
//     { month: "Feb 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Feb-2026", voucherId: "202602469955", status: "PAID" },
//     { month: "Jan 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jan-2026", voucherId: "202601469955", status: "PAID" },
//   ];

//   // ── Assignment data ──
//   const assignmentStats = { total: 17, submitted: 2, approved: 2, notApproved: 0 };
//   const assignments = [
//     { name: "Mongodb assignmnet", course: "Modern Web Application Development", due: "July 1, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "File managment vs dbms (theory)", course: "Modern Web Application Development", due: "June 12, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Galary_App_API_ASSIGNMENT", course: "Modern Web Application Development", due: "June 2, 2026", status: "APPROVED", hackathon: false },
//     { name: "React js Assignment Using Routing", course: "Modern Web Application Development", due: "May 7, 2026", status: "APPROVED", hackathon: false },
//     { name: "REACT JS ASSIGNMENT", course: "Modern Web Application Development", due: "April 8, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "JAVASCRIPT DOM", course: "Modern Web Application Development", due: "March 14, 2026", status: "NOT SUBMITTED", hackathon: false },
//     { name: "Web & App Hackathon", course: "Modern Web Application Development", due: "December 27, 2025", status: "NOT SUBMITTED", hackathon: true },
//   ];

//   const pendingAssignments = assignments.filter((a) => a.status === "NOT SUBMITTED");

//   const quizzes = [
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-4)", questions: 40, attempts: "2 / 3", score: 7, pct: 18, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-3)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-2)", questions: 40, attempts: "2 / 3", score: 19, pct: 48, status: "FAILED" },
//     { module: "Modern Front-End Development", title: "Javascript (Quiz-1)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
//   ];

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
//     progressFill: (pct) => ({
//       height: "100%",
//       background: "#22c55e",
//       borderRadius: "99px",
//       width: `${pct}%`,
//     }),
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

//     // ── Details / Dashboard layout ──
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
//     sidebarLogoRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: "26px",
//     },
//     collapseBtn: {
//       width: "22px",
//       height: "22px",
//       borderRadius: "50%",
//       border: "1px solid #e2e2e2",
//       background: "#fff",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       cursor: "pointer",
//       color: "#888",
//       flexShrink: 0,
//     },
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
//     sidebarUser: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 20px",
//       borderTop: "1px solid #eee",
//     },
//     avatar: {
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       objectFit: "cover",
//       background: "linear-gradient(135deg,#cfd9e8,#aab8cf)",
//       border: "1px solid #ddd",
//       flexShrink: 0,
//     },
//     main: { flex: 1, minWidth: 0 },
//     topbar: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       padding: "16px 28px",
//       background: "#fff",
//       borderBottom: "1px solid #eee",
//     },
//     breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#888" },
//     breadcrumbActive: { color: "#222", fontWeight: "600" },
//     statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
//     statCard: {
//       width: "230px",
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
//       width: "38px",
//       height: "38px",
//       borderRadius: "50%",
//       background: bg,
//       color,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     contentRow: { display: "flex", gap: "18px", padding: "20px 28px", alignItems: "flex-start" },
//     leftCol: { flex: 1 },
//     rightCol: { width: "300px", display: "flex", flexDirection: "column", gap: "18px" },
//     sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "10px" },
//     courseCard: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//     },
//     timeChips: { display: "flex", gap: "10px", margin: "12px 0 16px" },
//     timeChip: {
//       background: "#fff",
//       border: "1px solid #dde",
//       borderRadius: "8px",
//       padding: "6px 12px",
//       fontSize: "12px",
//       color: "#333",
//     },
//     sideCard: {
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 18px",
//     },
//     sideCardTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
//     dayGrid: { display: "flex", flexWrap: "wrap", gap: "8px" },
//     dayCell: (active) => ({
//       width: "44px",
//       height: "44px",
//       borderRadius: "8px",
//       background: active ? "#22c55e" : "#f2f2f2",
//       color: active ? "#fff" : "#555",
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//       fontSize: "11px",
//       fontWeight: "600",
//     }),
//     tabRow: { display: "flex", gap: "4px", background: "#f5f5f5", borderRadius: "8px", padding: "4px", marginBottom: "12px" },
//     tabBtn: (active) => ({
//       flex: 1,
//       padding: "8px 0",
//       fontSize: "13px",
//       fontWeight: "500",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//       background: active ? "#fff" : "transparent",
//       color: active ? "#111" : "#888",
//       boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
//     }),
//     emptyState: { textAlign: "center", color: "#999", fontSize: "13px", padding: "16px 0" },
//     sideListRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       gap: "10px",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "10px",
//       padding: "12px 14px",
//       marginBottom: "10px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#111",
//       cursor: "pointer",
//     },
//     pendingBadge: {
//       background: "#fff7e0",
//       color: "#e0a500",
//       borderRadius: "6px",
//       padding: "3px 10px",
//       fontSize: "11px",
//       fontWeight: "700",
//       flexShrink: 0,
//     },
//     feeTable: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
//     feeTh: { textAlign: "left", color: "#888", fontWeight: "500", padding: "8px 10px", borderBottom: "1px solid #eee" },
//     feeTd: { padding: "10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
//     statusPaid: { background: "#e9fbef", color: "#1ca64c", borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
//     copyBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 8px", cursor: "pointer" },

//     // ── shared full-width page card (progress/attendance/payment/assignment/quiz) ──
//     pageBody: { padding: "20px 28px" },
//     wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
//     moduleRow: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       background: "#fff",
//       border: "1px solid #ebebeb",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "14px",
//     },
//     moduleLeft: { display: "flex", alignItems: "center", gap: "14px" },
//     moduleIcon: (complete) => ({
//       width: "30px",
//       height: "30px",
//       borderRadius: "50%",
//       background: complete ? "#e9fbef" : "#fff7e0",
//       color: complete ? "#1ca64c" : "#e0a500",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexShrink: 0,
//     }),
//     moduleName: { fontSize: "15px", fontWeight: "700", color: "#111" },
//     moduleTopics: { fontSize: "13px", color: "#888", marginTop: "2px" },
//     statusBadge: (kind) => {
//       const map = {
//         paid: { bg: "#e9fbef", color: "#1ca64c" },
//         notSubmitted: { bg: "#fff", color: "#555", border: "1px solid #ddd" },
//         approved: { bg: "#e9fbef", color: "#1ca64c" },
//         present: { bg: "#e9fbef", color: "#1ca64c" },
//         failed: { bg: "#fdeaea", color: "#e0473e" },
//         passed: { bg: "#e9fbef", color: "#1ca64c" },
//       };
//       const s = map[kind] || map.notSubmitted;
//       return {
//         background: s.bg,
//         color: s.color,
//         border: s.border || "none",
//         borderRadius: "6px",
//         padding: "4px 10px",
//         fontSize: "12px",
//         fontWeight: "600",
//         display: "inline-block",
//       };
//     },
//     hackathonTag: {
//       background: "#f1ecfd",
//       color: "#8b5cf6",
//       borderRadius: "6px",
//       padding: "2px 8px",
//       fontSize: "10px",
//       fontWeight: "700",
//       marginLeft: "8px",
//     },
//     actionIcon: { cursor: "pointer", color: "#666", marginRight: "10px" },
//     monthSelect: {
//       border: "1px solid #ddd",
//       borderRadius: "8px",
//       padding: "8px 14px",
//       fontSize: "13px",
//       color: "#333",
//       background: "#fff",
//       cursor: "pointer",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     },
//     infoBox: {
//       background: "#fff7e0",
//       border: "1px solid #f3e3ad",
//       borderRadius: "12px",
//       padding: "16px 20px",
//       marginBottom: "20px",
//     },
//     infoTitle: { display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#8a6d00", marginBottom: "8px" },
//     infoList: { margin: 0, paddingLeft: "20px", color: "#7a6300", fontSize: "13px", lineHeight: 1.9 },
//     completedBtn: {
//       background: "#2f3d7e",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "6px 16px",
//       fontSize: "12px",
//       fontWeight: "600",
//       cursor: "pointer",
//     },
//     paymentInstruct: {
//       background: "#eaf0fb",
//       borderRadius: "12px",
//       padding: "20px",
//       marginBottom: "20px",
//       display: "flex",
//       justifyContent: "space-between",
//       gap: "20px",
//       flexWrap: "wrap",
//     },
//     generateBtn: {
//       background: "#3b6fe0",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       padding: "12px 20px",
//       fontSize: "14px",
//       fontWeight: "600",
//       cursor: "pointer",
//       marginBottom: "16px",
//     },
//   };

//   // ── SMIT logo ──
//   const SmitLogo = () => (
//     <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
//       <span style={{ fontSize: "22px", fontWeight: "900", color: "#2f8fdb", fontFamily: "Arial" }}>
//         SM<span style={{ color: "#22c55e" }}>i</span>T
//       </span>
//       <span style={{ fontSize: "8px", letterSpacing: "1px", color: "#888", fontWeight: "600" }}>
//         SAYLANI MASS IT TRAINING
//       </span>
//     </div>
//   );

//   // ── TITAN badge logo (image, used in sidebar) ──
//   const TitanBadgeLogo = ({ size = 42 }) => (
//     <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//       <img src={titanLogo} alt="TITAN" style={{ height: size, width: "auto", objectFit: "contain" }} />
//       <span style={{ fontSize: "17px", fontWeight: "800", letterSpacing: "-0.3px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//         TITAN
//       </span>
//     </div>
//   );

//   // ── TITAN text logo (home navbar) ──
//   const TitanTextLogo = () => (
//     <span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.5px", color: "#111", fontFamily: "Arial, sans-serif" }}>
//       TITAN
//     </span>
//   );

//   const ICONS = {
//     dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
//     progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
//     book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
//     calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
//     money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
//     clipboard: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /></>,
//     check: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
//     clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
//     cap: <><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" /><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
//     doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
//     x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
//     checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
//     eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
//     upload: <><path d="M12 16V4M6 10l6-6 6 6" /><path d="M4 20h16" /></>,
//     edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" /></>,
//     chevronDown: <path d="M6 9l6 6 6-6" />,
//   };

//   const NavIcon = ({ name, size = 17 }) => (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       {ICONS[name]}
//     </svg>
//   );

//   const navItems = [
//     { key: "details", label: "Dashboard", icon: "dashboard" },
//     { key: "progress", label: "Progress", icon: "progress" },
//     { key: "attendance", label: "Attendance", icon: "calendar" },
//     { key: "payment", label: "Payment", icon: "money" },
//     { key: "assignment", label: "Assignment", icon: "clipboard" },
//     { key: "quiz", label: "Quiz", icon: "check" },
//   ];

//   // ── Topbar shared across home/details ──
//   const Topbar = ({ logo = "titan" }) => (
//     <div style={S.navbar}>
//       {logo === "titan" ? <TitanTextLogo /> : <SmitLogo />}
//       <div style={S.searchWrap}>
//         <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
//           <circle cx="11" cy="11" r="8" />
//           <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
//         </svg>
//         <input style={S.searchInput} placeholder="Search Course" />
//       </div>
//       <div style={S.enrolledBadge}>
//         ENROLLED
//         <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//           <path strokeLinecap="round" d="M6 9l6 6 6-6" />
//         </svg>
//       </div>
//       <div style={S.navRight}>
//         <button style={S.feedbackBtn}>Feedback</button>
//         <button style={S.logoutBtn} onClick={onLogout} title="Logout">
//           <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//             <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
//             <polyline points="16 17 21 12 16 7" />
//             <line x1="21" y1="12" x2="9" y2="12" />
//           </svg>
//         </button>
//       </div>
//     </div>
//   );

//   // ── Small circular percentage ring ──
//   const CircleProgress = ({ pct, complete }) => {
//     const r = 18;
//     const c = 2 * Math.PI * r;
//     const offset = c - (pct / 100) * c;
//     const color = complete ? "#3b6fe0" : pct > 50 ? "#3b6fe0" : "#c9c9c9";
//     return (
//       <svg width="46" height="46" viewBox="0 0 46 46">
//         <circle cx="23" cy="23" r={r} fill="none" stroke="#eee" strokeWidth="4" />
//         <circle
//           cx="23" cy="23" r={r} fill="none"
//           stroke={color} strokeWidth="4" strokeLinecap="round"
//           strokeDasharray={c} strokeDashoffset={offset}
//           transform="rotate(-90 23 23)"
//         />
//         <text x="23" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#333">{pct}%</text>
//       </svg>
//     );
//   };

//   // ── Shared sidebar + shell wrapper for all inner pages ──
//   const Shell = ({ activeKey, crumb, children }) => (
//     <div style={S.shell}>
//       <div style={S.sidebar}>
//         <div>
//           <div style={S.sidebarTop}>
//             <div style={S.sidebarLogoRow}>
//               <TitanBadgeLogo />
//               <div style={S.collapseBtn} onClick={() => setView("details")}>
//                 <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//           <div style={S.navList}>
//             {navItems.map((item) => (
//               <div
//                 key={item.key}
//                 style={S.navItem(item.key === activeKey)}
//                 onClick={() => setView(item.key)}
//               >
//                 <NavIcon name={item.icon} />
//                 {item.label}
//               </div>
//             ))}
//           </div>
//         </div>
//         <div style={S.sidebarUser}>
//           <div style={S.avatar} />
//           <span style={{ fontSize: "13px", fontWeight: "500", color: "#222" }}>{student.name}</span>
//         </div>
//       </div>

//       <div style={S.main}>
//         <div style={S.topbar}>
//           <div style={S.breadcrumb}>
//             <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" />
//             </svg>
//             <span style={{ cursor: "pointer" }} onClick={() => setView("home")}>Home</span>
//             <span>›</span>
//             {crumb ? (
//               <>
//                 <span style={{ cursor: "pointer" }} onClick={() => setView("details")}>{student.course}</span>
//                 <span>›</span>
//                 <span style={S.breadcrumbActive}>{crumb}</span>
//               </>
//             ) : (
//               <span style={S.breadcrumbActive}>{student.course}</span>
//             )}
//           </div>
//           <button style={S.feedbackBtn}>
//             <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M21 11.5a8.38 8.38 0 01-1.9 5.4A8.5 8.5 0 0112 20a8.38 8.38 0 01-5.4-1.9L3 19l1.5-3.6A8.38 8.38 0 013 12a8.5 8.5 0 014-7.1A8.38 8.38 0 0112 4a8.5 8.5 0 018.5 7.5z" />
//               </svg>
//               Feedback
//             </span>
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );

//   // ── HOME VIEW ──
//   if (view === "home") {
//     return (
//       <div style={S.page}>
//         <Topbar />
//         <div style={S.body}>
//           <div style={S.card}>
//             <div style={S.cardHeader}>
//               <div style={S.courseTitle}>{student.course}</div>
//               <div style={S.enrolledTag}>ENROLLED</div>
//             </div>

//             <div style={S.courseCode}>
//               <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <path d="M3 9h18M9 21V9" />
//               </svg>
//               {student.code}
//             </div>

//             <div style={S.progressRow}>
//               <span>Progress</span>
//               <span>{student.progress}% Completed</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(student.progress)} />
//             </div>

//             <div style={S.metaGrid}>
//               <div style={S.metaItem}>
//                 <span style={{ color: "#555" }}>#</span>
//                 <span style={S.metaLabel}>Batch:</span>
//                 <span style={S.metaValue}>{student.batch}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <circle cx="12" cy="8" r="4" />
//                   <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                 </svg>
//                 <span style={S.metaLabel}>Roll:</span>
//                 <span style={S.metaValue}>{student.roll}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>Campus:</span>
//                 <span style={S.metaValue}>{student.campus}</span>
//               </div>
//               <div style={S.metaItem}>
//                 <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                   <circle cx="12" cy="9" r="2.5" />
//                 </svg>
//                 <span style={S.metaLabel}>City:</span>
//                 <span style={S.metaValue}>{student.city}</span>
//               </div>
//             </div>

//             <button style={S.viewBtn} onClick={() => setView("details")}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <circle cx="12" cy="12" r="3" />
//                 <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
//               </svg>
//               View Details
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ── DETAILS VIEW (Dashboard with sidebar) ──
//   if (view === "details") {
//     return (
//       <Shell activeKey="details" crumb={null}>
//         <div style={S.statsRow}>
//           <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("attendance")}>
//             <div>
//               <div style={S.statValue}>{detail.attendancePresent}/{detail.attendanceTotal}</div>
//               <div style={S.statLabel}>Attendance</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}>
//               <NavIcon name="clock" size={18} />
//             </div>
//           </div>
//           <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("assignment")}>
//             <div>
//               <div style={S.statValue}>{detail.assignmentDone}/{detail.assignmentTotal}</div>
//               <div style={S.statLabel}>Assignment</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}>
//               <NavIcon name="cap" size={18} />
//             </div>
//           </div>
//         </div>

//         <div style={S.contentRow}>
//           <div style={S.leftCol}>
//             <div style={S.sectionLabel}>Active Course</div>
//             <div style={S.courseCard}>
//               <div style={S.cardHeader}>
//                 <div style={S.courseTitle}>{student.course}</div>
//                 <div style={{ ...S.enrolledTag, background: "#fff" }}>ENROLLED</div>
//               </div>
//               <div style={S.timeChips}>
//                 <span style={S.timeChip}>Mon 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Wed 02:00 PM - 04:00 PM</span>
//                 <span style={S.timeChip}>Fri 02:00 PM - 04:00 PM</span>
//               </div>

//               <div style={S.progressRow}>
//                 <span>Progress</span>
//                 <span>{detail.progress}% Completed</span>
//               </div>
//               <div style={S.progressTrack}>
//                 <div style={S.progressFill(detail.progress)} />
//               </div>

//               <div style={S.metaGrid}>
//                 <div style={S.metaItem}>
//                   <span style={{ color: "#555" }}>#</span>
//                   <span style={S.metaLabel}>Batch:</span>
//                   <span style={S.metaValue}>{student.batch}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <circle cx="12" cy="8" r="4" />
//                     <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//                   </svg>
//                   <span style={S.metaLabel}>Roll:</span>
//                   <span style={S.metaValue}>{detail.roll}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>Campus:</span>
//                   <span style={S.metaValue}>{student.campus}</span>
//                 </div>
//                 <div style={S.metaItem}>
//                   <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
//                     <circle cx="12" cy="9" r="2.5" />
//                   </svg>
//                   <span style={S.metaLabel}>City:</span>
//                   <span style={S.metaValue}>{student.city}</span>
//                 </div>
//               </div>
//             </div>

//             <div style={S.sectionLabel}>Fee</div>
//             <div style={S.sideCard}>
//               <table style={S.feeTable}>
//                 <thead>
//                   <tr>
//                     <th style={S.feeTh}>Month</th>
//                     <th style={S.feeTh}>Amount</th>
//                     <th style={S.feeTh}>Type</th>
//                     <th style={S.feeTh}>Due date</th>
//                     <th style={S.feeTh}>Voucher ID</th>
//                     <th style={S.feeTh}>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td style={S.feeTd}>{detail.fee.month}</td>
//                     <td style={S.feeTd}>{detail.fee.amount}</td>
//                     <td style={S.feeTd}>{detail.fee.type}</td>
//                     <td style={S.feeTd}>{detail.fee.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {detail.fee.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(detail.fee.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusPaid}>{detail.fee.status}</span>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div style={S.rightCol}>
//             <div style={S.sideCard}>
//               <div style={S.sideCardTitle}>
//                 <NavIcon name="calendar" size={15} />
//                 Class Schedule
//               </div>
//               <div style={S.dayGrid}>
//                 {detail.schedule.map((d, i) => (
//                   <div key={i} style={S.dayCell(d.active)}>
//                     <span>{d.day}</span>
//                     <span>{d.date}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div style={S.sideCard}>
//               <div style={S.tabRow}>
//                 <button style={S.tabBtn(dashTab === "assignments")} onClick={() => setDashTab("assignments")}>Assignments</button>
//                 <button style={S.tabBtn(dashTab === "quizzes")} onClick={() => setDashTab("quizzes")}>Quizzes</button>
//                 <button style={S.tabBtn(dashTab === "events")} onClick={() => setDashTab("events")}>Events</button>
//               </div>

//               {dashTab === "assignments" && (
//                 pendingAssignments.length > 0 ? (
//                   pendingAssignments.map((a, i) => (
//                     <div key={i} style={S.sideListRow} onClick={() => setView("assignment")}>
//                       <span>{a.name}</span>
//                       <span style={S.pendingBadge}>PENDING</span>
//                     </div>
//                   ))
//                 ) : (
//                   <div style={S.emptyState}>No pending assignments</div>
//                 )
//               )}

//               {dashTab === "quizzes" && (
//                 <div style={S.emptyState}>No upcoming quizzes</div>
//               )}

//               {dashTab === "events" && (
//                 <div style={S.emptyState}>No upcoming events</div>
//               )}
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PROGRESS VIEW ──
//   if (view === "progress") {
//     return (
//       <Shell activeKey="progress" crumb="Progress">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.total}</div>
//               <div style={S.statLabel}>Total Topics</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="book" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.completed}</div>
//               <div style={S.statLabel}>Completed Topics</div>
//             </div>
//             <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><NavIcon name="cap" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{progressStats.pending}</div>
//               <div style={S.statLabel}>Pending Topics</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="clock" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           {progressModules.map((m, i) => (
//             <div key={i} style={S.moduleRow}>
//               <div style={S.moduleLeft}>
//                 <div style={S.moduleIcon(m.complete)}>
//                   <NavIcon name={m.complete ? "checkCircle" : "clock"} size={17} />
//                 </div>
//                 <div>
//                   <div style={S.moduleName}>{m.name}</div>
//                   <div style={S.moduleTopics}>Topics: {m.done}/{m.total}</div>
//                 </div>
//               </div>
//               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                 <CircleProgress pct={m.pct} complete={m.complete} />
//                 <NavIcon name="chevronDown" size={16} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </Shell>
//     );
//   }

//   // ── ATTENDANCE VIEW ──
//   if (view === "attendance") {
//     return (
//       <Shell activeKey="attendance" crumb="Attendance">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.total}</div>
//               <div style={S.statLabel}>Total Classes</div>
//             </div>
//             <div style={S.statIcon("#f2f2f2", "#555")}><NavIcon name="calendar" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.present}</div>
//               <div style={S.statLabel}>Present</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.leave}</div>
//               <div style={S.statLabel}>Leave</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="x" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{attendanceStats.absent}</div>
//               <div style={S.statLabel}>Absent</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <div style={{ fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "4px" }}>Attendance Overview</div>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0" }}>
//               <span style={{ fontSize: "13px", color: "#888" }}>Your attendance is good. Keep it up!</span>
//               <span style={{ fontSize: "18px", fontWeight: "700", color: "#22c55e" }}>{attendanceStats.pct}%</span>
//             </div>
//             <div style={S.progressTrack}>
//               <div style={S.progressFill(attendanceStats.pct)} />
//             </div>

//             <div style={{ display: "flex", justifyContent: "flex-end", margin: "18px 0 10px" }}>
//               <div style={S.monthSelect}>
//                 Jul 2026
//                 <NavIcon name="chevronDown" size={14} />
//               </div>
//             </div>

//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Class</th>
//                   <th style={S.feeTh}>Date</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {attendanceRows.map((r, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{r.cls}</td>
//                     <td style={S.feeTd}>{r.date}</td>
//                     <td style={S.feeTd}><span style={S.statusBadge("present")}>{r.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── PAYMENT VIEW ──
//   if (view === "payment") {
//     return (
//       <Shell activeKey="payment" crumb="Fee">
//         <div style={S.pageBody}>
//           <div style={S.paymentInstruct}>
//             <div>
//               <div style={{ fontWeight: "700", color: "#1a2a5e", marginBottom: "10px" }}>To pay your fee via JazzCash:</div>
//               <ol style={{ margin: 0, paddingLeft: "18px", color: "#2f3d7e", fontSize: "13px", lineHeight: 2 }}>
//                 <li>Open JazzCash app</li>
//                 <li>Click on <b>More</b></li>
//                 <li>Go to <b>Education</b> tab</li>
//                 <li>Click <b>Universities</b></li>
//                 <li>Select <b>Saylani Education</b> from the list</li>
//                 <li>Paste your <b>Voucher ID</b></li>
//                 <li>Pay your fee</li>
//               </ol>
//             </div>
//             <div style={{
//               width: "160px", height: "220px", background: "#111", borderRadius: "18px",
//               display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
//             }}>
//               <NavIcon name="money" size={40} />
//             </div>
//           </div>

//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button style={S.generateBtn}>Generate current month voucher</button>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Month</th>
//                   <th style={S.feeTh}>Amount</th>
//                   <th style={S.feeTh}>Type</th>
//                   <th style={S.feeTh}>Due date</th>
//                   <th style={S.feeTh}>Voucher ID</th>
//                   <th style={S.feeTh}>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {feeHistory.map((f, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{f.month}</td>
//                     <td style={S.feeTd}>{f.amount}</td>
//                     <td style={S.feeTd}>{f.type}</td>
//                     <td style={S.feeTd}>{f.dueDate}</td>
//                     <td style={S.feeTd}>
//                       <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//                         {f.voucherId}
//                         <button style={S.copyBtn} onClick={() => navigator.clipboard?.writeText(f.voucherId)}>
//                           <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <rect x="9" y="9" width="13" height="13" rx="2" />
//                             <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
//                           </svg>
//                         </button>
//                       </span>
//                     </td>
//                     <td style={S.feeTd}><span style={S.statusPaid}>{f.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── ASSIGNMENT VIEW ──
//   if (view === "assignment") {
//     return (
//       <Shell activeKey="assignment" crumb="Assignment">
//         <div style={S.statsRow}>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.total}</div>
//               <div style={S.statLabel}>Total</div>
//             </div>
//             <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><NavIcon name="clipboard" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.submitted}</div>
//               <div style={S.statLabel}>Submitted</div>
//             </div>
//             <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="edit" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.approved}</div>
//               <div style={S.statLabel}>Approved</div>
//             </div>
//             <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
//           </div>
//           <div style={S.statCard}>
//             <div>
//               <div style={S.statValue}>{assignmentStats.notApproved}</div>
//               <div style={S.statLabel}>Not Approved</div>
//             </div>
//             <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
//           </div>
//         </div>

//         <div style={S.pageBody}>
//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Assignment</th>
//                   <th style={S.feeTh}>Course</th>
//                   <th style={S.feeTh}>Due Date</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {assignments.map((a, i) => (
//                   <tr key={i} style={a.hackathon ? { background: "#faf7ff" } : {}}>
//                     <td style={S.feeTd}>
//                       <span style={{ color: a.hackathon ? "#8b5cf6" : "#222", fontWeight: a.hackathon ? "600" : "400" }}>{a.name}</span>
//                       {a.hackathon && <span style={S.hackathonTag}>HACKATHON</span>}
//                     </td>
//                     <td style={S.feeTd}>{a.course}</td>
//                     <td style={S.feeTd}>{a.due}</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(a.status === "APPROVED" ? "approved" : "notSubmitted")}>{a.status}</span>
//                     </td>
//                     <td style={S.feeTd}>
//                       <span style={S.actionIcon}><NavIcon name="eye" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="upload" size={16} /></span>
//                       <span style={S.actionIcon}><NavIcon name="edit" size={16} /></span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   // ── QUIZ VIEW ──
//   if (view === "quiz") {
//     return (
//       <Shell activeKey="quiz" crumb="Quiz">
//         <div style={S.pageBody}>
//           <div style={S.infoBox}>
//             <div style={S.infoTitle}>
//               <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                 <path d="M12 9v4M12 17h.01" />
//                 <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
//               </svg>
//               Important Information
//             </div>
//             <ul style={S.infoList}>
//               <li>Once started, quizzes must be completed in one session</li>
//               <li>Switching tabs or leaving the window will be recorded</li>
//               <li>Ensure you have a stable internet connection</li>
//               <li>The quiz will open in fullscreen mode</li>
//             </ul>
//           </div>

//           <div style={S.wideCard}>
//             <table style={S.feeTable}>
//               <thead>
//                 <tr>
//                   <th style={S.feeTh}>Module</th>
//                   <th style={S.feeTh}>Title</th>
//                   <th style={S.feeTh}>Questions</th>
//                   <th style={S.feeTh}>Attempts</th>
//                   <th style={S.feeTh}>Score</th>
//                   <th style={S.feeTh}>Percentage</th>
//                   <th style={S.feeTh}>Status</th>
//                   <th style={S.feeTh}>Note</th>
//                   <th style={S.feeTh}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {quizzes.map((q, i) => (
//                   <tr key={i}>
//                     <td style={S.feeTd}>{q.module}</td>
//                     <td style={S.feeTd}>{q.title}</td>
//                     <td style={S.feeTd}>{q.questions}</td>
//                     <td style={S.feeTd}>{q.attempts}</td>
//                     <td style={S.feeTd}>{q.score}</td>
//                     <td style={S.feeTd}>{q.pct}%</td>
//                     <td style={S.feeTd}>
//                       <span style={S.statusBadge(q.status === "PASSED" ? "passed" : "failed")}>{q.status}</span>
//                     </td>
//                     <td style={S.feeTd}>—</td>
//                     <td style={S.feeTd}><button style={S.completedBtn}>Completed</button></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             <div style={{ textAlign: "center", color: "#999", fontSize: "13px", marginTop: "16px" }}>
//               Contact your instructor if you have any issues accessing your quizzes.
//             </div>
//           </div>
//         </div>
//       </Shell>
//     );
//   }

//   return null;
// }



import { useState } from "react";
import titanLogo from "../assets/titan.png";

export default function StudentDashboard({ onLogout }) {
  // "home" | "details" | "progress" | "attendance" | "payment" | "assignment" | "quiz"
  const [view, setView] = useState("home");
  const [dashTab, setDashTab] = useState("assignments");
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyVoucher = (id) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
  };

  const student = {
    course: "Modern Web Application Development",
    code: "WMA",
    batch: 1,
    roll: 477692,
    campus: "Titan Sukkur Campus",
    city: "Sukkur",
    progress: 80,
    name: "Abdul Rafay",
  };

  const detail = {
    attendancePresent: 87,
    attendanceTotal: 104,
    assignmentDone: 2,
    assignmentTotal: 16,
    progress: 83,
    roll: 469955,
    schedule: [
      { day: "Sun", date: "28", active: false },
      { day: "Mon", date: "29", active: true },
      { day: "Tue", date: "30", active: false },
      { day: "Wed", date: "01", active: true },
      { day: "Thu", date: "02", active: false },
      { day: "Fri", date: "03", active: true },
      { day: "Sat", date: "04", active: false },
    ],
    fee: {
      month: "Jun 2026",
      amount: "Rs: 1000 /-",
      type: "Monthly",
      dueDate: "08-Jun-2026",
      voucherId: "202606469955",
      status: "PAID",
    },
  };

  // ── Progress data ──
  const progressStats = { total: 81, completed: 67, pending: 14 };
  const progressModules = [
    { name: "Web Designing Module", done: 20, total: 20, pct: 100, complete: true },
    { name: "Front-End Development", done: 31, total: 31, pct: 100, complete: true },
    { name: "Modern Front-End Development", done: 13, total: 14, pct: 93, complete: false },
    { name: "Back-End Development", done: 3, total: 16, pct: 19, complete: false },
  ];

  // ── Attendance data ──
  const attendanceStats = { total: 105, present: 88, leave: 0, absent: 17, pct: 84 };
  const attendanceRows = [{ cls: 1, date: "Wed, Jul 1, 2026", status: "PRESENT" }];

  // ── Payment / fee history ──
  const feeHistory = [
    { month: "Jun 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jun-2026", voucherId: "202606469955", status: "PAID" },
    { month: "May 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "15-May-2026", voucherId: "202605469955", status: "PAID" },
    { month: "Apr 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "18-Apr-2026", voucherId: "202604469955", status: "PAID" },
    { month: "Mar 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Mar-2026", voucherId: "202603469955", status: "PAID" },
    { month: "Feb 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Feb-2026", voucherId: "202602469955", status: "PAID" },
    { month: "Jan 2026", amount: "Rs: 1000 /-", type: "Monthly", dueDate: "08-Jan-2026", voucherId: "202601469955", status: "PAID" },
  ];

  // ── Assignment data ──
  const assignmentStats = { total: 17, submitted: 2, approved: 2, notApproved: 0 };
  const assignments = [
    { name: "Mongodb assignmnet", course: "Modern Web Application Development", due: "July 1, 2026", status: "NOT SUBMITTED", hackathon: false },
    { name: "File managment vs dbms (theory)", course: "Modern Web Application Development", due: "June 12, 2026", status: "NOT SUBMITTED", hackathon: false },
    { name: "Galary_App_API_ASSIGNMENT", course: "Modern Web Application Development", due: "June 2, 2026", status: "APPROVED", hackathon: false },
    { name: "React js Assignment Using Routing", course: "Modern Web Application Development", due: "May 7, 2026", status: "APPROVED", hackathon: false },
    { name: "REACT JS ASSIGNMENT", course: "Modern Web Application Development", due: "April 8, 2026", status: "NOT SUBMITTED", hackathon: false },
    { name: "JAVASCRIPT DOM", course: "Modern Web Application Development", due: "March 14, 2026", status: "NOT SUBMITTED", hackathon: false },
    { name: "Web & App Hackathon", course: "Modern Web Application Development", due: "December 27, 2025", status: "NOT SUBMITTED", hackathon: true },
  ];

  const pendingAssignments = assignments.filter((a) => a.status === "NOT SUBMITTED");

  const quizzes = [
    { module: "Modern Front-End Development", title: "Javascript (Quiz-4)", questions: 40, attempts: "2 / 3", score: 7, pct: 18, status: "FAILED" },
    { module: "Modern Front-End Development", title: "Javascript (Quiz-3)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
    { module: "Modern Front-End Development", title: "Javascript (Quiz-2)", questions: 40, attempts: "2 / 3", score: 19, pct: 48, status: "FAILED" },
    { module: "Modern Front-End Development", title: "Javascript (Quiz-1)", questions: 40, attempts: "2 / 3", score: 33, pct: 83, status: "PASSED" },
  ];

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
    progressFill: (pct) => ({
      height: "100%",
      background: "#22c55e",
      borderRadius: "99px",
      width: `${pct}%`,
    }),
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

    // ── Details / Dashboard layout ──
    shell: { display: "flex", alignItems: "stretch", minHeight: "100vh" },
    sidebar: {
      width: "230px",
      height: "100vh",
      position: "sticky",
      top: 0,
      background: "#fff",
      borderRight: "1px solid #eee",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "18px 0",
      boxSizing: "border-box",
    },
    sidebarTop: { padding: "0 16px" },
    sidebarLogoRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "26px",
    },
    collapseBtn: {
      width: "22px",
      height: "22px",
      borderRadius: "50%",
      border: "1px solid #e2e2e2",
      background: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      color: "#888",
      flexShrink: 0,
    },
    navList: { display: "flex", flexDirection: "column", gap: "2px", marginTop: "10px" },
    navItem: (active) => ({
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "10px 20px",
      fontSize: "14px",
      fontWeight: active ? "600" : "500",
      color: active ? "#2f3d7e" : "#555",
      background: active ? "#eef0fb" : "transparent",
      borderRight: active ? "3px solid #2f3d7e" : "3px solid transparent",
      cursor: "pointer",
    }),
    sidebarUser: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 20px",
      borderTop: "1px solid #eee",
    },
    avatar: {
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      objectFit: "cover",
      background: "linear-gradient(135deg,#cfd9e8,#aab8cf)",
      border: "1px solid #ddd",
      flexShrink: 0,
    },
    main: { flex: 1, minWidth: 0 },
    topbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 28px",
      background: "#fff",
      borderBottom: "1px solid #eee",
    },
    breadcrumb: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#888" },
    breadcrumbActive: { color: "#222", fontWeight: "600" },
    statsRow: { display: "flex", gap: "18px", padding: "20px 28px 0", flexWrap: "wrap" },
    statCard: {
      width: "230px",
      background: "#fff",
      border: "1px solid #ebebeb",
      borderRadius: "12px",
      padding: "16px 18px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    statValue: { fontSize: "22px", fontWeight: "700", color: "#111" },
    statLabel: { fontSize: "13px", color: "#888", marginTop: "2px" },
    statIcon: (bg, color) => ({
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      background: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }),
    contentRow: { display: "flex", gap: "18px", padding: "20px 28px", alignItems: "flex-start" },
    leftCol: { flex: 1 },
    rightCol: { width: "300px", display: "flex", flexDirection: "column", gap: "18px" },
    sectionLabel: { fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "10px" },
    courseCard: {
      background: "#eaf0fb",
      borderRadius: "12px",
      padding: "20px",
      marginBottom: "20px",
    },
    timeChips: { display: "flex", gap: "10px", margin: "12px 0 16px" },
    timeChip: {
      background: "#fff",
      border: "1px solid #dde",
      borderRadius: "8px",
      padding: "6px 12px",
      fontSize: "12px",
      color: "#333",
    },
    sideCard: {
      background: "#fff",
      border: "1px solid #ebebeb",
      borderRadius: "12px",
      padding: "16px 18px",
    },
    sideCardTitle: { display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "700", color: "#111", marginBottom: "12px" },
    dayGrid: { display: "flex", flexWrap: "wrap", gap: "8px" },
    dayCell: (active) => ({
      width: "44px",
      height: "44px",
      borderRadius: "8px",
      background: active ? "#22c55e" : "#f2f2f2",
      color: active ? "#fff" : "#555",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "11px",
      fontWeight: "600",
    }),
    tabRow: { display: "flex", gap: "4px", background: "#f5f5f5", borderRadius: "8px", padding: "4px", marginBottom: "12px" },
    tabBtn: (active) => ({
      flex: 1,
      padding: "8px 0",
      fontSize: "13px",
      fontWeight: "500",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      background: active ? "#fff" : "transparent",
      color: active ? "#111" : "#888",
      boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
    }),
    emptyState: { textAlign: "center", color: "#999", fontSize: "13px", padding: "16px 0" },
    sideListRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px",
      background: "#fff",
      border: "1px solid #ebebeb",
      borderRadius: "10px",
      padding: "12px 14px",
      marginBottom: "10px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#111",
      cursor: "pointer",
    },
    pendingBadge: {
      background: "#fff7e0",
      color: "#e0a500",
      borderRadius: "6px",
      padding: "3px 10px",
      fontSize: "11px",
      fontWeight: "700",
      flexShrink: 0,
    },
    feeTable: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
    feeTh: { textAlign: "left", color: "#888", fontWeight: "500", padding: "8px 10px", borderBottom: "1px solid #eee" },
    feeTd: { padding: "10px", borderBottom: "1px solid #f3f3f3", color: "#222" },
    statusPaid: { background: "#e9fbef", color: "#1ca64c", borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
    copyBtn: { border: "1px solid #ddd", background: "#fff", borderRadius: "6px", padding: "4px 8px", cursor: "pointer" },

    // ── shared full-width page card (progress/attendance/payment/assignment/quiz) ──
    pageBody: { padding: "20px 28px" },
    wideCard: { background: "#fff", border: "1px solid #ebebeb", borderRadius: "12px", padding: "20px" },
    moduleRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#fff",
      border: "1px solid #ebebeb",
      borderRadius: "12px",
      padding: "16px 20px",
      marginBottom: "14px",
    },
    moduleLeft: { display: "flex", alignItems: "center", gap: "14px" },
    moduleIcon: (complete) => ({
      width: "30px",
      height: "30px",
      borderRadius: "50%",
      background: complete ? "#e9fbef" : "#fff7e0",
      color: complete ? "#1ca64c" : "#e0a500",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }),
    moduleName: { fontSize: "15px", fontWeight: "700", color: "#111" },
    moduleTopics: { fontSize: "13px", color: "#888", marginTop: "2px" },
    statusBadge: (kind) => {
      const map = {
        paid: { bg: "#e9fbef", color: "#1ca64c" },
        notSubmitted: { bg: "#fff", color: "#555", border: "1px solid #ddd" },
        approved: { bg: "#e9fbef", color: "#1ca64c" },
        present: { bg: "#e9fbef", color: "#1ca64c" },
        failed: { bg: "#fdeaea", color: "#e0473e" },
        passed: { bg: "#e9fbef", color: "#1ca64c" },
      };
      const s = map[kind] || map.notSubmitted;
      return {
        background: s.bg,
        color: s.color,
        border: s.border || "none",
        borderRadius: "6px",
        padding: "4px 10px",
        fontSize: "12px",
        fontWeight: "600",
        display: "inline-block",
      };
    },
    hackathonTag: {
      background: "#f1ecfd",
      color: "#8b5cf6",
      borderRadius: "6px",
      padding: "2px 8px",
      fontSize: "10px",
      fontWeight: "700",
      marginLeft: "8px",
    },
    actionIcon: { cursor: "pointer", color: "#666", marginRight: "10px" },
    monthSelect: {
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "8px 14px",
      fontSize: "13px",
      color: "#333",
      background: "#fff",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    infoBox: {
      background: "#fff7e0",
      border: "1px solid #f3e3ad",
      borderRadius: "12px",
      padding: "16px 20px",
      marginBottom: "20px",
    },
    infoTitle: { display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "#8a6d00", marginBottom: "8px" },
    infoList: { margin: 0, paddingLeft: "20px", color: "#7a6300", fontSize: "13px", lineHeight: 1.9 },
    completedBtn: {
      background: "#2f3d7e",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "6px 16px",
      fontSize: "12px",
      fontWeight: "600",
      cursor: "pointer",
    },
    paymentInstruct: {
      background: "#eaf0fb",
      borderRadius: "12px",
      padding: "20px",
      marginBottom: "20px",
      display: "flex",
      justifyContent: "space-between",
      gap: "20px",
      flexWrap: "wrap",
    },
    generateBtn: {
      background: "#3b6fe0",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "12px 20px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      marginBottom: "16px",
    },
  };

  // ── SMIT logo ──
  const SmitLogo = () => (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span style={{ fontSize: "22px", fontWeight: "900", color: "#2f8fdb", fontFamily: "Arial" }}>
        SM<span style={{ color: "#22c55e" }}>i</span>T
      </span>
      <span style={{ fontSize: "8px", letterSpacing: "1px", color: "#888", fontWeight: "600" }}>
        SAYLANI MASS IT TRAINING
      </span>
    </div>
  );

  // ── TITAN badge logo (image, used in sidebar) ──
  const TitanBadgeLogo = ({ size = 42 }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <img src={titanLogo} alt="TITAN" style={{ height: size, width: "auto", objectFit: "contain" }} />
      <span style={{ fontSize: "17px", fontWeight: "800", letterSpacing: "-0.3px", color: "#111", fontFamily: "Arial, sans-serif" }}>
        TITAN
      </span>
    </div>
  );

  // ── TITAN text logo (home navbar) ──
  const TitanTextLogo = () => (
    <span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.5px", color: "#111", fontFamily: "Arial, sans-serif" }}>
      TITAN
    </span>
  );

  const ICONS = {
    dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
    progress: <path d="M2 3h6v18H2V3zm14 14h6v4h-6v-4zm0-7h6v5h-6v-5zM9 9h6v12H9V9z" />,
    book: <path d="M4 4h11a3 3 0 013 3v13H7a3 3 0 00-3 3V4z" />,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    money: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></>,
    clipboard: <><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2" /></>,
    check: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12l2 2 4-4" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></>,
    cap: <><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" /><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
    doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
    x: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>,
    checkCircle: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
    eye: <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></>,
    upload: <><path d="M12 16V4M6 10l6-6 6 6" /><path d="M4 20h16" /></>,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" /></>,
    chevronDown: <path d="M6 9l6 6 6-6" />,
  };

  const NavIcon = ({ name, size = 17 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );

  const navItems = [
    { key: "details", label: "Dashboard", icon: "dashboard" },
    { key: "progress", label: "Progress", icon: "progress" },
    { key: "attendance", label: "Attendance", icon: "calendar" },
    { key: "payment", label: "Payment", icon: "money" },
    { key: "assignment", label: "Assignment", icon: "clipboard" },
    { key: "quiz", label: "Quiz", icon: "check" },
  ];

  // ── Topbar shared across home/details ──
  const Topbar = ({ logo = "titan" }) => (
    <div style={S.navbar}>
      {logo === "titan" ? <TitanTextLogo /> : <SmitLogo />}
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
        <button style={S.logoutBtn} onClick={onLogout} title="Logout">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  );

  // ── Small circular percentage ring ──
  const CircleProgress = ({ pct, complete }) => {
    const r = 18;
    const c = 2 * Math.PI * r;
    const offset = c - (pct / 100) * c;
    const color = complete ? "#3b6fe0" : pct > 50 ? "#3b6fe0" : "#c9c9c9";
    return (
      <svg width="46" height="46" viewBox="0 0 46 46">
        <circle cx="23" cy="23" r={r} fill="none" stroke="#eee" strokeWidth="4" />
        <circle
          cx="23" cy="23" r={r} fill="none"
          stroke={color} strokeWidth="4" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={offset}
          transform="rotate(-90 23 23)"
        />
        <text x="23" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#333">{pct}%</text>
      </svg>
    );
  };

  // ── Shared sidebar + shell wrapper for all inner pages ──
  const Shell = ({ activeKey, crumb, children }) => (
    <div style={S.shell}>
      <div style={S.sidebar}>
        <div>
          <div style={S.sidebarTop}>
            <div style={S.sidebarLogoRow}>
              <TitanBadgeLogo />
              <div style={S.collapseBtn} onClick={() => setView("details")}>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </div>
            </div>
          </div>
          <div style={S.navList}>
            {navItems.map((item) => (
              <div
                key={item.key}
                style={S.navItem(item.key === activeKey)}
                onClick={() => setView(item.key)}
              >
                <NavIcon name={item.icon} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
        <div style={S.sidebarUser}>
          <div style={S.avatar} />
          <span style={{ fontSize: "13px", fontWeight: "500", color: "#222" }}>{student.name}</span>
        </div>
      </div>

      <div style={S.main}>
        <div style={S.topbar}>
          <div style={S.breadcrumb}>
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z" />
            </svg>
            <span style={{ cursor: "pointer" }} onClick={() => setView("home")}>Home</span>
            <span>›</span>
            {crumb ? (
              <>
                <span style={{ cursor: "pointer" }} onClick={() => setView("details")}>{student.course}</span>
                <span>›</span>
                <span style={S.breadcrumbActive}>{crumb}</span>
              </>
            ) : (
              <span style={S.breadcrumbActive}>{student.course}</span>
            )}
          </div>
          <button style={S.feedbackBtn}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M21 11.5a8.38 8.38 0 01-1.9 5.4A8.5 8.5 0 0112 20a8.38 8.38 0 01-5.4-1.9L3 19l1.5-3.6A8.38 8.38 0 013 12a8.5 8.5 0 014-7.1A8.38 8.38 0 0112 4a8.5 8.5 0 018.5 7.5z" />
              </svg>
              Feedback
            </span>
          </button>
        </div>
        {children}
      </div>
    </div>
  );

  // ── HOME VIEW ──
  if (view === "home") {
    return (
      <div style={S.page}>
        <Topbar />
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
              <div style={S.progressFill(student.progress)} />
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

            <button style={S.viewBtn} onClick={() => setView("details")}>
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

  // ── DETAILS VIEW (Dashboard with sidebar) ──
  if (view === "details") {
    return (
      <Shell activeKey="details" crumb={null}>
        <div style={S.statsRow}>
          <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("attendance")}>
            <div>
              <div style={S.statValue}>{detail.attendancePresent}/{detail.attendanceTotal}</div>
              <div style={S.statLabel}>Attendance</div>
            </div>
            <div style={S.statIcon("#e7f8ee", "#22c55e")}>
              <NavIcon name="clock" size={18} />
            </div>
          </div>
          <div style={{ ...S.statCard, cursor: "pointer" }} onClick={() => setView("assignment")}>
            <div>
              <div style={S.statValue}>{detail.assignmentDone}/{detail.assignmentTotal}</div>
              <div style={S.statLabel}>Assignment</div>
            </div>
            <div style={S.statIcon("#f1ecfd", "#8b5cf6")}>
              <NavIcon name="cap" size={18} />
            </div>
          </div>
        </div>

        <div style={S.contentRow}>
          <div style={S.leftCol}>
            <div style={S.sectionLabel}>Active Course</div>
            <div style={S.courseCard}>
              <div style={S.cardHeader}>
                <div style={S.courseTitle}>{student.course}</div>
                <div style={{ ...S.enrolledTag, background: "#fff" }}>ENROLLED</div>
              </div>
              <div style={S.timeChips}>
                <span style={S.timeChip}>Mon 02:00 PM - 04:00 PM</span>
                <span style={S.timeChip}>Wed 02:00 PM - 04:00 PM</span>
                <span style={S.timeChip}>Fri 02:00 PM - 04:00 PM</span>
              </div>

              <div style={S.progressRow}>
                <span>Progress</span>
                <span>{detail.progress}% Completed</span>
              </div>
              <div style={S.progressTrack}>
                <div style={S.progressFill(detail.progress)} />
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
                  <span style={S.metaValue}>{detail.roll}</span>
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
            </div>

            <div style={S.sectionLabel}>Fee</div>
            <div style={S.sideCard}>
              <table style={S.feeTable}>
                <thead>
                  <tr>
                    <th style={S.feeTh}>Month</th>
                    <th style={S.feeTh}>Amount</th>
                    <th style={S.feeTh}>Type</th>
                    <th style={S.feeTh}>Due date</th>
                    <th style={S.feeTh}>Voucher ID</th>
                    <th style={S.feeTh}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={S.feeTd}>{detail.fee.month}</td>
                    <td style={S.feeTd}>{detail.fee.amount}</td>
                    <td style={S.feeTd}>{detail.fee.type}</td>
                    <td style={S.feeTd}>{detail.fee.dueDate}</td>
                    <td style={S.feeTd}>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        {detail.fee.voucherId}
                        <button style={S.copyBtn} onClick={() => handleCopyVoucher(detail.fee.voucherId)}>
                          {copiedId === detail.fee.voucherId ? (
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M20 6L9 17l-5-5" />
                            </svg>
                          ) : (
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                            </svg>
                          )}
                        </button>
                        {copiedId === detail.fee.voucherId && (
                          <span style={{ fontSize: "11px", color: "#22c55e", fontWeight: "600" }}>Copied!</span>
                        )}
                      </span>
                    </td>
                    <td style={S.feeTd}>
                      <span style={S.statusPaid}>{detail.fee.status}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style={S.rightCol}>
            <div style={S.sideCard}>
              <div style={S.sideCardTitle}>
                <NavIcon name="calendar" size={15} />
                Class Schedule
              </div>
              <div style={S.dayGrid}>
                {detail.schedule.map((d, i) => (
                  <div key={i} style={S.dayCell(d.active)}>
                    <span>{d.day}</span>
                    <span>{d.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={S.sideCard}>
              <div style={S.tabRow}>
                <button style={S.tabBtn(dashTab === "assignments")} onClick={() => setDashTab("assignments")}>Assignments</button>
                <button style={S.tabBtn(dashTab === "quizzes")} onClick={() => setDashTab("quizzes")}>Quizzes</button>
                <button style={S.tabBtn(dashTab === "events")} onClick={() => setDashTab("events")}>Events</button>
              </div>

              {dashTab === "assignments" && (
                pendingAssignments.length > 0 ? (
                  pendingAssignments.map((a, i) => (
                    <div key={i} style={S.sideListRow} onClick={() => setView("assignment")}>
                      <span>{a.name}</span>
                      <span style={S.pendingBadge}>PENDING</span>
                    </div>
                  ))
                ) : (
                  <div style={S.emptyState}>No pending assignments</div>
                )
              )}

              {dashTab === "quizzes" && (
                <div style={S.emptyState}>No upcoming quizzes</div>
              )}

              {dashTab === "events" && (
                <div style={S.emptyState}>No upcoming events</div>
              )}
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  // ── PROGRESS VIEW ──
  if (view === "progress") {
    return (
      <Shell activeKey="progress" crumb="Progress">
        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{progressStats.total}</div>
              <div style={S.statLabel}>Total Topics</div>
            </div>
            <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="book" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{progressStats.completed}</div>
              <div style={S.statLabel}>Completed Topics</div>
            </div>
            <div style={S.statIcon("#f1ecfd", "#8b5cf6")}><NavIcon name="cap" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{progressStats.pending}</div>
              <div style={S.statLabel}>Pending Topics</div>
            </div>
            <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="clock" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          {progressModules.map((m, i) => (
            <div key={i} style={S.moduleRow}>
              <div style={S.moduleLeft}>
                <div style={S.moduleIcon(m.complete)}>
                  <NavIcon name={m.complete ? "checkCircle" : "clock"} size={17} />
                </div>
                <div>
                  <div style={S.moduleName}>{m.name}</div>
                  <div style={S.moduleTopics}>Topics: {m.done}/{m.total}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <CircleProgress pct={m.pct} complete={m.complete} />
                <NavIcon name="chevronDown" size={16} />
              </div>
            </div>
          ))}
        </div>
      </Shell>
    );
  }

  // ── ATTENDANCE VIEW ──
  if (view === "attendance") {
    return (
      <Shell activeKey="attendance" crumb="Attendance">
        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{attendanceStats.total}</div>
              <div style={S.statLabel}>Total Classes</div>
            </div>
            <div style={S.statIcon("#f2f2f2", "#555")}><NavIcon name="calendar" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{attendanceStats.present}</div>
              <div style={S.statLabel}>Present</div>
            </div>
            <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{attendanceStats.leave}</div>
              <div style={S.statLabel}>Leave</div>
            </div>
            <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="x" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{attendanceStats.absent}</div>
              <div style={S.statLabel}>Absent</div>
            </div>
            <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <div style={{ fontSize: "16px", fontWeight: "700", color: "#111", marginBottom: "4px" }}>Attendance Overview</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "10px 0" }}>
              <span style={{ fontSize: "13px", color: "#888" }}>Your attendance is good. Keep it up!</span>
              <span style={{ fontSize: "18px", fontWeight: "700", color: "#22c55e" }}>{attendanceStats.pct}%</span>
            </div>
            <div style={S.progressTrack}>
              <div style={S.progressFill(attendanceStats.pct)} />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", margin: "18px 0 10px" }}>
              <div style={S.monthSelect}>
                Jul 2026
                <NavIcon name="chevronDown" size={14} />
              </div>
            </div>

            <table style={S.feeTable}>
              <thead>
                <tr>
                  <th style={S.feeTh}>Class</th>
                  <th style={S.feeTh}>Date</th>
                  <th style={S.feeTh}>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRows.map((r, i) => (
                  <tr key={i}>
                    <td style={S.feeTd}>{r.cls}</td>
                    <td style={S.feeTd}>{r.date}</td>
                    <td style={S.feeTd}><span style={S.statusBadge("present")}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Shell>
    );
  }

  // ── PAYMENT VIEW ──
  if (view === "payment") {
    return (
      <Shell activeKey="payment" crumb="Fee">
        <div style={S.pageBody}>
          <div style={S.paymentInstruct}>
            <div>
              <div style={{ fontWeight: "700", color: "#1a2a5e", marginBottom: "10px" }}>To pay your fee via JazzCash:</div>
              <ol style={{ margin: 0, paddingLeft: "18px", color: "#2f3d7e", fontSize: "13px", lineHeight: 2 }}>
                <li>Open JazzCash app</li>
                <li>Click on <b>More</b></li>
                <li>Go to <b>Education</b> tab</li>
                <li>Click <b>Universities</b></li>
                <li>Select <b>Saylani Education</b> from the list</li>
                <li>Paste your <b>Voucher ID</b></li>
                <li>Pay your fee</li>
              </ol>
            </div>
            <div style={{
              width: "160px", height: "220px", background: "#111", borderRadius: "18px",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <NavIcon name="money" size={40} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button style={S.generateBtn}>Generate current month voucher</button>
          </div>

          <div style={S.wideCard}>
            <table style={S.feeTable}>
              <thead>
                <tr>
                  <th style={S.feeTh}>Month</th>
                  <th style={S.feeTh}>Amount</th>
                  <th style={S.feeTh}>Type</th>
                  <th style={S.feeTh}>Due date</th>
                  <th style={S.feeTh}>Voucher ID</th>
                  <th style={S.feeTh}>Status</th>
                </tr>
              </thead>
              <tbody>
                {feeHistory.map((f, i) => (
                  <tr key={i}>
                    <td style={S.feeTd}>{f.month}</td>
                    <td style={S.feeTd}>{f.amount}</td>
                    <td style={S.feeTd}>{f.type}</td>
                    <td style={S.feeTd}>{f.dueDate}</td>
                    <td style={S.feeTd}>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        {f.voucherId}
                        <button style={S.copyBtn} onClick={() => handleCopyVoucher(f.voucherId)}>
                          {copiedId === f.voucherId ? (
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M20 6L9 17l-5-5" />
                            </svg>
                          ) : (
                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                            </svg>
                          )}
                        </button>
                        {copiedId === f.voucherId && (
                          <span style={{ fontSize: "11px", color: "#22c55e", fontWeight: "600" }}>Copied!</span>
                        )}
                      </span>
                    </td>
                    <td style={S.feeTd}><span style={S.statusPaid}>{f.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Shell>
    );
  }

  // ── ASSIGNMENT VIEW ──
  if (view === "assignment") {
    return (
      <Shell activeKey="assignment" crumb="Assignment">
        <div style={S.statsRow}>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{assignmentStats.total}</div>
              <div style={S.statLabel}>Total</div>
            </div>
            <div style={S.statIcon("#e6f0ff", "#3b6fe0")}><NavIcon name="clipboard" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{assignmentStats.submitted}</div>
              <div style={S.statLabel}>Submitted</div>
            </div>
            <div style={S.statIcon("#fff7e0", "#e0a500")}><NavIcon name="edit" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{assignmentStats.approved}</div>
              <div style={S.statLabel}>Approved</div>
            </div>
            <div style={S.statIcon("#e7f8ee", "#22c55e")}><NavIcon name="checkCircle" size={18} /></div>
          </div>
          <div style={S.statCard}>
            <div>
              <div style={S.statValue}>{assignmentStats.notApproved}</div>
              <div style={S.statLabel}>Not Approved</div>
            </div>
            <div style={S.statIcon("#fdeaea", "#e0473e")}><NavIcon name="x" size={18} /></div>
          </div>
        </div>

        <div style={S.pageBody}>
          <div style={S.wideCard}>
            <table style={S.feeTable}>
              <thead>
                <tr>
                  <th style={S.feeTh}>Assignment</th>
                  <th style={S.feeTh}>Course</th>
                  <th style={S.feeTh}>Due Date</th>
                  <th style={S.feeTh}>Status</th>
                  <th style={S.feeTh}>Action</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a, i) => (
                  <tr key={i} style={a.hackathon ? { background: "#faf7ff" } : {}}>
                    <td style={S.feeTd}>
                      <span style={{ color: a.hackathon ? "#8b5cf6" : "#222", fontWeight: a.hackathon ? "600" : "400" }}>{a.name}</span>
                      {a.hackathon && <span style={S.hackathonTag}>HACKATHON</span>}
                    </td>
                    <td style={S.feeTd}>{a.course}</td>
                    <td style={S.feeTd}>{a.due}</td>
                    <td style={S.feeTd}>
                      <span style={S.statusBadge(a.status === "APPROVED" ? "approved" : "notSubmitted")}>{a.status}</span>
                    </td>
                    <td style={S.feeTd}>
                      <span style={S.actionIcon}><NavIcon name="eye" size={16} /></span>
                      <span style={S.actionIcon}><NavIcon name="upload" size={16} /></span>
                      <span style={S.actionIcon}><NavIcon name="edit" size={16} /></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Shell>
    );
  }

  // ── QUIZ VIEW ──
  if (view === "quiz") {
    return (
      <Shell activeKey="quiz" crumb="Quiz">
        <div style={S.pageBody}>
          <div style={S.infoBox}>
            <div style={S.infoTitle}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 9v4M12 17h.01" />
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              Important Information
            </div>
            <ul style={S.infoList}>
              <li>Once started, quizzes must be completed in one session</li>
              <li>Switching tabs or leaving the window will be recorded</li>
              <li>Ensure you have a stable internet connection</li>
              <li>The quiz will open in fullscreen mode</li>
            </ul>
          </div>

          <div style={S.wideCard}>
            <table style={S.feeTable}>
              <thead>
                <tr>
                  <th style={S.feeTh}>Module</th>
                  <th style={S.feeTh}>Title</th>
                  <th style={S.feeTh}>Questions</th>
                  <th style={S.feeTh}>Attempts</th>
                  <th style={S.feeTh}>Score</th>
                  <th style={S.feeTh}>Percentage</th>
                  <th style={S.feeTh}>Status</th>
                  <th style={S.feeTh}>Note</th>
                  <th style={S.feeTh}>Action</th>
                </tr>
              </thead>
              <tbody>
                {quizzes.map((q, i) => (
                  <tr key={i}>
                    <td style={S.feeTd}>{q.module}</td>
                    <td style={S.feeTd}>{q.title}</td>
                    <td style={S.feeTd}>{q.questions}</td>
                    <td style={S.feeTd}>{q.attempts}</td>
                    <td style={S.feeTd}>{q.score}</td>
                    <td style={S.feeTd}>{q.pct}%</td>
                    <td style={S.feeTd}>
                      <span style={S.statusBadge(q.status === "PASSED" ? "passed" : "failed")}>{q.status}</span>
                    </td>
                    <td style={S.feeTd}>—</td>
                    <td style={S.feeTd}><button style={S.completedBtn}>Completed</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ textAlign: "center", color: "#999", fontSize: "13px", marginTop: "16px" }}>
              Contact your instructor if you have any issues accessing your quizzes.
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  return null;
}