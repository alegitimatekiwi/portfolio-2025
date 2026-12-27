import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

/*
  The white dot that replaces the mouse pointer. Rendered once in App so every
  page shares it. It grows over links and buttons, and becomes a vertical line
  over words so text is easy to select. The position lives in motion values, so
  moving the mouse never re-renders the page. It only appears for a real mouse,
  and only after the first movement; until then the normal pointer is left alone.
*/
const CLICKABLE = "a, button, [role='button']";
const FIELD = "input, textarea, [contenteditable='true']";
const DOT = 16;

// Height for the line if the pointer is on a line of text, otherwise 0.
function textLineAt(x, y) {
  const spot = document.caretPositionFromPoint?.(x, y);
  const node = spot ? spot.offsetNode : document.caretRangeFromPoint?.(x, y)?.startContainer;
  if (node?.nodeType !== Node.TEXT_NODE || !node.data.trim()) return 0;
  const range = document.createRange();
  range.selectNodeContents(node);
  const onText = [...range.getClientRects()].some((r) => x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 3 && y <= r.bottom + 3);
  if (!onText) return 0;
  const size = parseFloat(getComputedStyle(node.parentElement).fontSize);
  return Math.round(Math.min(Math.max(size * 1.35, 20), 72));
}

export default function CustomCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e) => {
      if (e.pointerType === "touch") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      // Checked on every move, so it can't get stuck when a card disappears.
      const clickable = Boolean(e.target.closest?.(CLICKABLE));
      const height = clickable ? 0 : e.target.closest?.(FIELD) ? 22 : textLineAt(e.clientX, e.clientY);
      setHovering(clickable);
      // While dragging a selection, stay a line even between words.
      setLine((now) => (e.buttons === 1 && now ? height || now : height));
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

  const size = hovering ? DOT * 2.5 : DOT;
  const width = line ? 3 : size;
  const height = line || size;

  return (
    <>
      <style>{`html, html * { cursor: none !important; }`}</style>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[10001] rounded-full bg-white mix-blend-difference"
        style={{ x, y }}
        initial={false}
        animate={{ width, height, marginLeft: -width / 2, marginTop: -height / 2 }}
        transition={{ duration: 0.12, ease: "easeOut" }}
      />
    </>
  );
}
