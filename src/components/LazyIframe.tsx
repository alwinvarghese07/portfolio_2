import { useState, useEffect, useRef } from 'react';

interface LazyIframeProps extends React.IframeHTMLAttributes<HTMLIFrameElement> {
    rootMargin?: string;
    iframeStyle?: React.CSSProperties;
    'data-cursor'?: string;
}

export default function LazyIframe({
    src,
    rootMargin = "200px",
    iframeStyle,
    className,
    style,
    'data-cursor': dataCursor,
    title = "Embedded content",
    ...props
}: LazyIframeProps) {
    const [isIntersecting, setIntersecting] = useState(false);
    const iframeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!iframeRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIntersecting(true);
                    observer.disconnect();
                }
            },
            { rootMargin }
        );

        observer.observe(iframeRef.current);

        return () => observer.disconnect();
    }, [rootMargin]);

    return (
        <div ref={iframeRef} className={className} style={style} data-cursor={dataCursor}>
            {isIntersecting ? (
                <iframe src={src} title={title} {...props} style={iframeStyle || { width: '100%', height: '100%' }} />
            ) : null}
        </div>
    );
}
