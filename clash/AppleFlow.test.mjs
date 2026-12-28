import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const script = readFileSync(new URL("./AppleFlow.js", import.meta.url), "utf8");
const main = runInNewContext(`${script}\nmain`);

test("prepend Siri and AI routes without replacing the subscription", () => {
  const original = {
    dns: { "fake-ip-filter": ["+.example.org"] },
    "proxy-groups": [{ name: "原分组", type: "select", proxies: ["DIRECT"] }],
    rules: ["DOMAIN-SUFFIX,apple.com,DIRECT", "MATCH,原分组"],
  };
  const result = main(structuredClone(original));
  assert.deepEqual(result.dns, original.dns);
  assert.deepEqual(result["proxy-groups"].slice(0, -1), original["proxy-groups"]);
  assert.equal(result["proxy-groups"].at(-1).name, "AI固定出口");
  assert.deepEqual(structuredClone(result.rules.slice(50)), original.rules);
  assert.ok(result.rules.slice(0, 5).every((rule) => rule.endsWith(",DIRECT")));
  assert.ok(result.rules.slice(5, 50).every((rule) => rule.endsWith(",AI固定出口")));
  for (const domain of ["openai.com", "chatgpt.com", "oaistatic.com", "oaiusercontent.com"]) {
    assert.ok(result.rules.includes(`DOMAIN-SUFFIX,${domain},AI固定出口`));
  }
  const once = structuredClone(result);
  assert.deepEqual(structuredClone(main(result)), once);
});

test("support provider-only profiles and reject conflicting group names", () => {
  const providers = { nodes: { type: "file", path: "./nodes.yaml" } };
  const result = main({ "proxy-providers": providers });
  assert.equal(result["proxy-providers"], providers);
  assert.equal(result["proxy-groups"][0]["include-all"], true);
  assert.equal(result.rules.length, 50);
  const conflict = { name: "AI固定出口", type: "select", proxies: ["DIRECT"] };
  assert.throws(() => main({ "proxy-groups": [conflict] }), /已有不同/);
});
