import type { ReactNode } from "react";
import type { ThumbnailBatchResponse, UniversePlaces } from "../rapi/index.ts";
import {
    getAllUniversePlaces,
    getThumbnailBatch,
    placeToUniverse,
} from "../rapi/index.ts";
import { NotFoundMessage } from "../components/ErrorMessage/NotFoundMessage.tsx";

export interface UniverseInfo {
    id?: number;
    places?: UniversePlaces;
    thumbs?: ThumbnailBatchResponse;

    error?: ReactNode;
}

export async function getUniverseInfo(placeId: number): Promise<UniverseInfo> {
    const info: UniverseInfo = {};

    try {
        info.id = await placeToUniverse(placeId);
    } catch {
        info.error = NotFoundMessage();
        return info;
    }

    if (info.id) {
        try {
            info.places = await getAllUniversePlaces(info.id, undefined, 100);
        } catch (err) {
            info.error = <>Error while getting places: {String(err)}</>;
            return info;
        }
    } else {
        info.error = NotFoundMessage();
        return info;
    }

    if (info.places) {
        const placeIds = info.places.data.map((placeInfo) => placeInfo.id);

        try {
            info.thumbs = await getThumbnailBatch(
                placeIds.map((placeId) => ({
                    targetId: placeId,
                    type: "GameThumbnail",
                    size: "768x432",
                    format: "png",
                })),
            );
        } catch (err) {
            info.error = (
                <>Error while getting place thumbnails: {String(err)}</>
            );
            return info;
        }
    } else info.error = <>Unknown error while getting universe places.</>;

    return info;
}
