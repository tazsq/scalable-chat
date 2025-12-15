// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Pick<Config, "content" | "presets"> = {
  content: ["../app/**/*.tsx"],
  presets: [],
};

export default config;
