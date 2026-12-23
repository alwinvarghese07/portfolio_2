import { lazy, Suspense } from "react";
import linkedinIcon from "../assets/images/linkedin.webp";
import instagramIcon from "../assets/images/insta.webp";
const FooterPlayground = lazy(() => import("./FooterPlayground"));

const EMAIL = "alwin.varghese.saji@gmail.com";

export default function Footer({ hideBorder = false }: { hideBorder?: boolean }) {
    return (
        <footer id="contact" className={`w-full max-w-[800px] mx-auto overflow-hidden ${hideBorder ? "pt-2" : "mt-20 pt-10 border-t border-[#D0D0D0]"}`}>
            <div className="w-full">
                {/* ── Conversation & Socials (Footer Content) ── */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 mt-6">
                    {/* Left side */}
                    <div className="flex flex-col gap-1.5">
                        <h2 className="type-card-heading text-[22px] md:text-[24px] leading-tight text-[#1A1A1A]">
                            Glad you made it this far.
                        </h2>
                        <p className="type-body-secondary text-[14px] md:text-[14.5px] leading-normal text-[#666]">
                            Hope something here sparked an idea or at least left you curious.
                        </p>
                    </div>

                    {/* Right side */}
                    <div className="flex flex-col items-start md:items-end gap-2 text-left md:text-right">
                        <span className="type-body-secondary text-[14px] md:text-[14.5px] leading-normal text-[#666]">
                            Let&apos;s keep the conversation going.
                        </span>
                        <div className="flex items-center gap-0">
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://linkedin.com/in/alwinvarghesesaji"
                                aria-label="Alwin's LinkedIn Profile"
                                className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-black/[0.04] active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BEB]"
                            >
                                <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6 object-contain" />
                            </a>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.instagram.com/alweece/"
                                aria-label="Alwin's Instagram Profile"
                                className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-black/[0.04] active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BEB]"
                            >
                                <img src={instagramIcon} alt="Instagram" className="w-6 h-6 object-contain" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* ── Centered Prominent Email ── */}
                <div className="w-full mt-12 sm:mt-16 mb-6 sm:mb-8 flex items-center justify-center">
                    <a
                        href={`mailto:${EMAIL}`}
                        className="text-[clamp(0.95rem,2.8vw,1.5rem)] font-semibold tracking-[-0.025em] leading-none text-[#111111] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BEB] focus-visible:rounded-sm"
                    >
                        {EMAIL}
                    </a>
                </div>

                {/* ── Copyright Line: directly below email ── */}
                <div className="w-full mb-2 sm:mb-3 flex justify-center">
                    <span className="type-caption text-[#666]">
                        © Alwin Varghese Saji, 2026
                    </span>
                </div>

                {/* ── Interactive Physics Blocks: at the very bottom touching edge ── */}
                <div className="w-full pb-0 mb-0">
                    <Suspense fallback={<div className="w-full h-[280px]" />}>
                        <FooterPlayground />
                    </Suspense>
                </div>
            </div>
        </footer>
    );
}
