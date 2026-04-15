import { describe, expect, test } from "bun:test";
import { basename } from "node:path";
import { parsePluginSource } from "../src/plugins/installer.js";

describe("parsePluginSource", () => {
  test("rejects insecure http git sources", () => {
    expect(() => parsePluginSource("http://example.com/plugin")).toThrow(
      "Insecure plugin sources must use https:// or ssh://",
    );
  });

  test("parses git refs and subpaths without shell expansion", () => {
    expect(
      parsePluginSource("git:github.com/user/plugin@v1.2.3#packages/core"),
    ).toEqual({
      type: "git",
      name: "core",
      url: "https://github.com/user/plugin.git",
      ref: "v1.2.3",
      subpath: "packages/core",
    });
  });

  test("parses local plugin paths", () => {
    const parsed = parsePluginSource("./plugins/example.ts");

    expect(parsed.type).toBe("local");
    expect(parsed.name).toBe("example");
    if (parsed.type !== "local") {
      throw new Error("expected local plugin source");
    }
    expect(basename(parsed.path || "")).toBe("example.ts");
  });
});
