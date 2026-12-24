import type { PlaceServersItem } from "../../../../rapi/schema.ts";
import { getServerLaunchURI } from "../../../../utils/robloxLink.ts";
import { PlayButton } from "../../PlayButton.tsx";
import "./Server.css";

export interface ServerArgs {
    placeServer: PlaceServersItem;
}

export function Server({ placeServer }: ServerArgs) {
    const percentPlaying = (placeServer.playing / placeServer.maxPlayers) * 100;

    return (
        <div className="server">
            <p className="server-header">Server "{placeServer.id}"</p>
            <hr />
            <p>{placeServer.fps} fps</p>
            <p>
                {placeServer.playing}/{placeServer.maxPlayers} playing (
                {percentPlaying.toFixed(1)}% full)
            </p>
            <PlayButton
                href={getServerLaunchURI(placeServer.id, placeServer.id)}
            />
        </div>
    );
}
