export function getGamePage(placeId: number | string): string {
    return `https://www.roblox.com/games/${placeId}`;
}
export function getLaunchURI(placeId: number | string): string {
    return `roblox://experiences/start?placeId=${placeId}`;
}
export function getServerLaunchURI(
    placeId: number | string,
    serverId: string,
): string {
    return `roblox://experiences/start?placeId=${placeId}&gameInstanceId=${serverId}`;
}
