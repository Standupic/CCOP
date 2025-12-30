import React from 'react';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { LimitDetailsInfo } from '~/widgets/LimitDetailsInfo';
import { LimitDetailsPills } from '~/widgets/LimitDetailsPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Styles from './LimitDetailsPage.styles';

export const LimitDetailsPage: React.FC = () => {
    return (
        <Styles.Container>
            <Styles.LinkBack>
                <LinkBack href={routeUtils.createRootRoute()} text='Список лимитов' />
            </Styles.LinkBack>
            <Styles.LimitPills>
                <LimitDetailsPills />
            </Styles.LimitPills>
            <Styles.LimitInfo>
                <LimitDetailsInfo />
            </Styles.LimitInfo>
        </Styles.Container>
    );
};
