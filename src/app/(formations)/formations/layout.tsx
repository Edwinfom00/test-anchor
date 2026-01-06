import { ReactNode } from "react";

export default function FormationsLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen">
            {children}
        </div>
    );
}
