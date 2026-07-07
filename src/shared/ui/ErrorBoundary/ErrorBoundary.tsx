import type { ReactNode } from 'react';
import React from 'react';

import { WrButton } from '../AdmiralWrappers';
import { ErrorScreen } from '../ErrorScreen';

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    errorMessage?: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, errorMessage: error.message };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    handleReset = (): void => {
        this.setState({ hasError: false });
        window.history.back();
    };

    render(): ReactNode {
        const { hasError, errorMessage } = this.state;
        const { children } = this.props;

        if (hasError) {
            // You can render any custom fallback UI
            return (
                <ErrorScreen errorMessage={errorMessage}>
                    <WrButton appearance='secondary' onClick={this.handleReset}>
                        Вернуться назад
                    </WrButton>
                </ErrorScreen>
            );
        }

        return children;
    }
}
