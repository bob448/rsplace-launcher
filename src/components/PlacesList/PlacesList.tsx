import type {
    ThumbnailBatchResponse,
    UniversePlaces,
} from "../../rapi/schema.ts";
import { Place } from "../Place/Place.tsx";
import "./PlacesList.css";

export interface PlacesListArgs {
    universePlaces: UniversePlaces;
    thumbnails: ThumbnailBatchResponse;
}

function getPlaceThumbnail(
    placeId: number,
    thumbnails: ThumbnailBatchResponse,
): string | undefined {
    const thumbnail = thumbnails.data.find(
        (thumbnail) =>
            thumbnail.errorCode == 0 && thumbnail.targetId == placeId,
    );

    if (!thumbnail) return undefined;

    return thumbnail.imageUrl;
}

export function PlacesList({ universePlaces, thumbnails }: PlacesListArgs) {
    return (
        <div className="places-list">
            {universePlaces.data.map((placeInfo, index) => (
                <div className="place-container">
                    <Place
                        name={placeInfo.name}
                        description={placeInfo.description}
                        placeId={placeInfo.id}
                        thumbnail={getPlaceThumbnail(placeInfo.id, thumbnails)}
                        key={index}
                    />
                </div>
            ))}
        </div>
    );
}
