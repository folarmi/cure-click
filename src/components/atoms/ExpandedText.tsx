/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from "react";

type Prop = {
  text: string;
  maxLines?: number;
  maxCharsPreview?: number;
};

const ExpandableText = ({
  text,
  maxLines = 3,
  maxCharsPreview = 150,
}: Prop) => {
  const [expanded, setExpanded] = useState(false);
  const [needsExpand, setNeedsExpand] = useState(false);
  const textRef = useRef<any>(null);

  useEffect(() => {
    if (textRef.current) {
      // Check if text exceeds available space
      const lineHeight = parseInt(getComputedStyle(textRef.current).lineHeight);
      const maxHeight = lineHeight * maxLines;
      const isOverflowing = textRef?.current?.scrollHeight > maxHeight;

      // Also check character count as fallback
      const isLongText = text?.length > maxCharsPreview;

      setNeedsExpand(isOverflowing || isLongText);
    }
  }, [text, maxLines, maxCharsPreview]);

  return (
    <div className="max-w-[500px]">
      <div
        ref={textRef}
        className={`text-gray11 font-normal text-sm whitespace-pre-wrap break-words ${
          !expanded ? "line-clamp-3" : ""
        }`}
        style={{
          // Fallback for non-webkit browsers
          display: "-webkit-box",
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {text}
      </div>
      {needsExpand && (
        <button
          className="text-iris11 text-sm mt-1 hover:underline focus:outline-none"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
};

export { ExpandableText };
