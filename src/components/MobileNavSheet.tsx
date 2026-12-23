import { useEffect, useRef, type RefObject, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import logoMonogram from "../assets/images/logo_monogram.png";

export type NavItemId = "home" | "works" | "about" | "contact";

const NAV_ITEMS: { id: NavItemId; label: string; to: string; hash: string }[] = [
    { id: "home", label: "Home", to: "/#home", hash: "#home" },
    { id: "works", label: "Works", to: "/#works", hash: "#works" },
    { id: "about", label: "About", to: "/#about", hash: "#about" },
    { id: "contact", label: "Contact", to: "/#contact", hash: "#contact" },
];

let cachedSupportsDisplayTransition: boolean | undefined;
function canTransitionDisplay(): boolean {
    if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
    if (
        typeof window === "undefined" ||
        !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
        !document.body
    ) {
        return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    void getComputedStyle(probe).display;
    probe.style.display = "none";
    cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
    return (
        typeof window !== "undefined" &&
        Boolean(window.CSS?.supports?.("overlay", "auto")) &&
        canTransitionDisplay()
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export async function closeNavSheet(dialog: HTMLDialogElement): Promise<void> {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
        dialog.setAttribute("data-closing", "");
        const animations = dialog.getAnimations({ subtree: true });
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => window.setTimeout(resolve, 400)),
            ]);
        }
        if (!dialog.hasAttribute("data-closing")) return;
        dialog.removeAttribute("data-closing");
    }
    dialog.close();
}

// eslint-disable-next-line react-refresh/only-export-components
export function openNavSheet(dialog: HTMLDialogElement | null): void {
    if (!dialog || dialog.open) return;
    dialog.removeAttribute("data-closing");
    dialog.showModal();
}

interface MobileNavTriggerProps {
    onClick: () => void;
    "aria-label"?: string;
}

export function MobileNavTrigger({
    onClick,
    "aria-label": ariaLabel = "Open navigation menu",
}: MobileNavTriggerProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-haspopup="dialog"
            aria-label={ariaLabel}
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-full text-[#1A1A1A] hover:bg-black/[0.05] active:bg-black/[0.08] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BEB]"
        >
            <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
        </button>
    );
}

interface MobileNavSheetProps {
    dialogRef: RefObject<HTMLDialogElement | null>;
    activeSection: NavItemId;
    onSelectSection?: (e: MouseEvent<HTMLAnchorElement>, id: NavItemId) => void;
    onSelectContact?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export default function MobileNavSheet({
    dialogRef,
    activeSection,
    onSelectSection,
    onSelectContact,
}: MobileNavSheetProps) {
    const panelRef = useRef<HTMLDivElement | null>(null);
    const closeBtnRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const onCancel = (e: Event) => {
            e.preventDefault();
            void closeNavSheet(dialog);
        };

        const onClose = () => {
            dialog.removeAttribute("data-closing");
            dialog.returnValue = "";
        };

        dialog.addEventListener("cancel", onCancel);
        dialog.addEventListener("close", onClose);

        // Allow light-dismiss when tapping outside the visible sheet panel or floating close button
        let pressedOutside = false;
        const isOutsideSheet = (e: PointerEvent) => {
            const panel = panelRef.current;
            const closeBtn = closeBtnRef.current;
            const insideRect = (el: Element | null) => {
                if (!el) return false;
                const r = el.getBoundingClientRect();
                return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
            };
            return !insideRect(panel) && !insideRect(closeBtn);
        };

        const onPointerDown = (e: PointerEvent) => {
            pressedOutside = isOutsideSheet(e);
        };
        const onPointerUp = (e: PointerEvent) => {
            if (pressedOutside && isOutsideSheet(e)) {
                void closeNavSheet(dialog);
            }
            pressedOutside = false;
        };

        dialog.addEventListener("pointerdown", onPointerDown);
        dialog.addEventListener("pointerup", onPointerUp);

        // Auto-close sheet if viewport expands past mobile breakpoint into tablet inline nav
        const tabletMq = window.matchMedia("(min-width: 640px)");
        const onViewportChange = (e: MediaQueryListEvent) => {
            if (e.matches && dialog.open) {
                dialog.removeAttribute("data-closing");
                dialog.close();
            }
        };
        tabletMq.addEventListener("change", onViewportChange);

        return () => {
            dialog.removeEventListener("cancel", onCancel);
            dialog.removeEventListener("close", onClose);
            dialog.removeEventListener("pointerdown", onPointerDown);
            dialog.removeEventListener("pointerup", onPointerUp);
            tabletMq.removeEventListener("change", onViewportChange);
        };
    }, [dialogRef]);

    const handleClose = () => {
        const dialog = dialogRef.current;
        if (dialog) void closeNavSheet(dialog);
    };

    return (
        <dialog
            ref={dialogRef}
            aria-label="Navigation menu"
            {...({ closedby: "any" } as Record<string, string>)}
            className="mobile-nav-sheet sm:hidden font-roobert"
        >
            {/* Floating circular close button centered above the sheet */}
            <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="mb-3.5 w-12 h-12 rounded-full bg-white text-[#1A1A1A] border border-black/[0.06] shadow-[0_8px_24px_-4px_rgba(0,0,0,0.18)] inline-flex items-center justify-center shrink-0 hover:bg-[#F7F8FA] active:scale-95 transition-[transform,background-color] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BEB]"
            >
                <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M6.5 6.5l11 11" />
                    <path d="M17.5 6.5l-11 11" />
                </svg>
            </button>

            {/* White editorial bottom sheet surface */}
            <div
                ref={panelRef}
                className="w-full bg-white rounded-t-[20px] border-t border-black/[0.06] shadow-[0_-12px_40px_-16px_rgba(0,0,0,0.14)] overflow-y-auto overscroll-contain px-6 pt-6 pb-[max(2.25rem,env(safe-area-inset-bottom))]"
            >
                <div className="mb-6">
                    <img
                        src={logoMonogram}
                        alt="Alwin Varghese Saji"
                        className="h-[26px] w-auto object-contain select-none"
                    />
                </div>

                <nav aria-label="Primary navigation">
                    <ul className="flex flex-col items-start gap-2">
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeSection === item.id;
                            const itemClassName = `inline-block py-1 text-[28px] leading-[1.2] tracking-[-0.025em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BEB] focus-visible:rounded-sm ${
                                isActive
                                    ? "text-[#168BEB] font-medium"
                                    : "text-[#1A1A1A] font-normal hover:text-[#168BEB] active:text-[#168BEB]"
                            }`;

                            return (
                                <li key={item.id}>
                                    {onSelectSection ? (
                                        <a
                                            href={item.hash}
                                            aria-current={isActive ? "page" : undefined}
                                            onClick={(e) => {
                                                handleClose();
                                                onSelectSection(e, item.id);
                                            }}
                                            className={itemClassName}
                                        >
                                            {item.label}
                                        </a>
                                    ) : item.id === "contact" && onSelectContact ? (
                                        <a
                                            href={item.hash}
                                            onClick={(e) => {
                                                handleClose();
                                                onSelectContact(e);
                                            }}
                                            className={itemClassName}
                                        >
                                            {item.label}
                                        </a>
                                    ) : (
                                        <Link
                                            to={item.to}
                                            aria-current={isActive ? "page" : undefined}
                                            onClick={handleClose}
                                            className={itemClassName}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </dialog>
    );
}
