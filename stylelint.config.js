export default {
    extends: ['stylelint-config-standard-scss'],
    rules: {
        'at-rule-empty-line-before': null,
        'comment-empty-line-before': null,
        'custom-property-empty-line-before': null,
        'declaration-empty-line-before': null,
        'font-family-no-missing-generic-family-keyword': [true, { ignoreFontFamilies: ['lucide'] }],
        'no-invalid-position-at-import-rule': null,
        'rule-empty-line-before': null,
        'scss/at-extend-no-missing-placeholder': null,
        'scss/dollar-variable-empty-line-before': null,
        'scss/double-slash-comment-empty-line-before': null,
        'selector-class-pattern': null,
        'value-keyword-case': ['lower', { ignoreProperties: ['/^\\$font-family/'] }],
    },
};
