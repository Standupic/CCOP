import React from 'react';

import { LimitDetailsInfo } from '~/widgets/LimitDetailsInfo';
import { LimitDetailsPills } from '~/widgets/LimitDetailsPills';
import { LinkBack } from '~/widgets/LinkBack';

import * as Styles from './LimitDetailsPage.styles';

export const LimitDetailsPage = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.LinkBack>
                <LinkBack text='Список лимитов' />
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
