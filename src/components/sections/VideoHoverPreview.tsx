"use client";

import Image from "next/image";
import {useCallback, useEffect, useRef, useState} from "react";
import {getVideoPreviewPath} from "@/data/videos";
import {hasFinePointer, prefersReducedMotion} from "@/lib/browser";
import {PREVIEW_PLAYING_DATA_ATTRIBUTE} from "@/lib/video-preview";
import {motionTimings} from "@/theme/motion";

const HOVER_INTENT_DELAY_MILLISECONDS = 250;

function useHoverIntent(targetElementRef: React.RefObject<HTMLElement | null>, onLeave: () => void): boolean {
    const [isHoverIntended, setIsHoverIntended] = useState(false);

    useEffect(() => {
        const hoverTarget = targetElementRef.current?.closest("a");
        if (!hoverTarget || !hasFinePointer() || prefersReducedMotion()) return;

        let hoverIntentTimerId = 0;
        const handlePointerEnter = () => {
            hoverIntentTimerId = window.setTimeout(() => setIsHoverIntended(true), HOVER_INTENT_DELAY_MILLISECONDS);
        };
        const handlePointerLeave = () => {
            window.clearTimeout(hoverIntentTimerId);
            setIsHoverIntended(false);
            onLeave();
        };

        hoverTarget.addEventListener("pointerenter", handlePointerEnter);
        hoverTarget.addEventListener("pointerleave", handlePointerLeave);
        return () => {
            window.clearTimeout(hoverIntentTimerId);
            hoverTarget.removeEventListener("pointerenter", handlePointerEnter);
            hoverTarget.removeEventListener("pointerleave", handlePointerLeave);
        };
    }, [targetElementRef, onLeave]);

    return isHoverIntended;
}

export function VideoHoverPreview({videoId}: { videoId: string }) {
    const containerRef = useRef<HTMLSpanElement>(null);
    const [hasPreviewLoaded, setHasPreviewLoaded] = useState(false);
    const resetPreviewLoaded = useCallback(() => setHasPreviewLoaded(false), []);
    const isHoverIntended = useHoverIntent(containerRef, resetPreviewLoaded);
    const isPreviewVisible = isHoverIntended && hasPreviewLoaded;

    return (
        <span
            ref={containerRef}
            aria-hidden
            {...{[PREVIEW_PLAYING_DATA_ATTRIBUTE]: isPreviewVisible}}
            style={{position: "absolute", inset: 0, pointerEvents: "none"}}
        >
            {isHoverIntended && (
                <Image
                    src={getVideoPreviewPath(videoId)}
                    alt=""
                    fill
                    unoptimized
                    onLoad={() => setHasPreviewLoaded(true)}
                    style={{
                        objectFit: "cover",
                        opacity: isPreviewVisible ? 1 : 0,
                        transition: `opacity ${motionTimings.hoverPreviewFadeSeconds}s ease`,
                    }}
                />
            )}
        </span>
    );
}
