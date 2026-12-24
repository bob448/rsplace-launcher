import type { PlaceServersItem } from "../../../../rapi/schema.ts";
import { getServerLaunchURI } from "../../../../utils/robloxLink.ts";
import { PlayButton } from "../../PlayButton.tsx";
import "./Server.css";

export interface ServerArgs {
    placeServer: PlaceServersItem;
    placeId: number;
}

export function Server({ placeId, placeServer }: ServerArgs) {
    const percentPlaying = (placeServer.playing / placeServer.maxPlayers) * 100;

    return (
        <div className="server">
            <p className="server-header">Server "{placeServer.id}"</p>
            <hr />
            <p>{placeServer.fps.toFixed(1)} fps</p>
            <p>
                {placeServer.playing}/{placeServer.maxPlayers} playing (
                {percentPlaying.toFixed(1)}% full)
            </p>
            <div className="space" />
            <PlayButton href={getServerLaunchURI(placeId, placeServer.id)} />
        </div>
    );
}
