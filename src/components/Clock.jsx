import { useEffect, useState } from "react";

export default function Clock({ className = "" }) {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);
    const time = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour12: false,
    });
    return (
        <span className={`font-mono-x ${className}`} data-testid="ist-clock">
            {time} IST
        </span>
    );
}
