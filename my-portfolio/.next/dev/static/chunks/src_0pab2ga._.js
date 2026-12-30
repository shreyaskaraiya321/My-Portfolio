(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ui/download-cv-button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DownloadCvButton",
    ()=>DownloadCvButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.mjs [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-client] (ecmascript) <export default as ExternalLink>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const RESUME_PATH = "/Shreyas_Karaiya_Resume.pdf";
const RESUME_FILENAME = "Shreyas_Karaiya_Resume.pdf";
function DownloadCvButton() {
    _s();
    const [downloaded, setDownloaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DownloadCvButton.useEffect": ()=>{
            return ({
                "DownloadCvButton.useEffect": ()=>{
                    if (timerRef.current !== null) {
                        window.clearTimeout(timerRef.current);
                    }
                }
            })["DownloadCvButton.useEffect"];
        }
    }["DownloadCvButton.useEffect"], []);
    const handleClick = ()=>{
        setDownloaded(true);
        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(()=>{
            setDownloaded(false);
            timerRef.current = null;
        }, 2500);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "inline-flex items-center gap-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: RESUME_PATH,
                download: RESUME_FILENAME,
                onClick: handleClick,
                className: "bg-[#121212] text-white rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 border-2 border-[#121212] shadow-[4px_4px_0_0_#31b497] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[6px_6px_0_0_#31b497] transition-all",
                children: downloaded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                            className: "w-4 h-4 text-[#31b497]",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/download-cv-button.tsx",
                            lineNumber: 42,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "CV Downloaded"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/download-cv-button.tsx",
                            lineNumber: 43,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/download-cv-button.tsx",
                    lineNumber: 41,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                            className: "w-4 h-4",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/download-cv-button.tsx",
                            lineNumber: 47,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Download CV"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/download-cv-button.tsx",
                            lineNumber: 48,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/download-cv-button.tsx",
                    lineNumber: 46,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/download-cv-button.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: RESUME_PATH,
                target: "_blank",
                rel: "noopener noreferrer",
                title: "Open CV in new tab",
                "aria-label": "Open CV in new tab",
                className: "inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-[#121212] bg-white text-[#121212] shadow-[3px_3px_0_0_#121212] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#121212] hover:text-white hover:shadow-[5px_5px_0_0_#31b497] transition-all shrink-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                    className: "w-4 h-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/download-cv-button.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/download-cv-button.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/download-cv-button.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(DownloadCvButton, "p+krUNtiovB94Ap6YWaSTHXcrpU=");
_c = DownloadCvButton;
var _c;
__turbopack_context__.k.register(_c, "DownloadCvButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/entry-sequence.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EntrySequence
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function EntrySequence({ onComplete }) {
    _s();
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("input");
    const [terminalLines, setTerminalLines] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Mathematically generate a unique 5x5 Identicon based on the user's name
    const identicon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "EntrySequence.useMemo[identicon]": ()=>{
            if (!name) return null;
            let hash = 0;
            for(let i = 0; i < name.length; i++){
                hash = name.charCodeAt(i) + ((hash << 5) - hash);
            }
            const colors = [
                '#31b497',
                '#e9b50b',
                '#f97316',
                '#101010'
            ];
            const color = colors[Math.abs(hash) % colors.length];
            const grid = [];
            for(let r = 0; r < 5; r++){
                const row = [];
                for(let c = 0; c < 3; c++){
                    row.push(Math.abs(hash) >> r * 3 + c & 1);
                }
                grid.push([
                    ...row,
                    row[1],
                    row[0]
                ]); // Mirror the first two columns to make it symmetrical 5x5
            }
            return {
                color,
                grid
            };
        }
    }["EntrySequence.useMemo[identicon]"], [
        name
    ]);
    const handleSubmit = (e)=>{
        e.preventDefault();
        if (name.trim().length > 0) {
            setStep("greeting");
            // Wait 6.5 seconds for the counter to hit '6', then fade out
            setTimeout(()=>{
                setStep("done");
                setTimeout(()=>onComplete(), 1200);
            }, 6500);
        }
    };
    // Sync the Terminal text with the 6-second load time
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EntrySequence.useEffect": ()=>{
            if (step === "greeting") {
                setTimeout({
                    "EntrySequence.useEffect": ()=>setTerminalLines(1)
                }["EntrySequence.useEffect"], 1000);
                setTimeout({
                    "EntrySequence.useEffect": ()=>setTerminalLines(2)
                }["EntrySequence.useEffect"], 2500);
                setTimeout({
                    "EntrySequence.useEffect": ()=>setTerminalLines(3)
                }["EntrySequence.useEffect"], 4000);
                setTimeout({
                    "EntrySequence.useEffect": ()=>setTerminalLines(4)
                }["EntrySequence.useEffect"], 5200);
            }
        }
    }["EntrySequence.useEffect"], [
        step
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: step !== "done" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            className: "fixed inset-0 z-[999] flex items-center justify-center bg-[#EBEAE4] text-[#101010]",
            initial: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: 1.2,
                ease: "easeInOut"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    mode: "wait",
                    children: [
                        step === "input" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "relative w-full h-full flex items-center justify-center overflow-hidden",
                            exit: {
                                opacity: 0,
                                scale: 0.9,
                                filter: "blur(10px)"
                            },
                            transition: {
                                duration: 0.5
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 opacity-10 pointer-events-none",
                                    style: {
                                        backgroundImage: "radial-gradient(#000 2px, transparent 2px)",
                                        backgroundSize: "30px 30px"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-0 left-0 w-full h-10 bg-[#000] border-b-4 border-[#000] overflow-hidden flex items-center z-10 shadow-[0_5px_0_0_rgba(0,0,0,0.2)]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "whitespace-nowrap animate-marquee font-mono text-xs md:text-sm font-bold text-[#e9b50b] tracking-widest",
                                        children: "UI ENGINEERING • AI AGENTS • FULL-STACK DEVELOPMENT • SYSTEM ARCHITECTURE • NEXT.JS • MONGODB • UI ENGINEERING • AI AGENTS • FULL-STACK DEVELOPMENT • SYSTEM ARCHITECTURE • NEXT.JS • MONGODB • UI ENGINEERING • AI AGENTS • FULL-STACK DEVELOPMENT • SYSTEM ARCHITECTURE • NEXT.JS • MONGODB •"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                        lineNumber: 81,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 80,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute bottom-6 left-6 font-mono text-[10px] md:text-xs font-bold text-black/40 leading-relaxed z-10 pointer-events-none hidden sm:block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "SYS.INIT // 2026.10.04"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 88,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "LOC: 17.3850° N, 78.4867° E [HYD]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 89,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "STATUS: AWAITING_VISITOR_INPUT"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 90,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 87,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-16 right-6 font-mono text-[10px] md:text-xs font-bold text-black/40 text-right z-10 pointer-events-none hidden sm:block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "SHREYAS_KARAIYA_PORTFOLIO"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 93,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "BUILD_V2.0"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 94,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 92,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleSubmit,
                                    className: "entry-styled-wrapper relative z-20",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "input__container",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "shadow__input"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                lineNumber: 99,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                className: "input__button__shadow",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    xmlns: "http://www.w3.org/2000/svg",
                                                    viewBox: "0 0 24 24",
                                                    fill: "#000000",
                                                    width: "20px",
                                                    height: "20px",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M0 0h24v24H0z",
                                                            fill: "none"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 102,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 103,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 101,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                lineNumber: 100,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                value: name,
                                                onChange: (e)=>setName(e.target.value),
                                                className: "input__search",
                                                placeholder: "Enter your name",
                                                autoFocus: true,
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                lineNumber: 106,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                        lineNumber: 98,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 97,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, "input", true, {
                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                            lineNumber: 67,
                            columnNumber: 15
                        }, this),
                        step === "greeting" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                filter: "blur(10px)"
                            },
                            transition: {
                                duration: 0.8
                            },
                            className: "flex flex-col items-center justify-center w-full max-w-3xl px-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-12",
                                    children: [
                                        identicon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-[2px] p-2 bg-white border-4 border-black shadow-[6px_6px_0_0_#000] shrink-0",
                                            children: identicon.grid.map((row, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex gap-[2px]",
                                                    children: row.map((active, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                scale: 0
                                                            },
                                                            animate: {
                                                                scale: active ? 1 : 0
                                                            },
                                                            transition: {
                                                                delay: (i * 5 + j) * 0.03,
                                                                type: "spring",
                                                                stiffness: 300
                                                            },
                                                            className: "w-5 h-5 md:w-6 md:h-6",
                                                            style: {
                                                                backgroundColor: active ? identicon.color : 'transparent'
                                                            }
                                                        }, j, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 139,
                                                            columnNumber: 29
                                                        }, this))
                                                }, i, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 137,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 135,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center md:text-left",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    className: "text-4xl md:text-6xl font-display font-bold tracking-tight mb-2 break-words",
                                                    children: [
                                                        "Hi, ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[#31b497]",
                                                            children: name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 156,
                                                            columnNumber: 27
                                                        }, this),
                                                        "."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 155,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xl md:text-2xl font-medium text-[#101010]/60",
                                                    children: "Welcome to the portfolio of Shreyas."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 154,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 132,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 w-full mt-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 w-[90vw] md:max-w-lg bg-black border-4 border-black shadow-[8px_8px_0_0_#f97316] p-3 md:p-5 text-left font-mono text-[11px] md:text-xs text-[#31b497] h-[160px] flex flex-col justify-start relative overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute top-0 left-0 w-full h-1 bg-[#31b497]/20"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mb-2",
                                                    children: [
                                                        '>',
                                                        " Authenticating visitor profile: ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[#e9b50b] font-bold",
                                                            children: name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 170,
                                                            columnNumber: 79
                                                        }, this),
                                                        "..."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 21
                                                }, this),
                                                terminalLines >= 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mb-2",
                                                    children: [
                                                        '>',
                                                        " Establishing secure connection... ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-white font-bold",
                                                            children: "SUCCESS"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 171,
                                                            columnNumber: 104
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 171,
                                                    columnNumber: 44
                                                }, this),
                                                terminalLines >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mb-2",
                                                    children: [
                                                        '>',
                                                        " Waking UI Agent... ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-white font-bold",
                                                            children: "LOADED"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                            lineNumber: 172,
                                                            columnNumber: 89
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 172,
                                                    columnNumber: 44
                                                }, this),
                                                terminalLines >= 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mb-2",
                                                    children: [
                                                        '>',
                                                        " Syncing neural pathways..."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 44
                                                }, this),
                                                terminalLines >= 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                                                    initial: {
                                                        opacity: 0
                                                    },
                                                    animate: {
                                                        opacity: 1
                                                    },
                                                    className: "mt-2 text-[#e9b50b] font-bold",
                                                    children: [
                                                        '>',
                                                        " Workspace ready. Enter."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 44
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "animate-pulse inline-block w-2 h-4 bg-[#31b497] mt-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 175,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 168,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            id: "timer",
                                            className: "scale-75 md:scale-90 flex-shrink-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 38
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 55
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 72
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 89
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div6"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div7"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 38
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div8"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 55
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div9"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 72
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div10"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 181,
                                                    columnNumber: 89
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div11"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div12"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 39
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div13"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 57
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div14"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 75
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    id: "div15"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 93
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                            lineNumber: 179,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                                    lineNumber: 165,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, "greeting", true, {
                            fileName: "[project]/src/components/ui/entry-sequence.tsx",
                            lineNumber: 122,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                    lineNumber: 63,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                    children: `
            .entry-styled-wrapper .input__container { position: relative; background: #f0f0f0; padding: 20px; display: flex; justify-content: flex-start; align-items: center; gap: 15px; border: 4px solid #000; max-width: 350px; width: 85vw; transition: all 400ms cubic-bezier(0.23, 1, 0.32, 1); transform-style: preserve-3d; transform: rotateX(10deg) rotateY(-10deg); perspective: 1000px; box-shadow: 15px 15px 0 -5px #f97316, 15px 15px 0 0 #000; }
            .entry-styled-wrapper .input__container:hover { transform: rotateX(5deg) rotateY(1deg) scale(1.05); box-shadow: 25px 25px 0 -5px #f97316, 25px 25px 0 0 #000; }
            .entry-styled-wrapper .shadow__input { content: ""; position: absolute; width: 100%; height: 100%; left: 0; bottom: 0; z-index: -1; transform: translateZ(-50px); background: linear-gradient(45deg, rgba(249, 115, 22, 0.4) 0%, rgba(249, 115, 22, 0.1) 100%); filter: blur(20px); }
            .entry-styled-wrapper .input__button__shadow { cursor: pointer; border: 3px solid #000; background: #e9b50b; transition: all 400ms cubic-bezier(0.23, 1, 0.32, 1); display: flex; justify-content: center; align-items: center; padding: 10px; transform: translateZ(20px); position: relative; z-index: 3; }
            .entry-styled-wrapper .input__button__shadow:hover { background: #e9b50b; transform: translateZ(10px) translateX(-5px) translateY(-5px); box-shadow: 5px 5px 0 0 #000; }
            .entry-styled-wrapper .input__button__shadow svg { fill: #000; width: 25px; height: 25px; }
            .entry-styled-wrapper .input__search { width: 100%; outline: none; border: 3px solid #000; padding: 15px; font-size: 18px; background: #fff; color: #000; transform: translateZ(10px); transition: all 400ms cubic-bezier(0.23, 1, 0.32, 1); position: relative; z-index: 3; font-family: inherit; letter-spacing: -0.5px; }
            .entry-styled-wrapper .input__search::placeholder { color: #666; font-weight: bold; text-transform: uppercase; }
            .entry-styled-wrapper .input__search:hover, .entry-styled-wrapper .input__search:focus { background: #f0f0f0; transform: translateZ(20px) translateX(-5px) translateY(-5px); box-shadow: 5px 5px 0 0 #000; }
            .entry-styled-wrapper .input__container::before { content: "VISITOR"; position: absolute; top: -15px; left: 20px; background: #31b497; color: #000; font-weight: bold; padding: 5px 10px; font-size: 14px; transform: translateZ(50px); z-index: 4; border: 2px solid #000; }
            
            @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
            .animate-marquee { display: inline-block; animation: marquee 20s linear infinite; }

            #timer { display: grid; grid-template-columns: repeat(3, 25px); grid-template-rows: repeat(5, 25px); gap: 10px; grid-template-areas: "div1 div2 div3" "div4 div5 div6" "div7 div8 div9" "div10 div11 div12" "div13 div14 div15"; }
            #timer > div { background-color: #31b497; border-radius: 5px; }
            #div1 { grid-area: div1; animation: div1 10s both infinite; } #div2 { grid-area: div2; animation: div2 10s both infinite; } #div3 { grid-area: div3; } #div4 { grid-area: div4; animation: div4 10s both infinite; } #div5 { grid-area: div5; display: none; } #div6 { grid-area: div6; animation: div6 10s both infinite; } #div7 { grid-area: div7; animation: div7 10s both infinite; } #div8 { grid-area: div8; animation: div8 10s both infinite; } #div9 { grid-area: div9; } #div10 { grid-area: div10; animation: div10 10s both infinite; } #div11 { grid-area: div11; display: none; } #div12 { grid-area: div12; animation: div12 10s both infinite; } #div13 { grid-area: div13; animation: div13 10s both infinite; } #div14 { grid-area: div14; animation: div14 10s both infinite; } #div15 { grid-area: div15; }
            @keyframes div1 { 0%, 20%, 30%, 40%, 50%, 60%, 70%, 80%, 90%, 100% { transform: translateX(0); } 10% { transform: translateX(70px); } }
            @keyframes div2 { 0%, 20%, 30%, 50%, 60%, 70%, 80%, 90%, 100% { transform: translateX(0); } 10%, 40% { transform: translateX(35px); } }
            @keyframes div4 { 0%, 40%, 50%, 60%, 80%, 90%, 100% { transform: translateX(0); } 10%, 20%, 30%, 70% { transform: translateX(70px); } }
            @keyframes div6 { 0%, 10%, 20%, 30%, 40%, 70%, 80%, 90%, 100% { transform: translateX(0); } 50%, 60% { transform: translateX(-70px); } }
            @keyframes div7 { 0%, 20%, 30%, 40%, 50%, 60%, 80%, 90%, 100% { transform: translateX(0); } 10%, 70% { transform: translateX(70px); } }
            @keyframes div8 { 0%, 10%, 70%, 100% { transform: translateX(35px); } 20%, 30%, 40%, 50%, 60%, 80%, 90% { transform: translateX(0); } }
            @keyframes div10 { 0%, 20%, 60%, 80%, 100% { transform: translateX(0); } 10%, 30%, 40%, 50%, 70%, 90% { transform: translateX(70px); } }
            @keyframes div12 { 0%, 10%, 30%, 40%, 50%, 60%, 70%, 80%, 90%, 100% { transform: translateX(0); } 20% { transform: translateX(-70px); } }
            @keyframes div13 { 0%, 20%, 30%, 50%, 60%, 80%, 90%, 100% { transform: translateX(0); } 10%, 40%, 70% { transform: translateX(70px); } }
            @keyframes div14 { 0%, 20%, 30%, 50%, 60%, 80%, 90%, 100% { transform: translateX(0); } 10%, 40%, 70% { transform: translateX(35px); } }
          `
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/entry-sequence.tsx",
                    lineNumber: 191,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/entry-sequence.tsx",
            lineNumber: 57,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/entry-sequence.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s(EntrySequence, "n7PWqCv8s1UIllACR1AHweL1v8A=");
_c = EntrySequence;
var _c;
__turbopack_context__.k.register(_c, "EntrySequence");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/entry-wrapper.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EntryWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$entry$2d$sequence$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/entry-sequence.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function EntryWrapper({ children }) {
    _s();
    const [entryComplete, setEntryComplete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            !entryComplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$entry$2d$sequence$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onComplete: ()=>setEntryComplete(true)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/entry-wrapper.tsx",
                lineNumber: 11,
                columnNumber: 26
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: !entryComplete ? "h-screen overflow-hidden" : "",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/entry-wrapper.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/entry-wrapper.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_s(EntryWrapper, "ZG1UtRYvcKMFDqdQW5fmVJiAh3M=");
_c = EntryWrapper;
var _c;
__turbopack_context__.k.register(_c, "EntryWrapper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/featured-work.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FeaturedWork",
    ()=>FeaturedWork
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.mjs [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/projects.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$project$2d$dossier$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/project-dossier-modal.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const GithubIcon = (props)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "15",
        height: "15",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.3 6-1.5 6-6.76a5.2 5.2 0 0 0-1.4-3.6 4.2 4.2 0 0 0-.1-3.5s-1.1-.3-3.5 1.3a11.6 11.6 0 0 0-6 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3 6.4 6 6.76a4.8 4.8 0 0 0-1 3.24v4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/featured-work.tsx",
            lineNumber: 28,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/featured-work.tsx",
        lineNumber: 15,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = GithubIcon;
const CARD_BASE = "rounded-[28px] bg-white border-2 border-[#121212] shadow-[6px_6px_0_0_#121212]";
const CARD_LIFT = "transition-all duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_#121212]";
function FlagshipProjectBlock({ project, onOpenDossier }) {
    _s();
    const [activeScreenIndex, setActiveScreenIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [mobileIndex, setMobileIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const desktopCardRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const mobileStripRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mobileCardRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const hasMultipleScreens = project.screens.length > 1;
    const liveUrl = project.liveUrl?.trim() ?? "";
    const demoUrl = project.demoUrl?.trim() ?? "";
    const githubUrl = project.githubUrl?.trim() ?? "";
    const hasLive = liveUrl.length > 0;
    const hasDemo = demoUrl.length > 0;
    const hasGithub = githubUrl.length > 0;
    const exploreLabel = project.dossier ? "Explore Full Dossier" : project.caseStudy ? "Explore Case Study" : "Explore Details";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FlagshipProjectBlock.useEffect": ()=>{
            if (!hasMultipleScreens) return;
            const cards = desktopCardRefs.current.filter({
                "FlagshipProjectBlock.useEffect.cards": (el)=>el !== null
            }["FlagshipProjectBlock.useEffect.cards"]);
            if (cards.length <= 1) return;
            const ratios = new Map();
            const observer = new IntersectionObserver({
                "FlagshipProjectBlock.useEffect": (entries)=>{
                    for (const entry of entries){
                        ratios.set(entry.target, entry.intersectionRatio);
                    }
                    let bestIdx = -1;
                    let bestRatio = 0;
                    cards.forEach({
                        "FlagshipProjectBlock.useEffect": (card, idx)=>{
                            const ratio = ratios.get(card) ?? 0;
                            if (ratio > bestRatio) {
                                bestRatio = ratio;
                                bestIdx = idx;
                            }
                        }
                    }["FlagshipProjectBlock.useEffect"]);
                    if (bestIdx !== -1) {
                        setActiveScreenIndex(bestIdx);
                    }
                }
            }["FlagshipProjectBlock.useEffect"], {
                rootMargin: "-20% 0px -25% 0px",
                threshold: [
                    0,
                    0.2,
                    0.4,
                    0.6,
                    0.8,
                    1
                ]
            });
            cards.forEach({
                "FlagshipProjectBlock.useEffect": (card)=>observer.observe(card)
            }["FlagshipProjectBlock.useEffect"]);
            return ({
                "FlagshipProjectBlock.useEffect": ()=>observer.disconnect()
            })["FlagshipProjectBlock.useEffect"];
        }
    }["FlagshipProjectBlock.useEffect"], [
        hasMultipleScreens,
        project.screens.length
    ]);
    const scrollToDesktopScreen = (idx)=>{
        setActiveScreenIndex(idx);
        const target = desktopCardRefs.current[idx];
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    };
    const scrollToMobileScreen = (idx)=>{
        setMobileIndex(idx);
        const strip = mobileStripRef.current;
        const target = mobileCardRefs.current[idx];
        if (!strip || !target) return;
        const left = target.offsetLeft - (strip.clientWidth - target.clientWidth) / 2;
        strip.scrollTo({
            left: Math.max(0, left),
            behavior: "smooth"
        });
    };
    const handleMobileStripScroll = ()=>{
        const strip = mobileStripRef.current;
        if (!strip) return;
        const center = strip.scrollLeft + strip.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Number.POSITIVE_INFINITY;
        mobileCardRefs.current.forEach((card, idx)=>{
            if (!card) return;
            const cardCenter = card.offsetLeft + card.clientWidth / 2;
            const dist = Math.abs(center - cardCenter);
            if (dist < closestDist) {
                closestDist = dist;
                closestIdx = idx;
            }
        });
        setMobileIndex(closestIdx);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `lg:col-span-5 lg:sticky lg:top-16 ${CARD_BASE} p-5 md:p-7 flex flex-col gap-4`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2.5 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-3 h-3 rounded-full border border-[#121212] shrink-0",
                                                style: {
                                                    backgroundColor: project.accent
                                                },
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 150,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs font-bold uppercase tracking-wider text-[#121212]/75 truncate",
                                                children: `${project.index} // ${project.category}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 155,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "shrink-0 font-mono text-xs font-bold px-3 py-1 rounded-full text-[#121212] border-2 border-[#121212]",
                                        style: {
                                            backgroundColor: project.accent
                                        },
                                        children: project.year
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-3xl md:text-4xl font-bold tracking-tight text-[#121212]",
                                        children: project.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 168,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-xs text-[#121212]/60 leading-relaxed",
                                        children: project.role
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 171,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm leading-relaxed text-[#121212]/80",
                                children: project.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: project.techStack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-full border border-[#121212] bg-[#F4F3EE] px-2.5 py-1 font-mono text-[11px] font-medium text-[#121212]",
                                        children: tech
                                    }, tech, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 182,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pt-3 border-t-2 border-[#121212]/10 space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55",
                                        children: hasMultipleScreens ? `SCROLL STAGE (${activeScreenIndex + 1} / ${project.screens.length})` : "SCROLL STAGE (1 / 1)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 193,
                                        columnNumber: 13
                                    }, this),
                                    hasMultipleScreens ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1.5",
                                        children: project.screens.map((screen, idx)=>{
                                            const isActive = idx === activeScreenIndex;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>scrollToDesktopScreen(idx),
                                                "aria-current": isActive ? "step" : undefined,
                                                className: `w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-full border-2 font-mono text-xs font-bold transition-all duration-200 cursor-pointer text-left ${isActive ? "bg-[#121212] text-white border-[#121212]" : "bg-[#F4F3EE] text-[#121212] border-[#121212]/25 hover:border-[#121212] hover:bg-white"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex items-center gap-2.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 rounded-full shrink-0",
                                                                style: {
                                                                    backgroundColor: isActive ? project.accent : "rgba(18, 18, 18, 0.25)"
                                                                },
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 216,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: `${screen.id} // ${screen.label}`
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 225,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 215,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[10px]",
                                                        style: {
                                                            color: isActive ? project.accent : "rgba(18, 18, 18, 0.4)"
                                                        },
                                                        children: isActive ? "ACTIVE" : "VIEW"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 227,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, screen.id, true, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 204,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 200,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>scrollToDesktopScreen(0),
                                        "aria-current": "step",
                                        className: "w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-full border-2 bg-[#121212] text-white border-[#121212] font-mono text-xs font-bold cursor-pointer text-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-2 h-2 rounded-full shrink-0",
                                                        style: {
                                                            backgroundColor: project.accent
                                                        },
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 247,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "01 // Overview"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 252,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 246,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px]",
                                                style: {
                                                    color: project.accent
                                                },
                                                children: "ACTIVE"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 254,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 240,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2.5 pt-2",
                                children: [
                                    hasLive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: liveUrl,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px]",
                                        style: {
                                            boxShadow: `4px 4px 0 0 ${project.accent}`
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Live Site"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 271,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 272,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 264,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onOpenDossier(project),
                                        className: `inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] ${hasLive ? "bg-white text-[#121212] hover:bg-[#F4F3EE]" : "bg-[#121212] text-white"}`,
                                        style: !hasLive ? {
                                            boxShadow: `4px 4px 0 0 ${project.accent}`
                                        } : undefined,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: exploreLabel
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 286,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 287,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 276,
                                        columnNumber: 13
                                    }, this),
                                    hasGithub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: githubUrl,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#F4F3EE] transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 297,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "GitHub"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 298,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 299,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 291,
                                        columnNumber: 15
                                    }, this),
                                    hasDemo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: demoUrl,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#F4F3EE] transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Demo"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 310,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 311,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 304,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 262,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:col-span-7 flex flex-col gap-8",
                        children: project.screens.map((screen, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                ref: (el)=>{
                                    desktopCardRefs.current[idx] = el;
                                },
                                type: "button",
                                onClick: ()=>onOpenDossier(project),
                                "aria-label": `Open ${project.title} details from ${screen.label}`,
                                className: `${CARD_BASE} ${CARD_LIFT} p-3 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBEAE4]`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[#121212]/20 bg-[#0d0d0d]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: screen.src,
                                                alt: `${project.title} — ${screen.label}`,
                                                fill: true,
                                                sizes: "(max-width: 1280px) 58vw, 720px",
                                                className: "object-contain",
                                                priority: project.index === "01" && idx === 0
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 331,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#121212] font-mono text-[11px] font-bold text-[#121212] shadow-[2px_2px_0_0_#121212]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-2 h-2 rounded-full",
                                                        style: {
                                                            backgroundColor: project.accent
                                                        },
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 340,
                                                        columnNumber: 19
                                                    }, this),
                                                    `${screen.id} // ${screen.label}`
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 339,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 330,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "px-2 pt-3 pb-1 text-sm text-[#121212]/75 leading-relaxed",
                                        children: screen.caption
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 348,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, screen.id, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 320,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 318,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/featured-work.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `lg:hidden ${CARD_BASE} p-5 flex flex-col gap-5`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2.5 h-2.5 rounded-full border border-[#121212] shrink-0",
                                        style: {
                                            backgroundColor: project.accent
                                        },
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 360,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212]/75 truncate",
                                        children: `${project.index} // ${project.category}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 365,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 359,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "shrink-0 font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full text-[#121212] border-2 border-[#121212]",
                                style: {
                                    backgroundColor: project.accent
                                },
                                children: project.year
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 369,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 358,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]",
                                children: project.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 378,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-[11px] text-[#121212]/60 leading-relaxed",
                                children: project.role
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 381,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-[#121212]/80 leading-relaxed pt-1",
                                children: project.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 384,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 377,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: project.techStack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full border border-[#121212] bg-[#F4F3EE] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#121212]",
                                children: tech
                            }, tech, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 391,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 389,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: hasMultipleScreens ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: mobileStripRef,
                                    onScroll: handleMobileStripScroll,
                                    className: "flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-1 px-1",
                                    children: project.screens.map((screen, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            ref: (el)=>{
                                                mobileCardRefs.current[idx] = el;
                                            },
                                            type: "button",
                                            onClick: ()=>onOpenDossier(project),
                                            className: "shrink-0 w-[90%] sm:w-[82%] snap-center text-left cursor-pointer space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border-2 border-[#121212] bg-[#0d0d0d]",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            src: screen.src,
                                                            alt: `${project.title} — ${screen.label}`,
                                                            fill: true,
                                                            sizes: "(max-width: 1024px) 90vw, 600px",
                                                            className: "object-contain"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                                            lineNumber: 420,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border-2 border-[#121212] font-mono text-[10px] font-bold text-[#121212]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "w-1.5 h-1.5 rounded-full",
                                                                    style: {
                                                                        backgroundColor: project.accent
                                                                    },
                                                                    "aria-hidden": "true"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                    lineNumber: 428,
                                                                    columnNumber: 25
                                                                }, this),
                                                                `${screen.id} // ${screen.label}`
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                                            lineNumber: 427,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                                    lineNumber: 419,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-[#121212]/75 leading-relaxed px-0.5",
                                                    children: screen.caption
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                                    lineNumber: 436,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, screen.id, true, {
                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                            lineNumber: 410,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                    lineNumber: 404,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-2",
                                    children: [
                                        project.screens.map((screen, idx)=>{
                                            const isActive = idx === mobileIndex;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>scrollToMobileScreen(idx),
                                                "aria-label": `View screenshot ${screen.id}: ${screen.label}`,
                                                className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 font-mono text-[11px] font-bold transition-colors cursor-pointer ${isActive ? "bg-[#121212] text-white border-[#121212]" : "bg-[#F4F3EE] text-[#121212] border-[#121212]/30"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-1.5 h-1.5 rounded-full",
                                                        style: {
                                                            backgroundColor: isActive ? project.accent : "rgba(18, 18, 18, 0.3)"
                                                        },
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 458,
                                                        columnNumber: 23
                                                    }, this),
                                                    screen.id
                                                ]
                                            }, screen.id, true, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 447,
                                                columnNumber: 21
                                            }, this);
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-[10px] uppercase tracking-wider text-[#121212]/50 ml-auto",
                                            children: `SWIPE ${mobileIndex + 1}/${project.screens.length}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                            lineNumber: 471,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                    lineNumber: 443,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/featured-work.tsx",
                            lineNumber: 403,
                            columnNumber: 13
                        }, this) : project.screens[0] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onOpenDossier(project),
                            className: "w-full text-left cursor-pointer space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative aspect-[16/10] w-full rounded-[16px] overflow-hidden border-2 border-[#121212] bg-[#0d0d0d]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: project.screens[0].src,
                                            alt: `${project.title} — ${project.screens[0].label}`,
                                            fill: true,
                                            sizes: "(max-width: 1024px) 92vw, 600px",
                                            className: "object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                            lineNumber: 484,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border-2 border-[#121212] font-mono text-[10px] font-bold text-[#121212]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-1.5 h-1.5 rounded-full",
                                                    style: {
                                                        backgroundColor: project.accent
                                                    },
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                                    lineNumber: 492,
                                                    columnNumber: 21
                                                }, this),
                                                `${project.screens[0].id} // ${project.screens[0].label}`
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                            lineNumber: 491,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                    lineNumber: 483,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-[#121212]/75 leading-relaxed px-0.5",
                                    children: project.screens[0].caption
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                    lineNumber: 500,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/featured-work.tsx",
                            lineNumber: 478,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 401,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:flex-wrap gap-2.5 pt-1",
                        children: [
                            hasLive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: liveUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider active:translate-y-[1px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Live Site"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 517,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 518,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 511,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onOpenDossier(project),
                                className: `w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer active:translate-y-[1px] ${hasLive ? "bg-white text-[#121212]" : "bg-[#121212] text-white"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: exploreLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 529,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 530,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 522,
                                columnNumber: 11
                            }, this),
                            hasGithub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: githubUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 540,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "GitHub"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 541,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 542,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 534,
                                columnNumber: 13
                            }, this),
                            hasDemo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: demoUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Demo"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 553,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 554,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 547,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 509,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/featured-work.tsx",
                lineNumber: 357,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/featured-work.tsx",
        lineNumber: 141,
        columnNumber: 5
    }, this);
}
_s(FlagshipProjectBlock, "j1MLNF3zwXReKZdMzMWtvbD0Al0=");
_c1 = FlagshipProjectBlock;
function FeaturedWork() {
    _s1();
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const [activeFlagship, setActiveFlagship] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activeArchive, setActiveArchive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const categories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FeaturedWork.useMemo[categories]": ()=>{
            const unique = Array.from(new Set(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARCHIVE_PROJECTS"].map({
                "FeaturedWork.useMemo[categories].unique": (p)=>p.category
            }["FeaturedWork.useMemo[categories].unique"])));
            return [
                "All",
                ...unique
            ];
        }
    }["FeaturedWork.useMemo[categories]"], []);
    const filteredArchive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FeaturedWork.useMemo[filteredArchive]": ()=>{
            if (selectedCategory === "All") return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARCHIVE_PROJECTS"];
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ARCHIVE_PROJECTS"].filter({
                "FeaturedWork.useMemo[filteredArchive]": (p)=>p.category === selectedCategory
            }["FeaturedWork.useMemo[filteredArchive]"]);
        }
    }["FeaturedWork.useMemo[filteredArchive]"], [
        selectedCategory
    ]);
    const openFlagship = (project)=>{
        setActiveArchive(null);
        setActiveFlagship(project);
    };
    const openArchive = (project)=>{
        setActiveFlagship(null);
        setActiveArchive(project);
    };
    const closeModal = ()=>{
        setActiveFlagship(null);
        setActiveArchive(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "work",
        className: "relative w-full bg-[#EBEAE4] text-[#121212] py-20 md:py-28 pb-32 md:pb-36 px-4 sm:px-6 lg:px-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-6xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center mb-14 md:mb-20 px-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-4xl md:text-5xl font-bold tracking-tighter text-[#121212]",
                                children: [
                                    "Featured ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#f97316]",
                                        children: "Work"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 602,
                                        columnNumber: 22
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 601,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[#121212]/65 mt-4 font-mono text-sm max-w-xl mx-auto",
                                children: "> Exploring the intersection of interactive design and system architecture."
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 604,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 600,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-24 md:space-y-32",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FLAGSHIP_PROJECTS"].map((project, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: idx > 0 ? "border-t-2 border-dashed border-[#121212]/15 pt-16 md:pt-20" : "",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FlagshipProjectBlock, {
                                    project: project,
                                    onOpenDossier: openFlagship
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/featured-work.tsx",
                                    lineNumber: 620,
                                    columnNumber: 15
                                }, this)
                            }, project.id, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 612,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 610,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-24 md:mt-32 pt-12 border-t-2 border-[#121212]/15",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-[#121212]/70",
                                        children: "// MORE_BUILDS_ARCHIVE"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 628,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-2",
                                        role: "group",
                                        "aria-label": "Filter archive projects",
                                        children: categories.map((cat)=>{
                                            const isActive = selectedCategory === cat;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setSelectedCategory(cat),
                                                "aria-pressed": isActive,
                                                className: `px-3.5 py-1.5 rounded-full border-2 border-[#121212] font-mono text-[11px] font-bold transition-colors cursor-pointer ${isActive ? "bg-[#121212] text-white" : "bg-white text-[#121212] hover:bg-[#F4F3EE]"}`,
                                                children: cat
                                            }, cat, false, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 636,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 632,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 627,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 mt-6",
                                children: filteredArchive.map((project)=>{
                                    const hasDemo = project.demoUrl.trim().length > 0;
                                    const hasGithub = project.githubUrl.trim().length > 0;
                                    const primaryExternalUrl = hasDemo ? project.demoUrl : hasGithub ? project.githubUrl : "";
                                    const primaryExternalLabel = hasDemo ? "Live Site" : "GitHub";
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        role: "button",
                                        tabIndex: 0,
                                        onClick: ()=>openArchive(project),
                                        onKeyDown: (e)=>{
                                            if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                                                e.preventDefault();
                                                openArchive(project);
                                            }
                                        },
                                        "aria-label": `Preview ${project.title}`,
                                        className: `${CARD_BASE} ${CARD_LIFT} p-4 flex flex-col justify-between cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBEAE4]`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative aspect-[16/10] w-full rounded-[18px] overflow-hidden border border-[#121212]/15 bg-[#121212]",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            src: project.image,
                                                            alt: project.title,
                                                            fill: true,
                                                            sizes: "(max-width: 768px) 100vw, 440px",
                                                            className: "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/featured-work.tsx",
                                                            lineNumber: 682,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 681,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-4 space-y-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "inline-block rounded-full border border-[#121212]/30 bg-[#F4F3EE] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#121212]/75",
                                                                children: project.category
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 692,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "text-xl font-bold tracking-tight text-[#121212]",
                                                                children: project.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 695,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-[#121212]/75 leading-relaxed",
                                                                children: project.tagline
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 698,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 691,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 680,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-5 pt-3 border-t border-[#121212]/10 flex items-center justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: (e)=>{
                                                            e.stopPropagation();
                                                            openArchive(project);
                                                        },
                                                        className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] text-[#121212] border border-[#121212] font-mono text-[11px] font-bold hover:bg-[#121212] hover:text-white transition-colors cursor-pointer",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                className: "w-3.5 h-3.5",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 713,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Preview"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 714,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 705,
                                                        columnNumber: 21
                                                    }, this),
                                                    primaryExternalUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: primaryExternalUrl,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        onClick: (e)=>e.stopPropagation(),
                                                        className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-mono text-[11px] font-bold text-[#121212] hover:text-[#f97316] transition-colors",
                                                        children: [
                                                            !hasDemo && hasGithub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 725,
                                                                columnNumber: 51
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: primaryExternalLabel
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 726,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                className: "w-3.5 h-3.5",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                                lineNumber: 727,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                                        lineNumber: 718,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                                lineNumber: 704,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, project.id, true, {
                                        fileName: "[project]/src/components/ui/featured-work.tsx",
                                        lineNumber: 666,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/featured-work.tsx",
                                lineNumber: 654,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/featured-work.tsx",
                        lineNumber: 626,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/featured-work.tsx",
                lineNumber: 598,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$project$2d$dossier$2d$modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProjectDossierModal"], {
                flagshipProject: activeFlagship,
                archiveProject: activeArchive,
                onClose: closeModal
            }, void 0, false, {
                fileName: "[project]/src/components/ui/featured-work.tsx",
                lineNumber: 738,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/featured-work.tsx",
        lineNumber: 594,
        columnNumber: 5
    }, this);
}
_s1(FeaturedWork, "sz6saZj9PmPF/B9XZSeQbBm4mtk=");
_c2 = FeaturedWork;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "GithubIcon");
__turbopack_context__.k.register(_c1, "FlagshipProjectBlock");
__turbopack_context__.k.register(_c2, "FeaturedWork");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/floating-nav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloatingNav",
    ()=>FloatingNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function FloatingNav() {
    const scrollToSection = (e, id)=>{
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            // This creates the smooth gliding animation
            element.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-auto max-w-full overflow-x-auto mx-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-4 px-4 py-2 md:px-6 md:py-3 bg-[#2d2d2d]/90 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl text-white/80 text-sm font-medium",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "#work",
                    onClick: (e)=>scrollToSection(e, 'work'),
                    className: "text-[10px] sm:text-xs md:text-sm whitespace-nowrap hover:text-cyan-400 transition-colors",
                    children: "Work"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-white/20",
                    children: "|"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "#projects",
                    onClick: (e)=>scrollToSection(e, 'projects'),
                    className: "text-[10px] sm:text-xs md:text-sm whitespace-nowrap hover:text-violet-400 transition-colors",
                    children: "Projects"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-white/20",
                    children: "|"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "#opensource",
                    onClick: (e)=>scrollToSection(e, 'opensource'),
                    className: "text-[10px] sm:text-xs md:text-sm whitespace-nowrap hover:text-fuchsia-400 transition-colors",
                    children: "Open Source"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-white/20",
                    children: "|"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "#contact",
                    onClick: (e)=>scrollToSection(e, 'contact'),
                    className: "text-[10px] sm:text-xs md:text-sm whitespace-nowrap hover:text-amber-400 transition-colors",
                    children: "Contact"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/floating-nav.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/floating-nav.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/floating-nav.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = FloatingNav;
var _c;
__turbopack_context__.k.register(_c, "FloatingNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/github-projects.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GithubProjects",
    ()=>GithubProjects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.mjs [app-client] (ecmascript) <export default as ExternalLink>");
"use client";
;
;
const Github = (props)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/github-projects.tsx",
                lineNumber: 6,
                columnNumber: 192
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 18c-4.51 2-5-2-7-2"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/github-projects.tsx",
                lineNumber: 6,
                columnNumber: 452
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/github-projects.tsx",
        lineNumber: 6,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = Github;
const selectedProjects = [
    {
        id: "study-assistant",
        title: "AI Study Assistant",
        description: "A comprehensive AI-driven study companion designed to summarize notes, generate quizzes, and assist with complex topics.",
        url: "https://github.com/shreyaskaraiya321/Ai_study_assistant",
        tags: [
            "AI",
            "Python",
            "LLMs"
        ],
        color: {
            bg: "bg-fuchsia-500/10",
            text: "text-fuchsia-600",
            hover: "group-hover:text-fuchsia-600"
        },
        badge: {
            text: "Repository",
            classes: "bg-blue-500/10 text-blue-600 border-blue-500/20"
        }
    },
    {
        id: "logistics",
        title: "AI Logistics Route Planner",
        description: "Built an AI-powered logistics routing engine using Python, MongoDB Atlas, and Supabase. Deployed on Vercel with Google Cloud API integration to optimize delivery paths.",
        url: "https://github.com/shreyaskaraiya321/AI-Powered-Logistics-Route-Planner",
        tags: [
            "Python",
            "MongoDB",
            "Supabase",
            "Vercel",
            "Google Cloud API"
        ],
        color: {
            bg: "bg-amber-500/10",
            text: "text-amber-600",
            hover: "group-hover:text-amber-600"
        },
        badge: {
            text: "Live Demo",
            classes: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
        }
    }
];
function GithubProjects() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
        children: selectedProjects.map((repo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "group bg-white rounded-2xl p-6 border border-black/5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col h-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-start mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `h-10 w-10 rounded-full ${repo.color.bg} flex items-center justify-center ${repo.color.text}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Github, {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/github-projects.tsx",
                                    lineNumber: 37,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/github-projects.tsx",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-3 text-black/40",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: repo.url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "hover:text-black transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Github, {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/github-projects.tsx",
                                            lineNumber: 41,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/github-projects.tsx",
                                        lineNumber: 40,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: repo.url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "hover:text-black transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/github-projects.tsx",
                                            lineNumber: 44,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/github-projects.tsx",
                                        lineNumber: 43,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/github-projects.tsx",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/github-projects.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 mb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: `font-bold text-[#101010] text-lg ${repo.color.hover} transition-colors`,
                                children: repo.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/github-projects.tsx",
                                lineNumber: 50,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${repo.badge.classes}`,
                                children: repo.badge.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/github-projects.tsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/github-projects.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[#101010]/70 text-sm leading-relaxed mb-6 flex-grow",
                        children: repo.description
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/github-projects.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2 mt-auto",
                        children: repo.tags.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-3 py-1 bg-[#f4f4f4] text-[#101010]/80 text-xs font-mono rounded-md",
                                children: tag
                            }, tag, false, {
                                fileName: "[project]/src/components/ui/github-projects.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/github-projects.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this)
                ]
            }, repo.id, true, {
                fileName: "[project]/src/components/ui/github-projects.tsx",
                lineNumber: 34,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/github-projects.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c1 = GithubProjects;
var _c, _c1;
__turbopack_context__.k.register(_c, "Github");
__turbopack_context__.k.register(_c1, "GithubProjects");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/glyph-ring.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GlyphRing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const CURSOR_FOLLOW = 8.5;
const GLYPH_ART = [
    [
        "....",
        "....",
        ".##.",
        "#..#",
        ".##.",
        "...."
    ],
    [
        "....",
        ".#..",
        "###.",
        ".#..",
        "....",
        "...."
    ],
    [
        "....",
        "#..#",
        ".##.",
        ".##.",
        "#..#",
        "...."
    ],
    [
        "....",
        "####",
        "....",
        "####",
        "....",
        "...."
    ],
    [
        ".##.",
        "#..#",
        "#..#",
        "#..#",
        "#..#",
        ".##."
    ],
    [
        "....",
        "#.#.",
        ".##.",
        ".##.",
        "#.#.",
        "...."
    ],
    [
        "....",
        "..##",
        ".##.",
        "##..",
        "....",
        "...."
    ],
    [
        "....",
        "##..",
        ".##.",
        "..##",
        "....",
        "...."
    ],
    [
        ".#.#",
        "####",
        ".#.#",
        "####",
        ".#.#",
        "...."
    ],
    [
        "....",
        ".##.",
        "#..#",
        "####",
        "#..#",
        "...."
    ],
    [
        "###.",
        "#..#",
        "###.",
        "#..#",
        "###.",
        "...."
    ],
    [
        "..#.",
        ".##.",
        "###.",
        ".##.",
        "..#.",
        "...."
    ]
];
const GLYPHS = GLYPH_ART.map(_c = (rows)=>rows.reduce((bits, row, y)=>bits + Array.from(row).reduce((acc, ch, x)=>acc + (ch === "#" ? Math.pow(2, x + 4 * y) : 0), 0), 0));
_c1 = GLYPHS;
const DEFAULTS = {
    ink: "#FFFFFF",
    lit: "#FFB800",
    rings: 18,
    charSize: 3,
    gap: 6,
    spin: 8,
    beam: 11,
    band: 20,
    churn: 20,
    scale: 200
};
function clamp(v, lo, hi, fallback) {
    const n = typeof v === "number" && isFinite(v) ? v : fallback;
    return Math.max(lo, Math.min(hi, n));
}
function settingsFor(cfg) {
    const scale = clamp(cfg.scale, 20, 200, DEFAULTS.scale) / 100;
    return {
        rings: clamp(cfg.rings, 1, 20, DEFAULTS.rings),
        charH: scale * clamp(cfg.charSize, 1, 20, DEFAULTS.charSize) * 0.008,
        gapH: scale * clamp(cfg.gap, 0, 20, DEFAULTS.gap) * 0.006,
        spin: clamp(cfg.spin, 0, 20, DEFAULTS.spin) * 0.018,
        beam: clamp(cfg.beam, 0, 20, DEFAULTS.beam) * 0.025,
        band: clamp(cfg.band, 0, 20, DEFAULTS.band) * 0.16,
        churn: clamp(cfg.churn, 0, 20, DEFAULTS.churn) * 0.55
    };
}
const QUAD_VERTEX = `
    varying vec2 vUv;
    void main() {
        vUv = uv;

        gl_Position = vec4(position.xy, 0.0, 1.0);
    }
`;
const RING_FRAGMENT = `
    precision highp float;

    #define GLYPH_COUNT ${GLYPHS.length}
    #define TAU 6.28318530718

    uniform vec2 uResolution;
    uniform vec2 uCentre;
    uniform float uUnit;
    uniform vec2 uPointer;
    uniform float uHold;
    uniform float uTime;
    uniform float uChurnTime;
    uniform vec3 uInk;
    uniform vec3 uLit;
    uniform float uRings;
    uniform float uCharH;
    uniform float uGapH;
    uniform float uBeam;
    uniform float uBand;
    uniform float uGlyphs[GLYPH_COUNT];

    varying vec2 vUv;

    float hash1(float n) {
        return fract(sin(n * 127.1 + 0.371) * 43758.5453123);
    }

    float hash2(vec2 v) {
        return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float glyphAt(int idx, vec2 g) {
        float bits = 0.0;

        for (int i = 0; i < GLYPH_COUNT; i++) {
            if (i == idx) bits = uGlyphs[i];
        }
        float x = min(floor(g.x * 4.0), 3.0);
        float y = min(floor((1.0 - g.y) * 6.0), 5.0);
        return mod(floor(bits / exp2(x + 4.0 * y)), 2.0);
    }

    void main() {
        vec2 centre = uCentre;
        vec2 c = vUv * uResolution - centre;
        float radius = length(c);

        float unit = uUnit;

        float pitch = unit * (uCharH + uGapH);

        float fill = uCharH / (uCharH + uGapH);

        float ring = floor(radius / pitch);

        if (ring < 1.0 || ring > uRings) discard;

        float slots = max(6.0, floor(TAU * (ring + 0.5)));

        float seed = hash1(ring);

        float heading = mod(ring, 2.0) < 0.5 ? 1.0 : -1.0;
        float turn = uTime * (0.5 + seed * 1.1) * heading + seed;

        float around = fract(atan(c.y, c.x) / TAU + 0.5 + turn);
        float slot = floor(around * slots);

        float lo = (1.0 - fill) * 0.5;
        vec2 g = (vec2(fract(around * slots), fract(radius / pitch)) - lo) / fill;
        if (g.x < 0.0 || g.x > 1.0 || g.y < 0.0 || g.y > 1.0) discard;

        float churn = floor(uChurnTime + seed * 17.0);
        float pick = hash2(vec2(ring, slot) + churn * 5.13);
        int idx = int(min(floor(pick * float(GLYPH_COUNT)), float(GLYPH_COUNT - 1)));
        if (glyphAt(idx, g) < 0.5) discard;

        vec2 pc = uPointer - centre;

        float toBeam = abs(fract((atan(c.y, c.x) - atan(pc.y, pc.x)) / TAU + 0.5) - 0.5);

        float beam = uBeam > 0.0 ? 1.0 - smoothstep(0.0, uBeam, toBeam) : 0.0;
        float onRing = uBand > 0.0
            ? 1.0 - smoothstep(0.0, uBand, abs(radius - length(pc)) / pitch)
            : 0.0;
        float near = clamp(max(beam, onRing), 0.0, 1.0) * uHold;

        vec3 col = mix(uInk, uLit, near);
        float a = 0.4 + 0.6 * near;

        gl_FragColor = vec4(col * a, a);
    }
`;
class RingScene {
    container;
    cfg;
    renderer;
    scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
    camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Camera"]();
    geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](2, 2);
    material;
    mesh;
    target = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](-1e4, -1e4);
    eased = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](-1e4, -1e4);
    hold = 0;
    wantHold = 0;
    time = 0;
    churnTime = 0;
    width = 1;
    height = 1;
    frameId = 0;
    lastT = 0;
    disposed = false;
    constructor(container, cfg){
        this.container = container;
        this.cfg = cfg;
        const S = settingsFor(cfg);
        this.renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
            antialias: false,
            alpha: true
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
        this.renderer.setClearColor(0x000000, 0);
        const el = this.renderer.domElement;
        el.style.position = "absolute";
        el.style.inset = "0";
        el.style.width = "100%";
        el.style.height = "100%";
        el.style.touchAction = "none";
        container.appendChild(el);
        this.material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
            vertexShader: QUAD_VERTEX,
            fragmentShader: RING_FRAGMENT,
            uniforms: {
                uResolution: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](1, 1)
                },
                uCentre: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.5, 0.5)
                },
                uUnit: {
                    value: 0.5
                },
                uPointer: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](-1e4, -1e4)
                },
                uHold: {
                    value: 0
                },
                uTime: {
                    value: 0
                },
                uChurnTime: {
                    value: 0
                },
                uInk: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](cfg.ink)
                },
                uLit: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](cfg.lit)
                },
                uRings: {
                    value: S.rings
                },
                uCharH: {
                    value: S.charH
                },
                uGapH: {
                    value: S.gapH
                },
                uBeam: {
                    value: S.beam
                },
                uBand: {
                    value: S.band
                },
                uGlyphs: {
                    value: GLYPHS
                }
            },
            transparent: true,
            depthTest: false,
            depthWrite: false
        });
        this.mesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](this.geometry, this.material);
        this.mesh.frustumCulled = false;
        this.scene.add(this.mesh);
        el.addEventListener("pointermove", this.onPointerMove);
        el.addEventListener("pointerdown", this.onPointerMove);
        el.addEventListener("pointerleave", this.onPointerLeave);
        el.addEventListener("pointercancel", this.onPointerLeave);
    }
    onPointerMove = (e)=>{
        const rect = this.renderer.domElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const x = (e.clientX - rect.left) / rect.width * this.width;
        const y = (1 - (e.clientY - rect.top) / rect.height) * this.height;
        this.target.set(x, y);
        if (this.wantHold === 0) this.eased.copy(this.target);
        this.wantHold = 1;
    };
    onPointerLeave = ()=>{
        this.wantHold = 0;
    };
    start() {
        this.lastT = performance.now();
        const loop = ()=>{
            this.frameId = requestAnimationFrame(loop);
            this.step();
        };
        loop();
    }
    updateLayoutUniforms() {
        const u = this.material.uniforms;
        if (this.cfg.lockToViewport) {
            const dpr = this.renderer.getPixelRatio();
            const refH = Math.min(this.height, window.innerHeight * dpr);
            u.uCentre.value.set(this.width * 0.5, this.height - refH * 0.5);
            u.uUnit.value = Math.min(this.width, refH) * 0.5;
        } else {
            u.uCentre.value.set(this.width * 0.5, this.height * 0.5);
            u.uUnit.value = Math.min(this.width, this.height) * 0.5;
        }
    }
    setSize(width, height) {
        if (this.disposed || width <= 0 || height <= 0) return;
        this.renderer.setSize(width, height, false);
        const dpr = this.renderer.getPixelRatio();
        this.width = width * dpr;
        this.height = height * dpr;
        this.material.uniforms.uResolution.value.set(this.width, this.height);
        this.updateLayoutUniforms();
    }
    updateConfig(cfg) {
        if (this.disposed) return;
        this.cfg = cfg;
        const u = this.material.uniforms;
        u.uInk.value.set(cfg.ink || DEFAULTS.ink);
        u.uLit.value.set(cfg.lit || DEFAULTS.lit);
        this.updateLayoutUniforms();
    }
    step() {
        if (this.disposed) return;
        const now = performance.now();
        let dt = (now - this.lastT) / 1000;
        this.lastT = now;
        if (!isFinite(dt) || dt < 0) dt = 0;
        if (dt > 0.05) dt = 0.05;
        const S = settingsFor(this.cfg);
        this.time += dt * S.spin;
        this.churnTime += dt * S.churn;
        this.eased.lerp(this.target, 1 - Math.exp(-dt * CURSOR_FOLLOW));
        this.hold += (this.wantHold - this.hold) * (1 - Math.exp(-dt * 5));
        const u = this.material.uniforms;
        u.uTime.value = this.time;
        u.uChurnTime.value = this.churnTime;
        u.uPointer.value.copy(this.eased);
        u.uHold.value = this.hold;
        u.uRings.value = S.rings;
        u.uCharH.value = S.charH;
        u.uGapH.value = S.gapH;
        u.uBeam.value = S.beam;
        u.uBand.value = S.band;
        this.renderer.render(this.scene, this.camera);
    }
    dispose() {
        this.disposed = true;
        cancelAnimationFrame(this.frameId);
        const el = this.renderer.domElement;
        el.removeEventListener("pointermove", this.onPointerMove);
        el.removeEventListener("pointerdown", this.onPointerMove);
        el.removeEventListener("pointerleave", this.onPointerLeave);
        el.removeEventListener("pointercancel", this.onPointerLeave);
        this.geometry.dispose();
        this.material.dispose();
        this.renderer.dispose();
        if (el.parentNode === this.container) this.container.removeChild(el);
    }
}
function OriginkitBase_GlyphRing(props) {
    _s();
    const { ink = DEFAULTS.ink, lit = DEFAULTS.lit, rings = DEFAULTS.rings, charSize = DEFAULTS.charSize, gap = DEFAULTS.gap, spin = DEFAULTS.spin, beam = DEFAULTS.beam, band = DEFAULTS.band, churn = DEFAULTS.churn, scale = DEFAULTS.scale, lockToViewport = false, style } = props;
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sceneRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cfgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        ink,
        lit,
        rings,
        charSize,
        gap,
        spin,
        beam,
        band,
        churn,
        scale,
        lockToViewport
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OriginkitBase_GlyphRing.useEffect": ()=>{
            const container = containerRef.current;
            if (!container) return;
            let scene;
            try {
                scene = new RingScene(container, cfgRef.current);
            } catch  {
                return;
            }
            sceneRef.current = scene;
            const onResize = {
                "OriginkitBase_GlyphRing.useEffect.onResize": ()=>{
                    scene.setSize(container.clientWidth, container.clientHeight);
                }
            }["OriginkitBase_GlyphRing.useEffect.onResize"];
            onResize();
            scene.start();
            const ro = new ResizeObserver(onResize);
            ro.observe(container);
            window.addEventListener("resize", onResize);
            return ({
                "OriginkitBase_GlyphRing.useEffect": ()=>{
                    ro.disconnect();
                    window.removeEventListener("resize", onResize);
                    scene.dispose();
                    sceneRef.current = null;
                }
            })["OriginkitBase_GlyphRing.useEffect"];
        }
    }["OriginkitBase_GlyphRing.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OriginkitBase_GlyphRing.useEffect": ()=>{
            cfgRef.current = {
                ink,
                lit,
                rings,
                charSize,
                gap,
                spin,
                beam,
                band,
                churn,
                scale,
                lockToViewport
            };
            sceneRef.current?.updateConfig(cfgRef.current);
        }
    }["OriginkitBase_GlyphRing.useEffect"], [
        ink,
        lit,
        rings,
        charSize,
        gap,
        spin,
        beam,
        band,
        churn,
        scale,
        lockToViewport
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        role: "img",
        "aria-label": "Concentric rings of characters turning under a pointer-led beam",
        style: {
            position: "relative",
            width: "100%",
            height: "100%",
            minWidth: 120,
            minHeight: 120,
            overflow: "hidden",
            ...style
        }
    }, void 0, false, {
        fileName: "[project]/src/components/ui/glyph-ring.tsx",
        lineNumber: 469,
        columnNumber: 9
    }, this);
}
_s(OriginkitBase_GlyphRing, "vX2TvAKEoy7vqJ8NRKv1JnJrm98=");
_c2 = OriginkitBase_GlyphRing;
GlyphRing.displayName = "Glyph Ring";
const __originkitPresetProps = {
    "ink": "#FFFFFF",
    "lit": "#FFB800",
    "rings": 18,
    "charSize": 3,
    "gap": 6,
    "spin": 8,
    "beam": 11,
    "band": 20,
    "churn": 20,
    "scale": 200
};
function GlyphRing(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(OriginkitBase_GlyphRing, {
        ...__originkitPresetProps,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/glyph-ring.tsx",
        lineNumber: 502,
        columnNumber: 10
    }, this);
}
_c3 = GlyphRing;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "GLYPHS$GLYPH_ART.map");
__turbopack_context__.k.register(_c1, "GLYPHS");
__turbopack_context__.k.register(_c2, "OriginkitBase_GlyphRing");
__turbopack_context__.k.register(_c3, "GlyphRing");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/loader-tetris.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TetrisLoader",
    ()=>TetrisLoader,
    "default",
    ()=>__TURBOPACK__default__export__,
    "generateTetrisFrames",
    ()=>generateTetrisFrames
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const SHAPES = [
    {
        id: 1,
        rot: [
            [
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ],
                [
                    3,
                    1
                ]
            ],
            [
                [
                    2,
                    0
                ],
                [
                    2,
                    1
                ],
                [
                    2,
                    2
                ],
                [
                    2,
                    3
                ]
            ]
        ]
    },
    {
        id: 2,
        rot: [
            [
                [
                    0,
                    0
                ],
                [
                    1,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ]
            ]
        ]
    },
    {
        id: 3,
        rot: [
            [
                [
                    1,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ]
            ],
            [
                [
                    1,
                    0
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ],
                [
                    1,
                    2
                ]
            ],
            [
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ],
                [
                    1,
                    2
                ]
            ],
            [
                [
                    1,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    1,
                    2
                ]
            ]
        ]
    },
    {
        id: 4,
        rot: [
            [
                [
                    1,
                    0
                ],
                [
                    2,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ]
            ],
            [
                [
                    0,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    1,
                    2
                ]
            ]
        ]
    },
    {
        id: 5,
        rot: [
            [
                [
                    0,
                    0
                ],
                [
                    1,
                    0
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ]
            ],
            [
                [
                    1,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    0,
                    2
                ]
            ]
        ]
    },
    {
        id: 6,
        rot: [
            [
                [
                    0,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ]
            ],
            [
                [
                    1,
                    0
                ],
                [
                    2,
                    0
                ],
                [
                    1,
                    1
                ],
                [
                    1,
                    2
                ]
            ],
            [
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ],
                [
                    2,
                    2
                ]
            ],
            [
                [
                    1,
                    0
                ],
                [
                    1,
                    1
                ],
                [
                    0,
                    2
                ],
                [
                    1,
                    2
                ]
            ]
        ]
    },
    {
        id: 7,
        rot: [
            [
                [
                    2,
                    0
                ],
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ]
            ],
            [
                [
                    1,
                    0
                ],
                [
                    1,
                    1
                ],
                [
                    1,
                    2
                ],
                [
                    2,
                    2
                ]
            ],
            [
                [
                    0,
                    1
                ],
                [
                    1,
                    1
                ],
                [
                    2,
                    1
                ],
                [
                    0,
                    2
                ]
            ],
            [
                [
                    0,
                    0
                ],
                [
                    1,
                    0
                ],
                [
                    1,
                    1
                ],
                [
                    1,
                    2
                ]
            ]
        ]
    }
];
const PIECES = SHAPES.map(_c = ({ id, rot })=>({
        id,
        rot: rot.map((cells)=>{
            const left = Math.min(...cells.map((c)=>c[0]));
            const top = Math.min(...cells.map((c)=>c[1]));
            return cells.map(([x, y])=>[
                    x - left,
                    y - top
                ]);
        })
    }));
_c1 = PIECES;
function hits(board, cells, ox, oy, w, h) {
    for (const [cx, cy] of cells){
        const x = ox + cx;
        const y = oy + cy;
        if (x < 0 || x >= w || y >= h) return true;
        if (y >= 0 && board[y * w + x]) return true;
    }
    return false;
}
function fall(board, cells, ox, from, w, h) {
    let y = from;
    while(!hits(board, cells, ox, y + 1, w, h))y++;
    return y;
}
function stamp(board, cells, ox, oy, id, w) {
    const next = [
        ...board
    ];
    for (const [cx, cy] of cells){
        const y = oy + cy;
        if (y >= 0) next[y * w + ox + cx] = id;
    }
    return next;
}
function fullRows(board, w, h) {
    const rows = [];
    for(let r = 0; r < h; r++){
        let full = true;
        for(let c = 0; c < w; c++){
            if (!board[r * w + c]) {
                full = false;
                break;
            }
        }
        if (full) rows.push(r);
    }
    return rows;
}
function collapse(board, rows, w, h) {
    const kept = [];
    for(let r = 0; r < h; r++){
        if (rows.includes(r)) continue;
        kept.push(board.slice(r * w, r * w + w));
    }
    const next = new Array((h - kept.length) * w).fill(0);
    for (const row of kept)next.push(...row);
    return next;
}
function rate(board, lines, w, h) {
    const heights = [];
    let holes = 0;
    for(let c = 0; c < w; c++){
        let top = h;
        for(let r = 0; r < h; r++){
            if (board[r * w + c]) {
                top = r;
                break;
            }
        }
        heights.push(h - top);
        for(let r = top + 1; r < h; r++)if (!board[r * w + c]) holes++;
    }
    let stack = 0;
    let bumps = 0;
    for(let c = 0; c < w; c++){
        stack += heights[c];
        if (c) bumps += Math.abs(heights[c] - heights[c - 1]);
    }
    return -0.51 * stack + 0.76 * lines - 0.36 * holes - 0.18 * bumps;
}
function moves(board, piece, w, h) {
    const out = [];
    for(let r = 0; r < piece.rot.length; r++){
        const cells = piece.rot[r];
        const span = Math.max(...cells.map((c)=>c[0]));
        for(let x = 0; x + span < w; x++){
            const y = fall(board, cells, x, -4, w, h);
            const landed = stamp(board, cells, x, y, piece.id, w);
            const lines = fullRows(landed, w, h);
            out.push({
                rot: r,
                x,
                y,
                value: rate(collapse(landed, lines, w, h), lines.length, w, h)
            });
        }
    }
    return out.sort((a, b)=>b.value - a.value);
}
function bag() {
    const order = [
        0,
        1,
        2,
        3,
        4,
        5,
        6
    ];
    for(let i = order.length - 1; i > 0; i--){
        const j = Math.random() * (i + 1) | 0;
        [order[i], order[j]] = [
            order[j],
            order[i]
        ];
    }
    return order;
}
function generateTetrisFrames(w, h) {
    const cells = w * h;
    const frames = [];
    let board = new Array(cells).fill(0);
    let queue = [];
    let placed = 0;
    let alive = true;
    while(alive && placed < 60 && frames.length < 900){
        if (!queue.length) queue = bag();
        const piece = PIECES[queue.shift()];
        const spots = moves(board, piece, w, h);
        if (!spots.length) break;
        const slip = Math.max(0, placed - 10) * 0.06;
        const spot = spots[Math.random() < slip ? Math.min(spots.length - 1, 1 + (Math.random() * 2 | 0)) : 0];
        const shape = piece.rot[spot.rot];
        const tall = Math.max(...shape.map((c)=>c[1])) + 1;
        for(let y = -tall; y <= spot.y; y++){
            if (y + tall <= 0) continue;
            frames.push(stamp(board, shape, spot.x, y, piece.id, w));
        }
        board = stamp(board, shape, spot.x, spot.y, piece.id, w);
        if (shape.some(([, cy])=>spot.y + cy < 0)) alive = false;
        const rows = fullRows(board, w, h);
        if (rows.length) {
            const flash = [
                ...board
            ];
            for (const r of rows)for(let c = 0; c < w; c++)flash[r * w + c] = 8;
            frames.push(flash, [
                ...board
            ], flash);
            board = collapse(board, rows, w, h);
            frames.push([
                ...board
            ], [
                ...board
            ]);
        }
        placed++;
    }
    const flood = [
        ...board
    ];
    for(let r = h - 1; r >= 0; r--){
        for(let c = 0; c < w; c++)flood[r * w + c] = 9;
        frames.push([
            ...flood
        ]);
    }
    const empty = new Array(cells).fill(0);
    frames.push([
        ...flood
    ], empty, [
        ...flood
    ], empty, empty);
    return frames;
}
/* -------------------------------------------------------------------------- */ /*                                  component                                 */ /* -------------------------------------------------------------------------- */ const PALETTE = [
    "var(--tetris-1, oklch(0.797 0.134 211.5))",
    "var(--tetris-2, oklch(0.861 0.173 91.9))",
    "var(--tetris-3, oklch(0.709 0.159 293.5))",
    "var(--tetris-4, oklch(0.800 0.182 151.7))",
    "var(--tetris-5, oklch(0.711 0.166 22.2))",
    "var(--tetris-6, oklch(0.714 0.143 254.6))",
    "var(--tetris-7, oklch(0.758 0.159 55.9))"
];
const size = (value)=>typeof value === "number" ? `${value}px` : value;
function useReducedMotion() {
    _s();
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useReducedMotion.useEffect": ()=>{
            const query = window.matchMedia("(prefers-reduced-motion: reduce)");
            const read = {
                "useReducedMotion.useEffect.read": ()=>setReduced(query.matches)
            }["useReducedMotion.useEffect.read"];
            read();
            query.addEventListener("change", read);
            return ({
                "useReducedMotion.useEffect": ()=>query.removeEventListener("change", read)
            })["useReducedMotion.useEffect"];
        }
    }["useReducedMotion.useEffect"], []);
    return reduced;
}
_s(useReducedMotion, "PAG4zvF6+IsK2eHB7xTPE8NJ12w=");
function TetrisLoader({ columns = 8, rows = 16, cellSize = 6, gap = 2, speed = 40, playing = true, loop = true, onComplete, label = "Loading", colors = PALETTE, flashColor = "var(--tetris-flash, var(--foreground, currentColor))", deadColor = "var(--tetris-dead, color-mix(in oklab, var(--foreground, currentColor) 45%, transparent))", dotClassName, className, style, ...props }) {
    _s1();
    const width = Math.max(4, Math.round(columns));
    const height = Math.max(6, Math.round(rows));
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const frame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const reduced = useReducedMotion();
    const [round, setRound] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const game = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TetrisLoader.useMemo[game]": ()=>{
            void round;
            return generateTetrisFrames(width, height);
        }
    }["TetrisLoader.useMemo[game]"], [
        width,
        height,
        round
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TetrisLoader.useEffect": ()=>{
            frame.current = 0;
        }
    }["TetrisLoader.useEffect"], [
        game
    ]);
    const completeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onComplete);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TetrisLoader.useEffect": ()=>{
            completeRef.current = onComplete;
        }
    }["TetrisLoader.useEffect"], [
        onComplete
    ]);
    const paint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TetrisLoader.useCallback[paint]": (dots, index)=>{
            const board = game?.[index];
            if (!board) return;
            dots.forEach({
                "TetrisLoader.useCallback[paint]": (dot, i)=>{
                    const value = board[i] ?? 0;
                    dot.style.backgroundColor = value ? `var(--tetris-cell-${value})` : "";
                }
            }["TetrisLoader.useCallback[paint]"]);
        }
    }["TetrisLoader.useCallback[paint]"], [
        game
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TetrisLoader.useEffect": ()=>{
            if (!game) return;
            const grid = gridRef.current;
            if (!grid) return;
            const dots = Array.from(grid.children);
            if (frame.current >= game.length) frame.current = 0;
            if (reduced) {
                paint(dots, Math.floor(game.length * 0.55));
                return;
            }
            paint(dots, frame.current);
            if (!playing) return;
            let request = 0;
            let last = performance.now();
            let owed = 0;
            const tick = {
                "TetrisLoader.useEffect.tick": (now)=>{
                    owed += now - last;
                    last = now;
                    if (owed > speed * 4) owed = speed;
                    let ended = false;
                    while(owed >= speed){
                        owed -= speed;
                        frame.current++;
                        if (frame.current >= game.length) {
                            ended = true;
                            break;
                        }
                    }
                    paint(dots, Math.min(frame.current, game.length - 1));
                    if (!ended) {
                        request = requestAnimationFrame(tick);
                        return;
                    }
                    completeRef.current?.();
                    if (loop) setRound({
                        "TetrisLoader.useEffect.tick": (r)=>r + 1
                    }["TetrisLoader.useEffect.tick"]);
                    else frame.current = game.length - 1;
                }
            }["TetrisLoader.useEffect.tick"];
            request = requestAnimationFrame(tick);
            return ({
                "TetrisLoader.useEffect": ()=>cancelAnimationFrame(request)
            })["TetrisLoader.useEffect"];
        }
    }["TetrisLoader.useEffect"], [
        game,
        playing,
        speed,
        loop,
        paint,
        reduced
    ]);
    const vars = {
        "--tetris-cell": size(cellSize),
        "--tetris-gap": size(gap),
        "--tetris-cell-8": flashColor,
        "--tetris-cell-9": deadColor
    };
    for(let i = 0; i < 7; i++)vars[`--tetris-cell-${i + 1}`] = colors[i] ?? PALETTE[i];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: gridRef,
        role: "status",
        "aria-label": label,
        "aria-busy": playing && !reduced,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("grid w-fit", className),
        style: {
            gridTemplateColumns: `repeat(${width}, var(--tetris-cell))`,
            gap: "var(--tetris-gap)",
            ...vars,
            ...style
        },
        ...props,
        children: Array.from({
            length: width * height
        }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: "var(--tetris-cell)",
                    borderRadius: "calc(var(--tetris-cell) / 3)"
                },
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-foreground/10", dotClassName)
            }, i, false, {
                fileName: "[project]/src/components/ui/loader-tetris.tsx",
                lineNumber: 355,
                columnNumber: 17
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/loader-tetris.tsx",
        lineNumber: 338,
        columnNumber: 9
    }, this);
}
_s1(TetrisLoader, "n7KcJ5Uc9dd1mHl6DFzv2cMhP8Y=", false, function() {
    return [
        useReducedMotion
    ];
});
_c2 = TetrisLoader;
const __TURBOPACK__default__export__ = TetrisLoader;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PIECES$SHAPES.map");
__turbopack_context__.k.register(_c1, "PIECES");
__turbopack_context__.k.register(_c2, "TetrisLoader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/open-source.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OpenSource",
    ()=>OpenSource
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const GithubIcon = (props)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.3 6-1.5 6-6.76a5.2 5.2 0 0 0-1.4-3.6 4.2 4.2 0 0 0-.1-3.5s-1.1-.3-3.5 1.3a11.6 11.6 0 0 0-6 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3 6.4 6 6.76a4.8 4.8 0 0 0-1 3.24v4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/open-source.tsx",
            lineNumber: 24,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/open-source.tsx",
        lineNumber: 11,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = GithubIcon;
const LEVEL_CLASSES = {
    0: "bg-[#EBEAE4]",
    1: "bg-[#bdebe0]",
    2: "bg-[#73d4bd]",
    3: "bg-[#31b497]",
    4: "bg-[#156654]"
};
const MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
];
function formatContributionDate(isoDate) {
    const date = new Date(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return isoDate;
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC"
    });
}
function formatSyncTime(isoString, justSynced) {
    if (justSynced) return "Synced just now";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Synced";
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `Updated ${hh}:${mm}`;
}
function formatRelativePush(isoString) {
    if (!isoString) return "";
    const pushedMs = Date.parse(isoString);
    if (Number.isNaN(pushedMs)) return "";
    const diffSec = Math.max(0, Math.floor((Date.now() - pushedMs) / 1000));
    if (diffSec < 60) return "just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 30) return `${diffDay}d ago`;
    const diffMo = Math.floor(diffDay / 30);
    if (diffMo < 12) return `${diffMo}mo ago`;
    return `${Math.floor(diffMo / 12)}y ago`;
}
function buildHeatmapColumns(days) {
    if (days.length === 0) {
        return {
            weeks: [],
            monthLabels: []
        };
    }
    const weeks = [];
    const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    let currentWeek = Array.from({
        length: firstDayOfWeek
    }, ()=>null);
    for (const day of days){
        currentWeek.push(day);
        if (currentWeek.length === 7) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
    }
    if (currentWeek.length > 0) {
        while(currentWeek.length < 7){
            currentWeek.push(null);
        }
        weeks.push(currentWeek);
    }
    const monthLabels = [];
    let lastMonth = -1;
    weeks.forEach((week, colIndex)=>{
        const firstValid = week.find((cell)=>cell !== null);
        if (!firstValid) return;
        const month = new Date(`${firstValid.date}T00:00:00Z`).getUTCMonth();
        if (month !== lastMonth) {
            // Avoid crowding two labels in adjacent columns at the very start
            const prev = monthLabels[monthLabels.length - 1];
            if (!prev || colIndex - prev.colIndex >= 2) {
                monthLabels.push({
                    colIndex,
                    label: MONTH_NAMES[month] ?? ""
                });
            }
            lastMonth = month;
        }
    });
    return {
        weeks,
        monthLabels
    };
}
function OpenSource() {
    _s();
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [syncing, setSyncing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [justSynced, setJustSynced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeDay, setActiveDay] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const heatmapScrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleSync = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OpenSource.useCallback[handleSync]": async ()=>{
            setSyncing(true);
            try {
                const res = await fetch("/api/github?fresh=1", {
                    cache: "no-store"
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                setData(json);
                if (!json.error) {
                    setJustSynced(true);
                }
            } catch  {
                setData({
                    "OpenSource.useCallback[handleSync]": (prev)=>prev ?? {
                            username: "shreyaskaraiya321",
                            totalContributions: 0,
                            currentStreak: 0,
                            activeDays: 0,
                            publicRepos: 0,
                            contributions: [],
                            recentRepos: [],
                            syncedAt: new Date().toISOString(),
                            error: true
                        }
                }["OpenSource.useCallback[handleSync]"]);
            } finally{
                setLoading(false);
                setSyncing(false);
            }
        }
    }["OpenSource.useCallback[handleSync]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenSource.useEffect": ()=>{
            let cancelled = false;
            async function loadInitial() {
                try {
                    const res = await fetch("/api/github");
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    const json = await res.json();
                    if (!cancelled) {
                        setData(json);
                    }
                } catch  {
                    if (!cancelled) {
                        setData({
                            username: "shreyaskaraiya321",
                            totalContributions: 0,
                            currentStreak: 0,
                            activeDays: 0,
                            publicRepos: 0,
                            contributions: [],
                            recentRepos: [],
                            syncedAt: new Date().toISOString(),
                            error: true
                        });
                    }
                } finally{
                    if (!cancelled) {
                        setLoading(false);
                    }
                }
            }
            void loadInitial();
            return ({
                "OpenSource.useEffect": ()=>{
                    cancelled = true;
                }
            })["OpenSource.useEffect"];
        }
    }["OpenSource.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenSource.useEffect": ()=>{
            if (!justSynced) return;
            const timer = window.setTimeout({
                "OpenSource.useEffect.timer": ()=>setJustSynced(false)
            }["OpenSource.useEffect.timer"], 15_000);
            return ({
                "OpenSource.useEffect": ()=>window.clearTimeout(timer)
            })["OpenSource.useEffect"];
        }
    }["OpenSource.useEffect"], [
        justSynced
    ]);
    const { weeks, monthLabels } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OpenSource.useMemo": ()=>buildHeatmapColumns(data?.contributions ?? [])
    }["OpenSource.useMemo"], [
        data?.contributions
    ]);
    // Auto-scroll heatmap to the most recent weeks on narrow screens
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OpenSource.useEffect": ()=>{
            if (weeks.length === 0) return;
            const el = heatmapScrollRef.current;
            if (el && el.scrollWidth > el.clientWidth) {
                el.scrollLeft = el.scrollWidth;
            }
        }
    }["OpenSource.useEffect"], [
        weeks.length
    ]);
    const monthLabelMap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OpenSource.useMemo[monthLabelMap]": ()=>{
            const map = new Map();
            for (const entry of monthLabels){
                map.set(entry.colIndex, entry.label);
            }
            return map;
        }
    }["OpenSource.useMemo[monthLabelMap]"], [
        monthLabels
    ]);
    const syncLabel = data?.syncedAt ? formatSyncTime(data.syncedAt, justSynced) : loading ? "Syncing..." : "";
    const statTiles = [
        {
            label: "Contributions (1Y)",
            value: data ? data.totalContributions.toLocaleString() : "—"
        },
        {
            label: "Active Days",
            value: data ? data.activeDays.toLocaleString() : "—"
        },
        {
            label: "Current Streak",
            value: data ? `${data.currentStreak} ${data.currentStreak === 1 ? "day" : "days"}` : "—"
        },
        {
            label: "Public Repos",
            value: data ? data.publicRepos.toLocaleString() : "—"
        }
    ];
    const activeTooltipText = activeDay ? `${activeDay.count} ${activeDay.count === 1 ? "contribution" : "contributions"} · ${formatContributionDate(activeDay.date)}` : "Hover or tap any square for daily details";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "opensource",
        className: "w-full max-w-6xl mx-auto px-4 py-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-3xl md:text-4xl font-bold tracking-tight text-[#101010]",
                        children: [
                            "Open ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#31b497]",
                                children: "Source"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 278,
                                columnNumber: 16
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/open-source.tsx",
                        lineNumber: 277,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://github.com/shreyaskaraiya321",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "group flex items-center gap-2 text-sm font-medium text-[#101010]/60 hover:text-[#101010] transition-colors mb-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 286,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "View GitHub Profile"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 287,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "group-hover:translate-x-1 transition-transform",
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 288,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/open-source.tsx",
                        lineNumber: 280,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/open-source.tsx",
                lineNumber: 276,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-[28px] bg-white border-2 border-[#121212] shadow-[6px_6px_0_0_#121212] p-5 md:p-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                        className: "w-5 h-5 text-[#121212]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 297,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-sm font-bold text-[#121212]",
                                        children: "@shreyaskaraiya321"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 298,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1.5 rounded-full bg-[#31b497]/15 border border-[#31b497]/40 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#156654]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "relative flex h-2 w-2",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-[#31b497] opacity-75"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 303,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "relative inline-flex rounded-full h-2 w-2 bg-[#31b497]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 304,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 302,
                                                columnNumber: 15
                                            }, this),
                                            "LIVE SYNC"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 301,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 296,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    syncLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-[11px] text-[#121212]/55",
                                        children: syncLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 312,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>void handleSync(),
                                        disabled: syncing,
                                        className: "inline-flex items-center gap-1.5 border-2 border-[#121212] bg-white rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold text-[#121212] hover:bg-[#121212] hover:text-white transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                className: `w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 322,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: syncing ? "Syncing" : "Sync"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 326,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 316,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 310,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/open-source.tsx",
                        lineNumber: 295,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5",
                        children: statTiles.map((tile)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#F5F4EE] border border-[#121212]/20 rounded-[16px] px-4 py-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-[10px] font-semibold uppercase tracking-wider text-[#121212]/55",
                                        children: tile.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 338,
                                        columnNumber: 15
                                    }, this),
                                    loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-7 w-16 mt-1 rounded-md bg-[#EBEAE4] animate-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 342,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-xl md:text-2xl font-bold text-[#121212] mt-0.5 tracking-tight",
                                        children: tile.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 344,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, tile.label, true, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 334,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/open-source.tsx",
                        lineNumber: 332,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6",
                        children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-x-auto pb-2",
                            "aria-label": "Loading contribution graph",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "inline-flex gap-[3px] min-w-max",
                                children: Array.from({
                                    length: 53
                                }).map((_, colIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-[3px]",
                                        children: Array.from({
                                            length: 7
                                        }).map((__, rowIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-[12px] h-[12px] rounded-[3px] bg-[#EBEAE4] animate-pulse"
                                            }, rowIdx, false, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 360,
                                                columnNumber: 23
                                            }, this))
                                    }, colIdx, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 358,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 356,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/open-source.tsx",
                            lineNumber: 355,
                            columnNumber: 13
                        }, this) : weeks.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-[16px] bg-[#F5F4EE] border border-[#121212]/20 px-4 py-6 text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-xs text-[#121212]/70",
                                children: [
                                    "GitHub contribution data is temporarily unavailable. Click",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-[#121212]",
                                        children: "Sync"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 373,
                                        columnNumber: 17
                                    }, this),
                                    " to retry."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 371,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/open-source.tsx",
                            lineNumber: 370,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: heatmapScrollRef,
                                    className: "overflow-x-auto pb-2",
                                    onMouseLeave: ()=>setActiveDay(null),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "inline-flex flex-col gap-1.5 min-w-max",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-end pl-8 gap-[3px]",
                                                children: weeks.map((_, colIndex)=>{
                                                    const label = monthLabelMap.get(colIndex);
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-[12px] text-[10px] font-mono font-medium text-[#121212]/50 leading-none overflow-visible whitespace-nowrap",
                                                        children: label ?? ""
                                                    }, colIndex, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 389,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 385,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col justify-between py-[2px] w-6 text-[9px] font-mono text-[#121212]/45 leading-none shrink-0",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 405,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center",
                                                                children: "Mon"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 406,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 407,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center",
                                                                children: "Wed"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 408,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 409,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center",
                                                                children: "Fri"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 410,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-[12px] flex items-center"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 411,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-[3px]",
                                                        children: weeks.map((week, colIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-col gap-[3px]",
                                                                children: week.map((day, rowIndex)=>{
                                                                    if (!day) {
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-[12px] h-[12px]",
                                                                            "aria-hidden": "true"
                                                                        }, `empty-${colIndex}-${rowIndex}`, false, {
                                                                            fileName: "[project]/src/components/ui/open-source.tsx",
                                                                            lineNumber: 420,
                                                                            columnNumber: 33
                                                                        }, this);
                                                                    }
                                                                    const isActive = activeDay?.date === day.date;
                                                                    const label = `${day.count} ${day.count === 1 ? "contribution" : "contributions"} · ${formatContributionDate(day.date)}`;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        title: label,
                                                                        "aria-label": label,
                                                                        onMouseEnter: ()=>setActiveDay(day),
                                                                        onFocus: ()=>setActiveDay(day),
                                                                        onClick: ()=>setActiveDay(day),
                                                                        className: `w-[12px] h-[12px] rounded-[3px] transition-transform cursor-pointer focus:outline-none ${LEVEL_CLASSES[day.level]} ${isActive ? "ring-2 ring-[#121212] scale-110 z-10" : "hover:ring-1 hover:ring-[#121212]/60"}`
                                                                    }, day.date, false, {
                                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                                        lineNumber: 432,
                                                                        columnNumber: 31
                                                                    }, this);
                                                                })
                                                            }, colIndex, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 416,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 414,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 400,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 383,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/open-source.tsx",
                                    lineNumber: 378,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `inline-flex items-center px-3 py-1 rounded-full font-mono text-[11px] transition-colors w-fit ${activeDay ? "bg-[#121212] text-white font-semibold" : "bg-[#F5F4EE] text-[#121212]/60 border border-[#121212]/15"}`,
                                            children: activeTooltipText
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/open-source.tsx",
                                            lineNumber: 459,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1.5 font-mono text-[10px] text-[#121212]/55 self-end sm:self-auto",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Less"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/open-source.tsx",
                                                    lineNumber: 470,
                                                    columnNumber: 19
                                                }, this),
                                                [
                                                    0,
                                                    1,
                                                    2,
                                                    3,
                                                    4
                                                ].map((lvl)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `w-[11px] h-[11px] rounded-[3px] border border-[#121212]/10 ${LEVEL_CLASSES[lvl]}`,
                                                        "aria-hidden": "true"
                                                    }, lvl, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 472,
                                                        columnNumber: 21
                                                    }, this)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "More"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/open-source.tsx",
                                                    lineNumber: 478,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/open-source.tsx",
                                            lineNumber: 469,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/open-source.tsx",
                                    lineNumber: 458,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/open-source.tsx",
                            lineNumber: 377,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/open-source.tsx",
                        lineNumber: 353,
                        columnNumber: 9
                    }, this),
                    (loading || data?.recentRepos && data.recentRepos.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-[#121212]/15 pt-5 mt-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55 mb-3",
                                children: "Recently Pushed Repos"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 488,
                                columnNumber: 13
                            }, this),
                            loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-3",
                                children: Array.from({
                                    length: 3
                                }).map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-24 rounded-[16px] bg-[#F5F4EE] border border-[#121212]/15 animate-pulse"
                                    }, idx, false, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 495,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 493,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-3",
                                children: data?.recentRepos.map((repo)=>{
                                    const pushedRel = formatRelativePush(repo.pushed_at);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: repo.html_url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "group bg-[#F5F4EE] border border-[#121212]/20 hover:border-[#121212] hover:bg-white rounded-[16px] p-4 transition-all flex flex-col justify-between gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start justify-between gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-mono text-xs font-bold text-[#121212] group-hover:text-[#156654] transition-colors truncate",
                                                                children: repo.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 515,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                className: "w-3.5 h-3.5 text-[#121212]/45 group-hover:text-[#121212] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 518,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 514,
                                                        columnNumber: 25
                                                    }, this),
                                                    repo.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-[#121212]/65 line-clamp-2 leading-relaxed",
                                                        children: repo.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 521,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 513,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-center justify-between gap-2 pt-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            repo.language && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "rounded-full bg-white border border-[#121212]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#121212]/80",
                                                                children: repo.language
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 530,
                                                                columnNumber: 29
                                                            }, this),
                                                            repo.stargazers_count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-0.5 font-mono text-[10px] text-[#121212]/60",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                        className: "w-3 h-3",
                                                                        "aria-hidden": "true"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                                        lineNumber: 536,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    repo.stargazers_count
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                                lineNumber: 535,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 528,
                                                        columnNumber: 25
                                                    }, this),
                                                    pushedRel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-[10px] text-[#121212]/50",
                                                        children: pushedRel
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                                        lineNumber: 542,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/open-source.tsx",
                                                lineNumber: 527,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, repo.html_url, true, {
                                        fileName: "[project]/src/components/ui/open-source.tsx",
                                        lineNumber: 506,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/open-source.tsx",
                                lineNumber: 502,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/open-source.tsx",
                        lineNumber: 487,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/open-source.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/open-source.tsx",
        lineNumber: 274,
        columnNumber: 5
    }, this);
}
_s(OpenSource, "TaCLWYGh+F12918p13Br9MSQ3co=");
_c1 = OpenSource;
var _c, _c1;
__turbopack_context__.k.register(_c, "GithubIcon");
__turbopack_context__.k.register(_c1, "OpenSource");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/pixel-scroll-transition.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PixelScrollTransition",
    ()=>PixelScrollTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function makeRng(seed) {
    let a = seed >>> 0;
    return function next() {
        a = a + 0x6d2b79f5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
const clamp01 = (v)=>v < 0 ? 0 : v > 1 ? 1 : v;
function PixelScrollTransition({ from, to, pixelSize = 28, fromColor = "#101010", toColor = "#e4e4e4", accentColors = [
    "#e0562d",
    "#31b497",
    "#f2b70d"
], accentChance = 0.18, accentHold = 0.12, jitter = 0.55, direction = "up", scrollLength = 1, seed = 20260820, className = "", onProgress = undefined }) {
    _s();
    const zoneRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        cols: 0,
        rows: 0,
        w: 0,
        h: 0,
        thr: null,
        accent: null
    });
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PixelScrollTransition.useEffect": ()=>{
            const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
            const apply = {
                "PixelScrollTransition.useEffect.apply": ()=>setReduced(mq.matches)
            }["PixelScrollTransition.useEffect.apply"];
            apply();
            mq.addEventListener("change", apply);
            return ({
                "PixelScrollTransition.useEffect": ()=>mq.removeEventListener("change", apply)
            })["PixelScrollTransition.useEffect"];
        }
    }["PixelScrollTransition.useEffect"], []);
    const buildGrid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PixelScrollTransition.useCallback[buildGrid]": (w, h)=>{
            const cols = Math.max(1, Math.ceil(w / pixelSize));
            const rows = Math.max(1, Math.ceil(h / pixelSize));
            const count = cols * rows;
            const thr = new Float32Array(count);
            const accent = new Int8Array(count).fill(-1);
            const rng = makeRng(seed);
            const denomC = Math.max(1, cols - 1);
            const denomR = Math.max(1, rows - 1);
            const chance = reduced ? 0 : accentChance;
            const hold = reduced ? 0 : accentHold;
            for(let r = 0; r < rows; r++){
                for(let c = 0; c < cols; c++){
                    const i = r * cols + c;
                    let f;
                    if (direction === "down") f = r / denomR;
                    else if (direction === "left") f = (cols - 1 - c) / denomC;
                    else if (direction === "right") f = c / denomC;
                    else f = (rows - 1 - r) / denomR;
                    const noise = rng();
                    thr[i] = (f * (1 - jitter) + noise * jitter) * (1 - hold);
                    if (rng() < chance && accentColors.length > 0) {
                        accent[i] = Math.floor(rng() * accentColors.length) % accentColors.length;
                    }
                }
            }
            gridRef.current = {
                cols,
                rows,
                w,
                h,
                thr,
                accent
            };
        }
    }["PixelScrollTransition.useCallback[buildGrid]"], [
        pixelSize,
        seed,
        jitter,
        direction,
        accentChance,
        accentHold,
        accentColors,
        reduced
    ]);
    const draw = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PixelScrollTransition.useCallback[draw]": ()=>{
            const canvas = canvasRef.current;
            const grid = gridRef.current;
            if (!canvas || !grid.thr || !grid.accent) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const { cols, rows, w, h, thr, accent } = grid;
            const p = progressRef.current;
            const hold = reduced ? 0 : accentHold;
            const bleed = 0.6;
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = toColor;
            for(let r = 0; r < rows; r++){
                const y = r * pixelSize;
                for(let c = 0; c < cols; c++){
                    const i = r * cols + c;
                    const t = thr[i];
                    if (p < t) continue;
                    if (accent[i] >= 0 && p < t + hold) continue;
                    ctx.fillRect(c * pixelSize, y, pixelSize + bleed, pixelSize + bleed);
                }
            }
            if (hold > 0) {
                for(let k = 0; k < accentColors.length; k++){
                    ctx.fillStyle = accentColors[k];
                    for(let r = 0; r < rows; r++){
                        const y = r * pixelSize;
                        for(let c = 0; c < cols; c++){
                            const i = r * cols + c;
                            if (accent[i] !== k) continue;
                            const t = thr[i];
                            if (p < t || p >= t + hold) continue;
                            ctx.fillRect(c * pixelSize, y, pixelSize + bleed, pixelSize + bleed);
                        }
                    }
                }
            }
        }
    }["PixelScrollTransition.useCallback[draw]"], [
        pixelSize,
        toColor,
        accentColors,
        accentHold,
        reduced
    ]);
    const resize = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PixelScrollTransition.useCallback[resize]": ()=>{
            const canvas = canvasRef.current;
            const panel = panelRef.current;
            if (!canvas || !panel) return;
            const w = panel.clientWidth;
            const h = panel.clientHeight;
            if (w === 0 || h === 0) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";
            canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
            buildGrid(w, h);
            draw();
        }
    }["PixelScrollTransition.useCallback[resize]"], [
        buildGrid,
        draw
    ]);
    const update = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PixelScrollTransition.useCallback[update]": ()=>{
            rafRef.current = 0;
            const zone = zoneRef.current;
            if (!zone) return;
            const rect = zone.getBoundingClientRect();
            const travel = rect.height - window.innerHeight;
            const p = travel <= 0 ? rect.top <= 0 ? 1 : 0 : clamp01(-rect.top / travel);
            if (p === progressRef.current) return;
            progressRef.current = p;
            draw();
            if (onProgress) onProgress(p);
        }
    }["PixelScrollTransition.useCallback[update]"], [
        draw,
        onProgress
    ]);
    const schedule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PixelScrollTransition.useCallback[schedule]": ()=>{
            if (rafRef.current) return;
            rafRef.current = requestAnimationFrame(update);
        }
    }["PixelScrollTransition.useCallback[schedule]"], [
        update
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "PixelScrollTransition.useLayoutEffect": ()=>{
            resize();
            update();
            window.addEventListener("scroll", schedule, {
                passive: true
            });
            window.addEventListener("resize", resize);
            let ro;
            if (typeof ResizeObserver !== "undefined" && panelRef.current) {
                ro = new ResizeObserver(resize);
                ro.observe(panelRef.current);
            }
            return ({
                "PixelScrollTransition.useLayoutEffect": ()=>{
                    window.removeEventListener("scroll", schedule);
                    window.removeEventListener("resize", resize);
                    if (ro) ro.disconnect();
                    if (rafRef.current) cancelAnimationFrame(rafRef.current);
                }
            })["PixelScrollTransition.useLayoutEffect"];
        }
    }["PixelScrollTransition.useLayoutEffect"], [
        resize,
        schedule,
        update
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        children: [
            from,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: zoneRef,
                style: {
                    height: `calc(100dvh * ${1 + Math.max(0.1, scrollLength)})`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: panelRef,
                    className: "sticky top-0 h-screen w-full overflow-hidden",
                    style: {
                        height: "100dvh",
                        backgroundColor: fromColor
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: canvasRef,
                        className: "absolute inset-0 block h-full w-full",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/pixel-scroll-transition.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/pixel-scroll-transition.tsx",
                    lineNumber: 218,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/pixel-scroll-transition.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this),
            to
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/pixel-scroll-transition.tsx",
        lineNumber: 211,
        columnNumber: 5
    }, this);
}
_s(PixelScrollTransition, "kERMalt2z7wEM9Io5JhkRkaiOK0=");
_c = PixelScrollTransition;
var _c;
__turbopack_context__.k.register(_c, "PixelScrollTransition");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/profile-ascii.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProfileAsciiArt",
    ()=>ProfileAsciiArt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
