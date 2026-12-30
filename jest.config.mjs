import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

/** @type {import("jest").Config} */
const config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/", "<rootDir>/e2e/"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^next/cache$": "<rootDir>/src/__mocks__/next-cache.ts",
  },
};

const jestConfig = async () => ({
  ...(await createJestConfig(config)()),
  // postgres only comes as an ES module
  transformIgnorePatterns: ["/node_modules/(?!postgres/)", "^.+\\.module\\.(css|sass|scss)$"],
});

export default jestConfig;
