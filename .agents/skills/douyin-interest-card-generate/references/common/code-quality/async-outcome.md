# 异步结果契约

在已选择线上 badcase 稳定性检查分支、且涉及异步 API 调用、初始化、存储恢复或权限结果处理时读取。
目标是保留正常数据与失败恢复，
同时避免未处理拒绝、永久 loading 和重复结算。此要求不依赖具体卡片、缓存键或错误文案。

## 先确认实际返回契约

按 `fullstack.md`「SDK 文档查阅」核对工程依赖与随包文档；OpenCard 实例能力按
`references/opencard/api.md` 使用 `useCardTaro` 提供的实例，业务网络请求保留现有 Network 层。

- API 返回 Promise/thenable 时，必须由调用链消费它的拒绝。使用了 success/fail 回调不代表
  返回的 Promise 已处理；某些适配器会先调用 fail，再拒绝返回的 Promise。
- Promise 契约明确时优先 await/try/catch，以一条结果链更新业务状态。传递 Promise 给上层时，
  上层也要处理拒绝；事件、effect 或 Hook 调用异步函数却忽略其结果，仍可能遗留未处理拒绝。
- 仅 callback 的 API 继续按回调契约处理；task、chain、context 返回值不强制包装成 Promise。
  不通过切换全局 tt/root Taro、同步 API 或虚构取消方法规避实际契约。

## 一次操作只结算一次业务结果

需要保留 callback 兼容层时，callback 和实际返回 thenable 都接入同一操作的结算出口。
出口按操作去重；同时必须消费另一条 Promise 拒绝。只给回调加 settled 标记不能处理未消费的返回值。
回调是否携带完整数据、complete 的含义和通知顺序以实际 API 为准，不盲目用先到的空通知覆盖有效结果。

不要写成：用 `new Promise` 包住 success/fail，外层已经 resolve，却丢弃 API 自己返回的 Promise。
同步 try/catch 只能捕获同步异常；`void call()` 不消费拒绝；`.finally()` 返回的新 Promise 也可能拒绝。

最小示意（`readValue` 已由调用方按实际 API 封装并保证返回 Promise，非宿主 API 名称）：

```ts
async function restoreValue() {
  try {
    const value = await readValue();
    commitLoadedValue(value);
  } catch (error) {
    if (isExpectedCacheMiss(error)) commitInitialValue();
    else commitLoadError(error);
  }
}
```

示意中的错误分类与状态函数需按实际业务实现，不要求添加同名封装。处理器本身可能抛错时，
其调用边界也要有可观察的错误处理；不能靠空 catch 或全局 unhandledRejection 拦截器隐藏故障。

## 区分成功、空结果、失败与恢复

- 缓存缺失、用户拒绝授权等预期结果进入业务允许的初始/降级状态；不强迫重新授权，也不当作必然白屏。
- 其他失败保留原因和明确的恢复入口；不把全部异常变成成功、空列表或默认值。
- loading 仅表示仍在途；成功依赖有效数据，失败应到达明确终态。finally 只清理资源，不无条件置 success。
- 在途重复事件按业务去重；一次失败不永久锁死后续显式重试。旧操作晚到时，不覆盖新操作或已销毁页面。
- 保留已有成功数据、正常请求次数和用户选择；不为防错增加无限自动重试或改变非幂等写操作的语义。

## 交付前验收

按本次 API 契约与业务路径选择实际适用输入，检查行为而不是 catch 关键词：

| 输入 | 预期行为 |
| --- | --- |
| 首次无缓存/预期拒绝 | 到达明确初始或降级态，无未处理 Promise 拒绝 |
| 已有合法数据/正常成功 | 数据完整，业务只结算一次，不新增重复请求 |
| 非预期失败/同步抛错 | 原因保留，结束 loading，恢复入口可用 |
| callback 与 Promise 都通知 | 返回拒绝被消费，终态与副作用不重复 |
| 失败后显式重试 | 新操作可成功，旧结果不能覆盖新状态 |
| 仅 callback 或返回 task 的 API | 仍按其真实契约工作，不因 Promise 假设破坏原功能 |

复用现有测试入口或为本次改动运行最小行为检查；不可执行的宿主场景说明未验证，不伪造通过。
合成 API 只能证明控制流模式，实际 SDK/宿主验证另记。纯资料修改不触发此验收。

来源：跨项目代码质量条目 CQ-S001（2026-10-30 callback/Promise 机制修订）。
本文件包含生成所需的完整要求，运行时不依赖内部周报或另一个仓库；适用 API 版本以当前工程契约为准。
