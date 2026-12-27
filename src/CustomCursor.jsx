import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

/*
  The white dot that replaces the mouse pointer. Rendered once in App so every
  page shares it. The position lives in motion values, so moving the mouse
  never re-renders the page, and the dot sits exactly where the pointer is.
  It only appears for a real mouse, and only after the first movement; until
  then the normal pointer is left alone.
*/
const CLICKABLE = "a, button, [role='button'], .group";

export default function CustomCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e) => {
      if (e.pointerType === "touch") return;
      x.set(e.clientX - 8);
      y.set(e.clientY - 8);
      setVisible(true);
      // Checked on every move, so it can't get stuck when a card disappears.
      setHovering(Boolean(e.target.closest?.(CLICKABLE)));
    };
    const hide = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [x, y]);

  if (!visible) return null;

  return (
    <>
      <style>{`html, html * { cursor: none !important; }`}</style>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10001] h-4 w-4 rounded-full bg-white mix-blend-difference"
        style={{ x, y }}
        initial={false}
        animate={{ scale: hovering ? 2.5 : 1 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
    </>
  );
}
