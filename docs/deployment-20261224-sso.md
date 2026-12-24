# 术语表前端依赖升级

2026-12-24 北京时间 22:00 完成 [术语表](https://glossary.yuelili.com/) 生产验证。本次只更新静态站依赖，保留同源访问统计、反馈入口和原来的独立页面路径。

源码提交为 `fba4ebf89beb8382c06ee331a1332e4ba3b26434`，静态包 SHA-256 为 `15b86dda8bec427eff8b1e2bb72c8e55e9ef6cc84f7dd251af03864467537ab4`。冻结安装、审计、类型检查和构建通过。浏览器在桌面和手机宽度验证效果搜索，公网核对首页、效果词库、粒子页、脚本、样式、图片与反馈入口。HTML 按网关既有规则比对统计脚本注入后的完整内容。

生产回执位于 `/projects/yuelili.com/releases/glossary/sso-deps-20261224/deployment-release.json`。恢复前核对 `/projects/yuelili.com/backups/sso-deps-20261224/glossary/restore.json` 与原配置，上一版静态包摘要为 `5f85ab0d1bd2b5b2589cba39083567032d44c1ef04a16c4289d40a1c86d2a408`。确认旧目录内容未变后恢复本站原 root 并测试与重载 OpenResty，保留现有反馈数据。
