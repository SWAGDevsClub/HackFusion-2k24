import { Link } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import bg from "../assets/reg_bg.webp";

const GRASS_STRIP_STYLE = {
  background:
    "linear-gradient(#7fc944,#7fc944) top / 100% 10px no-repeat, repeating-linear-gradient(90deg,#5ea231 0 16px,#4e8d28 16px 32px) 0 10px / 100% 10px no-repeat",
};

const ACTION_BTN_BASE =
  "inline-flex w-full sm:w-auto sm:flex-1 items-center justify-center border-[3px] border-black px-5 py-3.5 min-h-[50px] font-['Press_Start_2P',monospace] text-[10px] sm:text-[11px] uppercase leading-snug text-white text-center transition-[filter,transform] duration-150 hover:brightness-[1.2] active:translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#f2c14e]";

export default function Registrations() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-clip text-[#f5f2e8]">
        <Navbar />
        <img
          src={bg}
          alt=""
          aria-hidden="true"
          className="fixed inset-0 -z-20 h-screen w-screen object-cover"
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-black/50"
        />

        <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
          <motion.header
            className="mb-8 text-center"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 font-['Press_Start_2P',monospace] text-[9px] uppercase tracking-wider text-[#f2c14e] [text-shadow:2px_2px_0_#000] sm:text-[10px]">
              HackFusion 4 · 29–31 Dec 2026
            </p>
            <h1 className="font-['Press_Start_2P',monospace] text-xl leading-relaxed text-white [text-shadow:3px_3px_0_#000] sm:text-3xl">
              Registration Closed
            </h1>
          </motion.header>

          <motion.section
            aria-labelledby="reg-closed-heading"
            className="w-full border-4 border-black bg-[#1c1c20]/95 shadow-[inset_4px_4px_0_#5e5e5e,inset_-4px_-4px_0_#1a1a1a,0_12px_0_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-5 border-b-4 border-black" style={GRASS_STRIP_STYLE} />

            <div className="space-y-6 p-5 sm:p-9">
              <div className="inline-flex items-center gap-2.5 border-2 border-[#d23232] bg-[#2d0d0d] px-3.5 py-2">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-[#ff6b6b]" />
                <span className="font-['Press_Start_2P',monospace] text-[9px] uppercase tracking-wide text-[#ff9a9a] sm:text-[10px]">
                  Status · Closed
                </span>
              </div>

              <div className="space-y-3">
                <h2
                  id="reg-closed-heading"
                  className="font-['Press_Start_2P',monospace] text-xs leading-relaxed text-[#f5f2e8] [text-shadow:2px_2px_0_#000] sm:text-sm"
                >
                  Thank you for your interest in HackFusion 4!
                </h2>
                <p className="text-sm leading-relaxed text-[#d6d3c9] sm:text-base">
                  Registrations for HackFusion 4 are now closed. We sincerely appreciate the overwhelming response from teams across the region. If you missed out on this edition, stay connected with us—we look forward to welcoming you at the next edition of HackFusion.
                </p>
              </div>

              <div className="border-[3px] border-[#f0b90b] bg-[#2b2307] p-4 shadow-[inset_3px_3px_0_rgba(255,255,255,0.08)] sm:p-5">
                <h3 className="mb-2.5 font-['Press_Start_2P',monospace] text-[10px] uppercase leading-relaxed text-[#f2c14e] sm:text-xs">
                  Round 1 Refund Policy
                </h3>
                <p className="text-sm leading-relaxed text-[#ffe9a6] sm:text-base">
                  Teams that completed their registration for HackFusion 4 but do not qualify in Round 1 will receive a full refund of their registration fee within{" "}
                  <strong className="text-white">4–5 business days</strong> after Round 1 results are announced.
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#ffe9a6]/80 sm:text-sm">
                  For any refund or registration support, please reach out through our Contact page with your Team Name and Transaction ID / UTR.
                </p>
              </div>

              <div className="flex flex-col flex-wrap gap-3 pt-1 sm:flex-row">
                <Link
                  to="/login"
                  className={`${ACTION_BTN_BASE} bg-[#4fa22a] [text-shadow:2px_2px_0_#1d4a0a] shadow-[inset_3px_3px_0_#8fe05f,inset_-3px_-3px_0_#2e6a14,0_4px_0_rgba(0,0,0,0.45)]`}
                >
                  Team Login
                </Link>
                <Link
                  to="/"
                  className={`${ACTION_BTN_BASE} bg-[#7b7b7b] [text-shadow:2px_2px_0_#3b3b3b] shadow-[inset_3px_3px_0_#b9b9b9,inset_-3px_-3px_0_#4a4a4a,0_4px_0_rgba(0,0,0,0.45)]`}
                >
                  Back to Home
                </Link>
                <Link
                  to="/contact"
                  className={`${ACTION_BTN_BASE} bg-[#555a63] [text-shadow:2px_2px_0_#22262b] shadow-[inset_3px_3px_0_#8a909c,inset_-3px_-3px_0_#2f333a,0_4px_0_rgba(0,0,0,0.45)]`}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
