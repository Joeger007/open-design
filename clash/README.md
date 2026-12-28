# AppleFlow · Clash 规则模式

[`AppleFlow.js`](./AppleFlow.js) 是基于 [AppleFlow](https://github.com/Kianuni/AppleFlow) 的 **JS 覆写**，配合已有的 Mihomo 订阅使用，不是完整订阅或 YAML 配置。

- [Clash Verge Rev](https://www.clashverge.dev/guide/extend.html)：在「订阅」右键当前订阅，打开「扩展脚本」，粘贴脚本全文并保存。若已有自定义 `main`，请先备份，不能把两个 `main` 直接拼在一起。
- [Clash Party](https://clashparty.org/docs/guide/override)：在「覆写」导入 `AppleFlow.js` 的原始文件链接或本地文件，再到「订阅管理」编辑当前订阅，勾选该覆写并保存。

切到「规则」模式，在「代理 → AI固定出口」手选节点。分组按名称排除含 `港`、`🇭🇰`、`HK`、`Hong Kong` 等标记的节点，不检测实际出口 IP。

脚本将 5 条 Siri 直连规则和 45 条 AI 分流规则放在原规则前，Apple 智能、ChatGPT 等使用同一个手选出口。保留原订阅的其他规则和分组，不修改 DNS 或 MitM。要恢复原配置，取消关联覆写或恢复原扩展脚本，再重新加载订阅。
