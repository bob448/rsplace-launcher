import type { ReactNode } from "react";
import "./ErrorMessage.css";
import "../../App.css";

let errorBack: string | null = null;

type ErrorMessageType = "info" | "warn" | "error";

interface ErrorMessageArgs {
    type?: ErrorMessageType;
    msg?: ReactNode;
}

export function ErrorMessage({ type, msg }: ErrorMessageArgs) {
    return (
        <div className="center block">
            <div className={`message-box ${type?.toString() ?? "error"}`}>
                <p>{msg ?? "Unknown error."}</p>
                {(() => {
                    if (errorBack != null)
                        return (
                            <a
                                href={errorBack}
                                className="hollow-button back-button"
                            >
                                Back
                            </a>
                        );
                    else return undefined;
                })()}
            </div>
        </div>
    );
}

const queryParams = new URLSearchParams(location.search);

errorBack = queryParams.get("errorBack");
