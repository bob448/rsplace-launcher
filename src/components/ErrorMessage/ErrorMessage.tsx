import type { ReactNode } from "react";
import "./ErrorMessage.css";

type ErrorMessageType = "info" | "warn" | "error";

interface ErrorMessageArgs {
    type?: ErrorMessageType;
    msg?: ReactNode;
}

export function ErrorMessage({ type, msg }: ErrorMessageArgs) {
    return (
        <div className="message">
            <p className={type?.toString() ?? "error"}>
                {msg ?? "Unknown error."}
            </p>
        </div>
    );
}
