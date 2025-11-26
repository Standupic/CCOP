import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import compose from 'compose-function';
import type { FC } from 'react';
import React from 'react';

import { withMicrofrontendTheme } from '~/app/providers/withTheme';
import { withVirtualizedStyles } from '~/app/providers/withVirtualizedStyles';

import { withContext } from '../providers/withContext';
import { withQuery } from '../providers/withQuery';
import { withRoles } from '../providers/withRoles';
import { withTasks } from '../providers/withTasks';
import { AppRouter } from '../routers';

const withProviders = compose(
    withMicrofrontendTheme,
    withVirtualizedStyles,
    withQuery,
    withContext,
    withRoles,
    withTasks
);

export const MicrofrontendErmo: FC<ErmoFederatedMenuHandlerProps> = (props) => {
    return <AppRouter {...props} />;
};

export default withProviders(MicrofrontendErmo);

// Этот компонент будет вмонтирован в DOM канального приложения ЕРМ
// Название данного файла должно сходиться с названием в пути federation.config.json!
// Сейчас это ./src/app/exposes/ErmoStarterKitApp.tsx
// Количество выдаваемых exposes самим интегрируемым СУБО - неограничено
