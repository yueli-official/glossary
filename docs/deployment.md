# 术语表部署

2026-12-03 已发布 `site-recovery-20261203-1`，源码提交为 `c11c164fd5`。效果词库在打开效果字典时加载，失效链接提供返回主页的操作。公网已验证 390px 和 1280px 的搜索、图片加载和失效链接恢复。

当前静态清单摘要为 `cdf9b66e2585e26ed065dbe9f2386568140e5d395925c4a12d7c949d37bddf50`。生产回执保存在 `/projects/yuelili.com/releases/glossary/site-recovery-20261203-1/deployment-release.json`，其中记录了新旧站点根目录、制品摘要及网关配置恢复位置。

公网 [glossary.yuelili.com](https://glossary.yuelili.com)。2026-11-27 原生产静态文件已归档到站群版本目录 `/www/sites/glossary.yuelili.com/releases/0b46870c233151ed883b483b330c4df7566787d17e9c7c48ef75e52c5db77a4e`。目录名是逐文件 SHA-256 清单的摘要，旧站点根目录保留为恢复入口。部署配置和摘要快照位于 `/projects/yuelili.com/backups/static-site-centralization-20261127-1`。

工作区迁入了原仓已提交的 `a04fa1b`。原目录 `E:/projects/yozya/glossary` 中的 `ParticularView.vue` 未提交改动仍保存在原处。生产制品保留原始散列，尚无构建回执可证明这些字节出自当前 Git。

访问统计通过 Admin [静态站采集入口](../../admin/collector/static-sites/)上报。采集路径由 Admin 维护，使用同源入口及独立写凭据。
