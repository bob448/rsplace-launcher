/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState, type ReactNode } from "react";
import type { PlaceServersItem } from "../../rapi/schema.ts";
import { getPlaceId } from "../../utils/placeUrl.ts";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage.tsx";
import { NotFoundMessage } from "../ErrorMessage/NotFoundMessage.tsx";
import "./AppBody.css";
import { PlacesList } from "../PlacesList/PlacesList.tsx";
import { getGamePage } from "../../utils/robloxLink.ts";
import { getUniverseInfo, type UniverseInfo } from "../../rapi/wrappers.tsx";

const placeId = getPlaceId();

let didInit: boolean = false;

export interface PlaceServersData {
    loading: number[];
    servers: Map<number, PlaceServersItem[]>;
}
export interface PlaceServersLoadingData {
    placeIndex: number;
    placeServersGenerator?: AsyncGenerator<PlaceServersItem[]>;
}

export function AppBody() {
    const [universeInfo, setUniverseInfo] = useState<UniverseInfo>({});
    const [errorMessage, setErrorMessage] = useState<ReactNode | undefined>(
        undefined,
    );

    async function init() {
        if (didInit) return;
        didInit = true;

        if (!placeId) {
            setErrorMessage(NotFoundMessage());
            return;
        }

        const info = await getUniverseInfo(placeId);

        setErrorMessage(info.error);
        setUniverseInfo(info);
    }

    useEffect(() => {
        init();
    }, []);

    if (errorMessage) return <ErrorMessage msg={errorMessage} />;
    else if (!universeInfo)
        return <ErrorMessage type="info" msg={<>Loading...</>} />;

    return (
        <div className="center block body-div">
            <div className="universe-box">
                <div className="universe-header">
                    <a
                        href={getGamePage(placeId!)}
                        className="hollow-button back-button"
                    >
                        Back
                    </a>
                    <h1>Universe {universeInfo.id}:</h1>
                </div>
                <hr />
                <PlacesList
                    thumbnails={universeInfo.thumbs!}
                    universeInfo={universeInfo}
                    setErrorMessage={setErrorMessage}
                />
            </div>
        </div>
    );
}

console.log(`Got place id: ${placeId}`);
