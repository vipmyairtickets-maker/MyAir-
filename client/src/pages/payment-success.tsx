import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Простейший 3D box-shadow + градиент + фрейм-мошн!
export default function PaymentSuccess() {
  return (
    <motion.div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0ffe7 0%, #f3f9ff 100%)",
        padding: 32,
        borderRadius: 24,
        boxShadow: "0 8px 32px 0 #2de37e33, 0 1.5px 1.5px #fff5 inset",
        margin: "40px auto",
        maxWidth: 520,
        perspective: 1200,
      }}
      initial={{ opacity: 0, scale: 0.97, rotateY: 25, y: 80 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
      transition={{ duration: 0.8, ease: "cubic-bezier(.22,1,.36,1)" }}
    >
      <motion.div
        initial={{ scale: 0, rotate: 60 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
        style={{
          marginBottom: 32,
          filter: "drop-shadow(0 2px 12px #2de37e55)"
        }}
      >
        <div
          style={{
            borderRadius: "50%",
            background: "linear-gradient(135deg, #4ade80 70%, #16e1b8 100%)",
            width: 104,
            height: 104,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 24px #16e1b855, 0 2px 16px #fff7 inset",
            transform: "rotateY(15deg)",
          }}
        >
          <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
            <ellipse cx="31" cy="31" rx="31" ry="31" fill="#34d399" />
            <path
              d="M19 32l10 10 17-20"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>
      <motion.h1
        style={{
          fontSize: 34,
          fontWeight: 800,
          color: "#166534",
          margin: "0 0 16px 0",
          textShadow: "0 2px 12px #93e7be55, 0 2px 0 #fff6"
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Payment Successful!
      </motion.h1>
      <motion.p
        style={{
          fontSize: 19,
          color: "#19b77c",
          marginBottom: 32,
          textAlign: "center",
          textShadow: "0 1px 10px #b6f0e855"
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        Thank you for your purchase.<br />
        Your payment was processed successfully.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Link
          to="/"
          style={{
            padding: "14px 32px",
            fontSize: 19,
            color: "#fff",
            background: "linear-gradient(90deg,#22d3ee,#16a34a)",
            borderRadius: 12,
            textDecoration: "none",
            fontWeight: 700,
            boxShadow: "0 2px 14px #22d3ee44, 0 1.5px 0 #fff5 inset",
            transition: "transform .2s cubic-bezier(.34,2,.43,.92)",
            display: "inline-block"
          }}
          onMouseOver={e => e.currentTarget.style.transform = "scale(1.07)"}
          onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
        >
          Go to Home Page
        </Link>
      </motion.div>
    </motion.div>
  );
}
