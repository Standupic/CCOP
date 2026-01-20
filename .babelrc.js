const presets = [
    [
        '@babel/preset-env',
        {
            targets: 'defaults',
        },
    ],
    '@babel/preset-react',
    '@babel/preset-typescript',
];

const plugins = ['babel-plugin-styled-components'];

module.exports = {
    presets,
    plugins,
    compact: false,
};
