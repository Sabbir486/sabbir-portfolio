"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { createPortal } from "react-dom";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Small bottom-center confirmation toast, portalled to <body> so transforms never offset it. */
export function Toast({ show, message }: { show: boolean; message: string }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-medium text-bg shadow-lg"
        >
          <Check size={15} aria-hidden="true" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
