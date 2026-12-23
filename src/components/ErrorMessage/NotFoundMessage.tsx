export function NotFoundMessage() {
    return (
        <>
            <u>No such place found.</u> Go to a{" "}
            <a target="_blank" href="https://www.roblox.com/games">
                roblox place
            </a>{" "}
            and replace "roblox.com" with "{location.hostname}", or go to{" "}
            <a href="/games">/games/(placeid)</a>
        </>
    );
}
