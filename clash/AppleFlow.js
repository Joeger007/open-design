// AppleFlow（基于 Kianuni/AppleFlow）：Clash Verge Rev 扩展脚本 / Clash Party JS 覆写。
// 在规则模式下手选「AI固定出口」。只改分组与规则，不改 DNS 或 MitM。
function main(config) {
  const group = {
    name: "AI固定出口",
    type: "select",
    "include-all": true,
    "exclude-filter": "(?i)港|🇭🇰|hong[\\s._-]*kong|hk",
  };
  const groups = config["proxy-groups"] ?? [];
  const rules = config.rules ?? [];
  if (!Array.isArray(groups) || !Array.isArray(rules)) {
    throw new Error("AppleFlow：订阅中的 proxy-groups 和 rules 必须是数组");
  }

  const existing = groups.find((item) => item.name === group.name);
  if (existing) {
    // 重复执行可以复用自己的分组，但不能覆盖订阅的同名分组。
    if (existing.type !== group.type || existing["include-all"] !== true ||
        existing["exclude-filter"] !== group["exclude-filter"] ||
        existing.proxies || existing.use || existing.filter) {
      throw new Error("AppleFlow：订阅已有不同的「AI固定出口」分组，请先改名");
    }
  } else {
    config["proxy-groups"] = groups.concat(group);
  }

  const priority = [
    // 中文 Siri / 来电筛选
    "DOMAIN-SUFFIX,guzzoni.apple.com,DIRECT",
    "DOMAIN-SUFFIX,siri.apple.com,DIRECT",
    "DOMAIN,dejavu.apple.com,DIRECT",
    "DOMAIN,sequoia.apple.com,DIRECT",
    "DOMAIN-SUFFIX,smoot.apple.com,DIRECT",

    // Apple 智能、PCC、地区检查和中继
    "DOMAIN,gspe1-ssl.ls.apple.com,AI固定出口",
    "DOMAIN-SUFFIX,ls.apple.com,AI固定出口",
    "DOMAIN,api-siri-prod.apple.com,AI固定出口",
    "DOMAIN-SUFFIX,smp-device-content.apple.com,AI固定出口",
    "DOMAIN-SUFFIX,issuer.apple.com,AI固定出口",
    "DOMAIN-SUFFIX,ropes.apple.com,AI固定出口",
    "DOMAIN,mask-api.icloud.com,AI固定出口",
    "DOMAIN,mask-api.fe2.apple-dns.net,AI固定出口",
    "DOMAIN,mask.icloud.com,AI固定出口",
    "DOMAIN,mask-h2.icloud.com,AI固定出口",
    "DOMAIN,ss-cleanup-proxy-prod.us-east-1m.app.apple.com,AI固定出口",
    "DOMAIN-SUFFIX,app.apple.com,AI固定出口",
    "DOMAIN,apple-relay.apple.com,AI固定出口",
    "DOMAIN-SUFFIX,apple-relay.apple.com,AI固定出口",
    "DOMAIN,apple-relay.mask.apple-dns.net,AI固定出口",
    "DOMAIN-SUFFIX,apple-relay.cloudflare.com,AI固定出口",
    "DOMAIN,apple-carry-relay.cloudflare.com,AI固定出口",
    "DOMAIN-SUFFIX,apple-relay.fastly-edge.com,AI固定出口",
    "DOMAIN-SUFFIX,apple-relay.akamaized.net,AI固定出口",
    "DOMAIN-KEYWORD,apple-relay,AI固定出口",
    "DOMAIN-SUFFIX,cp4.cloudflare.com,AI固定出口",
    "DOMAIN-SUFFIX,acsegateway.icloud.com,AI固定出口",
    "DOMAIN,gateway.icloud.com,AI固定出口",
    "DOMAIN,bag.itunes.apple.com,AI固定出口",
    "DOMAIN,setup.icloud.com,AI固定出口",
    "DOMAIN,gsa.apple.com,AI固定出口",

    // ChatGPT 和其他 AI 服务
    "DOMAIN-SUFFIX,openai.com,AI固定出口",
    "DOMAIN-SUFFIX,chatgpt.com,AI固定出口",
    "DOMAIN-SUFFIX,oaistatic.com,AI固定出口",
    "DOMAIN-SUFFIX,oaiusercontent.com,AI固定出口",
    "DOMAIN,lens.google.com,AI固定出口",
    "DOMAIN-SUFFIX,gemini.google.com,AI固定出口",
    "DOMAIN,gemini.gstatic.com,AI固定出口",
    "DOMAIN,generativelanguage.googleapis.com,AI固定出口",
    "DOMAIN,proactivebackend-pa.googleapis.com,AI固定出口",
    "DOMAIN,robinfrontend-pa.googleapis.com,AI固定出口",
    "DOMAIN,aistudio.google.com,AI固定出口",
    "DOMAIN,alkalimakersuite-pa.clients6.google.com,AI固定出口",
    "DOMAIN-SUFFIX,deepmind.google,AI固定出口",
    "DOMAIN-SUFFIX,anthropic.com,AI固定出口",
    "DOMAIN-SUFFIX,claude.ai,AI固定出口",
    "DOMAIN-SUFFIX,claude.com,AI固定出口",
    "DOMAIN-SUFFIX,claudeusercontent.com,AI固定出口",
    "DOMAIN-SUFFIX,x.ai,AI固定出口",
    "DOMAIN-SUFFIX,grok.com,AI固定出口",
  ];
  const added = new Set(priority);
  config.rules = priority.concat(rules.filter((rule) => !added.has(rule)));
  return config;
}
