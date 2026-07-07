import { defineConfig } from 'orval';

export default defineConfig({
    m131: {
        input: { target: './ccop-m131-lan-hms-bff-api.yml' },
        output: {
            mode: 'tags-split',
            target: './src/shared/m131.ts',
            schemas: 'src/shared/model',
            client: 'react-query',
        },
    },
});
