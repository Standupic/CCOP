// @ts-check
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
// import importPlugin from 'eslint-plugin-import';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import sonarjs from 'eslint-plugin-sonarjs';
import globals from 'globals';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default tseslint.config(
    {
        ignores: [
            'dist/**/*.ts',
            'dist/**',
            '**/*.mjs',
            'eslint.config.mjs',
            '**/*.js',
            './*.ts',
            './src/shared/ccop-m131-lan-hms-bff',
        ],
    },
    {
        settings: {
            react: { version: 'detect' },
            // 'import/resolver': {
            //     typescript: { alwaysTryTypes: true },
            // },
        },
        languageOptions: {
            parserOptions: {
                // projectService: true,
                tsconfigRootDir: import.meta.dirname,
                ecmaFeatures: { jsx: true },
            },
            globals: { ...globals.browser },
        },
        plugins: { react, 'react-hooks': reactHooks, 'simple-import-sort': simpleImportSort },
    },
    eslint.configs.recommended,
    tseslint.configs.strict,
    tseslint.configs.stylistic,
    eslintPluginPrettierRecommended,
    // importPlugin.flatConfigs.recommended,
    // importPlugin.flatConfigs.typescript,
    sonarjs.configs.recommended,
    {
        rules: {
            // Imports
            'import/default': 'off',
            'import/namespace': 'off',
            'import/no-named-as-default-member': 'off',
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['effector/effector.*'],
                            message: "use 'effector' instead",
                        },
                        {
                            group: ['effector-react/effector-react.*'],
                            message: "use 'effector-react' instead",
                        },
                        {
                            group: ['@vtb/ui-kit3'],
                            message: "use '@admiral-ds/react-ui' instead",
                        },
                    ],
                },
            ],
            'simple-import-sort/imports': 'error',
            'simple-import-sort/exports': 'error',
            // Typescript
            '@typescript-eslint/no-empty-interface': ['error', { allowSingleExtends: true }],
            '@typescript-eslint/array-type': ['warn', { default: 'array-simple' }],
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
            '@typescript-eslint/explicit-module-boundary-types': ['warn'],
            '@typescript-eslint/consistent-type-imports': 'warn',
            '@typescript-eslint/naming-convention': [
                'warn',
                {
                    selector: 'enumMember',
                    format: ['UPPER_CASE'],
                },
            ],
            // Disabled due performance reasons
            // '@typescript-eslint/switch-exhaustiveness-check': 'error',
            'no-restricted-syntax': [
                'error',
                {
                    selector: "CallExpression[callee.name='debugDomain']",
                    message: 'Unexpected `debugDomain` statement',
                },
                {
                    selector: "ImportDeclaration[source.value='../index']",
                    message: 'Import directly from index file disallowed',
                },
            ],
            // React
            'react/jsx-curly-brace-presence': ['error', { propElementValues: 'always' }],
            'react/jsx-boolean-value': ['error', 'never'],
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
            'react/display-name': 'off',
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            // General
            'no-use-before-define': 'off', // buggy one, so disable
            'prefer-template': 'warn',
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            // Prettier
            'prettier/prettier': [
                'warn',
                {
                    endOfLine: 'auto',
                },
            ],
            // Disabled due performance
            'import/no-restricted-paths': 'off',
            'import/no-named-as-default': 'off',
            '@typescript-eslint/no-unsafe-assignment': 'off',
        },
    }
);
