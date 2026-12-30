"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, ExternalLink } from "lucide-react";

const RESUME_PATH = "/Shreyas_Karaiya_Resume.pdf";
const RESUME_FILENAME = "Shreyas_Karaiya_Resume.pdf";

export function DownloadCvButton() {
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    setDownloaded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setDownloaded(false);
      timerRef.current = null;
    }, 2500);
  };

  return (
    <div className="inline-flex items-center gap-2.5">
      <a
        href={RESUME_PATH}
        download={RESUME_FILENAME}
        onClick={handleClick}
        className="bg-[#121212] text-white rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 border-2 border-[#121212] shadow-[4px_4px_0_0_#31b497] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[6px_6px_0_0_#31b497] transition-all"
      >
        {downloaded ? (
          <>
            <Check className="w-4 h-4 text-[#31b497]" aria-hidden="true" />
            <span>CV Downloaded</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV</span>
          </>
        )}
      </a>

      <a
        href={RESUME_PATH}
        target="_blank"
        rel="noopener noreferrer"
        title="Open CV in new tab"
        aria-label="Open CV in new tab"
        className="inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-[#121212] bg-white text-[#121212] shadow-[3px_3px_0_0_#121212] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#121212] hover:text-white hover:shadow-[5px_5px_0_0_#31b497] transition-all shrink-0"
      >
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}
