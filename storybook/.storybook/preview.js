/** @type { import('@storybook/html').Preview } */

const preview = {
  parameters: {
    backgrounds: {
      default: "light",
      values: [
        { name: "light",   value: "#FFFFFF" },
        { name: "surface", value: "#F5F5F5" },
        { name: "dark",    value: "#292929" },
      ],
    },
    controls: { matchers: {} },
  },
};

export default preview;
