import type { ReactNode } from "react";
import { setQueryParamIfDefined } from "../utils/queryParams.ts";
import { ensureOk } from "../utils/response.ts";
import { sleep } from "../utils/sleep.ts";
import {
    placeServersEndpoint,
    placeToUniverseEndpoint,
    thumbnailBatchEndpoint,
    universePlacesEndpoint,
} from "./endpoints.ts";
import type {
    PlaceServers,
    PlaceServersItem,
    PlaceToUniverse,
    ThumbnailBatchRequest,
    ThumbnailBatchResponse,
    UniversePlaces,
} from "./schema.ts";
import { NotFoundMessage } from "../components/ErrorMessage/NotFoundMessage.tsx";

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

export async function requestPlaceServers(
    placeId: number | string,
    serverType: number | string,
    orderBy?: string | number,
    limit?: string | number,
    cursor?: string,
    excludeFullGames?: boolean,
): Promise<Response> {
    const queryParams = new URLSearchParams();

    setQueryParamIfDefined(queryParams, "orderBy", orderBy);
    setQueryParamIfDefined(queryParams, "limit", limit);
    setQueryParamIfDefined(queryParams, "cursor", cursor);
    setQueryParamIfDefined(queryParams, "excludeFullGames", excludeFullGames);

    let requestUrl = placeServersEndpoint
        .replace("{placeId}", placeId.toString())
        .replace("{serverType}", serverType.toString());

    if (queryParams.size > 0) requestUrl += `?${queryParams}`;

    return await fetch(requestUrl);
}

export async function getPlaceServers(
    placeId: number | string,
    serverType: number | string,
    orderBy?: string | number,
    limit?: string | number,
    cursor?: string,
    excludeFullGames?: boolean,
): Promise<PlaceServers> {
    const response = await requestPlaceServers(
        placeId,
        serverType,
        orderBy,
        limit,
        cursor,
        excludeFullGames,
    );

    ensureOk(response);

    return (await response.json()) as PlaceServers;
}

export const placeServersDelay = 300;
export const placeServersRateLimitDelay = 45 * 1000;

/**
 * This endpoint has a rate limit, so this function may take some time to complete.
 */
export async function* getAllPlaceServers<Id extends number | string>(
    placeId: Id,
    serverType: number | string,
    orderBy?: string | number,
    limit?: string | number,
    excludeFullGames?: boolean,
): AsyncGenerator<PlaceServersItem[]> {
    let response = await requestPlaceServers(
        placeId,
        serverType,
        orderBy,
        limit,
        undefined,
        excludeFullGames,
    );
    let placeServers: PlaceServers = (await response.json()) as PlaceServers;
    let cursor: string | undefined = placeServers.nextPageCursor;

    if (response.ok && placeServers.data) yield placeServers.data;

    // status code 429 means rate limited for this endpoint.
    // when rate limited, a minute has to go by before another request is made.
    while (cursor || response.status == 429) {
        if (response.status == 429) await sleep(placeServersRateLimitDelay);

        response = await requestPlaceServers(
            placeId,
            serverType,
            orderBy,
            limit,
            undefined,
            excludeFullGames,
        );

        if (!response.ok) {
            continue;
        }

        placeServers = (await response.json()) as PlaceServers;
        cursor = placeServers.nextPageCursor;

        yield placeServers.data!;

        await sleep(placeServersDelay);
    }
}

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
