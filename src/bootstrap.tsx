import type { ModuleOrchestrationApi } from '@vtb-ermo/contracts';
import { OperationResult } from '@vtb-ermo/contracts';
import React from 'react';
import ReactDOM from 'react-dom';

import App from '~/app';

const orchestrationApiMock: ModuleOrchestrationApi = {
    invokeBySystemCode: (...args) => Promise.resolve({ result: OperationResult.SUCCESS, ...args }),
    invoke: (...args) => {
        // eslint-disable-next-line no-console
        console.log('invoke', ...args);
        return Promise.resolve({ result: OperationResult.SUCCESS, ...args });
    },
    finish: (...args) => {
        // eslint-disable-next-line no-console
        console.log('finish', ...args);
        return Promise.resolve();
    },
    createNewSessionDataContainer: () => {
        // Здесь должен быть метод по созданию контейнера
        return Promise.resolve('Session Container UUID');
    },
    getCurrentSessionDataContainerUUID: () => {
        // Здесь должен быть метод по получению текущего контейнера СС СД
        return Promise.resolve('Session Data UUID');
    },
};

ReactDOM.render(<App baseURL='/' orchestrationApi={orchestrationApiMock} />, document.getElementById('root'));
