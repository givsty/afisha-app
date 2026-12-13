import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{js,jsx}'],
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        plugins: {
            '@stylistic': stylistic,
        },
        rules: {
            '@stylistic/indent': ['error', 4],
            '@stylistic/jsx-first-prop-new-line': ['error', 'multiline'],
            '@stylistic/jsx-max-props-per-line': ['error', { maximum: 1 }],
            '@stylistic/jsx-indent-props': ['error', 4],
            '@stylistic/jsx-closing-bracket-location': ['error', 'line-aligned'],
        },
    },
    {
        files: ['**/*.jsx'],
        rules: {
            '@stylistic/list-style': ['error', {
                overrides: {
                    '()': 'off',
                    '[]': 'off',
                    '{}': 'off',
                    '<>': 'off',
                    ObjectPattern: { singleLine: { maxItems: 2 } },
                },
            }],
        },
    },
])
