# 神秘学者测试统计

公开网页：https://yixiaoi.github.io/esoterism-personality/ 与 https://esoterism-personality.pages.dev/
私人后台：https://esoterism-personality.pages.dev/admin.html 。后台密码为 Cloudflare Production Secret `ADMIN_PASSWORD`，密码不在仓库，丢失时由账户所有者在控制台替换并重新部署。

## 部署
`npm run build` 仅将 `site/` 复制到 `dist/`；不会打包压缩包中的私有源资料，也不会发布 legacy React 源码。Cloudflare 的额外 `--base=/` 参数可继续使用。GitHub Pages 上传 dist；Cloudflare 自动构建同一 main，Functions 只在 /api/* 路径运行，静态网页不消耗统计接口请求额度。

Cloudflare 项目：esoterism-personality；D1 名称：mystics-responses；数据库 ID：d85b89a6-8d0d-4f4f-b641-b7ee220b6f84。Production binding 名称 MYSTICS_DB。初始化脚本 backend/schema.sql。免费方案，未启用付费升级。

## 数据口径
只统计完成的 36/72 题答卷，每份一行。结果由服务器使用原版计分函数重算；全部“不了解/不认同前提”的答卷计入完成次数但无有效匹配。每次重新开始创建随机 UUID；主键去重防止重试重复计数。匿名浏览器 ID 是每个站点 origin 的本地随机标识，不是实名，也不能跨设备或跨站可靠合并。
日期按服务器接收时间 UTC 筛选。题目选项分母为实际出现并答过该题的完整答卷，未出现的题目存为 null。支持五档选项、不了解、不认同前提。旧测试的历史答卷无法恢复。本版版本号 2026-12-15；未来改题需更新服务器 schema/expectedKeys、客户端版本、后台 metadata，并为旧版本保留对应解释。

浏览器将最多十份未送达答卷留在本地，在线或重新进入网页时重试。统计失败不影响结果展示，隐私模式/浏览器清理/插件拦截等可能导致漏计。公共写入接口受源站限制、请求体大小及答卷内容校验；源站头可被非浏览器伪造，统计不等同防作弊系统。

## 存储和额度
一份答卷压缩成长度 72 的 JSON 数组，一次插入；另有主键和时间索引。免费额度是账户共享限制，索引会增加写入计数，不能将 100k 行写入解释为 100k 份答卷。后台聚合由 SQL 生成，仅返回分布。免费配额耗尽时统计接口返回错误，网页静态功能仍可使用。

CSV 为当前筛选范围内的逐份答卷，含匿名浏览器 ID、服务器接收时间、版本、站点、模式、首位匹配、契合度及题目 ID 对应选项。分页读取，密码只在页面内存中，刷新或退出需重输。CSV 文件应由管理者妥善保存。

## 本地验证
`npm test`：模型、SQLite API 集成、异常输入、重复发送、权限、CSV 和浏览器客户端重试测试。
`npm run build`：静态产物。仅发布 site/，部署 Functions 由 Cloudflare 构建负责。

上线验证：网页 URL 加 ?qa=1 后新开始的答卷会标记为测试数据，正式统计默认排除；后台“数据”筛选可选仅上线验证答卷。CSV 分页固定导出开始时的数据库行水位，不混入之后新到达的答卷。
