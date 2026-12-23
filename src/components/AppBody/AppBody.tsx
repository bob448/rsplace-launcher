import type { ReactNode } from "react";
import type {
    ThumbnailBatchResponse,
    UniversePlaces,
} from "../../rapi/schema.ts";
import {
    getAllUniversePlaces,
    getThumbnailBatch,
    placeToUniverse,
} from "../../rapi/wrappers.ts";
import { getPlaceId } from "../../utils/placeUrl.ts";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage.tsx";
import { NotFoundMessage } from "../ErrorMessage/NotFoundMessage.tsx";
import "./AppBody.css";
import { PlacesList } from "../PlacesList/PlacesList.tsx";
import { getGamePage } from "../../utils/robloxLink.ts";

const placeId = getPlaceId();
let universeId: number | undefined;
let universePlaces: UniversePlaces | undefined;
let thumbnailBatch: ThumbnailBatchResponse | undefined;

let errorMessage: ReactNode | undefined = undefined;

export function AppBody() {
    if (!placeId || !thumbnailBatch || !universePlaces || errorMessage)
        return <ErrorMessage msg={errorMessage} />;

    return (
        <div className="center block body-div">
            <div className="universe-box">
                <div className="universe-header">
                    <a
                        href={getGamePage(placeId)}
                        className="hollow-button back-button"
                    >
                        Back
                    </a>
                    <h1>Universe {universeId}:</h1>
                </div>
                <hr />
                <PlacesList
                    thumbnails={thumbnailBatch!}
                    universePlaces={universePlaces!}
                />
            </div>
        </div>
    );
}

console.log(`Got place id: ${placeId}`);

async function getUniverseInfo(): Promise<ReactNode | undefined> {
    if (placeId) {
        try {
            universeId = await placeToUniverse(placeId);
        } catch {
            return NotFoundMessage();
        }
    } else return NotFoundMessage();

    if (universeId) {
        try {
            universePlaces = await getAllUniversePlaces(
                universeId,
                undefined,
                100,
            );
        } catch (err) {
            return <>Error while getting places: {String(err)}</>;
        }
    } else return NotFoundMessage();

    if (universePlaces) {
        const placeIds = universePlaces.data.map((placeInfo) => placeInfo.id);

        try {
            thumbnailBatch = await getThumbnailBatch(
                placeIds.map((placeId) => ({
                    targetId: placeId,
                    type: "GameThumbnail",
                    size: "768x432",
                    format: "png",
                })),
            );
        } catch (err) {
            return <>Error while getting place thumbnails: {String(err)}</>;
        }
    } else return <>Unknown error while getting universe places.</>;

    return undefined;
}

errorMessage = await getUniverseInfo();
