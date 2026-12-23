import playButton from "../../assets/play-button.svg";
import { getGamePage, getLaunchURI } from "../../utils/robloxLink.ts";
import "./Place.css";

const contentDeletedImage =
    "https://tr.rbxcdn.com/180DAY-bf1881b149316a631dd88707c64bd21f/768/432/UnapprovedImage/Jpeg/noFilter";

export interface PlaceArgs {
    placeId: number | string;
    thumbnail?: string;
    name: string;
    description: string;
}

export function Place({ placeId, thumbnail, name, description }: PlaceArgs) {
    return (
        <div className="place">
            <h1>
                "{name}" (
                <a target="_blank" href={getGamePage(placeId)}>
                    {placeId}
                </a>
                )
            </h1>
            <img
                className="thumbnail"
                src={thumbnail ?? contentDeletedImage}
                alt="Game thumbnail"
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
            <a href={getLaunchURI(placeId)} className="play-button">
                <img src={playButton} />
            </a>
        </div>
    );
}
