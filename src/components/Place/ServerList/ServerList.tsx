import type { PlaceServersItem } from "../../../rapi/index.ts";
import { ErrorBoundary } from "../../ErrorBoundary/ErrorBoundary.tsx";
import { Server } from "./Server/Server.tsx";
import "./ServerList.css";

export interface ServerListArgs {
    placeId: number;
    servers?: PlaceServersItem[];
    loading: boolean;
}

export function ServerList({ placeId, servers, loading }: ServerListArgs) {
    return (
        <div className="server-list-container">
            {(() => {
                if (loading) return <p>Loading servers...</p>;
                else if (!servers || servers.length == 0)
                    return <p>No servers found.</p>;
                else {
                    return (
                        <>
                            <h2>Servers:</h2> <hr />
                            {servers.map((placeServer, index) => (
                                <ErrorBoundary key={index}>
                                    <div className="server-container">
                                        <Server
                                            placeId={placeId}
                                            placeServer={placeServer}
                                        />
                                    </div>
                                </ErrorBoundary>
                            ))}
                        </>
                    );
                }
            })()}
        </div>
    );
}
