import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/*
  Rounded soft gray behind selected text. Browsers can only draw square
  highlights, so the built-in one is hidden and one shape is drawn per line.
  "mix-blend-lighten" lightens the dark page but leaves white letters alone, so
  the gray looks like it sits behind the words. Touch screens and the tamales
  page (which has light backgrounds) use the browser's own highlight.
*/
const OWN_COLORS = ["/projects/tamales"];

const STYLES = `
  ::selection { background: transparent; color: #fff; }
  .bg-lime-400::selection, .bg-lime-400 *::selection { background: rgb(255 255 255 / 0.6); color: #121414; }
`;

function selectedLines() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return [];
  const range = selection.getRangeAt(0);
  const root = range.commonAncestorContainer;
  const nodes = [];
  if (root.nodeType === Node.TEXT_NODE) nodes.push(root);
  else {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) if (range.intersectsNode(walker.currentNode)) nodes.push(walker.currentNode);
  }
  const lines = [];
  for (const node of nodes) {
    const parent = node.parentElement;
    if (!node.data.trim() || parent.closest(".bg-lime-400") || parent.checkVisibility?.({ checkOpacity: true }) === false) continue;
    const part = document.createRange();
    part.setStart(node, node === range.startContainer ? range.startOffset : 0);
    part.setEnd(node, node === range.endContainer ? range.endOffset : node.length);
    for (const r of part.getClientRects()) {
      if (r.width < 2) continue;
      const top = r.top + window.scrollY;
      const left = r.left + window.scrollX;
      const last = lines[lines.length - 1];
      // Join pieces that sit side by side on the same line.
      if (last && Math.abs(last.top - top) < 4 && left - last.right < 8 && left >= last.left) last.right = Math.max(last.right, left + r.width);
      else lines.push({ top, left, right: left + r.width, height: r.height });
    }
  }
  return lines;
}

export default function SoftSelection() {
  const { pathname } = useLocation();
  const [lines, setLines] = useState([]);
  const on = !OWN_COLORS.includes(pathname) && window.matchMedia("(pointer: fine)").matches;

  useEffect(() => {
    if (!on) return;
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setLines(selectedLines()));
    };
    document.addEventListener("selectionchange", update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("selectionchange", update);
      window.removeEventListener("resize", update);
      setLines([]);
    };
  }, [on, pathname]);

  if (!on) return null;
  return (
    <>
      <style>{STYLES}</style>
      <div aria-hidden="true" data-soft-selection className="pointer-events-none absolute left-0 top-0 z-40 mix-blend-lighten">
        {lines.map(({ top, left, right, height }) => (
          <span key={`${top}-${left}`} className="absolute rounded-md bg-[#34373a]" style={{ top: top - 2, left: left - 4, width: right - left + 8, height: height + 4 }} />
        ))}
      </div>
    </>
  );
}
