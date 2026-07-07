import type { SearchSelectFieldProps } from '@admiral-ds/react-ui';
import { Option, SelectField } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';
import type { Interpolation } from 'styled-components';
import styled from 'styled-components';

type WrSelectProps = SearchSelectFieldProps & {
    selectOptions: string[];
};

const StyledSelectField = styled(SelectField)`
    ${({ style }) => style as Interpolation<React.CSSProperties>}
`;

export const WrSelect = React.forwardRef(
    ({ selectOptions, ...props }: WrSelectProps, ref: Ref<HTMLSelectElement> | undefined): JSX.Element => {
        return (
            <StyledSelectField {...props} ref={ref}>
                {selectOptions.map((option) => {
                    return (
                        <Option key={option} value={option}>
                            {option}
                        </Option>
                    );
                })}
            </StyledSelectField>
        );
    }
);
