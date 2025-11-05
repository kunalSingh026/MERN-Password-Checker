// src/App.js
import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEye, FiEyeOff } from "react-icons/fi";
import zxcvbn from "zxcvbn";
import "./App.css";

const CHECKS = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (pw) => pw.length >= 8,
  },
  {
    id: "uppercase",
    label: "Uppercase letter (A–Z)",
    test: (pw) => /[A-Z]/.test(pw),
  },
  {
    id: "lowercase",
    label: "Lowercase letter (a–z)",
    test: (pw) => /[a-z]/.test(pw),
  },
  {
    id: "number",
    label: "Number (0–9)",
    test: (pw) => /[0-9]/.test(pw),
  },
  {
    id: "symbol",
    label: "Symbol (e.g. !@#$%)",
    test: (pw) => /[^A-Za-z0-9]/.test(pw),
  },
  {
    id: "common",
    label: "Not a common password or sequence",
    test: (pw) => {
      if (!pw) return false;
      const lower = pw.toLowerCase();
      const common = ["password", "1234", "123456", "qwerty", "admin", "letmein", "1111", "abcd", "pass"];
      return !common.some((c) => lower.includes(c));
    },
  },
];

export default function App() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [debounced, setDebounced] = useState("");
  const [zResult, setZResult] = useState(() => zxcvbn(""));

  // Debounce input so animations & heavy calc are not happening every keystroke
  useEffect(() => {
    const id = setTimeout(() => setDebounced(password), 200);
    return () => clearTimeout(id);
  }, [password]);

  // Evaluate zxcvbn when debounced changes
  useEffect(() => {
    setZResult(zxcvbn(debounced));
  }, [debounced]);

  // Derived score 0..4
  const score = useMemo(() => (zResult?.score ?? 0), [zResult]);

  const getStrengthLabel = (s) => ["Very Weak", "Weak", "Fair", "Good", "Strong"][s] ?? "";
  const getBarColor = (s) => {
    switch (s) {
      case 0: return "#ef4444"; // red
      case 1: return "#f97316"; // orange
      case 2: return "#facc15"; // yellow
      case 3: return "#22c55e"; // green
      case 4: return "#3b82f6"; // blue
      default: return "#6b7280";
    }
  };

  // calculate checklist status
  const checksStatus = useMemo(() => {
    const statuses = {};
    CHECKS.forEach((c) => { statuses[c.id] = c.test(password); });
    return statuses;
  }, [password]);

  // width percent for animated bar (map 0..4 to 5..100)
  const barPercent = Math.round(((score + 1) / 5) * 100);

  return (
    <div className="app">
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <motion.h1
          className="title"
          animate={{ textShadow: ["0 0 10px #3b82f6", "0 0 24px #60a5fa", "0 0 10px #3b82f6"] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: "mirror" }}
        >
          🔐 Password Strength Checker
        </motion.h1>

        <div className="input-row">
          <div className="input-wrap">
            <input
              className="password-input"
              type={visible ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password..."
              aria-label="password"
            />
            <button
              className="icon-btn"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? "Hide password" : "Show password"}
              title={visible ? "Hide" : "Show"}
            >
              {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
        </div>

        {/* Strength meter */}
        <motion.div className="result" layout>
          <div className="meter">
            <motion.div
              className="meter-bar"
              style={{ backgroundColor: getBarColor(score) }}
              animate={{ width: `${barPercent}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            />
          </div>

          <div className="label-row">
            <motion.h2
              className="strength-label"
              style={{ color: getBarColor(score) }}
              key={score}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              {getStrengthLabel(score)}
            </motion.h2>

            <motion.p
              className="crack-time"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
            >
              ⏳ {zResult?.crack_times_display?.offline_slow_hashing_1e4_per_second ?? "unknown"}
            </motion.p>
          </div>

          {/* warning */}
          <AnimatePresence>
            {zResult?.feedback?.warning && (
              <motion.p
                className="warning"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                ⚠️ {zResult.feedback.warning}
              </motion.p>
            )}
          </AnimatePresence>

          {/* suggestions */}
          <AnimatePresence>
            {zResult?.feedback?.suggestions?.length > 0 && (
              <motion.ul
                className="suggestions"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
              >
                {zResult.feedback.suggestions.map((s, i) => (
                  <motion.li key={i} layout={{}}>
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Animated Checklist */}
        <div className="checklist">
          {CHECKS.map((c) => {
            const ok = checksStatus[c.id];
            return (
              <motion.div
                key={c.id}
                className={`check-item ${ok ? "ok" : "no"}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: 0.02 }}
              >
                <motion.span
                  className="dot"
                  animate={{ scale: ok ? 1.1 : 1, backgroundColor: ok ? "#22c55e" : "#475569" }}
                  transition={{ type: "spring", stiffness: 200, damping: 16 }}
                />
                <span className="check-label">{c.label}</span>
                <AnimatePresence>
                  {ok && (
                    <motion.span
                      className="tick"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      ✅
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
