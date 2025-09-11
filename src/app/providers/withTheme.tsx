// Дисейблим правило т.к в адмирале используется `any`
import { FontsVTBGroup, LIGHT_THEME, typography } from '@admiral-ds/react-ui';
import type { ComponentType } from 'react';
import React, { useContext } from 'react';
import { createGlobalStyle, ThemeContext, ThemeProvider as Provider } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
    body, html {
        margin: 0;
        padding: 0;
        height: 100%;
        font-family: "VTB Group UI", sans-serif;
        ${typography['Body/Body 2 Long']}
    }

    #root {
        height: 100%;
        flex: 1;
        display: flex;
        flex-direction: column;
    }

    * {
        box-sizing: border-box;
    }
`;

export const withTheme = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function ThemeProvider(props) {
        return (
            <Provider theme={LIGHT_THEME}>
                <GlobalStyles />
                <FontsVTBGroup />
                <WrappedComponent {...props} />
            </Provider>
        );
    };

export const withMicrofrontendTheme = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function ThemeProvider(props) {
        const styledTheme = useContext(ThemeContext);

        const wrappedComponent = <WrappedComponent {...props} />;

        if (!styledTheme?.color?.['Neutral/Neutral 00']) {
            return <Provider theme={LIGHT_THEME}>{wrappedComponent}</Provider>;
        } else {
            return <>{wrappedComponent}</>;
        }
    };
