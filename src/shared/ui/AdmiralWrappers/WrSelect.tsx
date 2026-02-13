import type { SelectProps } from '@admiral-ds/react-ui';
import { Option, Select } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';
import styled from 'styled-components';

import { WrT } from './WrT';

type WrSelectProps = SelectProps & {
    selectOptions: string[];
};

const StyledContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const WrSelect = React.forwardRef(
    ({ selectOptions, ...props }: WrSelectProps, ref: Ref<HTMLSelectElement> | undefined): JSX.Element => {
        return (
            <StyledContainer>
                <WrT color='Neutral/Neutral 50' font='Body/Body 2 Short'>
                    {props.title}
                </WrT>
                <Select {...props} ref={ref}>
                    {selectOptions.map((option) => {
                        return (
                            <Option key={option} value={option}>
                                {option}
                            </Option>
                        );
                    })}
                </Select>
            </StyledContainer>
        );
    }
);
