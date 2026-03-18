import { Apple, Cpu, Monitor, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";

// ─── Calculator Logic ─────────────────────────────────────────────────────────

type CalcState = {
  display: string;
  prevValue: number | null;
  operator: string | null;
  waitingForOperand: boolean;
  expression: string;
};

const initialState: CalcState = {
  display: "0",
  prevValue: null,
  operator: null,
  waitingForOperand: false,
  expression: "",
};

function calculate(a: number, op: string, b: number): number {
  switch (op) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? Number.NaN : a / b;
    default:
      return b;
  }
}

function formatDisplay(val: string): string {
  if (val === "Error" || val === "∞" || val === "-∞") return val;
  const num = Number.parseFloat(val);
  if (Number.isNaN(num)) return "Error";
  if (val.includes(".") && !val.endsWith(".")) {
    return val.replace(/\.?0+$/, "") || "0";
  }
  return val;
}

function numToDisplay(n: number): string {
  if (Number.isNaN(n)) return "Error";
  if (!Number.isFinite(n)) return n > 0 ? "∞" : "-∞";
  const s = Number.parseFloat(n.toPrecision(10)).toString();
  return s;
}

// ─── Calculator Component ─────────────────────────────────────────────────────

function Calculator() {
  const [state, setState] = useState<CalcState>(initialState);

  const handleDigit = useCallback((digit: string) => {
    setState((prev) => {
      if (prev.waitingForOperand) {
        return { ...prev, display: digit, waitingForOperand: false };
      }
      if (prev.display === "0" && digit !== ".") {
        return { ...prev, display: digit };
      }
      if (digit === "." && prev.display.includes(".")) return prev;
      return { ...prev, display: prev.display + digit };
    });
  }, []);

  const handleOperator = useCallback((op: string) => {
    setState((prev) => {
      const current = Number.parseFloat(prev.display);
      if (prev.operator && !prev.waitingForOperand) {
        const result = calculate(
          prev.prevValue ?? current,
          prev.operator,
          current,
        );
        return {
          display: numToDisplay(result),
          prevValue: result,
          operator: op,
          waitingForOperand: true,
          expression: `${numToDisplay(result)} ${op}`,
        };
      }
      return {
        ...prev,
        prevValue: current,
        operator: op,
        waitingForOperand: true,
        expression: `${numToDisplay(current)} ${op}`,
      };
    });
  }, []);

  const handleEquals = useCallback(() => {
    setState((prev) => {
      if (!prev.operator || prev.prevValue === null) return prev;
      const current = Number.parseFloat(prev.display);
      const result = calculate(prev.prevValue, prev.operator, current);
      return {
        display: numToDisplay(result),
        prevValue: null,
        operator: null,
        waitingForOperand: true,
        expression: "",
      };
    });
  }, []);

  const handleAC = useCallback(() => setState(initialState), []);

  const handlePlusMinus = useCallback(() => {
    setState((prev) => {
      const n = Number.parseFloat(prev.display) * -1;
      return { ...prev, display: numToDisplay(n) };
    });
  }, []);

  const handlePercent = useCallback(() => {
    setState((prev) => {
      const n = Number.parseFloat(prev.display) / 100;
      return { ...prev, display: numToDisplay(n) };
    });
  }, []);

  type BtnVariant = "fn" | "op" | "num";

  const buttons: {
    label: string;
    variant: BtnVariant;
    wide?: boolean;
    ocid: string;
    action: () => void;
  }[] = [
    { label: "AC", variant: "fn", ocid: "calc.button.1", action: handleAC },
    {
      label: "+/-",
      variant: "fn",
      ocid: "calc.button.2",
      action: handlePlusMinus,
    },
    { label: "%", variant: "fn", ocid: "calc.button.3", action: handlePercent },
    {
      label: "÷",
      variant: "op",
      ocid: "calc.button.4",
      action: () => handleOperator("÷"),
    },
    {
      label: "7",
      variant: "num",
      ocid: "calc.button.5",
      action: () => handleDigit("7"),
    },
    {
      label: "8",
      variant: "num",
      ocid: "calc.button.6",
      action: () => handleDigit("8"),
    },
    {
      label: "9",
      variant: "num",
      ocid: "calc.button.7",
      action: () => handleDigit("9"),
    },
    {
      label: "×",
      variant: "op",
      ocid: "calc.button.8",
      action: () => handleOperator("×"),
    },
    {
      label: "4",
      variant: "num",
      ocid: "calc.button.9",
      action: () => handleDigit("4"),
    },
    {
      label: "5",
      variant: "num",
      ocid: "calc.button.10",
      action: () => handleDigit("5"),
    },
    {
      label: "6",
      variant: "num",
      ocid: "calc.button.11",
      action: () => handleDigit("6"),
    },
    {
      label: "−",
      variant: "op",
      ocid: "calc.button.12",
      action: () => handleOperator("−"),
    },
    {
      label: "1",
      variant: "num",
      ocid: "calc.button.13",
      action: () => handleDigit("1"),
    },
    {
      label: "2",
      variant: "num",
      ocid: "calc.button.14",
      action: () => handleDigit("2"),
    },
    {
      label: "3",
      variant: "num",
      ocid: "calc.button.15",
      action: () => handleDigit("3"),
    },
    {
      label: "+",
      variant: "op",
      ocid: "calc.button.16",
      action: () => handleOperator("+"),
    },
    {
      label: "0",
      variant: "num",
      wide: true,
      ocid: "calc.button.17",
      action: () => handleDigit("0"),
    },
    {
      label: ".",
      variant: "num",
      ocid: "calc.button.18",
      action: () => handleDigit("."),
    },
    { label: "=", variant: "op", ocid: "calc.button.19", action: handleEquals },
  ];

  const displayText = formatDisplay(state.display);
  const fontSize =
    displayText.length > 12
      ? "text-2xl"
      : displayText.length > 9
        ? "text-3xl"
        : displayText.length > 6
          ? "text-4xl"
          : "text-5xl";

  return (
    <div
      className="rounded-[2.5rem] overflow-hidden"
      style={{
        background: "oklch(0.10 0.004 260)",
        width: "100%",
        maxWidth: "320px",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {/* Display */}
      <div
        className="px-5 pt-8 pb-4"
        style={{ background: "oklch(0.10 0.004 260)" }}
      >
        <div className="text-right">
          {state.expression && (
            <div
              className="text-xs mb-1"
              style={{ color: "oklch(0.55 0.01 260)" }}
            >
              {state.expression}
            </div>
          )}
          <div
            className={`font-light tracking-tight ${fontSize} transition-all duration-150`}
            style={{ color: "oklch(0.97 0.005 260)" }}
          >
            {displayText}
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-[3px] p-[3px]">
        {buttons.map((btn) => {
          const isActiveOp =
            btn.variant === "op" &&
            state.operator === btn.label &&
            state.waitingForOperand &&
            btn.label !== "=";
          const baseStyle: React.CSSProperties = {
            background:
              btn.variant === "fn"
                ? "oklch(0.56 0.006 260)"
                : btn.variant === "op"
                  ? isActiveOp
                    ? "oklch(0.96 0.005 260)"
                    : "oklch(0.72 0.18 55)"
                  : "oklch(0.20 0.007 260)",
            color:
              btn.variant === "fn"
                ? "oklch(0.12 0.005 260)"
                : btn.variant === "op"
                  ? isActiveOp
                    ? "oklch(0.72 0.18 55)"
                    : "oklch(0.97 0.005 260)"
                  : "oklch(0.97 0.005 260)",
            borderRadius: "50%",
            height: "72px",
            width: btn.wide ? "calc(200% + 3px)" : "72px",
            gridColumn: btn.wide ? "span 2" : undefined,
            display: "flex",
            alignItems: "center",
            justifyContent: btn.wide ? "flex-start" : "center",
            paddingLeft: btn.wide ? "24px" : undefined,
            fontSize: "1.4rem",
            fontWeight: 400,
            cursor: "pointer",
            border: "none",
            transition: "filter 0.1s, transform 0.08s",
            WebkitTapHighlightColor: "transparent",
          };

          return (
            <button
              key={btn.ocid}
              type="button"
              style={baseStyle}
              data-ocid={btn.ocid}
              onMouseDown={(e) => {
                e.currentTarget.style.filter = "brightness(1.3)";
                e.currentTarget.style.transform = "scale(0.96)";
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.filter = "";
                e.currentTarget.style.transform = "";
                btn.action();
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = "";
                e.currentTarget.style.transform = "";
              }}
              onTouchStart={(e) => {
                e.currentTarget.style.filter = "brightness(1.3)";
              }}
              onTouchEnd={(e) => {
                e.currentTarget.style.filter = "";
                btn.action();
              }}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
      <div className="h-3" />
    </div>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────

function PhoneMockup() {
  return (
    <div
      className="relative mx-auto animate-float"
      style={{
        width: "340px",
        borderRadius: "48px",
        background:
          "linear-gradient(145deg, oklch(0.22 0.01 260), oklch(0.14 0.007 260))",
        boxShadow:
          "0 60px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.12)",
        padding: "14px",
      }}
    >
      {/* Notch */}
      <div className="flex justify-center mb-2">
        <div
          style={{
            width: "120px",
            height: "28px",
            background: "oklch(0.10 0.004 260)",
            borderRadius: "0 0 20px 20px",
          }}
        />
      </div>

      {/* Screen */}
      <div
        style={{
          borderRadius: "36px",
          overflow: "hidden",
          background: "oklch(0.10 0.004 260)",
        }}
      >
        {/* Status bar */}
        <div
          className="flex justify-between items-center px-5 py-2 text-xs"
          style={{ color: "oklch(0.80 0.005 260)" }}
        >
          <span className="font-semibold">9:41</span>
          <div className="flex gap-1 items-center">
            <div
              className="w-3 h-2 rounded-sm border"
              style={{ borderColor: "oklch(0.70 0.005 260)" }}
            >
              <div
                className="w-2 h-full"
                style={{ background: "oklch(0.70 0.005 260)" }}
              />
            </div>
          </div>
        </div>

        <Calculator />
      </div>

      {/* Home indicator */}
      <div className="flex justify-center mt-3">
        <div
          style={{
            width: "120px",
            height: "4px",
            borderRadius: "9999px",
            background: "oklch(0.50 0.005 260)",
          }}
        />
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({
  icon,
  title,
  desc,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="rounded-2xl p-6 flex flex-col gap-3"
      style={{
        background: "oklch(0.175 0.008 260 / 0.8)",
        border: "1px solid oklch(0.28 0.008 260)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: "oklch(0.72 0.18 55 / 0.15)" }}
      >
        <span style={{ color: "oklch(0.72 0.18 55)" }}>{icon}</span>
      </div>
      <h3
        className="font-semibold text-base"
        style={{ color: "oklch(0.95 0.008 260)" }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ color: "oklch(0.62 0.012 260)" }}
      >
        {desc}
      </p>
    </motion.div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.118 0.005 260) 0%, oklch(0.145 0.008 260) 50%, oklch(0.12 0.006 260) 100%)",
        color: "oklch(0.95 0.008 260)",
      }}
    >
      {/* ── Header ── */}
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          background: "oklch(0.118 0.005 260 / 0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid oklch(0.25 0.006 260)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.18 55), oklch(0.62 0.20 40))",
                color: "oklch(0.12 0.005 260)",
              }}
            >
              P
            </div>
            <div className="leading-none">
              <div
                className="font-semibold text-sm"
                style={{ color: "oklch(0.95 0.008 260)" }}
              >
                Prem Pro
              </div>
              <div
                className="text-xs"
                style={{ color: "oklch(0.55 0.01 260)" }}
              >
                Calculator
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            data-ocid="nav.section"
          >
            {["Features", "Design", "Pricing", "Support"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm transition-colors hover:opacity-100"
                style={{ color: "oklch(0.65 0.01 260)" }}
                data-ocid="nav.link"
              >
                {item}
              </a>
            ))}
            <a
              href="#calculator"
              className="text-sm font-semibold px-4 py-1.5 rounded-full transition-all hover:opacity-90"
              style={{
                background: "oklch(0.72 0.18 55)",
                color: "oklch(0.12 0.005 260)",
              }}
              data-ocid="nav.primary_button"
            >
              Go Premium
            </a>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section id="calculator" className="pt-24 pb-16 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5"
            style={{
              background: "oklch(0.72 0.18 55 / 0.15)",
              color: "oklch(0.72 0.18 55)",
              border: "1px solid oklch(0.72 0.18 55 / 0.3)",
            }}
          >
            ✦ The Premium Calculator Experience
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-none mb-4"
            style={{ color: "oklch(0.97 0.006 260)" }}
          >
            Prem Pro
            <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.72 0.18 55), oklch(0.82 0.16 70))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Calculator
            </span>
          </h1>

          <p
            className="text-lg max-w-lg mx-auto mb-16"
            style={{ color: "oklch(0.62 0.012 260)" }}
          >
            A beautifully crafted calculator inspired by Apple's iconic design.
            Fast, precise, and completely private — no data ever saved.
          </p>
        </motion.div>

        {/* Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <div
            style={{
              filter: "drop-shadow(0 0 60px oklch(0.72 0.18 55 / 0.2))",
            }}
          >
            <PhoneMockup />
          </div>
        </motion.div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2
              className="text-4xl font-bold mb-3"
              style={{ color: "oklch(0.97 0.006 260)" }}
            >
              Features
            </h2>
            <p className="text-base" style={{ color: "oklch(0.60 0.012 260)" }}>
              Everything you need, nothing you don't.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <FeatureCard
              icon={<Cpu size={18} />}
              title="Modern Design"
              desc="Inspired by Apple's iconic calculator aesthetic. Every pixel crafted with precision and care."
              delay={0}
            />
            <FeatureCard
              icon={<Zap size={18} />}
              title="Fast & Precise"
              desc="Instant calculations with floating-point precision. Handles decimals, percentages, and chained operations flawlessly."
              delay={0.1}
            />
            <FeatureCard
              icon={<Shield size={18} />}
              title="Zero Storage"
              desc="Your calculations stay yours. No history saved, no data stored — complete privacy guaranteed."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* ── CTA Row ── */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              type="button"
              className="flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium transition-all hover:opacity-90 active:scale-95"
              style={{
                background: "oklch(0.21 0.008 260)",
                color: "oklch(0.90 0.006 260)",
                border: "1px solid oklch(0.30 0.008 260)",
              }}
              data-ocid="cta.secondary_button"
            >
              <Apple size={16} />
              <Monitor size={14} />
              Download for Desktop
            </button>
            <button
              type="button"
              className="flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
              style={{
                background: "oklch(0.94 0.01 260)",
                color: "oklch(0.15 0.005 260)",
              }}
              data-ocid="cta.primary_button"
              onClick={() =>
                document
                  .getElementById("calculator")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Start Calculating Free
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-10 px-6"
        style={{ borderTop: "1px solid oklch(0.22 0.007 260)" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            {["About", "Privacy Policy", "Terms", "Contact"].map((link) => (
              <a
                key={link}
                href="#features"
                className="text-xs transition-colors hover:opacity-80"
                style={{ color: "oklch(0.50 0.01 260)" }}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="text-xs" style={{ color: "oklch(0.42 0.008 260)" }}>
            <span>
              © {year}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                className="hover:opacity-80 transition-opacity"
                style={{ color: "oklch(0.55 0.01 260)" }}
              >
                Built with ♥ using caffeine.ai
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.18 55), oklch(0.62 0.20 40))",
                color: "oklch(0.12 0.005 260)",
              }}
            >
              P
            </div>
            <span
              className="text-xs font-medium"
              style={{ color: "oklch(0.55 0.01 260)" }}
            >
              Prem Pro
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
