import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, Sparkles } from "lucide-react";
import { LogoMark } from "./Logo.jsx";

export function ProfileModal({ open, initial, onClose, onSave, firstRun }) {
  const [familyName, setFamilyName] = useState("");
  const [members, setMembers] = useState("");

  useEffect(() => {
    if (open) {
      setFamilyName(initial?.familyName || "");
      setMembers(initial?.members || "");
    }
  }, [open, initial]);

  const save = () => {
    onSave({
      familyName: familyName.trim(),
      members: members ? String(members).replace(/[^0-9]/g, "") : "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="profile-modal"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={firstRun ? undefined : onClose}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-md overflow-hidden rounded-4xl border border-white/60 bg-white shadow-2xl"
          >
            {/* gradient top */}
            <div className="relative h-24 bg-gradient-to-br from-brand-500 via-brand-600 to-indigo-600">
              <div className="absolute -bottom-7 left-6">
                <LogoMark size="lg" className="ring-4 ring-white" />
              </div>
              {!firstRun && (
                <button
                  onClick={onClose}
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-xl bg-white/20 text-white backdrop-blur transition hover:bg-white/30"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="p-6 pt-10">
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-slate-900">
                {firstRun ? "Welcome to FamilyOS AI" : "Family profile"}
                <Sparkles size={18} className="text-amber-400" />
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {firstRun
                  ? "Let's personalize your assistant. You can skip this and set it later."
                  : "Personalize your dashboard and how the assistant plans for you."}
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Family name
                  </label>
                  <input
                    autoFocus
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && save()}
                    placeholder="e.g. Ahmed"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Family size
                  </label>
                  <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-brand-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-100">
                    <Users size={17} className="text-slate-400" />
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={members}
                      onChange={(e) => setMembers(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && save()}
                      placeholder="How many people?"
                      className="w-full bg-transparent py-3 text-sm text-slate-800 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                {firstRun && (
                  <button onClick={onClose} className="btn-ghost flex-1 py-3">
                    Skip
                  </button>
                )}
                <button onClick={save} className="btn-primary flex-1 py-3">
                  {firstRun ? "Get started" : "Save changes"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProfileModal;