const ProfileAsciiArt = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full max-w-sm mx-auto aspect-square flex items-center justify-center overflow-hidden rounded-2xl",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
            autoPlay: true,
            loop: true,
            muted: true,
            playsInline: true,
            className: "w-full h-full object-cover mix-blend-multiply opacity-85 pointer-events-none",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                    src: "/images/ascii-art-21st.mp4",
                    type: "video/mp4"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/profile-ascii.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                "Your browser does not support the video tag."
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/profile-ascii.tsx",
            lineNumber: 7,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/profile-ascii.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ProfileAsciiArt;
var _c;
__turbopack_context__.k.register(_c, "ProfileAsciiArt");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/project-dossier-modal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProjectDossierModal",
    ()=>ProjectDossierModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$workflow$2d$diagram$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/workflow-diagram.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const GithubIcon = (props)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.3 6-1.5 6-6.76a5.2 5.2 0 0 0-1.4-3.6 4.2 4.2 0 0 0-.1-3.5s-1.1-.3-3.5 1.3a11.6 11.6 0 0 0-6 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3 6.4 6 6.76a4.8 4.8 0 0 0-1 3.24v4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
            lineNumber: 36,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = GithubIcon;
function splitImpactEntry(entry) {
    const idx = entry.indexOf(":");
    if (idx === -1) return {
        heading: "",
        body: entry
    };
    return {
        heading: entry.slice(0, idx).trim(),
        body: entry.slice(idx + 1).trim()
    };
}
function ScreenshotViewer({ title, accent, screens }) {
    _s();
    const [activeScreenIdx, setActiveScreenIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const activeScreen = screens[activeScreenIdx] ?? screens[0];
    if (!activeScreen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "bg-white border-2 border-[#121212] rounded-[24px] p-4 sm:p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-2 mb-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212]/60",
                        children: `INTERFACE_CAPTURES // ${activeScreen.id} OF ${String(screens.length).padStart(2, "0")}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EBEAE4] border border-[#121212] text-[#121212]",
                        children: activeScreen.label
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-[16/10] w-full bg-[#0d0d0d] rounded-[18px] border-2 border-[#121212] overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    mode: "wait",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        exit: {
                            opacity: 0
                        },
                        transition: {
                            duration: 0.2
                        },
                        className: "relative w-full h-full",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: activeScreen.src,
                            alt: `${title} — ${activeScreen.label}`,
                            fill: true,
                            sizes: "(max-width: 768px) 100vw, 960px",
                            className: "object-contain",
                            priority: activeScreenIdx === 0
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                            lineNumber: 84,
                            columnNumber: 13
                        }, this)
                    }, activeScreen.id, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            screens.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-nowrap overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap sm:overflow-visible gap-2 mt-4",
                role: "tablist",
                "aria-label": "Project screenshots",
                children: screens.map((screen, idx)=>{
                    const isActive = idx === activeScreenIdx;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": isActive,
                        onClick: ()=>setActiveScreenIdx(idx),
                        className: `inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-2 border-[#121212] font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${isActive ? "bg-[#121212] text-white" : "bg-[#EBEAE4] text-[#121212] hover:bg-white"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-2 h-2 rounded-full",
                                style: {
                                    backgroundColor: isActive ? accent : "rgba(18, 18, 18, 0.3)"
                                },
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 117,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: `${screen.id} // ${screen.label}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 122,
                                columnNumber: 17
                            }, this)
                        ]
                    }, screen.id, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 105,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 97,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-3 rounded-[14px] bg-[#EBEAE4] border border-[#121212]/25 px-4 py-3 text-sm text-[#121212]/80 leading-relaxed",
                children: activeScreen.caption
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
_s(ScreenshotViewer, "N2qa55bRHLWhnZRyiMMZ+mNLbNI=");
_c1 = ScreenshotViewer;
function FlagshipDossierContent({ project, dossier }) {
    const { screens } = project;
    const demoUrl = project.demoUrl?.trim() ?? "";
    const metaPills = [
        {
            label: "EVENT",
            value: dossier.meta.event
        },
        {
            label: "PS ID",
            value: dossier.meta.psId
        },
        {
            label: "TEAM",
            value: dossier.meta.team
        },
        {
            label: "ROLE",
            value: dossier.meta.role
        },
        {
            label: "REGION",
            value: dossier.meta.targetRegion
        }
    ];
    const insightColumns = [
        {
            title: "Proposed Solution",
            tag: "SOLUTION",
            badgeClass: "bg-[#31b497] text-[#121212]",
            bulletClass: "bg-[#31b497]",
            items: dossier.problemAndInnovation.proposedSolution
        },
        {
            title: "Addresses the Problem",
            tag: "COVERAGE",
            badgeClass: "bg-[#f97316] text-[#121212]",
            bulletClass: "bg-[#f97316]",
            items: dossier.problemAndInnovation.addressesProblem
        },
        {
            title: "Key Innovation",
            tag: "NOVELTY",
            badgeClass: "bg-[#121212] text-[#31b497]",
            bulletClass: "bg-[#121212]",
            items: dossier.problemAndInnovation.innovation
        }
    ];
    const stackGroups = [
        {
            label: "App",
            items: dossier.fullStack.app,
            chipClass: "border-[#31b497]/50 text-[#31b497]"
        },
        {
            label: "ML / API",
            items: dossier.fullStack.mlApi,
            chipClass: "border-[#f97316]/50 text-[#f97316]"
        },
        {
            label: "Sim & Data",
            items: dossier.fullStack.simData,
            chipClass: "border-white/25 text-white/90"
        }
    ];
    const readoutMetrics = [
        {
            label: "Peak",
            value: dossier.consoleReadout.peak,
            valueClass: "text-[#f97316]"
        },
        {
            label: "Min",
            value: dossier.consoleReadout.min,
            valueClass: "text-sky-300"
        },
        {
            label: "Comfort Window",
            value: dossier.consoleReadout.comfortHours,
            valueClass: "text-white"
        },
        {
            label: "Net Balance",
            value: dossier.consoleReadout.netBalance,
            valueClass: "text-[#31b497]"
        },
        {
            label: "Fuel Saved",
            value: dossier.consoleReadout.fuelSaved,
            valueClass: "text-[#31b497]"
        }
    ];
    const sensitivityColors = [
        "bg-[#f97316]",
        "bg-[#31b497]",
        "bg-[#121212]"
    ];
    const frugalityColors = [
        "bg-[#31b497]",
        "bg-[#f97316]",
        "bg-[#121212]"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 sm:p-6 md:p-8 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2 mb-5",
                        children: metaPills.map((pill)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBEAE4] border border-[#121212] font-mono text-[11px] font-semibold text-[#121212]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#121212]/55",
                                        children: [
                                            pill.label,
                                            ":"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 205,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: pill.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 206,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, pill.label, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 201,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "dossier-modal-title",
                        className: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight",
                        children: project.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 211,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-base md:text-lg text-[#121212]/75 leading-relaxed max-w-3xl",
                        children: project.tagline
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6",
                        children: dossier.kpis.map((kpi, idx)=>{
                            const isTeal = idx % 2 === 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#121212] text-white border-2 border-[#121212] rounded-[18px] p-4 flex flex-col justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `block h-1 w-10 rounded-full ${isTeal ? "bg-[#31b497]" : "bg-[#f97316]"}`,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 229,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `font-mono text-2xl sm:text-3xl font-bold tracking-tight ${isTeal ? "text-[#31b497]" : "text-[#f97316]"}`,
                                        children: kpi.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 233,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-white/75 leading-snug",
                                        children: kpi.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 240,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, kpi.label, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 225,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 221,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScreenshotViewer, {
                title: project.title,
                accent: project.accent,
                screens: screens
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 px-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#31b497]",
                                children: "01"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 253,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl sm:text-2xl font-bold tracking-tight text-[#121212]",
                                children: "Idea, Problem & Innovation"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 256,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 252,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                        children: insightColumns.map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `self-start font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${col.badgeClass}`,
                                        children: col.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 267,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-lg font-bold text-[#121212]",
                                        children: col.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 272,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2.5 text-sm text-[#121212]/80 leading-relaxed",
                                        children: col.items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${col.bulletClass}`,
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: item
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 280,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, item, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 275,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 273,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, col.title, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 263,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 261,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8 space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#f97316] text-[#121212]",
                                children: "02"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 292,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl sm:text-2xl font-bold tracking-tight text-white",
                                children: "Technical Architecture & Full Stack"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 295,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 291,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
                        children: dossier.architecturePhases.map((phase, idx)=>{
                            const isTeal = idx % 2 === 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#1c1c1c] border border-white/15 rounded-[18px] p-4 flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `font-mono text-[10px] font-bold uppercase tracking-wider ${isTeal ? "text-[#31b497]" : "text-[#f97316]"}`,
                                        children: phase.phase
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 308,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-base font-bold text-white",
                                        children: phase.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 315,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-white/75 leading-relaxed",
                                        children: phase.detail
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 316,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, phase.phase + phase.title, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 304,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 300,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-5 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-5",
                        children: stackGroups.map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "font-mono text-xs font-bold uppercase tracking-widest text-white/60",
                                        children: group.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 325,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-2",
                                        children: group.items.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `px-3 py-1 rounded-full border bg-black/40 font-mono text-xs font-medium ${group.chipClass}`,
                                                children: tech
                                            }, tech, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 330,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 328,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, group.label, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 324,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 322,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 290,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 px-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#f97316]",
                                children: "03"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 346,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl sm:text-2xl font-bold tracking-tight text-[#121212]",
                                children: "Live Dashboard Metrics & Sensitivity"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 349,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 345,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#31b497]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-2 h-2 rounded-full bg-[#31b497]",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 358,
                                                columnNumber: 15
                                            }, this),
                                            "Sample Console Readout"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 357,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-xs text-white/75",
                                        children: dossier.consoleReadout.context
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 361,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 356,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3",
                                children: readoutMetrics.map((metric)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-[#1c1c1c] border border-white/15 rounded-[14px] p-3.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-[10px] uppercase tracking-wider text-white/55",
                                                children: metric.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 372,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: `font-mono text-sm sm:text-base font-bold mt-1 ${metric.valueClass}`,
                                                children: metric.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 375,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, metric.label, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 368,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 366,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 355,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-3 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55",
                                                children: "Composite Score / 100"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 388,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-lg font-bold text-[#121212] mt-0.5",
                                                children: "Frugality Meter"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 391,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 387,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-3.5",
                                        children: dossier.frugalityMeter.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between gap-2 text-xs sm:text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-[#121212]",
                                                                children: entry.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 397,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono font-bold text-[#121212] shrink-0",
                                                                children: entry.score.toFixed(1)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 398,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 396,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-3 w-full rounded-full bg-[#EBEAE4] border border-[#121212] overflow-hidden",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `h-full rounded-full ${frugalityColors[idx] ?? "bg-[#31b497]"}`,
                                                            style: {
                                                                width: `${Math.min(100, Math.max(0, entry.score))}%`
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                            lineNumber: 403,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 402,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, entry.name, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 395,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 393,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 386,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55",
                                                children: "Thermal Impact Share"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 416,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-lg font-bold text-[#121212] mt-0.5",
                                                children: "Variable Sensitivity"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 419,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 415,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-3.5",
                                        children: dossier.sensitivity.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between gap-2 text-xs sm:text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-[#121212]",
                                                                children: entry.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 425,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono font-bold text-[#121212] shrink-0",
                                                                children: [
                                                                    entry.pct,
                                                                    "%"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 426,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 424,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-3 w-full rounded-full bg-[#EBEAE4] border border-[#121212] overflow-hidden",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `h-full rounded-full ${sensitivityColors[idx] ?? "bg-[#f97316]"}`,
                                                            style: {
                                                                width: `${Math.min(100, Math.max(0, entry.pct))}%`
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                            lineNumber: 431,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 430,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, entry.label, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 423,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 421,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 414,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-block font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#f97316] text-[#121212]",
                                                children: "Solar Capture"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 444,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-3xl sm:text-4xl font-bold text-[#31b497] tracking-tight mt-4",
                                                children: dossier.solarCapture.total
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 447,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 443,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-white/80 leading-relaxed border-t border-white/15 pt-4",
                                        children: dossier.solarCapture.highlight
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 451,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 442,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 384,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 344,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 px-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#31b497]",
                                children: "04"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 461,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl sm:text-2xl font-bold tracking-tight text-[#121212]",
                                children: "Feasibility, Risks & Benchmark Table"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 464,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 460,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                        children: dossier.risks.map((risk)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-[#f97316] text-[#121212]",
                                                children: risk.id
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 476,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-bold text-[#121212] text-base",
                                                children: risk.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 479,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 475,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-[#121212]/70 leading-relaxed",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono font-bold text-[#121212] uppercase text-[10px] tracking-wider mr-1.5",
                                                children: "Risk:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 482,
                                                columnNumber: 17
                                            }, this),
                                            risk.challenge
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 481,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-auto rounded-[14px] bg-[#31b497]/15 border border-[#121212]/20 border-l-4 border-l-[#31b497] px-3.5 py-2.5 text-xs sm:text-sm text-[#121212]/90 leading-relaxed",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono font-bold text-[#121212] uppercase text-[10px] tracking-wider block mb-0.5",
                                                children: "Mitigation"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 488,
                                                columnNumber: 17
                                            }, this),
                                            risk.mitigation
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 487,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, risk.id, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 471,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 469,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white border-2 border-[#121212] rounded-[24px] overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-x-auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "w-full min-w-[560px] text-left border-collapse text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: "bg-[#EBEAE4] border-b-2 border-[#121212]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212]",
                                                    children: "Criterion"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                    lineNumber: 502,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212]/70 border-l border-[#121212]/20",
                                                    children: "Generic"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                    lineNumber: 505,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212]/70 border-l border-[#121212]/20",
                                                    children: "DIHAR Trial"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#121212] bg-[#31b497]/25 border-l-2 border-[#121212]",
                                                    children: "ThermalSim-HA"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                    lineNumber: 511,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                            lineNumber: 501,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 500,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                        children: dossier.benchmarkTable.map((row, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                className: idx < dossier.benchmarkTable.length - 1 ? "border-b border-[#121212]/20" : "",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "px-4 py-3 font-semibold text-[#121212]",
                                                        children: row.criterion
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 522,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "px-4 py-3 text-[#121212]/70 border-l border-[#121212]/20",
                                                        children: row.generic
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 523,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "px-4 py-3 text-[#121212]/70 border-l border-[#121212]/20",
                                                        children: row.dihar
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 526,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "px-4 py-3 font-bold text-[#121212] bg-[#31b497]/15 border-l-2 border-[#121212]",
                                                        children: row.thermalSim
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 529,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, row.criterion, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 518,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 516,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 499,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                            lineNumber: 498,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 497,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 459,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 px-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-[#f97316]",
                                children: "05"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 543,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl sm:text-2xl font-bold tracking-tight text-[#121212]",
                                children: "Impact & Research Basis"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 546,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 542,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                        children: dossier.impact.map((item, idx)=>{
                            const { heading, body } = splitImpactEntry(item);
                            const isTeal = idx % 2 === 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `block h-1.5 w-10 rounded-full ${isTeal ? "bg-[#31b497]" : "bg-[#f97316]"}`,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 560,
                                        columnNumber: 17
                                    }, this),
                                    heading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-base font-bold text-[#121212] mt-1",
                                        children: heading
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 564,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[#121212]/80 leading-relaxed",
                                        children: body
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 565,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 556,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 551,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        className: "group bg-white border-2 border-[#121212] rounded-[24px] overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                className: "list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#EBEAE4]/60 transition-colors select-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-white",
                                                children: "REFERENCES"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 574,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-sm sm:text-base text-[#121212]",
                                                children: "DIHAR / DOE Validation References & 10 Literature Citations"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 577,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 573,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: "w-5 h-5 text-[#121212] shrink-0 transition-transform duration-200 group-open:rotate-180"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 581,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 572,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-5 pb-5 pt-4 border-t-2 border-[#121212] grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#EBEAE4]/40",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-mono text-xs font-bold uppercase tracking-widest text-[#121212]/70 mb-3",
                                                children: [
                                                    "Validation Sources (",
                                                    dossier.references.validation.length,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 586,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-2 text-xs sm:text-sm text-[#121212]/80 leading-relaxed",
                                                children: dossier.references.validation.map((ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mt-2 w-1.5 h-1.5 rounded-full bg-[#31b497] shrink-0",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 592,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: ref
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 593,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, ref, true, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 591,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 589,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 585,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-mono text-xs font-bold uppercase tracking-widest text-[#121212]/70 mb-3",
                                                children: "Literature Citations"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 599,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-2 text-xs sm:text-sm text-[#121212]/80 leading-relaxed",
                                                children: dossier.references.citations.map((cite)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mt-2 w-1.5 h-1.5 rounded-full bg-[#f97316] shrink-0",
                                                                "aria-hidden": "true"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 605,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: cite
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                                lineNumber: 606,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, cite, true, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 604,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 602,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 598,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 584,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 571,
                        columnNumber: 9
                    }, this),
                    demoUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: demoUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "flex items-center justify-between gap-4 bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] px-6 py-4 hover:bg-[#31b497] hover:text-[#121212] transition-colors group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex h-10 w-10 items-center justify-center rounded-full bg-[#f97316] text-[#121212] border-2 border-[#121212] shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                            className: "w-4 h-4 fill-current"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                            lineNumber: 623,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 622,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-mono text-[10px] font-bold uppercase tracking-widest opacity-70",
                                                children: "Video Walkthrough"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 626,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-bold text-base sm:text-lg",
                                                children: "Watch Demo on YouTube"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 629,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 625,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 621,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                className: "w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 632,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 615,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 541,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 196,
        columnNumber: 5
    }, this);
}
_c2 = FlagshipDossierContent;
function FlagshipWorkflowCaseStudyContent({ project, caseStudy }) {
    const liveUrl = project.liveUrl?.trim() ?? "";
    const githubUrl = project.githubUrl?.trim() ?? "";
    const demoUrl = project.demoUrl?.trim() ?? "";
    const hasLinks = liveUrl.length > 0 || githubUrl.length > 0 || demoUrl.length > 0;
    const displayTitle = project.id === "redline-contractlens" ? "Redline — ContractLens AI" : project.title;
    const domainTag = (project.category.split("·").pop() ?? project.category).replace(/_/g, " ").trim();
    const eventFull = caseStudy.meta.event.replace(/\bIntl\./i, "International").toUpperCase();
    const subtitleText = `${eventFull} ${caseStudy.meta.year} · ${domainTag.toUpperCase()}`;
    const metaItems = [
        {
            label: "EVENT",
            value: caseStudy.meta.event
        },
        {
            label: "YEAR",
            value: caseStudy.meta.year
        },
        {
            label: "ROLE",
            value: caseStudy.meta.role
        },
        {
            label: "MODEL",
            value: caseStudy.meta.model
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 sm:p-6 md:p-8 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8 space-y-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-[11px] font-bold uppercase tracking-widest text-[#f97316]",
                                children: subtitleText
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 674,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "dossier-modal-title",
                                className: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight",
                                children: displayTitle
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 677,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm sm:text-base text-[#121212]/75 leading-relaxed max-w-3xl",
                                children: project.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 683,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 673,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 lg:grid-cols-4 border-2 border-[#121212] rounded-[18px] overflow-hidden bg-[#EBEAE4]",
                        children: metaItems.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `p-3.5 sm:p-4 ${idx < 2 ? "border-b-2 lg:border-b-0 border-[#121212]" : ""} ${idx % 2 === 1 ? "border-l-2 border-[#121212]" : ""} ${idx === 2 ? "lg:border-l-2 lg:border-[#121212]" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono text-[10px] font-bold uppercase tracking-widest text-[#121212]/55",
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 698,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm font-bold text-[#121212] mt-1 leading-snug",
                                        children: item.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 701,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, item.label, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 690,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 688,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 672,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScreenshotViewer, {
                title: project.title,
                accent: project.accent,
                screens: project.screens
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 710,
                columnNumber: 7
            }, this),
            caseStudy.workflow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$workflow$2d$diagram$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WorkflowDiagram"], {
                workflow: caseStudy.workflow
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 717,
                columnNumber: 30
            }, this),
            caseStudy.dualModeWorkflow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$workflow$2d$diagram$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DualModeWorkflowDiagram"], {
                workflow: caseStudy.dualModeWorkflow
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 719,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white border-2 border-[#121212] rounded-[24px] shadow-[5px_5px_0_0_#121212] p-6 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block h-1.5 w-8 rounded-full bg-[#f97316]",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 725,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[11px] font-bold uppercase tracking-widest text-[#121212]/60",
                                children: "Overview"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 729,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 724,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base sm:text-lg font-bold text-[#121212] leading-relaxed",
                        children: caseStudy.overviewLead
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 733,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm sm:text-base text-[#121212]/75 leading-relaxed",
                        children: caseStudy.overviewDetail
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 736,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 723,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white border-2 border-[#121212] rounded-[24px] shadow-[5px_5px_0_0_#121212] overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-6 py-4 bg-[#EBEAE4] border-b-2 border-[#121212] flex flex-wrap items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-mono text-xs font-bold uppercase tracking-widest text-[#121212]",
                                children: caseStudy.architectureHeading || "SYSTEM & CODEBASE ARCHITECTURE"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 744,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[11px] font-bold text-[#121212]/55",
                                children: `${String(caseStudy.architecture.length).padStart(2, "0")} MODULES`
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 747,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 743,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "divide-y-2 divide-[#121212]/15",
                        children: caseStudy.architecture.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-6 py-5 items-start",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "md:col-span-4 flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-sm font-bold text-[#f97316] shrink-0",
                                                children: row.index
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 759,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs font-bold uppercase tracking-wider text-[#121212]",
                                                children: row.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 762,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 758,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "md:col-span-8 text-sm text-[#121212]/80 leading-relaxed",
                                        children: row.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 766,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, row.index + row.label, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 754,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 752,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 742,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[11px] font-bold uppercase tracking-widest text-[#f97316]",
                                children: "Stack & Focus"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 777,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] uppercase tracking-widest text-white/50",
                                children: `${caseStudy.stack.length} TECHNOLOGIES`
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 780,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 776,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: caseStudy.stack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full border border-white/25 bg-[#1c1c1c] px-3.5 py-1.5 font-mono text-xs font-medium text-white/90",
                                children: tech
                            }, tech, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 787,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 785,
                        columnNumber: 9
                    }, this),
                    hasLinks && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3 pt-3 border-t border-white/15",
                        children: [
                            liveUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: liveUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f97316] text-[#121212] border-2 border-[#f97316] font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:border-white transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Live Site"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 805,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 806,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 799,
                                columnNumber: 15
                            }, this),
                            githubUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: githubUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent text-white border-2 border-white/40 font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#121212] hover:border-white transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 816,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "GitHub"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 817,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 818,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 810,
                                columnNumber: 15
                            }, this),
                            demoUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: demoUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent text-white border-2 border-white/40 font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#31b497] hover:text-[#121212] hover:border-[#31b497] transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                        className: "w-3.5 h-3.5 fill-current"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 828,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Demo Video"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 829,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 830,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 822,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 797,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 775,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 670,
        columnNumber: 5
    }, this);
}
_c3 = FlagshipWorkflowCaseStudyContent;
function FlagshipCaseStudyContent({ project }) {
    const liveUrl = project.liveUrl?.trim() ?? "";
    const githubUrl = project.githubUrl?.trim() ?? "";
    const demoUrl = project.demoUrl?.trim() ?? "";
    const hasLinks = liveUrl.length > 0 || githubUrl.length > 0 || demoUrl.length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 sm:p-6 md:p-8 space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-8 space-y-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-3 h-3 rounded-full border border-[#121212] shrink-0",
                                        style: {
                                            backgroundColor: project.accent
                                        },
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 852,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center px-3 py-1 rounded-full bg-[#EBEAE4] border border-[#121212] font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212]",
                                        children: `${project.index} // ${project.category}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 857,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 851,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold px-3 py-1 rounded-full text-[#121212] border-2 border-[#121212]",
                                style: {
                                    backgroundColor: project.accent
                                },
                                children: project.year
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 861,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 850,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "dossier-modal-title",
                                className: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] leading-tight",
                                children: project.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 870,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-xs sm:text-sm text-[#121212]/60",
                                children: project.role
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 876,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 869,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base md:text-lg text-[#121212]/80 leading-relaxed max-w-3xl",
                        children: project.tagline
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 879,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: project.techStack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full border border-[#121212] bg-[#F4F3EE] px-3 py-1 font-mono text-xs font-medium text-[#121212]",
                                children: tech
                            }, tech, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 885,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 883,
                        columnNumber: 9
                    }, this),
                    hasLinks && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3 pt-2",
                        children: [
                            liveUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: liveUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#31b497] hover:text-[#121212] transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Live Site"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 903,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 904,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 897,
                                columnNumber: 15
                            }, this),
                            githubUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: githubUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#121212] hover:text-white transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 914,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "GitHub"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 915,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 916,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 908,
                                columnNumber: 15
                            }, this),
                            demoUrl.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: demoUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#f97316] hover:text-[#121212] transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                        className: "w-3.5 h-3.5 fill-current"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 926,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Demo Video"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 927,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 928,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 920,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 895,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 849,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScreenshotViewer, {
                title: project.title,
                accent: project.accent,
                screens: project.screens
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 936,
                columnNumber: 7
            }, this),
            project.highlights && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-[#121212] text-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 md:p-7 space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block h-1.5 w-8 rounded-full",
                                        style: {
                                            backgroundColor: project.accent
                                        },
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 947,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-[11px] font-bold uppercase tracking-widest text-white/65",
                                        children: "Case Study Overview"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 952,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 946,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm sm:text-base md:text-lg text-white/90 leading-relaxed",
                                children: project.highlights.summary
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 956,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 945,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "self-start font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-[#121212] border border-[#121212]",
                                        style: {
                                            backgroundColor: project.accent
                                        },
                                        children: "Key Features"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 963,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-bold text-[#121212]",
                                        children: "What It Delivers"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 969,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2.5 text-sm text-[#121212]/80 leading-relaxed",
                                        children: project.highlights.keyFeatures.map((feature)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mt-2 w-1.5 h-1.5 rounded-full shrink-0 border border-[#121212]/40",
                                                        style: {
                                                            backgroundColor: project.accent
                                                        },
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 973,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: feature
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 978,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, feature, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 972,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 970,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 962,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "self-start font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] text-white",
                                        children: "Architecture"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 985,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-bold text-[#121212]",
                                        children: "Build & Delivery"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 988,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2.5 text-sm text-[#121212]/80 leading-relaxed",
                                        children: project.highlights.architecture.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mt-2 w-1.5 h-1.5 rounded-full bg-[#121212] shrink-0",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 992,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: item
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                        lineNumber: 996,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, item, true, {
                                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                                lineNumber: 991,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 989,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 984,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 961,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 944,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 847,
        columnNumber: 5
    }, this);
}
_c4 = FlagshipCaseStudyContent;
function ArchivePreviewContent({ project }) {
    const hasDemo = project.demoUrl.trim().length > 0;
    const hasGithub = project.githubUrl.trim().length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 sm:p-6 space-y-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-[16/10] w-full bg-[#0d0d0d] rounded-[20px] border-2 border-[#121212] overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: project.image,
                    alt: project.title,
                    fill: true,
                    sizes: "(max-width: 768px) 100vw, 640px",
                    className: "object-cover",
                    priority: true
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                    lineNumber: 1015,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 1014,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white border-2 border-[#121212] rounded-[24px] p-5 sm:p-6 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBEAE4] border border-[#121212] text-[#121212]",
                            children: project.category
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                            lineNumber: 1027,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1026,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "dossier-modal-title",
                                className: "text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]",
                                children: project.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 1033,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm sm:text-base text-[#121212]/75 leading-relaxed",
                                children: project.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 1039,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1032,
                        columnNumber: 9
                    }, this),
                    (hasDemo || hasGithub) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3 pt-2",
                        children: [
                            hasDemo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: project.demoUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121212] text-white border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#31b497] hover:text-[#121212] transition-colors",
                                children: [
                                    "Visit Live Site",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 1054,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 1047,
                                columnNumber: 15
                            }, this),
                            hasGithub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: project.githubUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#121212] border-2 border-[#121212] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#121212] hover:text-white transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GithubIcon, {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 1064,
                                        columnNumber: 17
                                    }, this),
                                    "GitHub",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 1066,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 1058,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1045,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 1025,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 1013,
        columnNumber: 5
    }, this);
}
_c5 = ArchivePreviewContent;
function ProjectDossierModal({ flagshipProject, archiveProject, onClose }) {
    _s1();
    const isOpen = Boolean(flagshipProject || archiveProject);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProjectDossierModal.useEffect": ()=>{
            if (!isOpen) return;
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            const onKeyDown = {
                "ProjectDossierModal.useEffect.onKeyDown": (event)=>{
                    if (event.key === "Escape") onClose();
                }
            }["ProjectDossierModal.useEffect.onKeyDown"];
            window.addEventListener("keydown", onKeyDown);
            return ({
                "ProjectDossierModal.useEffect": ()=>{
                    document.body.style.overflow = prevOverflow;
                    window.removeEventListener("keydown", onKeyDown);
                }
            })["ProjectDossierModal.useEffect"];
        }
    }["ProjectDossierModal.useEffect"], [
        isOpen,
        onClose
    ]);
    const headerLabel = flagshipProject ? flagshipProject.dossier ? `${flagshipProject.dossier.meta.psId} // PROJECT DOSSIER` : flagshipProject.caseStudy ? `${flagshipProject.index} // ${flagshipProject.title.toUpperCase()} CASE STUDY` : `${flagshipProject.index} // ${flagshipProject.category}` : archiveProject ? `ARCHIVE_${archiveProject.index} // ${archiveProject.category.toUpperCase()}` : "";
    const modalKey = flagshipProject ? `flagship-${flagshipProject.id}` : archiveProject ? `archive-${archiveProject.id}` : "closed";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: 0.2
            },
            onClick: (e)=>{
                if (e.target === e.currentTarget) onClose();
            },
            className: "fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 md:p-6",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "dossier-modal-title",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                initial: {
                    opacity: 0,
                    scale: 0.95,
                    y: 18
                },
                animate: {
                    opacity: 1,
                    scale: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    scale: 0.96,
                    y: 14
                },
                transition: {
                    type: "spring",
                    stiffness: 360,
                    damping: 32
                },
                onClick: (e)=>e.stopPropagation(),
                className: `bg-[#EBEAE4] text-[#121212] border-2 border-[#121212] rounded-[28px] shadow-[8px_8px_0_0_#121212] w-full ${flagshipProject ? "max-w-5xl" : "max-w-2xl"} max-h-[90vh] overflow-y-auto`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-6 md:px-8 py-4 bg-[#EBEAE4]/95 backdrop-blur-sm border-b-2 border-[#121212] rounded-t-[26px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#121212] truncate",
                                children: headerLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 1144,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onClose,
                                className: "inline-flex items-center gap-1.5 border-2 border-[#121212] bg-white hover:bg-[#121212] hover:text-white rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "CLOSE"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 1152,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-3.5 h-3.5 stroke-[2.5]",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                        lineNumber: 1153,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                                lineNumber: 1147,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1143,
                        columnNumber: 13
                    }, this),
                    flagshipProject ? flagshipProject.dossier ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FlagshipDossierContent, {
                        project: flagshipProject,
                        dossier: flagshipProject.dossier
                    }, flagshipProject.id, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1159,
                        columnNumber: 17
                    }, this) : flagshipProject.caseStudy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FlagshipWorkflowCaseStudyContent, {
                        project: flagshipProject,
                        caseStudy: flagshipProject.caseStudy
                    }, flagshipProject.id, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1165,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FlagshipCaseStudyContent, {
                        project: flagshipProject
                    }, flagshipProject.id, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1171,
                        columnNumber: 17
                    }, this) : archiveProject ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ArchivePreviewContent, {
                        project: archiveProject
                    }, archiveProject.id, false, {
                        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                        lineNumber: 1174,
                        columnNumber: 15
                    }, this) : null
                ]
            }, modalKey, true, {
                fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
                lineNumber: 1132,
                columnNumber: 11
            }, this)
        }, "project-dossier-backdrop", false, {
            fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
            lineNumber: 1118,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/project-dossier-modal.tsx",
        lineNumber: 1116,
        columnNumber: 5
    }, this);
}
_s1(ProjectDossierModal, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c6 = ProjectDossierModal;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "GithubIcon");
__turbopack_context__.k.register(_c1, "ScreenshotViewer");
__turbopack_context__.k.register(_c2, "FlagshipDossierContent");
__turbopack_context__.k.register(_c3, "FlagshipWorkflowCaseStudyContent");
__turbopack_context__.k.register(_c4, "FlagshipCaseStudyContent");
__turbopack_context__.k.register(_c5, "ArchivePreviewContent");
__turbopack_context__.k.register(_c6, "ProjectDossierModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/workflow-diagram.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DualModeWorkflowDiagram",
    ()=>DualModeWorkflowDiagram,
    "WorkflowDiagram",
    ()=>WorkflowDiagram
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
const BADGE_COLORS = {
    red: "#ef4444",
    orange: "#f97316",
    yellow: "#e9b50b"
};
function WorkflowNodeCard({ node, className = "" }) {
    const isHighlighted = Boolean(node.highlight);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: isHighlighted ? `bg-[#121212] text-white border-2 border-[#121212] rounded-[16px] p-4 shadow-[4px_4px_0_0_#f97316] flex flex-col justify-between gap-1.5 min-w-0 ${className}` : `bg-white text-[#121212] border-2 border-[#121212] rounded-[16px] p-4 shadow-[3px_3px_0_0_#121212] flex flex-col justify-between gap-1.5 min-w-0 ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `font-mono text-[10px] font-bold uppercase tracking-widest ${isHighlighted ? "text-[#f97316]" : "text-[#121212]/55"}`,
                children: node.step
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm lg:text-base font-bold leading-snug tracking-tight",
                children: node.title
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-2 pt-0.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `font-mono text-[10px] leading-tight truncate ${isHighlighted ? "text-[#31b497]" : "text-[#121212]/65"}`,
                        children: node.subtitle
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    node.badges && node.badges.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-1 shrink-0",
                        "aria-label": "Severity colors",
                        children: node.badges.map((badge)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-2.5 h-2.5 rounded-full border border-[#121212]",
                                style: {
                                    backgroundColor: BADGE_COLORS[badge]
                                },
                                "aria-hidden": "true"
                            }, badge, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 55,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c = WorkflowNodeCard;
function WorkflowDiagram({ workflow }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "rounded-[24px] bg-[#F5F4EE] border-2 border-[#121212] shadow-[5px_5px_0_0_#121212] p-5 md:p-7",
        "aria-label": workflow.headerLeft,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-2.5 h-2.5 bg-[#f97316] border border-[#121212] shrink-0",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-wider text-[#121212] truncate",
                                children: workflow.headerLeft
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[11px] font-bold uppercase tracking-wider text-[#121212]/65 shrink-0",
                        children: workflow.headerRight
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 pb-3 border-b border-[#121212]/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono text-[10px] font-semibold uppercase tracking-widest text-[#121212]/55",
                    children: workflow.pipelineLabel
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden md:block mt-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-2",
                        children: workflow.topNodes.map((node, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "contents",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkflowNodeCard, {
                                        node: node,
                                        className: "h-full"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 103,
                                        columnNumber: 15
                                    }, this),
                                    idx < workflow.topNodes.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-center px-0.5",
                                        "aria-hidden": "true",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "22",
                                            height: "14",
                                            viewBox: "0 0 22 14",
                                            fill: "none",
                                            className: "text-[#121212] shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M1 7H19M19 7L13.5 1.5M19 7L13.5 12.5",
                                                stroke: "currentColor",
                                                strokeWidth: "2.2",
                                                strokeLinecap: "square",
                                                strokeLinejoin: "miter"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                                lineNumber: 113,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                            lineNumber: 106,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 105,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, node.step + node.title, true, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full h-24 my-0",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 1000 110",
                                preserveAspectRatio: "none",
                                className: "w-full h-24 block",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M 875 0 L 875 48 L 166 48",
                                        fill: "none",
                                        stroke: "#f97316",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "square",
                                        strokeLinejoin: "miter",
                                        vectorEffect: "non-scaling-stroke"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 135,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M 166 48 L 166 100 M 500 48 L 500 100 M 834 48 L 834 100",
                                        fill: "none",
                                        stroke: "#f97316",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "square",
                                        strokeLinejoin: "miter",
                                        vectorEffect: "non-scaling-stroke"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                        points: "160,94 172,94 166,108",
                                        fill: "#f97316"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                        points: "494,94 506,94 500,108",
                                        fill: "#f97316"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 156,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                        points: "828,94 840,94 834,108",
                                        fill: "#f97316"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-block bg-white border-2 border-[#121212] rounded-full px-4 py-1 text-[11px] font-mono font-semibold text-[#121212] shadow-[2px_2px_0_0_#121212] whitespace-nowrap",
                                    children: workflow.bridgeLabel
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                    lineNumber: 161,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 gap-5",
                        children: workflow.outputNodes.map((node)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkflowNodeCard, {
                                node: node,
                                className: "hover:-translate-y-0.5 transition-transform"
                            }, node.step + node.title, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden mt-5 flex flex-col",
                children: [
                    workflow.topNodes.map((node, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkflowNodeCard, {
                                    node: node
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this),
                                idx < workflow.topNodes.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-center py-2",
                                    "aria-hidden": "true",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "14",
                                        height: "20",
                                        viewBox: "0 0 14 20",
                                        fill: "none",
                                        className: "text-[#121212]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M7 1V17M7 17L2 12M7 17L12 12",
                                            stroke: "currentColor",
                                            strokeWidth: "2.2",
                                            strokeLinecap: "square",
                                            strokeLinejoin: "miter"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                            lineNumber: 193,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                        lineNumber: 186,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                    lineNumber: 185,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, node.step + node.title, true, {
                            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                            lineNumber: 182,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative my-5 flex items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute inset-x-0 h-[2px] bg-[#f97316]",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 208,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative bg-white border-2 border-[#121212] rounded-full px-3.5 py-1 text-[10px] font-mono font-semibold text-[#121212] shadow-[2px_2px_0_0_#121212] text-center",
                                children: workflow.bridgeLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-3",
                        children: workflow.outputNodes.map((node)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkflowNodeCard, {
                                node: node
                            }, node.step + node.title, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 216,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 214,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-[#121212]/15 pt-3 mt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase text-[#121212]/60",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: workflow.footerLeft
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 223,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-bold text-[#121212]/80",
                        children: workflow.footerRight
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 224,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_c1 = WorkflowDiagram;
function DualLaneNodeCard({ node }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#181818] border border-white/25 rounded-[14px] p-4 hover:border-[#31b497] transition-colors flex flex-col gap-1 min-w-0 h-full justify-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `font-mono text-[10px] font-bold uppercase tracking-wider ${node.labelAccent ? "text-[#f97316]" : "text-white/50"}`,
                children: node.label
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 233,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-base font-semibold text-white leading-snug tracking-tight",
                children: node.title
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs font-mono text-white/55 leading-snug",
                children: node.subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 243,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 232,
        columnNumber: 5
    }, this);
}
_c2 = DualLaneNodeCard;
function DualInfraNodeCard({ node }) {
    if (node.inverted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white text-[#121212] border-2 border-white rounded-[14px] p-4 text-center shadow-[4px_4px_0_0_#f97316] flex flex-col justify-center gap-1 min-w-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono text-sm font-bold text-[#121212]",
                    children: node.title
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                    lineNumber: 252,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-mono text-xs font-semibold text-[#f97316]",
                    children: node.subtitle
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                    lineNumber: 253,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
            lineNumber: 251,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#161616] border border-dashed border-white/30 rounded-[14px] p-4 text-center flex flex-col justify-center gap-1 min-w-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-mono text-xs font-bold uppercase tracking-wider text-white",
                children: node.title
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 260,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-mono text-xs text-white/55",
                children: node.subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 263,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 259,
        columnNumber: 5
    }, this);
}
_c3 = DualInfraNodeCard;
function DualArrowRight() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center px-0.5",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "22",
            height: "14",
            viewBox: "0 0 22 14",
            fill: "none",
            className: "text-[#f97316] shrink-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M1 7H19M19 7L13.5 1.5M19 7L13.5 12.5",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinecap: "square",
                strokeLinejoin: "miter"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 278,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
            lineNumber: 271,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 270,
        columnNumber: 5
    }, this);
}
_c4 = DualArrowRight;
function DualArrowDown() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex justify-center py-2",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "14",
            height: "20",
            viewBox: "0 0 14 20",
            fill: "none",
            className: "text-[#f97316]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 1V17M7 17L2 12M7 17L12 12",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinecap: "square",
                strokeLinejoin: "miter"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 300,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
            lineNumber: 293,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 292,
        columnNumber: 5
    }, this);
}
_c5 = DualArrowDown;
function DualModeWorkflowDiagram({ workflow }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "rounded-[24px] bg-[#121212] text-white border-2 border-[#121212] shadow-[6px_6px_0_0_#f97316] p-5 md:p-7",
        "aria-label": workflow.headerLeft,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-2.5 h-2.5 bg-[#f97316] shrink-0",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 321,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-xs font-bold uppercase tracking-wider text-white truncate",
                                children: workflow.headerLeft
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 322,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 320,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[11px] font-bold uppercase tracking-wider text-white/60 shrink-0",
                        children: workflow.headerRight
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 326,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 319,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 pb-3 mb-6 border-b border-white/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/55",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: workflow.pipelineLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 332,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: workflow.deployLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 333,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 331,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden md:block",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[0].input
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 340,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowRight, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 341,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[0].processor
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 342,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowRight, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 343,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[0].output
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 344,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 339,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-3",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-start-3 flex justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-l border-dashed border-white/30 h-5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 350,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                            lineNumber: 349,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 348,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[1].input
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 356,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowRight, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 357,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[1].processor
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 358,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowRight, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 359,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[1].output
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 360,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 355,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 gap-5",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-l border-dashed border-white/30 h-6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                    lineNumber: 366,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 365,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-l border-dashed border-white/30 h-6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                    lineNumber: 369,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 368,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-l border-dashed border-white/30 h-6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                    lineNumber: 372,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 371,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 364,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 gap-5 items-stretch",
                        children: workflow.infraNodes.map((node)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualInfraNodeCard, {
                                node: node
                            }, node.title, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 379,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 377,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 337,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[0].input
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 388,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowDown, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 389,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[0].processor
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 390,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowDown, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 391,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[0].output
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 392,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 387,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "my-5 border-t border-dashed border-white/30",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 395,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[1].input
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 399,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowDown, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 400,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[1].processor
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 401,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualArrowDown, {}, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 402,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualLaneNodeCard, {
                                node: workflow.lanes[1].output
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 403,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 398,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 mb-3 flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex-1 h-px border-t border-dashed border-white/25",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 407,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] font-bold uppercase tracking-widest text-white/55 shrink-0",
                                children: "Shared Infrastructure"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 408,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex-1 h-px border-t border-dashed border-white/25",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 411,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 406,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-3",
                        children: workflow.infraNodes.map((node)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DualInfraNodeCard, {
                                node: node
                            }, node.title, false, {
                                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                                lineNumber: 416,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 414,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 385,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-white/15 pt-3 mt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase text-white/45",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: workflow.footerLeft
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 423,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-white/70 font-bold",
                        children: workflow.footerRight
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                        lineNumber: 424,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/workflow-diagram.tsx",
                lineNumber: 422,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/workflow-diagram.tsx",
        lineNumber: 314,
        columnNumber: 5
    }, this);
}
_c6 = DualModeWorkflowDiagram;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "WorkflowNodeCard");
__turbopack_context__.k.register(_c1, "WorkflowDiagram");
__turbopack_context__.k.register(_c2, "DualLaneNodeCard");
__turbopack_context__.k.register(_c3, "DualInfraNodeCard");
__turbopack_context__.k.register(_c4, "DualArrowRight");
__turbopack_context__.k.register(_c5, "DualArrowDown");
__turbopack_context__.k.register(_c6, "DualModeWorkflowDiagram");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/projects.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ARCHIVE_PROJECTS",
    ()=>ARCHIVE_PROJECTS,
    "FLAGSHIP_PROJECTS",
    ()=>FLAGSHIP_PROJECTS
]);
const FLAGSHIP_PROJECTS = [
    {
        id: "flash-ai",
        index: "01",
        category: "AI · NEXT.JS",
        year: "2026",
        accent: "#31b497",
        title: "Flash AI",
        role: "Full-Stack AI Application · Personal Build",
        tagline: "Free AI flashcard generator turning raw notes, PDFs, or any topic into interactive study decks with keyboard-first review and one-click Anki, CSV, and JSON exports.",
        techStack: [
            "Next.js",
            "TypeScript",
            "AI / LLM",
            "Tailwind CSS"
        ],
        liveUrl: "https://flash-card-ai-ruddy.vercel.app/",
        githubUrl: "https://github.com/shreyaskaraiya321/Flash-Card-AI",
        screens: [
            {
                id: "01",
                label: "AI Deck Generator",
                src: "/images/flashai.png",
                caption: "Multi-input generator supporting raw pasted notes, PDF document uploads, and direct topic prompts."
            },
            {
                id: "02",
                label: "Deck Configuration",
                src: "/images/flashai01.png",
                caption: "Granular controls for card count (5 / 10 / 15 / 20), difficulty level (Beginner / Intermediate / Advanced), and card style (Q&A, Term→Definition, Fill-in-the-blank)."
            }
        ],
        highlights: {
            summary: "Built to eliminate manual flashcard creation by turning lecture notes, PDFs, and study topics into structured, review-ready decks in seconds.",
            keyFeatures: [
                "Three input modes: Paste raw text, upload PDF documents, or generate directly from a topic prompt.",
                "Dual Study & Grid review modes with live deck progress tracking.",
                "Keyboard-driven active recall controls (Space = flip, ←/→ = navigate, G = Got it, B = Still learning).",
                "Portable study decks with instant JSON, CSV, and Anki export."
            ],
            architecture: [
                "Next.js full-stack app deployed on Vercel with fast server-side parsing and structured AI card generation.",
                "Minimal dark monochrome UI designed for low-fatigue, distraction-free study sessions."
            ]
        }
    },
    {
        id: "thermalsim-ha",
        index: "02",
        category: "SIH_2026 · DESKTOP_AI",
        year: "2026",
        accent: "#f97316",
        title: "ThermalSim-HA",
        role: "Frontend & Desktop UI · Team AngryBirds (ID 133287)",
        tagline: "Offline, AI-augmented passive shelter design engine built for Smart India Hackathon 2026 (PS SIH26051) to model high-altitude thermal performance in Ladakh in under a second.",
        techStack: [
            "Electron.js",
            "Chart.js",
            "Bootstrap 5",
            "FastAPI / ML"
        ],
        demoUrl: "",
        githubUrl: "",
        screens: [
            {
                id: "01",
                label: "Input Parameters",
                src: "/images/SIH01.png",
                caption: "Site & climate selector (Leh, TMY / NASA POWER / Manual), shelter geometry sliders (10×6×3m, 180°, 15% WWR), and stone masonry material controls."
            },
            {
                id: "02",
                label: "Temperature Profile",
                src: "/images/SIH02.png",
                caption: "24-hour predicted internal vs. ambient thermal curve (22°C peak, -7°C min, 14 hrs > 0°C) with domain freezing warning banner and PDF/CSV export."
            },
            {
                id: "03",
                label: "Heat Flow Analysis",
                src: "/images/SIH03.png",
                caption: "Gain-vs-loss breakdown across solar walls, glazing, ground coupling, and nocturnal radiation (+4.4 kWh net balance, 2.3L kerosene/day saved)."
            }
        ],
        dossier: {
            meta: {
                event: "Smart India Hackathon 2026",
                psId: "SIH26051",
                team: "Team AngryBirds (ID 133287)",
                category: "Software · Miscellaneous",
                targetRegion: "High-Altitude Ladakh",
                role: "Frontend & Desktop UI"
            },
            kpis: [
                {
                    value: "100%",
                    label: "Offline-capable after deployment"
                },
                {
                    value: "< 1 sec",
                    label: "Local CPU surrogate inference (no GPU)"
                },
                {
                    value: "10,000+",
                    label: "EnergyPlus + OpenStudio Ladakh runs"
                },
                {
                    value: "21.4 ml/kg",
                    label: "Diesel burned hauling goods to Ladakh (DIHAR)"
                }
            ],
            problemAndInnovation: {
                proposedSolution: [
                    "Joint optimization of material, geometry (L×W×H), orientation, and openings via a physics-trained surrogate model — not material selection alone.",
                    "Frugality-tunable optimizer weights recommendations between raw thermal performance, maintenance capacity, and locally available materials.",
                    "Runs 100% offline on standard field-grade laptops and ingests live instrument data as deployments generate it."
                ],
                addressesProblem: [
                    "Delivers all three core outputs: 24-hr internal temperature profile, per-surface solar thermal capture, and full heat-flow breakdown.",
                    "Models altitude-specific Ladakh physics: nocturnal sky radiative loss, altitude-corrected convection, and ground thermal coupling.",
                    "Every prediction carries a confidence bound and flags out-of-distribution inputs instead of silently extrapolating."
                ],
                innovation: [
                    "Treats geometry, orientation, and window-to-wall ratio (WWR) as first-class optimization variables alongside material properties.",
                    "Ties shelter recommendations directly to a remote outpost's real constraint: maintenance budgets and local availability.",
                    "Accepts IMD AWS weather format, generic CSV/serial data-logger files, NASA POWER online data, bundled TMY files, and manual entry."
                ]
            },
            architecturePhases: [
                {
                    phase: "PHASE 01 · PRE-DEPLOY",
                    title: "Physics Engine",
                    detail: "EnergyPlus + OpenStudio transient annual runs across ~10,000+ Ladakh cases spanning thermal conductivity (k), density (ρ), specific heat (Cp), L×W×H, orientation, WWR, and altitude."
                },
                {
                    phase: "PHASE 02 · PRE-DEPLOY",
                    title: "Surrogate ML",
                    detail: "Three Random Forest / Gaussian Process Regression models (temperature, solar gain, heat-flow) with GP confidence intervals, RF OOB uncertainty, and thermodynamic domain bounds."
                },
                {
                    phase: "PHASE 03 · FIELD APP",
                    title: "Offline Desktop UI",
                    detail: "Cross-platform Electron.js interface (HTML5, JS, Bootstrap 5, Chart.js) with real-time parameter sliders, material library, and freezing-threshold alerts backed by a local FastAPI + SQLite server."
                },
                {
                    phase: "PHASE 04 · OUTPUT",
                    title: "Visuals & Export",
                    detail: "Interactive 24-hr thermal curves, per-surface solar breakdown, gain-vs-loss charts, 3-configuration comparison, PDF/CSV report export, and kerosene/diesel fuel savings estimator."
                }
            ],
            fullStack: {
                app: [
                    "Electron.js",
                    "HTML5",
                    "JavaScript",
                    "Bootstrap 5",
                    "Chart.js"
                ],
                mlApi: [
                    "FastAPI",
                    "Python",
                    "Scikit-learn / GPy",
                    "SciPy",
                    "NumPy",
                    "Pandas"
                ],
                simData: [
                    "EnergyPlus",
                    "OpenStudio",
                    "SQLite",
                    "NASA POWER API",
                    "JSON / TMY"
                ]
            },
            consoleReadout: {
                context: "Leh · 10×6×3m · 180° · 15% WWR Stone Masonry",
                peak: "22 °C (14:00)",
                min: "-7 °C (04:00)",
                comfortHours: "14 hrs > 0°C",
                netBalance: "+4.4 kWh",
                fuelSaved: "2.3L kerosene/day"
            },
            frugalityMeter: [
                {
                    name: "Stone + Polycarbonate",
                    score: 88.8
                },
                {
                    name: "Mud Brick + Single Pane",
                    score: 76.3
                },
                {
                    name: "Rock Wool + Double Pane",
                    score: 72.5
                }
            ],
            solarCapture: {
                total: "15.7 kWh/m²/day",
                highlight: "Glazing leads at 5.1 kWh/m²/day alongside south wall and roof gains."
            },
            sensitivity: [
                {
                    label: "Orientation",
                    pct: 42
                },
                {
                    label: "Material",
                    pct: 35
                },
                {
                    label: "Geometry",
                    pct: 23
                }
            ],
            risks: [
                {
                    id: "01",
                    title: "Unseen Materials",
                    challenge: "Researchers may enter materials outside training bounds.",
                    mitigation: "Thermodynamic guardrails check k, ρ, and Cp and trigger visible extrapolation warnings with uncertainty bounds."
                },
                {
                    id: "02",
                    title: "Sparse Weather Stations",
                    challenge: "Limited AWS stations across rugged Ladakh terrain.",
                    mitigation: "Live NASA POWER satellite online + pre-bundled TMY files for Leh, Nubra, Zanskar, and Changthang offline."
                },
                {
                    id: "03",
                    title: "Sensor Format Mismatch",
                    challenge: "No single standardized instrument export format.",
                    mitigation: "Compatibility layer for IMD AWS + CSV/serial logger outputs, with manual entry as universal fallback."
                }
            ],
            benchmarkTable: [
                {
                    criterion: "Ladakh Physics",
                    generic: "✕ Sea-level",
                    dihar: "✓ Empirical",
                    thermalSim: "✓ Explicit Altitude"
                },
                {
                    criterion: "Turnaround",
                    generic: "Hours",
                    dihar: "Multi-season",
                    thermalSim: "Minutes (<1s ML)"
                },
                {
                    criterion: "Maint. Ranking",
                    generic: "✕ None",
                    dihar: "Informal",
                    thermalSim: "✓ Frugality Slider"
                },
                {
                    criterion: "Offline Field Use",
                    generic: "Rarely",
                    dihar: "N/A",
                    thermalSim: "✓ 100% Offline"
                }
            ],
            impact: [
                "Cost & Fuel Savings: DIHAR estimates ~21.4 ml diesel is burned transporting every 1 kg of goods to Ladakh; cuts recurring diesel generator and HVAC reliance across a shelter's service life.",
                "Mission Readiness: Non-specialists generate region-specific optimized shelter designs in minutes on a standard laptop, replacing multi-season empirical trial-and-error.",
                "Strategic & Environmental Value: Reduces emissions and fuel-supply disruption risk across ecologically fragile high-altitude terrain; extensible to other extreme-climate regions."
            ],
            references: {
                validation: [
                    "Angmo et al. — Passive Solar Greenhouse in Trans-Himalayan Ladakh (DRDO Defence Life Science Journal)",
                    "Dolma et al. — Greenhouse Size, Growth & Yield in High Mountain Ladakh (DRDO DLSJ)",
                    "Stauffer — Passive Solar Architecture in Ladakh (GERES/LEHO field training docs)",
                    "US DOE — EnergyPlus Engineering Reference",
                    "Bajracharya — Sustainable Architecture in the Trans-Himalayan Region (Springer)"
                ],
                citations: [
                    "High-Altitude Defense Architecture (3): High-altitude shelter patent, military technical textiles, defense ceramics & composites handbook",
                    "Thermal Mass & PCMs (1): State-of-the-art review of organic phase change materials for low-temp TES",
                    "Solar Thermal Capture (2): Concentrated solar thermal storage & experimental solar heating + TES study",
                    "UV Degradation & Durability (4): Polymer/composite UV degradation models, self-healing polymers, PA+GF & extreme-environment studies"
                ]
            }
        }
    },
    {
        id: "redline-contractlens",
        index: "03",
        category: "SOFZENIX_2026 · LEGAL_AI",
        year: "2026",
        accent: "#f97316",
        title: "Redline",
        role: "Frontend & UI Architecture · Sofzenix Intl. Hackathon 2026",
        tagline: "Monochrome AI contract risk analyzer and negotiation workspace (ContractLens AI) that scans text-layer PDFs for unfair clauses and generates severity-ranked redlines and pushback arguments.",
        techStack: [
            "React",
            "TypeScript",
            "Gemini 1.5 Flash",
            "LangChain / Zod"
        ],
        liveUrl: "",
        githubUrl: "",
        screens: [
            {
                id: "01",
                label: "Risk Intelligence Hero",
                src: "/images/Redline01.png",
                caption: "Monochrome dark landing experience introducing automated clause auditing, negotiation posture controls, and redlined contract export."
            },
            {
                id: "02",
                label: "Contract Upload Zone",
                src: "/images/Redline02.png",
                caption: "Clean PDF ingestion interface with sidebar document history and configurable negotiation risk postures (Defensive / Balanced / Aggressive)."
            },
            {
                id: "03",
                label: "Split Viewer & Redlines",
                src: "/images/Redline03.png",
                caption: "Interactive text-layer PDF viewer paired with severity-colored clause highlights (red/orange/yellow), AI counter-arguments, clause diffs, and live scratchpad."
            }
        ],
        caseStudy: {
            meta: {
                event: "Sofzenix Intl. Hackathon",
                year: "2026",
                role: "Frontend & UI Architecture",
                model: "Gemini 1.5 Flash"
            },
            overviewLead: "Redline (ContractLens AI) is a PDF contract analyzer and document negotiation agent built for the Sofzenix International Hackathon 2026. It scans uploaded contracts for risky or unfair terms—like lopsided compensation or non-compete clauses—and generates negotiation counter-arguments and revisions.",
            overviewDetail: "Instead of returning loose prose, the backend pairs Google Gemini 1.5 Flash and LangChain's StructuredOutputParser with strict Zod schemas so every finding extracted from text-layer PDFs arrives as deterministic, severity-ranked structured JSON.",
            workflow: {
                headerLeft: "01 / WORKFLOW — REDLINE PIPELINE",
                headerRight: "NODE.JS · EXPRESS",
                pipelineLabel: "PIPELINE · PDF UPLOAD TO REDLINED EXPORT",
                topNodes: [
                    {
                        step: "01 · INPUT",
                        title: "PDF Upload",
                        subtitle: "UploadZone.tsx"
                    },
                    {
                        step: "02 · PIPELINE",
                        title: "Ingest & Parse",
                        subtitle: "parser · search.js"
                    },
                    {
                        step: "03 · LLM AGENT",
                        title: "Gemini 1.5 Flash",
                        subtitle: "LangChain · retry.js",
                        highlight: true
                    },
                    {
                        step: "04 · SCHEMA",
                        title: "Zod Validated",
                        subtitle: "red / orange / yellow",
                        badges: [
                            "red",
                            "orange",
                            "yellow"
                        ]
                    }
                ],
                bridgeLabel: "REACT + TS · useContractStore.ts",
                outputNodes: [
                    {
                        step: "OUT A · VIEWER",
                        title: "PDF Highlights",
                        subtitle: "ContractViewer · HighlightLayer"
                    },
                    {
                        step: "OUT B · NEGOTIATE",
                        title: "Diff & Pushback",
                        subtitle: "ClauseDiff · CounterArguments"
                    },
                    {
                        step: "OUT C · EXPORT",
                        title: "Redlined File",
                        subtitle: "AiScratchpad · ExportModal"
                    }
                ],
                footerLeft: "WORKFLOW ARCHITECTURE · TEXT-LAYER PDF AGENT",
                footerRight: "STRICT ZOD JSON"
            },
            architecture: [
                {
                    index: "01",
                    label: "BACKEND PIPELINE",
                    description: "Node.js and Express orchestrating index.js, ingestion.js, parser.js, search.js, and analyze.js, backed by utils/retry.js for resilient LLM calls and sample.pdf for repeatable testing."
                },
                {
                    index: "02",
                    label: "ZOD SCHEMA",
                    description: "parser.js exports documentAnalysisSchema (scratchpad_summary, general_response, findings[] with index, severity_color enum of red/orange/yellow, exact_quote, and ai_response) via StructuredOutputParser.fromZodSchema."
                },
                {
                    index: "03",
                    label: "VIEWER & STATE",
                    description: "React, TypeScript, and Vite shell with centralized state (useContractStore.ts, contract.ts), risk-posture selection (Defensive / Balanced / Aggressive), LandingPage, UploadZone, ContractViewer, and PDFHighlightLayer."
                },
                {
                    index: "04",
                    label: "NEGOTIATION FLOW",
                    description: "ClauseDiffCard for comparing clause edits, CounterArgumentsPanel for pushback points, AiScratchpad for drafting notes, and RedlinedExportModal for exporting revised contracts—plus Login, Settings, Toast, and Oxlint config."
                }
            ],
            stack: [
                "Node.js",
                "Express",
                "Gemini 1.5 Flash",
                "LangChain",
                "Zod",
                "React",
                "TypeScript",
                "Vite",
                "Oxlint"
            ]
        }
    },
    {
        id: "dev-assist-ai",
        index: "04",
        category: "NIAT_BUILT_TO_SHIP · FULL_STACK_AI",
        year: "2026",
        accent: "#31b497",
        title: "Dev Assist AI",
        role: "Full-Stack AI · NIAT Hackathon (Built-To-Ship)",
        tagline: "Repo-aware full-stack AI platform combining automated system architecture blueprinting (nodes, schemas, APIs, Docker Compose) with grounded DevOps incident triage from live GitHub commits.",
        techStack: [
            "React",
            "Node.js / Express",
            "Gemini",
            "Supabase"
        ],
        liveUrl: "",
        githubUrl: "https://github.com/shreyaskaraiya321/NIAT-hackathon-build-to-ship",
        screens: [
            {
                id: "01",
                label: "Engineering Hero",
                src: "/images/Devassist01.jpg",
                caption: "Dark minimalist landing page introducing repo-aware system design and institutionalized DevOps intelligence."
            },
            {
                id: "02",
                label: "Architect Workspace",
                src: "/images/Devassist02.png",
                caption: "Interactive architecture planner accepting product specs, traffic presets, and optional GitHub repository URLs."
            },
            {
                id: "03",
                label: "Institutional Brain",
                src: "/images/Devassist03.png",
                caption: "Grounded DevOps and incident-triage interface inspecting the 10 most recent live GitHub commits without hallucinating."
            },
            {
                id: "04",
                label: "JSON Blueprints & Specs",
                src: "/images/Devassist0104.png",
                caption: "Structured system blueprint cards displaying service nodes, SQL/MongoDB schemas, API routes, cost estimates, and Docker Compose output."
            }
        ],
        caseStudy: {
            meta: {
                event: "NIAT Built-To-Ship",
                year: "2026",
                role: "Full-Stack AI",
                model: "gemini-3.6-flash"
            },
            overviewLead: "A full-stack, repo-aware web application built for NIAT Built-To-Ship that combines AI-assisted system design with grounded DevOps incident triage.",
            overviewDetail: "Built around two dedicated Express endpoints and live GitHub inspection, Dev Assist AI moves seamlessly from early-stage architecture planning to answering real incident questions without hallucinating beyond the repository's actual commit history.",
            architectureHeading: "CORE MODES & INFRASTRUCTURE",
            dualModeWorkflow: {
                headerLeft: "01 / WORKFLOW — NIAT BUILT-TO-SHIP",
                headerRight: "04 / 06",
                pipelineLabel: "DUAL-MODE WORKFLOW · REPO-AWARE API",
                deployLabel: "VERCEL · RENDER",
                lanes: [
                    {
                        input: {
                            label: "INPUT A",
                            title: "Specs & Traffic",
                            subtitle: "+ optional repo URL"
                        },
                        processor: {
                            label: "POST /api/architect",
                            labelAccent: true,
                            title: "Architect Mode",
                            subtitle: "Reads langs & root files"
                        },
                        output: {
                            label: "JSON BLUEPRINT",
                            title: "Nodes · Schemas · APIs",
                            subtitle: "Cost est. · Docker Compose"
                        }
                    },
                    {
                        input: {
                            label: "INPUT B",
                            title: "GitHub Repo",
                            subtitle: "Last 10 live commits"
                        },
                        processor: {
                            label: "POST /api/ops-brain",
                            labelAccent: true,
                            title: "Institutional Brain",
                            subtitle: "Grounded commit Q&A"
                        },
                        output: {
                            label: "TRIAGE OUTPUT",
                            title: "DevOps & Incidents",
                            subtitle: "Strict commit-history only"
                        }
                    }
                ],
                infraNodes: [
                    {
                        title: "GITHUB OAUTH",
                        subtitle: "7-day JWT sessions"
                    },
                    {
                        title: "@google/genai",
                        subtitle: "gemini-3.6-flash",
                        inverted: true
                    },
                    {
                        title: "SUPABASE STORE",
                        subtitle: "Profiles · Blueprints · Chats"
                    }
                ],
                footerLeft: "WORKFLOW ARCHITECTURE · SYSTEM DESIGN & OPS",
                footerRight: "GEMINI · SUPABASE"
            },
            architecture: [
                {
                    index: "01",
                    label: "ARCHITECT MODE",
                    description: "POST /api/architect accepts product specs, traffic presets, and optional GitHub repository URLs (reading languages and root files) to generate structured JSON blueprints with service nodes, SQL/MongoDB schemas, API routes, cost estimates, and Docker Compose output."
                },
                {
                    index: "02",
                    label: "INSTITUTIONAL BRAIN",
                    description: "POST /api/ops-brain inspects the 10 most recent live GitHub commits for grounded DevOps and incident-triage Q&A, constrained strictly to repository commit history."
                },
                {
                    index: "03",
                    label: "AUTH & PERSISTENCE",
                    description: "GitHub OAuth with 7-day JWT sessions paired with Supabase storage for user profiles, saved architecture blueprints, and incident-triage chat history."
                },
                {
                    index: "04",
                    label: "MODEL & DEPLOYMENT",
                    description: "Powered by @google/genai with gemini-3.6-flash on a Node.js / Express API and React frontend, deployed across Vercel and Render."
                }
            ],
            stack: [
                "React",
                "Node.js",
                "Express",
                "@google/genai",
                "gemini-3.6-flash",
                "GitHub OAuth",
                "JWT",
                "Supabase",
                "Docker Compose",
                "Vercel",
                "Render"
            ]
        }
    },
    {
        id: "flashmedia",
        index: "05",
        category: "CLIENT WEBSITE · FREELANCE",
        year: "2026",
        accent: "#e9b50b",
        title: "Flash Media",
        role: "Frontend & Brand Web Development · Client",
        tagline: "Editorial portfolio and production showcase built for Flash Media, an independent film production house.",
        techStack: [
            "Next.js / Web",
            "Responsive UI",
            "Editorial Design",
            "SEO"
        ],
        liveUrl: "https://flashmediaproduction.in",
        githubUrl: "",
        screens: [
            {
                id: "01",
                label: "Hero & Showcase",
                src: "/images/flashmedia.jpg",
                caption: "Editorial landing experience highlighting independent film work, bold typography, and client inquiry flow."
            }
        ],
        highlights: {
            summary: "Client website built for Flash Media, an independent film production house, delivering a high-contrast showcase and live deployment optimized for search discoverability.",
            keyFeatures: [
                "Editorial typography and dark presentation tailored to independent film work.",
                "Dedicated portfolio showcase for production projects.",
                "Responsive layout across desktop and mobile screens.",
                "Direct client inquiry flow with configured domain and live SEO setup."
            ],
            architecture: [
                "End-to-end client delivery covering UI implementation, domain configuration, and production deployment.",
                "Search-optimized page structure and lightweight responsive presentation."
            ]
        }
    },
    {
        id: "usafe",
        index: "06",
        category: "CLIENT WEBSITE · FREELANCE",
        year: "2026",
        accent: "#31b497",
        title: "U-Safe Solutions",
        role: "Web Development & Content Architecture · Client",
        tagline: "Commercial website for U-Safe Solutions Inc., presenting food safety sanitation chemicals, equipment sales, and onsite microbial air sampling services.",
        techStack: [
            "Web Development",
            "Client Delivery",
            "Information Architecture",
            "SEO"
        ],
        liveUrl: "https://usafe-solutions.com",
        githubUrl: "",
        screens: [
            {
                id: "01",
                label: "Services & Catalog",
                src: "/images/usafe.png",
                caption: "Clean B2B service navigation covering food manufacturing sanitation products, chemicals, and onsite services."
            }
        ],
        highlights: {
            summary: "Commercial client site engineered for U-Safe Solutions Inc. to organize food safety sanitation products, equipment, and onsite services into a clear B2B web presence.",
            keyFeatures: [
                "Clear B2B service catalog spanning sanitation chemicals and equipment sales.",
                "Dedicated pages for food safety and onsite microbial air sampling services.",
                "Clean, conversion-focused navigation for commercial buyers.",
                "SEO-configured live deployment with custom domain setup."
            ],
            architecture: [
                "Full freelance delivery covering site build, domain configuration, and search optimization.",
                "Structured information architecture designed for quick B2B service discovery."
            ]
        }
    }
];
const ARCHIVE_PROJECTS = [
    {
        id: "squadlink",
        index: "01",
        title: "SquadLink",
        category: "Platform · Web App",
        tagline: "Esports & Gaming Identity Platform",
        image: "/images/squadlink.jpg",
        demoUrl: "https://squadlink.in",
        githubUrl: ""
    },
    {
        id: "dreamscape",
        index: "02",
        title: "DreamScape Wallpapers",
        category: "Web · WordPress",
        tagline: "Digital Wallpaper Gallery",
        image: "/images/dreamscape.jpg",
        demoUrl: "https://dev-dream-scape-wallpapers.pantheonsite.io/",
        githubUrl: ""
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0pab2ga._.js.map