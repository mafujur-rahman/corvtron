'use client';
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RevealText({
    children,
    as = "span",
    stagger = 0.03,
    start = "top 80%",
    end = "bottom 20%",
    initialOpacity = 0.3,
    className = "",
    ...rest
}) {
    const rootRef = useRef(null);
    const hasWrapped = useRef(false); 

    function wrapTextNodeAsWords(textNode, targetParent) {
        const text = textNode.textContent || "";
        if (!text) return;

        const parts = text.split(/(\s+)/); 
        parts.forEach((part) => {
            if (part.trim() === "") {
                targetParent.appendChild(document.createTextNode(part));
                return;
            }

            const wordWrap = document.createElement("span");
            wordWrap.className = "reveal-word";
            wordWrap.style.display = "inline-block";
            wordWrap.style.whiteSpace = "nowrap";

            for (const ch of part.split("")) {
                const span = document.createElement("span");
                span.className = "reveal-char inline-block";
                span.textContent = ch === " " ? "\u00A0" : ch;
                span.style.opacity = initialOpacity;
                wordWrap.appendChild(span);
            }

            targetParent.appendChild(wordWrap);
        });
    }

    function wrapNode(node, targetParent) {
        if (node.nodeType === Node.TEXT_NODE) {
            wrapTextNodeAsWords(node, targetParent);
            return;
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
            const el = document.createElement(node.nodeName.toLowerCase());
            for (const { name, value } of Array.from(node.attributes || [])) {
                el.setAttribute(name, value);
            }
            el.style.display = node.style.display || "";
            targetParent.appendChild(el);
            node.childNodes.forEach((child) => wrapNode(child, el));
        }
    }

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        // Wrap the text only once
        if (!hasWrapped.current) {
            const originals = Array.from(root.childNodes);
            root.innerHTML = "";
            originals.forEach((node) => wrapNode(node, root));
            hasWrapped.current = true;
        }

        const chars = root.querySelectorAll(".reveal-char");
        if (!chars.length) return;

        gsap.set(chars, { opacity: initialOpacity });

        // ScrollTrigger logic
        const trigger = ScrollTrigger.create({
            trigger: root,
            start,
            end,
            onEnter: () => {
                gsap.to(chars, {
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out",
                    stagger,
                });
            },
            onLeaveBack: () => {
                gsap.set(chars, { opacity: initialOpacity });
            },
        });

        return () => {
            trigger.kill();
        };
    }, []); // only run once on mount

    const Tag = as;
    return (
        <Tag ref={rootRef} className={className} {...rest}>
            {children}
        </Tag>
    );
}
