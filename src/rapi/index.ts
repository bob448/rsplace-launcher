// Roblox API helpers

import { endpoints } from "internal-roblox-api/endpoints";

export * from "internal-roblox-api";

endpoints.placeServers = `/roblox/games/v2/games/{placeId}/servers/{serverType}`;
endpoints.placeToUniverse = `/roblox/apis/universes/v1/places/{placeId}/universe`;
endpoints.thumbnailBatch = `/roblox/thumbnails/v1/batch`;
endpoints.universePlaces = `/roblox/develop/v1/universes/{universeId}/places`;
