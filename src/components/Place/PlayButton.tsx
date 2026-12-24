import "./PlayButton.css";
import playButton from "../../assets/play-button.svg";

export interface PlayButtonArgs {
    href: string;
}

export function PlayButton({ href }: PlayButtonArgs) {
    return (
        <a href={href} className="play-button">
            <img src={playButton} />
        </a>
    );
}
