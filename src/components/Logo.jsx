export default function Logo({ className = "", light = true }) {
    const ink = light ? "#F5F3EF" : "#111827";
    return (
        <svg
            width="34"
            height="34"
            viewBox="0 0 64 64"
            fill="none"
            className={className}
            aria-label="NM monogram logo"
        >
            <rect x="1.5" y="1.5" width="61" height="61" rx="14" fill="#1D4DFF" />
            <path
                d="M18 46V18h6.2l15.6 19V18H46v28h-6.2L24.2 27v19H18z"
                fill={ink}
            />
            <circle cx="47" cy="47" r="6" fill="#FF8A3D" />
        </svg>
    );
}
