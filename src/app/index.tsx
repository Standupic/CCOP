import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';

import { withProviders } from './providers';
import { AppRouter } from './routers';

// Переопределяем интерфейс т.к. `navigationBlocker` обязательное свойство и пока лень разбираться как работает
// interface ErmoFederatedComponentProps {
//     baseURL: string;
//     orchestrationApi: ModuleOrchestrationApi;
//     navigationBlocker?: NavigationBlockerApi; // делаем свойство необязательным
// }

export default withProviders(AppRouter) as FC<ErmoFederatedMenuHandlerProps>;

// Этот компонент будет выполняться в DEV режиме и предназначен для разработки
