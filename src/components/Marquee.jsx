import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Marquee({ items, dark = false }) {
    const row = (
        <>
            {items.map((item, i) => (
                <span key={i} className="flex items-center shrink-0">
                    <span className="font-extrabold tracking-tight text-lg sm:text-2xl uppercase whitespace-nowrap px-6">
                        {item}
                    </span>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        className="shrink-0"
                    >
                        <path
                            d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8L8 0z"
                            fill={dark ? "#1D4DFF" : "#FF8A3D"}
                        />
                    </svg>
                </span>
            ))}
        </>
    );
    return (
        <div
            data-testid="editorial-marquee"
            className="relative z-10 overflow-hidden"
        >
            <div
                className="flex w-max animate-[marquee_28s_linear_infinite] py-4"
                style={{
                    animation: "marquee 28s linear infinite",
                }}
            >
                <div className="flex shrink-0 items-center">{row}</div>
                <div className="flex shrink-0 items-center" aria-hidden="true">
                    {row}
                </div>
            </div>
            <style>{`
                @keyframes marquee {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
            `}</style>
        </div>
    );
}

export function ProjectMarqueeItem({ children }) {
    return (
        <span className="flex items-center gap-4">
            {children}
            <ArrowUpRight size={18} />
        </span>
    );
}

export { Link };
