import orders from "../../assets/images/order_flow.webp";
import myorders from "../../assets/images/myorders_flow.webp";
import lowFidelity from "../../assets/images/sketches.webp";
import Reveal from "../reveal";
import notif from "../../assets/videos/notif.mp4";
import liveTracking from "../../assets/videos/live_tracking.mp4";
import orderlive from "../../assets/videos/order_live.mp4";
import hifi from "../../assets/images/hifi_designs.webp";
import td_1 from "../../assets/images/td_1.webp";
import td_2 from "../../assets/images/td_2.webp";
import laundrymate from "../../assets/images/laundrymate.webp";
import spincycles from "../../assets/images/spincycles.webp";
import uclean from "../../assets/images/uclean.webp";
import emptyState1 from "../../assets/images/empty_bag.webp";
import emptyState2 from "../../assets/images/no_slot.webp";
import FigmaHighlight from "../FigmaHighlight";
import { EditorialDivider } from "../EditorialGrid";
import ViewportVideo from "../ViewportVideo";

export default function TumbledryContent() {
    return (
        <div className="w-full flex flex-col gap-10 sm:gap-14 md:gap-18 font-roobert text-[#171A22]">
            {/* ── 1. PRODUCT OVERVIEW ── */}
            <Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-4 border-b border-black/[0.06] text-left divide-y sm:divide-y-0 sm:divide-x divide-black/[0.06]">
                    <div className="flex flex-col gap-1 pt-2 sm:pt-0">
                        <span className="text-[11.5px] uppercase tracking-wider text-[#717680] font-semibold mb-1">Role</span>
                        <span className="text-[15px] sm:text-[16px] font-semibold text-[#171A22]">Product Designer</span>
                    </div>
                    <div className="flex flex-col gap-1 pt-4 sm:pt-0 sm:pl-6">
                        <span className="text-[11.5px] uppercase tracking-wider text-[#717680] font-semibold mb-1">Platform</span>
                        <span className="text-[15px] sm:text-[16px] font-semibold text-[#171A22]">iOS & Android App</span>
                    </div>
                    <div className="flex flex-col gap-1 pt-4 sm:pt-0 sm:pl-6">
                        <span className="text-[11.5px] uppercase tracking-wider text-[#717680] font-semibold mb-1">Focus</span>
                        <span className="text-[15px] sm:text-[16px] font-semibold text-[#171A22]">UX Research, UI Design, Prototyping</span>
                    </div>
                </div>
            </Reveal>

            <EditorialDivider />

            {/* ── 01 / CONTEXT ── */}
            <Reveal>
                <section id="context" className="flex flex-col gap-6">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>01 / CONTEXT</FigmaHighlight>
                        </p>
                    </div>
                    <div className="flex flex-col md:flex-row items-start bg-[#FBFBFB] p-7 sm:p-10 md:p-12 rounded-3xl md:rounded-4xl gap-6 md:gap-10 border-0 shadow-none">
                        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight shrink-0 md:max-w-[280px]">
                            The Current Experience
                        </h2>
                        <div className="flex flex-col gap-4 text-[15px] sm:text-[16px] text-[#596272] leading-relaxed">
                            <p>
                                Tumbledry provides a mobile app that allows users to schedule laundry pickups and deliveries. However, reviewing the product revealed several gaps in the overall experience - from booking and pricing visibility to order clarity and payment expectations.
                            </p>
                            <p>
                                In the current flow, selecting a service leads directly to choosing a pickup slot, and tapping 'Schedule Pickup' immediately confirms the order without a review step. Users are not prompted to specify garment details, pricing is hidden within the navigation menu, and payment expectations are not communicated during booking. Together, these issues create a lack of transparency in the service journey.
                            </p>
                        </div>
                    </div>
                </section>
            </Reveal>

            <EditorialDivider />

            {/* ── 02 / RESEARCH ── */}
            <Reveal>
                <section id="research" className="flex flex-col gap-6 sm:gap-8">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>02 / RESEARCH</FigmaHighlight>
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
                        <div className="flex flex-col gap-4">
                            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight">
                                Digging deeper
                            </h2>
                            <p className="text-[17px] sm:text-[19px] text-[#3F4856] font-normal leading-relaxed">
                                To better understand the current experience, I audited the Tumbledry mobile app and walked through the entire lifecycle of a laundry order - from selecting a service to scheduling pickup and tracking the order. This helped uncover friction points, inconsistencies, and areas where the experience could be simplified or made more transparent.
                            </p>
                            <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed">
                                In addition, I explored a few other laundry service apps to understand how similar platforms communicate pricing, order details, and booking confirmations during the scheduling process. Comparing these experiences helped identify common patterns, usability gaps, and opportunities to create a more seamless and trustworthy booking flow.
                            </p>
                            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                                {/* Competitor Logos */}
                                <div className="h-16 w-16 sm:h-18 sm:w-18 flex items-center justify-center p-2 rounded-2xl bg-[#FBFBFB] border-0 shadow-none transition-shadow">
                                    <img src={laundrymate} alt="LaundryMate logo" loading="lazy" className="w-full h-full object-contain rounded-xl" />
                                </div>
                                <div className="h-16 w-16 sm:h-18 sm:w-18 flex items-center justify-center p-2 rounded-2xl bg-[#FBFBFB] border-0 shadow-none transition-shadow">
                                    <img src={spincycles} alt="Spin Cycles logo" loading="lazy" className="w-full h-full object-contain rounded-xl" />
                                </div>
                                <div className="h-16 w-16 sm:h-18 sm:w-18 flex items-center justify-center p-2 rounded-2xl bg-[#FBFBFB] border-0 shadow-none transition-shadow">
                                    <img src={uclean} alt="UClean logo" loading="lazy" className="w-full h-full object-contain rounded-xl" />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <img src={td_2} alt="Tumbledry mobile app audit screen 1" loading="lazy" className="rounded-2xl w-full h-full object-contain" />
                            <img src={td_1} alt="Tumbledry mobile app audit screen 2" loading="lazy" className="rounded-2xl w-full h-full object-contain" />
                        </div>
                    </div>
                </section>
            </Reveal>

            <EditorialDivider />

            {/* ── 03 / INSIGHTS ── */}
            <Reveal>
                <section id="insights" className="flex flex-col gap-6">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>03 / INSIGHTS</FigmaHighlight>
                        </p>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight">
                        Key Insights
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-4 border-t border-black/[0.06]">
                        <div className="flex flex-col">
                            <span className="text-[11px] font-mono text-[#717680] block mb-2 font-medium">01 - Price Clarity</span>
                            <h3 className="text-[16px] font-semibold text-[#171A22] mb-1.5">Upfront cost transparency</h3>
                            <p className="text-[13.5px] sm:text-[14px] text-[#596272] leading-relaxed">
                                Users need to understand the expected cost before scheduling a pickup. Hidden or deferred pricing creates hesitation during the booking decision.
                            </p>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] font-mono text-[#717680] block mb-2 font-medium">02 - Service Details</span>
                            <h3 className="text-[16px] font-semibold text-[#171A22] mb-1.5">Item specification</h3>
                            <p className="text-[13.5px] sm:text-[14px] text-[#596272] leading-relaxed">
                                Capturing garment type and approximate load details upfront ensures users know what service tiers and treatments are being applied.
                            </p>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] font-mono text-[#717680] block mb-2 font-medium">03 - Order Review</span>
                            <h3 className="text-[16px] font-semibold text-[#171A22] mb-1.5">Confirmation step</h3>
                            <p className="text-[13.5px] sm:text-[14px] text-[#596272] leading-relaxed">
                                Adding a dedicated summary step before scheduling prevents accidental requests and lets users verify pickup windows and estimated charges.
                            </p>
                        </div>
                    </div>
                </section>
            </Reveal>

            <EditorialDivider />

            {/* ── 04 / IDEATION ── */}
            <Reveal>
                <section id="ideation" className="flex flex-col gap-6 sm:gap-8">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>04 / IDEATION</FigmaHighlight>
                        </p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight">
                            Low Fidelity & Flows
                        </h2>
                        <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed max-w-[800px]">
                            With the key insights identified, the next step was to explore ways to simplify the booking experience while improving transparency for users. Early wireframes focused on restructuring the scheduling flow, surfacing pricing at the right moment, capturing essential service details such as garment types, and introducing a confirmation step before placing an order.
                        </p>
                    </div>
                    <div className="flex flex-col gap-8 mt-2">
                        <div className="flex flex-col gap-3">
                            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#171A22]">Order Flow</h3>
                            <img src={orders} alt="Order Flow" loading="lazy" className="w-full h-auto rounded-2xl md:rounded-3xl object-cover" />
                        </div>
                        <div className="flex flex-col gap-3">
                            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#171A22]">My Orders Flow</h3>
                            <img src={myorders} alt="My Orders Flow" loading="lazy" className="w-full h-auto rounded-2xl md:rounded-3xl object-cover" />
                        </div>
                        <div className="flex flex-col gap-3">
                            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#171A22]">Sketches</h3>
                            <img src={lowFidelity} alt="Sketches" loading="lazy" className="w-full h-auto rounded-2xl md:rounded-3xl object-cover" />
                        </div>
                    </div>
                </section>
            </Reveal>

            <EditorialDivider />

            {/* ── 05 / DESIGN SOLUTION ── */}
            <Reveal>
                <section id="design-solution" className="flex flex-col gap-6 sm:gap-8">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>05 / DESIGN SOLUTION</FigmaHighlight>
                        </p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight">
                            High Fidelity Transformation
                        </h2>
                        <div className="flex flex-col gap-3">
                            <p className="text-[17px] sm:text-[19px] text-[#3F4856] font-normal leading-relaxed max-w-[800px]">
                                Building on the early wireframes, the concepts were translated into a complete high-fidelity redesign of the Tumbledry mobile experience. The focus was to create a clearer and more structured service journey, ensuring users could understand what they were booking at every step of the process.
                            </p>
                            <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed max-w-[800px]">
                                The redesigned flow surfaces pricing earlier, captures important service details such as garment types, and introduces a confirmation step before scheduling pickup. Improvements were also made to navigation, order tracking, and information hierarchy to make the overall experience feel more transparent and predictable while keeping the booking process simple.
                            </p>
                        </div>
                    </div>
                    <img src={hifi} alt="High Fidelity Screens" loading="lazy" className="w-full h-auto rounded-3xl md:rounded-4xl mt-2" />
                </section>
            </Reveal>

            <EditorialDivider />

            {/* ── 06 / EMPTY STATES ── */}
            <Reveal>
                <section id="empty-states" className="flex flex-col gap-6 sm:gap-8">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>06 / EMPTY STATES</FigmaHighlight>
                        </p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight">
                            Empty States
                        </h2>
                        <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed max-w-[800px]">
                            Empty states play a crucial role in guiding users when there's no data to display. I designed them to be informative yet visually engaging, ensuring users understand what to do next.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div className="rounded-3xl md:rounded-4xl overflow-hidden bg-[#FBFBFB] border-0 shadow-none flex items-center justify-center p-6 md:p-8">
                            <img
                                src={emptyState1}
                                alt="Empty State Placeholder 1"
                                loading="lazy"
                                className="w-full max-h-[520px] object-contain rounded-2xl"
                            />
                        </div>
                        <div className="rounded-3xl md:rounded-4xl overflow-hidden bg-[#FBFBFB] border-0 shadow-none flex items-center justify-center p-6 md:p-8">
                            <img
                                src={emptyState2}
                                alt="Empty State Placeholder 2"
                                loading="lazy"
                                className="w-full max-h-[520px] object-contain rounded-2xl"
                            />
                        </div>
                    </div>
                </section>
            </Reveal>

            <EditorialDivider />

            {/* ── 07 / EXPERIENCE MOMENTS ── */}
            <section id="experience-moments" className="flex flex-col gap-8 md:gap-10">
                <Reveal>
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>07 / EXPERIENCE MOMENTS</FigmaHighlight>
                        </p>
                    </div>
                </Reveal>

                {/* Moment 1 */}
                <Reveal>
                    <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-8 group">
                        <div className="md:w-5/12 flex flex-col justify-center gap-4 p-7 sm:p-9 md:p-10 bg-[#FBFBFB] rounded-3xl md:rounded-4xl border-0 shadow-none">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-[#171A22] tracking-tight">Booking Experience</h2>
                            <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed">
                                A clearer booking flow that gives users visibility into pricing and order details before scheduling a pickup.
                            </p>
                            <ul className="flex flex-col gap-2.5 text-[14px] text-[#424B59] leading-relaxed list-disc pl-5">
                                <li>Pricing is surfaced earlier in the booking flow</li>
                                <li>Users can add garment details before confirming</li>
                                <li>A confirmation step prevents accidental bookings</li>
                            </ul>
                        </div>
                        <div className="md:w-7/12 w-full rounded-3xl md:rounded-4xl overflow-hidden bg-stone-900 min-h-[340px] sm:min-h-[400px] flex items-center justify-center border-0 shadow-none relative">
                            <ViewportVideo src={orderlive} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                    </div>
                </Reveal>

                {/* Moment 2 */}
                <Reveal>
                    <div className="flex flex-col md:flex-row-reverse items-stretch gap-6 md:gap-8 group">
                        <div className="md:w-5/12 flex flex-col justify-center gap-4 p-7 sm:p-9 md:p-10 bg-[#FBFBFB] rounded-3xl md:rounded-4xl border-0 shadow-none">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-[#171A22] tracking-tight">Live Tracking</h2>
                            <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed">
                                A simple tracking experience that keeps users informed about the progress of their laundry order.
                            </p>
                            <ul className="flex flex-col gap-2.5 text-[14px] text-[#424B59] leading-relaxed list-disc pl-5">
                                <li>Visual order status shows the current stage of the service</li>
                                <li>Users can quickly check pickup, processing, and delivery updates</li>
                                <li>Order details remain accessible throughout the journey</li>
                            </ul>
                        </div>

                        <div className="md:w-7/12 w-full rounded-3xl md:rounded-4xl overflow-hidden bg-stone-900 min-h-[340px] sm:min-h-[400px] flex items-center justify-center border-0 shadow-none relative">
                            <ViewportVideo src={liveTracking} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                    </div>
                </Reveal>

                {/* Moment 3 */}
                <Reveal>
                    <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-8 group">
                        <div className="md:w-5/12 flex flex-col justify-center gap-4 p-7 sm:p-9 md:p-10 bg-[#FBFBFB] rounded-3xl md:rounded-4xl border-0 shadow-none">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-[#171A22] tracking-tight">Notifications</h2>
                            <p className="text-[15px] sm:text-[16px] text-[#596272] leading-relaxed">
                                Timely updates keep users aware of important events without needing to constantly check the app.
                            </p>
                            <ul className="flex flex-col gap-2.5 text-[14px] text-[#424B59] leading-relaxed list-disc pl-5">
                                <li>Pickup reminders help users prepare their laundry</li>
                                <li>Status updates notify users as the order progresses</li>
                                <li>Delivery alerts inform users when the order is ready</li>
                            </ul>
                        </div>
                        <div className="md:w-7/12 w-full rounded-3xl md:rounded-4xl overflow-hidden bg-[#CFEBFF] min-h-[340px] sm:min-h-[400px] flex items-center justify-center relative">
                            <ViewportVideo src={notif} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                    </div>
                </Reveal>
            </section>

            <EditorialDivider />

            {/* ── 08 / TAKEAWAY ── */}
            <Reveal>
                <section id="takeaway" className="flex flex-col gap-6">
                    <div>
                        <p className="type-metadata font-semibold tracking-wider text-[#777] uppercase">
                            <FigmaHighlight>08 / TAKEAWAY</FigmaHighlight>
                        </p>
                    </div>
                    <div className="bg-[#FBFBFB] text-[#171A22] rounded-3xl md:rounded-4xl p-8 sm:p-12 md:p-14 flex flex-col gap-6 border-0 shadow-none">
                        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-[#171A22] tracking-tight leading-tight">Key Takeaway</h2>
                        <div className="flex flex-col gap-4 text-[15px] sm:text-[16px] text-[#596272] leading-relaxed">
                            <p>
                                Redesigning the Tumbledry experience highlighted how important transparency is in service-based products. When users are booking a service that involves cost and physical pickup, they need clear visibility into what they are scheduling and what it will cost.
                            </p>
                            <p>
                                This project also reinforced the value of structuring complex flows into simple, predictable steps. By surfacing pricing earlier, capturing service details, and introducing a confirmation step, the overall booking experience becomes easier to understand and more trustworthy.
                            </p>
                        </div>
                    </div>
                </section>
            </Reveal>
        </div>
    );
}
