import { type UniversePlacesItem } from "../../rapi/schema.ts";
import { getGamePage, getLaunchURI } from "../../utils/robloxLink.ts";
import "./Place.css";
import { PlayButton } from "./PlayButton.tsx";
import { ServerList, type ServerListArgs } from "./ServerList/ServerList.tsx";

const contentDeletedImage =
    "https://tr.rbxcdn.com/180DAY-bf1881b149316a631dd88707c64bd21f/768/432/UnapprovedImage/Jpeg/noFilter";

export interface PlaceArgs {
    placeInfo: UniversePlacesItem;
    placeServersData: ServerListArgs;
    thumbnail?: string;
}

export function Place({
    placeInfo: { name, description, id },
    placeServersData,
    thumbnail,
}: PlaceArgs) {
    return (
        <div className="place">
            <h1>
                "{name}" (
                <a target="_blank" href={getGamePage(id)}>
                    {id}
                </a>
                )
            </h1>
            <img
                src={thumbnail ?? contentDeletedImage}
                alt="Game thumbnail"
                className="thumbnail"
            />
            <p className="error-hint" hidden={thumbnail != undefined}>
                Thumbnail was not found.
            </p>
            <div className="description-box">
                <p>Description:</p>
                <hr />
                <p>
                    {description.length == 0
                        ? "No description found."
                        : `"${description}"`}
                </p>
            </div>
            <PlayButton href={getLaunchURI(id)} />
            <div className="space" />
            <ServerList
                placeId={placeServersData.placeId}
                servers={placeServersData.servers}
                loading={placeServersData.loading}
            />
        </div>
    );
}
