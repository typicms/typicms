import js from '@eslint/js';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import pluginImport from 'eslint-plugin-import-x';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import vueParser from 'vue-eslint-parser';

const importOrderRules = {
    'import/order': [
        'error',
        {
            groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object', 'type'],
            'newlines-between': 'always',
            alphabetize: {
                order: 'asc',
                caseInsensitive: true,
            },
        },
    ],
};

const typiGlobals = {
    ...globals.browser,
    TypiCMS: 'readonly',
    emitter: 'readonly',
    google: 'readonly',
};

export default [
    {
        ignores: ['public/**', '**/node_modules/**', '**/vendor/**', '**/*.d.ts'],
    },
    js.configs.recommended,
    ...pluginVue.configs['flat/essential'],
    ...typescriptEslint.configs['flat/recommended'].map((config) => ({
        ...config,
        files: ['**/*.{ts,vue}'],
    })),
    {
        files: ['**/*.{js,ts,vue}'],
        languageOptions: {
            globals: typiGlobals,
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
        },
        plugins: {
            import: pluginImport,
        },
        rules: importOrderRules,
    },
    {
        files: ['**/*.{js,ts}'],
        languageOptions: {
            parser: tsParser,
        },
    },
    {
        files: ['**/*.vue'],
        languageOptions: {
            parser: vueParser,
            parserOptions: {
                parser: tsParser,
            },
        },
        rules: {
            'vue/attributes-order': 'error',
            'vue/multi-word-component-names': 'off',
        },
    },
];
