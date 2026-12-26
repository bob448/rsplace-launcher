import { Component, type ReactNode } from "react";

export interface ErrorBoundaryArgs {
    fallback?: ReactNode;
    children: ReactNode;
}
export interface ErrorBoundaryState {
    hasError: boolean;
}

export class ErrorBoundary extends Component<
    ErrorBoundaryArgs,
    ErrorBoundaryState
> {
    constructor(props: ErrorBoundaryArgs) {
        super(props);
        this.state = { hasError: false };
    }

    componentDidCatch(): void {
        this.state = { hasError: true };
    }

    render(): ReactNode {
        if (this.state.hasError) {
            return this.props.fallback;
        }

        return this.props.children;
    }
}
