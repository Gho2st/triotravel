import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  { ignores: [".next/**", "node_modules/**", "public/**", "migrations/**", "app/(payload)/admin/importMap.js"] },
];

export default eslintConfig;
