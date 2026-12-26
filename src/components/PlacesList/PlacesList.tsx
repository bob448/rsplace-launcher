/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, type ReactNode } from "react";
import type {
    PlaceServersItem,
    ThumbnailBatchResponse,
} from "../../rapi/index.ts";
import {
    defaultPlaceServersDelay,
    getAllPlaceServers,
} from "../../rapi/index.ts";
import { sleep } from "internal-roblox-api/utils/sleep";
import { Place } from "../Place/Place.tsx";
import "./PlacesList.css";
import type { UniverseInfo } from "../../utils/universe.tsx";

export interface PlaceServersData {
    loading: number[];
    servers: Map<number, PlaceServersItem[]>;
}
export interface PlaceServersLoadingData {
    placeIndex: number;
    placeServersGenerator?: AsyncGenerator<PlaceServersItem[]>;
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

export interface PlacesListArgs {
    setErrorMessage: (msg: ReactNode) => void;
    universeInfo: UniverseInfo;
    thumbnails: ThumbnailBatchResponse;
}

export function PlacesList({ universeInfo, thumbnails }: PlacesListArgs) {
    const [placeServersData, setPlaceServersData] = useState<PlaceServersData>({
        loading: [],
        servers: new Map(),
    });
    const [placeServersLoadingData, setPlaceServersLoadingData] =
        useState<PlaceServersLoadingData>({
            placeIndex: 0,
        });

    function getPlaceServersGenerator(
        placeIndex: number,
    ): AsyncGenerator<PlaceServersItem[]> | undefined {
        const id = universeInfo?.places?.data[placeIndex]?.id;

        if (!id) return undefined;

        try {
            return getAllPlaceServers(id, 0, false, undefined, undefined, 100);
        } catch (err) {
            console.error(
                `error while getting place id ${id}'s servers: "${err}"`,
            );
            return;
        }
    }

    function onUniverseInfoChanged() {
        if (!universeInfo || !universeInfo.places) return;

        (async () => {
            setPlaceServersData({
                ...placeServersData,
                loading: universeInfo!.places!.data.map(
                    (placeInfo) => placeInfo.id,
                ),
            });

            setPlaceServersLoadingData({
                placeIndex: 0,
                placeServersGenerator: getPlaceServersGenerator(0),
            });
        })();
    }
    async function onPlaceServersLoadingDataChanged() {
        const hasId =
            universeInfo &&
            universeInfo.places &&
            universeInfo.places.data[placeServersLoadingData.placeIndex];

        if (!placeServersLoadingData.placeServersGenerator || !hasId) return;

        const id =
            universeInfo!.places!.data[placeServersLoadingData.placeIndex].id;

        const newFoundServers = new Map(placeServersData.servers);
        const storedFoundServers = placeServersData.servers.get(id) || [];

        try {
            for await (const foundServers of placeServersLoadingData.placeServersGenerator!) {
                newFoundServers.set(id, [
                    ...storedFoundServers,
                    ...foundServers,
                ]);

                setPlaceServersData({
                    loading: placeServersData.loading.includes(id)
                        ? placeServersData.loading.filter(
                              (loadingId) => loadingId != id,
                          )
                        : placeServersData.loading,
                    servers: newFoundServers,
                });
            }
        } catch (err) {
            console.error(
                `error while getting place id ${id}'s servers: "${err}"`,
            );
            return;
        }

        // avoid server list rate limit
        await sleep(defaultPlaceServersDelay.delayMs);

        setPlaceServersLoadingData({
            placeIndex: placeServersLoadingData.placeIndex + 1,
            placeServersGenerator: getPlaceServersGenerator(
                placeServersLoadingData.placeIndex + 1,
            ),
        });
    }

    useEffect(onUniverseInfoChanged, [universeInfo]);
    useEffect(() => {
        onPlaceServersLoadingDataChanged();
    }, [placeServersLoadingData]);

    return (
        <div className="places-list">
            {universeInfo?.places?.data.map((placeInfo, index) => (
                <div className="place-container" key={index}>
                    <Place
                        placeInfo={placeInfo}
                        placeServersData={{
                            loading: placeServersData.loading.includes(
                                placeInfo.id,
                            ),
                            placeId: placeInfo.id,
                            servers: placeServersData.servers.get(placeInfo.id),
                        }}
                        thumbnail={getPlaceThumbnail(placeInfo.id, thumbnails)}
                    />
                </div>
            ))}
        </div>
    );
}
