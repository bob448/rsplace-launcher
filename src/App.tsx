import { BackgroundTiles } from "./components/BackgroundTiles/BackgroundTiles.tsx";
import "./App.css";
import { AppBody } from "./components/AppBody/AppBody.tsx";

export function App() {
    return (
        <div>
            <AppBody />
            <BackgroundTiles />
        </div>
    );
}
