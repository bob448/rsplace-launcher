import { setQueryParamIfDefined } from "../utils/queryParams.ts";
import { ensureOk } from "../utils/response.ts";
import {
    placeToUniverseEndpoint,
    thumbnailBatchEndpoint,
    universePlacesEndpoint,
} from "./endpoints.ts";
import type {
    PlaceToUniverse,
    ThumbnailBatchRequest,
    ThumbnailBatchResponse,
    UniversePlaces,
} from "./schema.ts";

export async function requestPlaceToUniverse(
    placeId: number | string,
): Promise<Response> {
    return await fetch(
        placeToUniverseEndpoint.replace("{placeId}", placeId.toString()),
    );
}

/**
 * Converts a place id to a universe id by using the `placeToUniverseEndpoint` url.
 *
 * @throws `Error` if the response is not ok.
 * @param placeId the placeId to convert
 */
export async function placeToUniverse(
    placeId: number | string,
): Promise<number | undefined> {
    const response = await requestPlaceToUniverse(placeId);

    ensureOk(response);

    const json = (await response.json()) as PlaceToUniverse;

    return json.universeId;
}

export async function requestThumbnailBatch(
    request: ThumbnailBatchRequest,
): Promise<Response> {
    return await fetch(thumbnailBatchEndpoint, {
        body: JSON.stringify(request),
        method: "POST",
    });
}

export async function getThumbnailBatch(
    request: ThumbnailBatchRequest,
): Promise<ThumbnailBatchResponse> {
    const response = await requestThumbnailBatch(request);

    ensureOk(response);

    return (await response.json()) as ThumbnailBatchResponse;
}

export async function requestUniversePlaces(
    universeId: number | string,
    isUniverseCreation?: boolean,
    limit?: number,
    cursor?: string,
    sortOrder?: string,
): Promise<Response> {
    const queryParams = new URLSearchParams();

    setQueryParamIfDefined(
        queryParams,
        "isUniverseCreation",
        isUniverseCreation,
    );
    setQueryParamIfDefined(queryParams, "limit", limit);
    setQueryParamIfDefined(queryParams, "cursor", cursor);
    setQueryParamIfDefined(queryParams, "sortOrder", sortOrder);

    let requestUrl = universePlacesEndpoint.replace(
        "{universeId}",
        universeId.toString(),
    );

    if (queryParams.size > 0) requestUrl += `?${queryParams}`;

    return await fetch(requestUrl);
}

export async function getUniversePlaces(
    universeId: number | string,
    isUniverseCreation?: boolean,
    limit?: number,
    cursor?: string,
    sortOrder?: string,
): Promise<UniversePlaces> {
    const response = await requestUniversePlaces(
        universeId,
        isUniverseCreation,
        limit,
        cursor,
        sortOrder,
    );

    ensureOk(response);

    return (await response.json()) as UniversePlaces;
}

export async function getAllUniversePlaces(
    universeId: number | string,
    isUniverseCreation?: boolean,
    limit?: number,
    sortOrder?: string,
): Promise<UniversePlaces> {
    const places: UniversePlaces[] = [];

    let lastResponse: UniversePlaces = await getUniversePlaces(
        universeId,
        isUniverseCreation,
        limit,
        undefined,
        sortOrder,
    );

    places.push(lastResponse);

    while (lastResponse.nextPageCursor) {
        lastResponse = await getUniversePlaces(
            universeId,
            isUniverseCreation,
            limit,
            lastResponse.nextPageCursor,
            sortOrder,
        );
        places.push(lastResponse);
    }

    return {
        data: places
            .map((places) => {
                return places.data;
            })
            .flat(),
    };
}
