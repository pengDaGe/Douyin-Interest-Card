---
name: douyin-interest-card-browser
description: 通过 interest-card-cli browser 在项目沙箱里操作带 Feed 宿主外壳的兴趣卡、个人页作品预览及落地页。用于打开预览、点击或输入、滚动、切换注册页面、截图、读取可见业务状态、观察真实请求和检查卡页跳转。作为生成、audit、debug 可调用的通用浏览器能力；不执行全量审计、修改业务代码或发布。仅用于含 .dycard/project.json 的抖音兴趣卡工程。
---

# Interest Card Browser

提供浏览器操作，不规定业务测试计划或审计报告。按用户任务选择所需操作；完成指定动作并确认真实结果后停止，不自动扩展成全量 QA。

## 边界

- 只检查时不改项目源码、不重启服务、不修改数据库或共享配置。
- 真实点击、输入和提交可以产生项目业务数据；涉及支付、删除、外部发送、真实个人信息或线上写入时先取得授权。不伪造身份或调用接口绕过页面。
- 默认只观察自然发生的异常，不制造 503、断网、固定结果或额外探针数据，不修改 DOM/CSS 后截图冒充原结果。
- 不公开凭证和认证信息。浏览器测试不证明 Lynx 真机兼容或线上发布成功。

## 运行方式

浏览器跑在当前兴趣卡项目的云端沙箱里，本地不需要也不要安装浏览器、agent-browser 或 Playwright。在含 `.dycard/project.json` 的目录下运行 `interest-card-cli browser <动词>`。

9 个固定动词（open/act/read/wait/shot/run/snap/close/describe）、选项与一行 JSON 回执见 [commands.md](references/commands.md)；当前支持的取值以 `interest-card-cli browser describe` 为准。

- 沙箱里运行的是已推送的代码：本地改动先 `interest-card-cli push --message "<改动摘要>" --json`，再用浏览器验收。
- 截图和读取回执自动下载到 `.dycard/artifacts/browser/<session>/`，回执里 `artifacts[].path` 已是本地路径，直接打开目检；`remotePath` 是沙箱路径，不要去本地找。
- 选项值是本地 `.json` 文件时（如 `run --steps steps.json`）CLI 会先上传，再把路径换成沙箱路径。
- 浏览器脚本随 CLI 发布：某个 CLI 版本在项目沙箱里第一次运行时会自动上传脚本并重试（回执带 `runtimeInstall`），不需要也不要手动安装；仍是 `code=BROWSER_RUNTIME_MISSING` 时重试一次，再失败就告诉创作者浏览器验收这次没能运行。
- CardData 预检读取工程 `config/card-routing.json`，仅不存在时兼容根目录旧路径。两域 Empty 严格为 `true` 且 `serviceDomain=none`、无业务路由时跳过接口探针，仍验收真实页面与交互；开放域使用 dev/status 端口，封闭域使用标准 3001，旧配置缺声明时保留探针。平台 Skill 发布或重新对话不会更新本机浏览器脚本，需升级用户 CLI 并刷新其 Skill。
- `code=DEV_NOT_READY` 时运行 `interest-card-cli dev restart --json` 后重试一次。
- 指定项目用 `--project <链接>`，这些 CLI 选项不会传给浏览器动词。

## 常用场景

| 要看什么 | 命令 |
| --- | --- |
| 整张卡（含 Feed 外壳） | `interest-card-cli browser open --shot card` |
| 只要卡面 | `interest-card-cli browser shot --area face --name face` |
| 落地页 | `interest-card-cli browser open --page landing --shot landing` |
| 落地页整页长图 | `interest-card-cli browser shot --full --name landing-full` |
| 个人页作品 | `interest-card-cli browser open --scene post --shot post` |
| 只要一张图 | `interest-card-cli browser snap --click text:开始 --wait stable --name after` |

`snap` 和自己打开浏览器的 `run` 会自动关闭；其余情况任务结束运行 `interest-card-cli browser close`。

## 收口

- 只交付本次做了什么、实际结果、当前路由、相关截图/回执的本地路径及未验证项；调用方可自行组织 audit 报告或 debug 复验。
- 截图必须实际目检。每个改动的界面状态目检一次最终图；中间步骤读回执字段，不逐步截图再看图。没有可用图像查看能力时报告“已采集，未目检”，不以 OCR、DOM 或像素统计标记视觉 passed。
- 修后先 push 并核对实际样式已更新，再截图对比。
- 本轮未出现异常只说明正常路径未观察到异常，不能宣称验证了容灾。
