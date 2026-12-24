import { useEffect, useRef } from 'react';
import ferrariCursor from '../assets/images/ferrari_cursor.png';

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const roundCursorRef = useRef<HTMLDivElement>(null);
    const pillCursorRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    // Interaction states using refs
    const isVisible = useRef(false);
    const isHoveringBento = useRef(false);
    const isClickable = useRef(false);
    const isMouseDownRef = useRef(false);
    const isScrollbarDragging = useRef(false);
    const currentText = useRef<string | null>(null);

    // Position tracking
    const mousePos = useRef({ x: 0, y: 0 });
    const cursorPos = useRef({ x: 0, y: 0 });

    // F1 Launch Interaction States
    const isHolding = useRef(false);
    const holdStartTime = useRef(0);
    const holdStartPos = useRef({ x: 0, y: 0 });
    const holdProgress = useRef(0);
    const isLaunching = useRef(false);
    const launchStartTime = useRef(0);
    const launchOrigin = useRef({ x: 0, y: 0 });
    const launchOffset = useRef({ x: 0, y: 0 });
    const isRecovering = useRef(false);
    const recoverStartTime = useRef(0);
    const lastFrameTime = useRef(0);

    useEffect(() => {
        lastFrameTime.current = performance.now();
        const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (isTouchOnly) {
            if (cursorRef.current) cursorRef.current.style.display = 'none';
            return;
        }
        document.documentElement.classList.add('custom-cursor-active');

        const isInteractive = (target: HTMLElement | null): boolean => {
            if (!target) return false;
            return !!target.closest(
                "a, button, input, textarea, select, [role='button'], [data-cursor], [draggable='true'], iframe, video, audio, [contenteditable='true'], nav, header, [data-physics-playground]"
            );
        };

        const TEXT_SELECTOR = "h1, h2, h3, h4, h5, h6, p, span, li, blockquote, figcaption, article, cite, code, pre, label, small, strong, em, b, i, u, mark, [class*='type-'], .select-text, dd, dt";

        const isSelectableTextOrContent = (_e: MouseEvent | PointerEvent, target: HTMLElement | null): boolean => {
            if (!target) return false;

            // 1. Any active text selection currently exists on the page
            const sel = window.getSelection();
            if (sel && (!sel.isCollapsed || sel.toString().trim().length > 0)) {
                return true;
            }

            // 2. Fast check: is target or ancestor a typography or text-containing element?
            const textAncestor = target.closest(TEXT_SELECTOR) as HTMLElement | null;
            if (textAncestor && (textAncestor.textContent || '').trim().length > 0) {
                return true;
            }

            // 3. Root page canvas check (document, body, main-content, etc.)
            const isPageRootCanvas =
                target === document.body ||
                target === document.documentElement ||
                target.id === 'main-content' ||
                target.id === 'home' ||
                target.classList.contains('min-h-screen');

            if (!isPageRootCanvas) {
                // If non-canvas target directly contains non-empty text
                if ((target.textContent || '').trim().length > 0) {
                    return true;
                }
            }

            return false;
        };

        const isGenuinelyEmptyBackground = (e: MouseEvent | PointerEvent, target: HTMLElement | null): boolean => {
            if (!target) return false;

            // Never activate on clickable or interactive elements
            if (isInteractive(target)) return false;

            // Never activate inside physics playground
            if (target.closest('[data-physics-playground]')) return false;

            // Never activate on or near selectable text or inside content containers
            if (isSelectableTextOrContent(e, target)) return false;

            // Genuinely empty space must be the root page canvas or an empty container with no text content
            const isCanvas =
                target === document.body ||
                target === document.documentElement ||
                target.id === 'main-content' ||
                target.id === 'home' ||
                target.classList.contains('min-h-screen');

            if (isCanvas) return true;

            // Otherwise, target must be completely empty of text
            return (target.textContent || '').trim().length === 0;
        };

        const cancelHold = () => {
            if (isHolding.current) {
                isHolding.current = false;
                document.body.style.userSelect = '';
            }
        };

        // Detect when the pointer is over the native vertical scrollbar gutter
        const isOnVerticalScrollbar = (clientX: number, target?: EventTarget | null): boolean => {
            const clientWidth = document.documentElement.clientWidth;
            const innerWidth = window.innerWidth;
            if (innerWidth > clientWidth) {
                return clientX >= clientWidth;
            }
            // Fallback for overlay scrollbars floating over the rightmost edge of the root element
            if (
                target === document.documentElement &&
                clientWidth > 0 &&
                clientX >= clientWidth - 16
            ) {
                return true;
            }
            return false;
        };

        const resetCarAnimation = () => {
            isHolding.current = false;
            isLaunching.current = false;
            isRecovering.current = false;
            holdProgress.current = 0;
            launchOffset.current = { x: 0, y: 0 };
            document.body.style.userSelect = '';
            if (roundCursorRef.current) {
                roundCursorRef.current.style.transition = 'none';
                roundCursorRef.current.style.transform = 'scale(1)';
                roundCursorRef.current.style.opacity = '1';
            }
        };

        const startScrollbarInteraction = () => {
            isScrollbarDragging.current = true;
            isMouseDownRef.current = true;
            resetCarAnimation();
            isVisible.current = false;
            if (cursorRef.current) {
                cursorRef.current.style.opacity = '0';
            }
        };

        const endScrollbarInteraction = (clientX?: number, clientY?: number) => {
            if (!isScrollbarDragging.current) return;
            isScrollbarDragging.current = false;
            isMouseDownRef.current = false;
            resetCarAnimation();

            const hasCoords = typeof clientX === 'number' && typeof clientY === 'number';
            if (hasCoords) {
                mousePos.current.x = clientX;
                mousePos.current.y = clientY;
                cursorPos.current.x = clientX;
                cursorPos.current.y = clientY;
                if (cursorRef.current) {
                    cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
                }
            }

            const overScrollbar = hasCoords ? isOnVerticalScrollbar(clientX) : false;
            if (!overScrollbar && hasCoords && clientX >= 0 && clientY >= 0 && clientX <= window.innerWidth && clientY <= window.innerHeight) {
                isVisible.current = true;
                if (cursorRef.current) {
                    cursorRef.current.style.display = 'flex';
                    cursorRef.current.style.opacity = '1';
                }
            }
        };

        const updatePointerPosition = (clientX: number, clientY: number) => {
            mousePos.current.x = clientX;
            mousePos.current.y = clientY;
            if (!isVisible.current) {
                isVisible.current = true;
                cursorPos.current.x = clientX;
                cursorPos.current.y = clientY;
                if (cursorRef.current) {
                    cursorRef.current.style.display = 'flex';
                    cursorRef.current.style.opacity = '1';
                }
            }
            startLoop();
        };

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;

            // Track position silently during scrollbar drag; restore immediately if button was released outside viewport
            if (isScrollbarDragging.current) {
                if ((e.buttons & 1) === 0) {
                    endScrollbarInteraction(e.clientX, e.clientY);
                } else {
                    mousePos.current.x = e.clientX;
                    mousePos.current.y = e.clientY;
                    cursorPos.current.x = e.clientX;
                    cursorPos.current.y = e.clientY;
                }
                return;
            }

            // Hide cursor cleanly and cancel any rev/hold while hovering over the native vertical scrollbar gutter
            if (isOnVerticalScrollbar(e.clientX, e.target)) {
                mousePos.current.x = e.clientX;
                mousePos.current.y = e.clientY;
                cursorPos.current.x = e.clientX;
                cursorPos.current.y = e.clientY;
                cancelHold();
                if (isVisible.current) {
                    isVisible.current = false;
                    if (cursorRef.current) cursorRef.current.style.opacity = '0';
                }
                return;
            }

            updatePointerPosition(e.clientX, e.clientY);

            const target = e.target as HTMLElement | null;

            // If holding in empty space, but user starts dragging (moved > 3px) or moves over text/interactive/physics:
            if (isHolding.current) {
                const dist = Math.hypot(e.clientX - holdStartPos.current.x, e.clientY - holdStartPos.current.y);
                if (
                    dist > 3 ||
                    (target && isInteractive(target)) ||
                    (target && target.closest('[data-physics-playground]')) ||
                    isSelectableTextOrContent(e, target)
                ) {
                    cancelHold();
                }
            }

            if (!target) return;

            const isPhysics = !!target.closest('[data-physics-playground]');

            // 1. Detect Bento Grid items (only when outside physics playground)
            if (!isPhysics) {
                const bentoEl = target.closest("[data-cursor]") as HTMLElement;
                if (bentoEl) {
                    const label = bentoEl.getAttribute("data-cursor");
                    if (label && label !== "none" && label !== "default") {
                        if (currentText.current !== label) {
                            currentText.current = label;
                            if (textRef.current) textRef.current.textContent = label;
                        }
                        isHoveringBento.current = true;
                    } else {
                        isHoveringBento.current = false;
                    }
                } else {
                    isHoveringBento.current = false;
                }

                // 2. Detect Clickable items (links, buttons)
                const clickableEl = target.closest("a, button, [role='button']");
                isClickable.current = !!clickableEl;
            } else {
                isHoveringBento.current = false;
                isClickable.current = false;
            }

            if (isClickable.current || isHoveringBento.current || isPhysics) {
                cancelHold();
            }
        };

        const onPointerDown = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;

            // Clicking or dragging the native vertical scrollbar must immediately hide the cursor and cancel animations
            if (e.button === 0 && isOnVerticalScrollbar(e.clientX, e.target)) {
                startScrollbarInteraction();
                return;
            }

            if (isScrollbarDragging.current) return;

            if (e.button === 0) {
                isMouseDownRef.current = true;
                updatePointerPosition(e.clientX, e.clientY);
            }
            if (e.button !== 0) return; // Left click only

            const target = e.target as HTMLElement | null;

            // Never activate F1 launch hold inside physics playground
            if (target && target.closest('[data-physics-playground]')) {
                cancelHold();
                return;
            }

            if (isLaunching.current || isHoveringBento.current || isClickable.current) return;

            // Only genuinely empty background reaches here
            if (!isGenuinelyEmptyBackground(e, target)) {
                cancelHold();
                return;
            }

            isHolding.current = true;
            holdStartTime.current = performance.now();
            holdStartPos.current = { x: e.clientX, y: e.clientY };
            holdProgress.current = 0;
            startLoop();
        };

        // Fallback mousedown listener for browsers that fire mousedown (not pointerdown) on native scrollbars
        const onMouseDown = (e: MouseEvent) => {
            if (e.button === 0 && isOnVerticalScrollbar(e.clientX, e.target)) {
                startScrollbarInteraction();
            }
        };

        const onPointerUp = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;
            if (e.button === 0) {
                if (isScrollbarDragging.current) {
                    endScrollbarInteraction(e.clientX, e.clientY);
                    return;
                }
                isMouseDownRef.current = false;
                cancelHold();
                startLoop();
            }
        };

        const onMouseUp = (e: MouseEvent) => {
            if (e.button === 0 && isScrollbarDragging.current) {
                endScrollbarInteraction(e.clientX, e.clientY);
            }
        };

        const onCancel = () => {
            if (isScrollbarDragging.current) {
                endScrollbarInteraction();
            } else {
                cancelHold();
            }
        };

        const onMouseLeave = () => {
            isVisible.current = false;
            cancelHold();
            if (cursorRef.current) cursorRef.current.style.opacity = '0';
        };

        const onMouseEnter = (e: MouseEvent) => {
            if (isScrollbarDragging.current) {
                if ((e.buttons & 1) === 0) {
                    endScrollbarInteraction(e.clientX, e.clientY);
                }
                return;
            }
            if (isOnVerticalScrollbar(e.clientX, e.target)) {
                return;
            }
            isVisible.current = true;
            cursorPos.current.x = e.clientX;
            cursorPos.current.y = e.clientY;
            mousePos.current.x = e.clientX;
            mousePos.current.y = e.clientY;
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
                cursorRef.current.style.opacity = '1';
            }
            startLoop();
        };

        const onSelectionChange = () => {
            const sel = window.getSelection();
            if (sel && sel.toString().trim().length > 0) {
                cancelHold();
            }
        };

        // Window-level capture listener ensures continuous pointer tracking during active drag
        // Even when elements call setPointerCapture() or preventDefault()
        window.addEventListener('pointermove', onPointerMove, { capture: true, passive: true });
        window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
        window.addEventListener('pointerup', onPointerUp, { capture: true, passive: true });
        window.addEventListener('pointercancel', onPointerUp, { capture: true, passive: true });
        window.addEventListener('mousedown', onMouseDown, { capture: true, passive: true });
        window.addEventListener('mouseup', onMouseUp, { capture: true, passive: true });
        window.addEventListener('blur', onCancel);
        document.addEventListener('mouseleave', onMouseLeave);
        document.addEventListener('mouseenter', onMouseEnter);
        document.addEventListener('selectionchange', onSelectionChange);

        // Animation loop for smooth Lerp & F1 Launch Physics with idle-sleep
        let rafId: number | null = null;
        let isLoopRunning = false;

        const startLoop = () => {
            if (!isLoopRunning) {
                isLoopRunning = true;
                lastFrameTime.current = performance.now();
                rafId = requestAnimationFrame(animate);
            }
        };

        const animate = () => {
            if (isScrollbarDragging.current) {
                isLoopRunning = false;
                rafId = null;
                return;
            }

            const now = performance.now();
            const dt = Math.min((now - lastFrameTime.current) / 1000, 0.05);
            lastFrameTime.current = now;

            // Tighter lerp during active drag (0.35) for instant responsiveness, standard lerp (0.18) when idle
            const lerpFactor = isMouseDownRef.current ? 0.35 : 0.18;
            const dx = mousePos.current.x - cursorPos.current.x;
            const dy = mousePos.current.y - cursorPos.current.y;
            cursorPos.current.x += dx * lerpFactor;
            cursorPos.current.y += dy * lerpFactor;

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`;
            }

            // F1 Cursor States
            if (roundCursorRef.current) {
                if (isHoveringBento.current || isClickable.current) {
                    cancelHold();
                    roundCursorRef.current.style.transition = 'all 300ms ease';
                    roundCursorRef.current.style.transform = 'scale(0)';
                    roundCursorRef.current.style.opacity = '0';
                } else if (isLaunching.current) {
                    roundCursorRef.current.style.transition = 'none';
                    const t = (now - launchStartTime.current) / 1000;
                    // Acceleration curve: zooms forward to the left!
                    const speed = 1200 + 7500 * t * t;
                    launchOffset.current.x -= speed * dt;

                    const screenX = launchOrigin.current.x + launchOffset.current.x;
                    const screenY = launchOrigin.current.y + launchOffset.current.y;
                    const relX = screenX - cursorPos.current.x;
                    const relY = screenY - cursorPos.current.y;

                    roundCursorRef.current.style.transform = `translate3d(${relX}px, ${relY}px, 0) scale(2.8) scaleX(1.15)`;
                    roundCursorRef.current.style.opacity = '1';

                    // Check if car has fully exited the visible screen
                    if (screenX < -180) {
                        isLaunching.current = false;
                        isRecovering.current = true;
                        recoverStartTime.current = now;
                        document.body.style.userSelect = '';
                    }
                } else if (isHolding.current) {
                    roundCursorRef.current.style.transition = 'none';
                    const REV_DURATION = 1200; // 1.2s to reach launch
                    const elapsed = now - holdStartTime.current;
                    const progress = Math.min(1, elapsed / REV_DURATION);
                    holdProgress.current = progress;

                    if (progress >= 1) {
                        // Launch!
                        isHolding.current = false;
                        isLaunching.current = true;
                        launchStartTime.current = now;
                        launchOrigin.current = { x: cursorPos.current.x, y: cursorPos.current.y };
                        launchOffset.current = { x: 0, y: 0 };
                        document.body.style.userSelect = 'none';
                    } else {
                        // Progressive Rev: Scale up to 2.8x with subtle engine vibration
                        const currentScale = 1 + progress * 1.8;
                        const jitterX = (Math.random() - 0.5) * progress * 3.8;
                        const jitterY = (Math.random() - 0.5) * progress * 3.8;
                        roundCursorRef.current.style.transform = `translate3d(${jitterX}px, ${jitterY}px, 0) scale(${currentScale.toFixed(3)})`;
                        roundCursorRef.current.style.opacity = '1';
                    }
                } else if (isRecovering.current) {
                    roundCursorRef.current.style.transition = 'none';
                    const RECOVER_DURATION = 350;
                    const elapsed = now - recoverStartTime.current;
                    const progress = Math.min(1, elapsed / RECOVER_DURATION);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    roundCursorRef.current.style.transform = `scale(${eased.toFixed(3)})`;
                    roundCursorRef.current.style.opacity = `${eased.toFixed(3)}`;

                    if (progress >= 1) {
                        isRecovering.current = false;
                    }
                } else {
                    // Normal Idle or Active Physics Object Dragging: Visible Ferrari Car
                    roundCursorRef.current.style.transition = 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)';
                    roundCursorRef.current.style.transform = 'scale(1)';
                    roundCursorRef.current.style.opacity = '1';
                }
            }

            // Update pill cursor
            if (pillCursorRef.current) {
                if (isHoveringBento.current) {
                    pillCursorRef.current.style.transform = 'scale(1)';
                    pillCursorRef.current.style.opacity = '1';
                } else {
                    pillCursorRef.current.style.transform = 'scale(0.5)';
                    pillCursorRef.current.style.opacity = '0';
                }
            }

            const isMoving = Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08;
            const isBusy = isHolding.current || isLaunching.current || isRecovering.current;

            if (isMoving || isBusy) {
                rafId = requestAnimationFrame(animate);
            } else {
                cursorPos.current.x = mousePos.current.x;
                cursorPos.current.y = mousePos.current.y;
                if (cursorRef.current) {
                    cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`;
                }
                isLoopRunning = false;
                rafId = null;
            }
        };

        startLoop();

        return () => {
            window.removeEventListener('pointermove', onPointerMove, { capture: true });
            window.removeEventListener('pointerdown', onPointerDown, { capture: true });
            window.removeEventListener('pointerup', onPointerUp, { capture: true });
            window.removeEventListener('pointercancel', onPointerUp, { capture: true });
            window.removeEventListener('mousedown', onMouseDown, { capture: true });
            window.removeEventListener('mouseup', onMouseUp, { capture: true });
            window.removeEventListener('blur', onCancel);
            document.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('mouseenter', onMouseEnter);
            document.removeEventListener('selectionchange', onSelectionChange);
            if (rafId) cancelAnimationFrame(rafId);
            isLoopRunning = false;
            document.body.style.userSelect = '';
            document.documentElement.classList.remove('custom-cursor-active');
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            aria-hidden="true"
            className="fixed top-0 left-0 pointer-events-none z-10000 will-change-transform flex items-center justify-center opacity-0 transition-opacity duration-300"
        >
            {/* 1. FERRARI F1 CAR CURSOR */}
            <div
                ref={roundCursorRef}
                className="w-[72px] -ml-[36px] -mt-[8px] flex items-center justify-center will-change-transform origin-center pointer-events-none select-none relative"
                style={{ transformOrigin: 'center center' }}
            >
                {/* Ferrari F1 Car Image */}
                <img
                    src={ferrariCursor}
                    alt=""
                    width={72}
                    className="w-[72px] h-auto object-contain pointer-events-none select-none relative z-10"
                    style={{ width: '72px', height: 'auto', objectFit: 'contain' }}
                    draggable={false}
                />
            </div>

            {/* 2. BLUE PILL CURSOR */}
            <div
                ref={pillCursorRef}
                className="absolute flex flex-col items-start transition-all duration-300 ease-out will-change-transform"
                style={{
                    left: 0,
                    top: 0,
                    transform: 'scale(0.5)',
                    opacity: 0,
                    transformOrigin: 'top left'
                }}
            >
                {/* Pointer Triangle (Tip is at 0,0) */}
                <div
                    className="w-4 h-4 bg-[#0066FF] mb-[-4px] ml-1"
                    style={{ clipPath: 'polygon(0% 0%, 100% 100%, 0% 100%)', transform: 'rotate(-15deg)' }}
                ></div>

                {/* Text Pill */}
                <div className="bg-[#0066FF] rounded-full px-4 py-2 shadow-2xl border border-white/10 flex items-center gap-2">
                    <span ref={textRef} className="text-white text-xs md:text-sm font-semibold whitespace-nowrap select-none">
                    </span>
                </div>
            </div>
        </div>
    );
}
