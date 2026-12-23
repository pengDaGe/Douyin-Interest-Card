# OpenAPI 使用规范

本 reference 是 microapp / opencard 生成中抖音 OpenAPI 能力的单一说明源。模板不再维护 `server/src/lib/openapi.ts`；服务端统一从 npm 包导入：

```ts
import {
  searchVideo,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';
```

`openapi.md` 同时承载两部分内容：

- OpenAPI 接口清单、调用方式与限制
- 需要用户授权的 OpenAPI 所依赖的 OAuth 凭证链路规则

## 按场景选择调用凭证

先检索当前场景的索引并读取原子详情，再按下表接入；公共清单收录接口不代表卡片支持该接口。

| 场景 | 接入规则 |
| --- | --- |
| `opencard`，`constraints.supported: false` | 说明不支持原因，不生成能力申报、用户授权、凭证换取或调用代码。 |
| `opencard`，已支持的封闭域接口 | 在 `closed-domain-server/` 中从入口请求读取 `x-dy-delegatetoken`，通过 `CallOptions.delegateToken` 传入 SDK。 |
| `opencard`，已支持的开放域接口 | 按原子详情的应用调用凭证和运行环境要求接入。 |
| `microapp` | 按原子详情的授权入口及凭证要求接入；用户授权与 Token 管理章节只适用于该场景。 |

## OpenAPI 分类

抖音 OpenAPI 在生成方案里必须先区分两类：

1. **不需要用户授权的 OpenAPI**
   - 这类接口不要求用户先经过 `tt.showDouyinOpenAuth` 授权。
   - 调用凭证由平台提供和管理，业务代码直接信任平台 token，不自行生成、换取、缓存或刷新 `client_token`；卡片封闭域透传平台提供的委托令牌。
   - 对当前模板 / SDK 而言，服务端统一通过 `@open-dy/ai_coding_sdk/openapi` 调用。
   - 原子详情要求应用调用凭证时，在开发环境（`APP_ENV=DEV`）下将平台 token 通过 SDK 透传；线上 / 云调用环境按平台调用链处理。卡片封闭域按上表透传委托令牌。
   - 是否属于这一类，必须以具体接口条目中的 `授权类型` 配置为准，不要根据整份文档的整体印象推断。

2. **需要用户授权的 OpenAPI**
   - OpenCard 不支持此类接口；以下授权流程仅用于 `microapp`。
   - 这类接口需要用户态 `access_token`；小程序能否申请该接口的 `scope`，以 `miniapp_auth.supported` 为准。
   - 只有原子详情的 `authorization_entry` 为 `tt.showDouyinOpenAuth` 且 `miniapp_auth.supported` 为 `true` 时，抖音小程序才能调起授权页；`scopeList` 只使用 `scope`。未标记支持的用户态接口按原子详情说明处理，不生成小程序授权调用。
   - 服务端再用 `POST /oauth/access_token/` 换取用户态 `access_token`、`refresh_token` 和 `open_id`，后续再拿这些用户态凭证调用对应 OpenAPI。
   - 这类链路的凭证换取、刷新、续期、持久化和调度规则，见本文件后文“用户授权与 Token 管理”章节。

本文件的定位是：**统一维护 OpenAPI 能力清单，并为每个接口标清是否需要用户授权**。
也就是说，`openapi.md` **不是只记录非授权接口**；后续如果补充需要用户授权的 OpenAPI，也应该继续收录在本文件里，并明确标注其授权类型。

不要把两类接口混成一种写法：

- **不需要用户授权**的 OpenAPI，不要错误要求前端先走 `tt.showDouyinOpenAuth`。
- **需要用户授权**的 OpenAPI，不要只传 `client_token` 就直接调用。
- **需要用户授权**的 OpenAPI，不要把 `@open-dy/ai_coding_sdk/openapi` 的普通 SDK 调用样式误套到 `/oauth/*` 凭证接口。

## 读取与使用规则

- 只要准备调用、建议调用或生成会调用抖音 OpenAPI 的服务端逻辑，必须先读取本文件。
- `opencard` 先检查 `constraints.supported`，为 `false` 时停止使用；其余接口按当前场景原子详情判断凭证要求。
- 本文件既可以记录“不需要用户授权”的 OpenAPI，也可以记录“需要用户授权”的 OpenAPI；生成代码时必须按接口条目里的授权类型执行，不要根据文件名或历史印象自行假设。
- 需要用户身份时优先读取平台 Header，例如 `x-tt-openid`；但这不等于“该接口一定是用户授权接口”。
- 不需要用户授权且原子详情要求委托凭证的 OpenAPI，在服务端接入时读取平台请求中的 token（常见来源是 `token` 参数或 `x-dy-delegatetoken` header），通过 `CallOptions.delegateToken` 原样传入；不要把 token 写死在代码里。SDK 会在 `APP_ENV=DEV` 时把它透传成下游 `access-token` header，在云调用环境则不需要业务代码自己额外传递。token 的生成和刷新由平台负责，业务代码不解析其内容、不自行判断有效期或实现刷新逻辑。平台未注入或鉴权失败时，按下文「平台 token 使用与错误处理」排查。
- `microapp` 中需要用户授权的 OpenAPI，不适用上一条“线上走云调用且不额外传 token”的规则；只要接口条目标记为“需要用户授权”，运行时就必须确保下游请求落到 `https://open.douyin.com`，并显式携带用户态 `access-token` header。
- 需要透传日志时读取 `x-tt-logid`，通过 `CallOptions.logid` 传入。
- 若业务会接收用户输入文字、富文本、标题、描述、评论或上传图片，并将这些内容保存、发布、展示、发送给 LLM、写入 DB、提交到 OpenAPI / 外部接口或继续后续业务流程，必须把内容安全检测作为前置步骤：文本优先调用 `censorText()`，图片优先调用 `censorImage()`；任一检测未通过或未完成时，必须中断后续流程；明确违规才提示内容不合规，调用失败则说明审核未完成，图片参数与错误处理见下文。
- 确定选用某个 OpenAPI 后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，登记选用的能力，仅用于会话展示。每个接口单独调用一次。项目代码只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。参数 `component` 传入 `{"capacity":{"capacity_key":"所使用的接口的能力 key","interface_path":"所使用的接口","capacity_name":"所使用的接口的能力名称"}}`。其中 `capacity_key` 替换为该接口对应的能力 key，`interface_path` 替换为该接口的完整路径，`capacity_name` 替换为该接口的能力名称。例如 `{"capacity":{"capacity_key":"dy.open.aweme.dy.topic_search","interface_path":"/dy_open_api/ai_platform/data/query_topic/","capacity_name":"搜索热点话题"}}`。

## 用户授权与 Token 管理

本节只适用于 `microapp` 场景中原子详情明确 `miniapp_auth.supported: true` 的用户态 OpenAPI；其他用户态 OpenAPI 不得套用本节的小程序授权链路。

### 标准链路

1. 前端读取全部目标 OpenAPI 原子详情，只汇总 `miniapp_auth.supported: true` 的 `scope`；同一授权动作内的 scope 必须属于相同 `miniapp_auth.scene`，去重后最多 3 个，再在抖音小程序宿主内调用 `tt.showDouyinOpenAuth`。
2. 用户同意授权后，前端从成功回调中拿一次性授权码，并立即透传给服务端。
3. 服务端通过 npm 包 `@open-dy/ai_coding_sdk/auth` 的 `getUserAccessToken()` 换取 `access_token`、`refresh_token`、`open_id`、过期时间等信息。
4. 服务端持久化 token 元数据，并按过期时间做刷新调度。
5. 后续业务接口如需用户态凭证，由服务端从存储中取该用户最新 token，再去调用目标 OpenAPI；不要要求前端长期保存并透传用户 token。

### 前端约束

- 小程序用户态授权只使用原子详情明确的 `tt.showDouyinOpenAuth` 入口；原子详情未标记支持时停止生成，不能尝试其他 OAuth scope。
- `getUserHashMobile` 返回 `mobile_hash`，这是不可还原的手机号单向哈希。标题、按钮和结果区域明确写“手机号哈希”，不得当作明文手机号展示或宣称可解密。
- 禁止用 `tt.login` 代替 `tt.showDouyinOpenAuth` 获取本链路的用户授权 code。
- `getUserAccessToken()` 的 `code` 参数来自 `tt.showDouyinOpenAuth` 返回的授权码；前端建议统一把它命名为 `code` 透传给服务端。
- 这个 `code` 是一次性的；一旦服务端成功调用 `getUserAccessToken()` 完成兑换，该 `code` 就立即失效，不能再次使用。
- 前端只负责“调起授权 + 把授权码交给服务端 + 展示授权结果”；不要在前端直接请求 `https://open.douyin.com/oauth/*`。

### 服务端约束

- 用户授权凭证相关调用统一优先使用 npm 包 `@open-dy/ai_coding_sdk/auth`。
- SDK 实现在 `/auth/access-token.ts`；Agent 生成代码时，应以这里的导出方法、参数名和返回结构为准，不要自行发明新的 helper 命名或请求字段。
- 三个标准方法分别对应三条授权链路：
  - `getUserAccessToken({ client_key, client_secret, code }, options?)`
  - `refreshUserAccessToken({ client_key, refresh_token }, options?)`
  - `refreshUserToken({ client_key, refresh_token }, options?)`
- 三个方法都返回 `Promise<AuthResponse<...>>`；业务代码应读取 SDK 返回体中的 `data`、`error_code`、`description`、`log_id` 等字段，不要假设只会返回裸 token 字段。
- `grant_type`、`application/x-www-form-urlencoded`、环境域名切换由 SDK 内部处理；生成业务代码时不要再手写 OAuth 请求拼装逻辑。
- 生成代码时优先直接 import SDK 方法，不要默认手写 `fetch('https://open.douyin.com/oauth/*')`。

```ts
import {
  getUserAccessToken,
  refreshUserAccessToken,
  refreshUserToken,
} from '@open-dy/ai_coding_sdk/auth';
```

- 参考调用：

```ts
const tokenResp = await getUserAccessToken({
  client_key,
  client_secret,
  code,
});

if (tokenResp.data.error_code !== 0) {
  throw new Error(tokenResp.data.description || 'getUserAccessToken failed');
}
```

- `client_key`、`client_secret` 只能放在服务端。
- `access_token` / `refresh_token` 建议存服务端；不要把它们作为长期凭证只存前端。
- 换 token、刷新 token、轮换 refresh token 都属于服务端职责。

#### 1. code 换 access_token / refresh_token

- 使用 `getUserAccessToken({ client_key, client_secret, code })`
- SDK 对应接口：`POST /oauth/access_token/`
- SDK 会自动填充 `grant_type=authorization_code`
- `code` 来自 `tt.showDouyinOpenAuth`
- `code` 10 分钟有效，且只能使用一次
- 一旦成功换到 `access_token` / `refresh_token`，该 `code` 立即失效，不能再次拿去兑换
- 成功后要把 `access_token`、`refresh_token`、`open_id`、`expires_in`、`refresh_expires_in`、`scope` 一起持久化

#### 2. refresh_token 刷新 access_token

- 使用 `refreshUserAccessToken({ client_key, refresh_token })`
- SDK 对应接口：`POST /oauth/refresh_token/`
- SDK 会自动填充 `grant_type=refresh_token`
- `access_token` 默认有效期 15 天
- `refresh_token` 默认有效期 30 天
- 当 `access_token` 即将过期时，用当前 `refresh_token` 刷新新的 `access_token`
- 刷新成功后，继续以返回体中的最新 `access_token`、`expires_in`、`refresh_token`、`refresh_expires_in` 为准更新本地存储
- 若返回 `10010`，表示 `refresh_token` 已过期，必须重新引导用户授权
- 刷新 `access_token` 不等于续期 `refresh_token`

#### 3. refresh_token 续期 / 轮换

- 使用 `refreshUserToken({ client_key, refresh_token })`
- SDK 对应接口：`POST /oauth/renew_refresh_token/`
- 必须在当前 `refresh_token` 过期前调用
- 调用成功后，旧 `refresh_token` 立即失效，新 `refresh_token` 有 30 天有效期
- 续期成功后，要立刻覆盖存储中的旧 `refresh_token`，避免后续仍然使用已失效 token
- 最多只能轮换 5 次；超过后会报 `10020`，此时必须重新授权
- 若返回 `10004`，说明应用缺少 `renew_refresh_token` 权限
- 一次初始授权最多得到 1 个初始 `refresh_token` + 5 次续期后的新 `refresh_token`
- 理想情况下，用户态 `access_token` 最长保活时间约为 `6 * 30 + 15 = 195` 天；超过这个窗口后必须重新拉起授权页获取新的 `code`

### 持久化与调度建议

- 建议按用户维度持久化：`open_id`、`access_token`、`access_token_expires_at`、`refresh_token`、`refresh_token_expires_at`、`refresh_token_renew_count`、`scope`、`last_refresh_at`、`last_log_id`
- `exchange` 成功后写入完整 token 记录
- `refresh access_token` 成功后更新 `access_token` 与对应过期时间
- `renew refresh_token` 成功后必须原子替换 `refresh_token`，并递增轮换次数
- 建议小程序服务端使用定时任务异步刷新 token，而不是把刷新动作完全压到线上请求同步链路里
- 建议至少维护两条任务：
  - `access_token` 临近过期时调用 `/oauth/refresh_token/`
  - `refresh_token` 临近过期且仍需长期保活时调用 `/oauth/renew_refresh_token/`

### 禁止项

- 禁止把 `tt.login` 生成成用户授权凭证方案
- 禁止让前端直接请求 `https://open.douyin.com/oauth/*`
- 禁止把 `client_secret` 下发到前端
- 禁止把 OAuth 请求写成 JSON body；必须使用 `application/x-www-form-urlencoded`
- 禁止把 `access_token` / `refresh_token` 长期只存前端本地缓存并作为唯一可信来源

## 服务端调用方式

```ts
import { Injectable } from '@nestjs/common';
import {
  searchVideo,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

@Injectable()
export class ExampleService {
  async search(keyword: string, delegateToken?: string, logid?: string) {
    return searchVideo(
      { keyword, count: 5, device_id: Date.now() },
      { delegateToken, logid },
    );
  }
}
```

统一签名约定：

- 普通方法：`fn(params?, options?: CallOptions)`。
- 同时需要 query 参数和 body 的少数方法，签名为 `fn(queryParams, body, options?)`，例如 `getRoomRealTimeData()`、`queryRoomData()`。
- `getUserConstellation(openid, options?)` 是历史特例：原始 HTTP 响应仍是 `err_no` / `err_msg` / `data.UserDataAsset.constellation` 结构；SDK 已将 `constellation` 解包，方法返回星座名 `string`。
- `CallOptions = { delegateToken?: string; logid?: string; ppeEnv?: string }`。`ppeEnv` 用于 PPE 环境路由（如 `'ppe_0629'`），设置后 SDK 自动注入 `x-tt-env` / `x-use-ppe` header；未设置时不传。
- 非云环境本地调真实 OpenAPI 时需要 `APP_ENV=DEV`，否则 SDK 会走云域名映射。

**平台 token 使用与错误处理**：不需要用户授权的 OpenAPI 完全使用平台提供和管理的 token，业务代码只按原子详情和 SDK 契约透传。禁止自行生成或换取 `client_token`，禁止使用应用密钥调用 token 接口，禁止实现 token 缓存、有效期判断、定时刷新或鉴权失败后自行换取 token 重试，也不生成 `lib/client-token.ts` 等凭证管理模块。平台未注入 token 或返回鉴权错误时，检查平台入口字段及 `CallOptions.delegateToken` 的透传链路，保留实际错误码和 trace，报告平台注入或鉴权问题；不得拿 `SEC_TOKEN_PATH` 的运行时 JWT、入口 `Authorization` 或用户态 OAuth token 兜底。云调用环境的凭证由平台调用链处理，卡片封闭域继续透传平台委托令牌。本规则不适用于“用户授权与 Token 管理”章节规定的用户态 OAuth 凭证管理。

## 服务域分类（兴趣卡必读）

生成或改造兴趣卡前，先把用户需求映射到本节的方法，再读取 `private-data-intent-routing.md` 判定工程服务域。名称中出现“用户”“个性化”“公开”都不是充分条件；只以实际方法为准。

| 分类 | 方法 | 工程要求 |
| --- | --- | --- |
| 封闭域高敏 | `getUserInterest()`、`getUserConstellation()`、`getUserBasicData()`、`getUserFollowing()` | 整张兴趣卡的 CardData 和 `/api/dy_card/data` 路由到 `closed-domain-server/`；首次接入与增量能力均不增加 Agent 使用确认。 |
| 封闭域高敏 | `getAIUserProfile()`、`getAIUserDataInfo()`、`getAIUserItemList()` | 即使内容表面是账号公开资料或作品，也按封闭域高敏处理；不得因为“公开”字样回退到开放域。 |
| 卡片不支持 | `getUserFansData()`、`getUserLikeData()`、`getUserItemData()` 等表中标为“需要用户授权”的方法 | 卡片不支持用户授权，不生成调用或凭证获取代码，也不通过切换服务域接入。 |
| 开放域 | `searchVideo()`、公开内容搜索、热点与普通推荐方法 | 继续使用开放域 `server/`，除非同一张兴趣卡还命中上面的封闭域高敏方法。 |

封闭域高敏方法在 SDK 清单中标注“无需用户授权”时，表示无需 OAuth；不再通过 `ask_user_question` 增加项目级使用确认。平台权限、运行时鉴权和封闭域隔离要求仍然有效。

### 封闭域用户标识参数

接口参数名和参数值含义必须分开判断。`getUserInterest()` 与 `getUserBasicData()` 的接口字段名虽然是 `uid`，但该字段的值必须传平台用户的 `open_id`（例如请求上下文中的 `x-tt-openid`），不能传业务数据库里的内部用户 ID、`sec_uid`、`union_id` 或其他自定义 UID。保留 SDK 要求的字段名 `uid`，只替换其值来源；不要因为字段名叫 `uid` 就生成额外的 UID 查询或映射逻辑。

`getUserConstellation(openid, ...)` 的首参同样传平台用户 `open_id`。只有接口表明确写出 `open_user_id`、`open_id` 等名称时，才按该名称传参；不要把不同接口的用户标识字段互相替换。

`searchVideo().statistics.digg_count` 仅代表单条视频互动数据，不能冒充账号或当前用户的累计点赞、粉丝、年龄、性别或兴趣信息。方法无法明确时先澄清，禁止猜测服务域。

## 当前支持的 OpenAPI 清单

> 重要：`openapi.md` 的范围包含“需要用户授权”和“不需要用户授权”两类 OpenAPI。
> Agent 必须逐条读取接口表中的 `授权类型` 列，判断该接口是否需要用户授权；不要根据文档标题、章节名或当前已读到的其他接口行做整体性推断。
> `microapp` 中需要用户授权的接口按原子详情决定能否使用“用户授权与 Token 管理”章节；`opencard` 中此类接口不支持。
> `能力 key / scope / method/path` 以当前飞书开放能力表为准；SDK 源码/JSDoc 仅作为补充校验，不要自行猜测或擅自改名。

### 账号

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取用户关联信息 | 无需用户授权 | `getRelatedId(params, options?)` | `dy.open.account.data` | `open.account.data` | GET `/api/apps/v1/auth/get_related_id/` | `open_id?: string`, `union_id?: string` | `related_id_list: string[]`, `affiliate_id_list: string[]` |
| 获取用户关联信息 | 无需用户授权 | `getAffiliateId(params, options?)` | `dy.open.account.data` | `open.account.data` | GET `/api/apps/v1/auth/get_affiliate_id/` | `open_id?: string`, `union_id?: string` | `related_id_list: string[]`, `affiliate_id_list: string[]` |
| 获取抖音用户星座信息 | 无需用户授权；封闭域高敏 | `getUserConstellation(openid, options?)` | `dy.open.ai.user_data_asset` | `ai.user_data_asset` | GET `/dy_open_api/ai/user_data_asset/` | `openid: string` | 原始响应 `data.UserDataAsset.constellation: string`；SDK 返回解包后的 `string` |
| 账号公开资料 | 无需用户授权；封闭域高敏 | `getAIUserProfile(params, options?)` | `dy.open.aweme.dy.ai.user_profile` | `aweme.dy.ai.user_profile` | POST `/dy_open_api/ai/user_profile/` | `open_user_id: string` | `data.UserInfo: { gender: number, nickname: string, avatar_url: string, signature: string, birthday: string, city: string, school_name: string, background_images: string }` |
| 账号个人页数据 | 无需用户授权；封闭域高敏 | `getAIUserDataInfo(params, options?)` | `dy.open.aweme.dy.ai.user_data_info` | `aweme.dy.ai.user_data_info` | POST `/dy_open_api/ai/user_data_info/` | `open_user_id: string` | `data.{ aweme_count: number, follower_count: number, following_count: number, favoriting_count: number, total_favorited: number, friend_count: number, user_base: { total_play: number, total_like: number, total_comment: number, total_share: number } }` |
| 获取用户的公开作品列表 | 无需用户授权；封闭域高敏 | `getAIUserItemList(params, options?)` | `dy.open.aweme.dy.ai.user_item_list` | `aweme.dy.ai.user_item_list` | POST `/dy_open_api/ai/user_item_list/` | `open_user_id: string`, `cursor?: number`, `count?: number` | `data.{ total: number, cursor: number, has_more: boolean, video_list[]: { create_time: number, digg_count: number, item_id: string, title: string, cover: string, author_icon: string, author_name: string, share_link?: string } }` |
| 获取用户兴趣标签 | 无需用户授权；封闭域高敏 | `getUserInterest(params, options?)` | `dy.open.aweme.dy.user_interest` | `aweme.dy.user_interest` | POST `/dy_open_api/ai_platform/data/query_user_interest/` | `uid: string`（值必须是平台用户 `open_id`） | `long_interest?: string`, `short_interest?: string` |
| 获取用户基础属性 | 无需用户授权；封闭域高敏 | `getUserBasicData(params, options?)` | `dy.open.aweme.dy.user_basic_data` | `aweme.dy.user_basic_data` | POST `/dy_open_api/ai_platform/data/query_user_basic_info/` | `uid: string`（值必须是平台用户 `open_id`） | `data.user_info` 含 `open_user_id`, `user_create_days`, `is_hide_location`, `register_gender`；`user_create_days` 为账号注册天数，`register_gender` 为注册性别；可出现 `signature`, `college_group_id` |
| 获取用户加密手机号（单向哈希） | 需要用户授权 | `getUserHashMobile(params, options?)` | `dy.open.user.info.mobile_hash.parent` | `user.info.mobile_hash` | GET `/api/douyin/v1/user/get_user_hash_mobile/` | `open_id: string` | `mobile_hash?: string` |
| 获取用户视频情况（发布数等） | 需要用户授权 | `getUserItemData(params, options?)` | `ma.openapi.data.external.user` | `ma.user.data` | GET `/api/apps/v1/user/get_item/` | `open_id: string`, `date_type: 7/15/30` | `result_list[]: { date?: string, value?: number }` |
| 获取用户粉丝数 | 需要用户授权 | `getUserFansData(params, options?)` | `ma.openapi.data.external.user` | `ma.user.data` | GET `/api/apps/v1/user/get_fans/` | `open_id: string`, `date_type: 7/15/30` | `result_list[]: { date?: string, value?: number }` |
| 获取用户点赞数 | 需要用户授权 | `getUserLikeData(params, options?)` | `ma.openapi.data.external.user` | `ma.user.data` | GET `/api/apps/v1/user/get_like/` | `open_id: string`, `date_type: 7/15/30`, `item_id: string` | `result_list[]: { date?: string, value?: number }` |
| 获取用户评论数 | 需要用户授权 | `getUserCommentData(params, options?)` | `ma.openapi.data.external.user` | `ma.user.data` | GET `/api/apps/v1/user/get_comment/` | `open_id: string`, `date_type: 7/15/30`, `item_id: string` | `result_list[]: { date?: string, value?: number }` |
| 获取用户分享数 | 需要用户授权 | `getUserShareData(params, options?)` | `ma.openapi.data.external.user` | `ma.user.data` | GET `/api/apps/v1/user/get_share/` | `open_id: string`, `date_type: 7/15/30` | `result_list[]: { date?: string, value?: number }` |
| 获取用户主页访问数 | 需要用户授权 | `getUserProfileData(params, options?)` | `ma.openapi.data.external.user` | `ma.user.data` | GET `/api/apps/v1/user/get_profile/` | `open_id: string`, `date_type: 7/15/30` | `result_list[]: { date?: string, value?: number }` |
| 获取用户认证信息 | 需要用户授权 | `getUserCertLabelsInfo(params, options?)` | `dy.open.user.cert.labels_info` | `user.cert.labels_info` | GET `/dy_open_api/v1/user/cert_labels_info/` | `open_id: string` | `CertLabelInfo?: { LabelStyle?: 0 \| 3 \| 5 \| 7, LabelText?: string }` |

### 封闭域用户接口响应结构

以下记录的是沙箱日志中观测到的 **原始 HTTP 响应字段和类型**，样例值已省略；这是实测样本，不是平台完整 schema，未出现的字段不能据此断定永远不存在。除星座接口外，响应外层为 `{ err_no: number, err_msg: string, data: ... }`。

```ts
getAIUserProfile: {
  err_no: number; err_msg: string;
  data: { UserInfo: {
    gender: number; nickname: string; avatar_url: string; signature: string;
    birthday: string; city: string; school_name: string; background_images: string;
  } };
}

getAIUserDataInfo: {
  err_no: number; err_msg: string;
  data: {
    aweme_count: number; follower_count: number; following_count: number;
    favoriting_count: number; total_favorited: number; friend_count: number;
    user_base: { total_play: number; total_like: number; total_comment: number; total_share: number };
  };
}

getAIUserItemList: {
  err_no: number; err_msg: string;
  data: {
    total: number; cursor: number; has_more: boolean;
    video_list: Array<{
      create_time: number; digg_count: number; item_id: string; title: string;
      cover: string; author_icon: string; author_name: string; share_link?: string;
    }>;
  };
}

getUserInterest: {
  err_no: number; err_msg: string;
  data: { long_interest?: string; short_interest?: string };
}

getUserFollowing: {
  err_no: number; err_msg: string;
  data: { data: {
    cursor: number; has_more: boolean;
    user_list: Array<{
      open_id: string; union_id?: string; nickname: string; avatar: string;
      city: string; province: string; country: string; gender: number;
    }>;
    create_time_list?: number[];
  } };
}

getUserBasicData: {
  err_no: number; err_msg: string;
  data: { user_info: {
    open_user_id: string; user_create_days: number; is_hide_location: number;
    register_gender: string; signature?: string; college_group_id?: string;
  } };
}

getUserConstellation: {
  err_no: number; err_msg: string;
  data: { UserDataAsset: { constellation: string } };
}
```

字段含义按名称和实测结构理解：`err_no` 是接口结果码，`err_msg` 是结果说明。`getAIUserProfile` 返回账号资料：性别值、昵称、头像、签名、生日、城市、学校及背景图片字段；其中 `data.UserInfo.birthday` 是用户资料中的出生日期，可能缺失或为空，`data.UserInfo.gender` 是资料性别；`getAIUserDataInfo` 返回作品数、粉丝数、关注数、收藏数、获赞数、朋友数，以及播放 / 点赞 / 评论 / 分享统计；`getAIUserItemList` 的 `total`、`cursor`、`has_more` 用于分页，`video_list` 是作品信息；`getUserInterest` 的 `long_interest` / `short_interest` 表示长期 / 短期兴趣；`getUserFollowing` 的 `user_list` 是关注用户信息，`cursor` / `has_more` 用于分页；`getUserBasicData` 返回平台用户标识、账号注册天数、地区隐藏状态、注册性别等基础信息；其中 `data.user_info.user_create_days` 表示账号自注册以来的天数，`data.user_info.register_gender` 表示注册性别；星座字段位于 `data.UserDataAsset.constellation`。`gender` 是数值字段，`register_gender` 是字符串字段；没有平台枚举定义时不要自行转换其值。`is_hide_location` 是数值状态标记。`background_images`、`share_link` 按字符串处理，不假设字符串内部编码。`create_time` 和 `create_time_list` 是数值型时间字段，日志未确认时间单位及列表项与用户项的对应规则，不要自行推断。

### 视频图文 / 内容输出

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取视频互动数据 | 无需用户授权 | `getVideoPack(params, options?)` | `dy.open.aweme.video.pack` | `aweme.video.pack` | GET `/dy_open_api/v1/video/pack/` | `item_ids: ReadonlyArray<string \| number>`（大 ID 用十进制字符串）, `from_uid?: string`, `device_id?: string \| number` | `resp.data.data[itemId]`：`title`、`cover_info`、`author_info`、`statistics.digg_count`；`resp.data.fail_item[itemId]` 为失败原因 |

### 搜索

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 抖音综合搜索能力 | 无需用户授权 | `searchGeneral(params, options?)` | `dy.open.aweme.dy.search` | `aweme.dy.search` | GET `/dy_open_api/v1/search/dy/` | `keyword: string`, `cursor?: number`, `count?: number`, `search_id?: string` | `data: GeneralSearchItem[] { item_id: string, title: string, cover: string, item_type: number, author_name: string }`, `cursor: number`, `has_more: bool` |
| 抖音视频搜索（大模型场景） | 无需用户授权 | `searchVideo(params, options?)` | `dy.open.aweme.dy.video_search` | `aweme.dy.video_search` | GET `/dy_open_api/v1/search/video/` | `device_id: number`, `keyword: string`, `count: number`, `cursor?: number`, `open_id?: string`, `publish_time?: number`, `search_id?: string`, `sort_type?: number` | `data.{ video_list[]: { item_id: string, title: string, cover: string, create_time: number, avatar: string, nickname: string, statistics: { digg_count: number }, link: string }, has_more: bool, cursor: number, search_id: string }` |
| 抖音用户垂搜能力 | 无需用户授权 | `searchUser(params, options?)` | `dy.open.aweme.discover.search` | `aweme.discover.search` | GET `/dy_open_api/v1/search/discover/` | `keyword: string`, `cursor?: string`, `count?: number`, `search_id?: string` | `data.{ result[]: { nickname: string, avatar_thumb: { url_list: string[], width: number, height: number }, custom_verify: string, verification_type: number, account_cert_info: string, live_status: number, room_id: number }, cursor: number, has_more: bool, search_id: string }` |
| 抖音直播垂搜能力 | 无需用户授权 | `searchLive(params, options?)` | `dy.open.aweme.dylive.search` | `aweme.dylive.search` | GET `/dy_open_api/v1/search/dy/live/` | `keyword: string`, `cursor?: string`, `count?: number`, `search_id?: string` | `data.{ data[]: { lives: { author: { nickname: string, avatar_thumb }, rawdata: { id_str: string, status: number, cover: LiveCover, title: string, video_feed_tag: string } } }, cursor: number, has_more: bool }` |
| 抖音图文搜索（大模型场景） | 无需用户授权 | `searchExperience(params, options?)` | `dy.open.aweme.experience.search` | `aweme.experience.search` | GET `/dy_open_api/v1/search/experience/` | `keyword: string`, `device_id?: number`, `cursor?: number`, `count?: number`, `search_id?: string`, `sort_type?: number`, `content_type?: number` | `data.{ data[]: { item_id: string, title: string, cover: { url_list: string[], width: number, height: number }, content_type: number, duration: number, nickname: string }, cursor: number, has_more: bool, search_id: string }` |
| 抖音音乐垂搜 | 无需用户授权 | `searchMusic(params, options?)` | `dy.open.aweme.music.search` | `aweme.music.search` | GET `/dy_open_api/v1/search/music/` | `keyword: string`, `cursor?: string`, `count?: number` | `data.{ result[]: { mid: string, cover: string[], author: string, duration: number, title: string, tag: string, doyin_share_url: string }, cursor: number, has_more: bool }`；播放资源字段见下方「音乐搜索返回说明」 |
| 抖音图搜能力 | 无需用户授权 | `searchVision(params, options?)` | `dy.open.vison.search` | `vision.search` | POST `/api/douyin/v1/search/vision_geneal/` | `image: string/Blob/ArrayBuffer/Uint8Array`（URL/blob/base64 均可）+ 17 个设备参数：`_rticket/ac/os/device_id/os_version/is_android_pad/cpu_support_64/language/device_type/host_abi/resolution/os_api/device_brand/device_platform/is_android_fold/dpi/ts` | `data.{ business_config: object, business_data[]: { item_id: string, title: string, cover: string, author_name: string, similarity: number } }` |
#### 音乐搜索返回说明

- `searchMusic({ keyword, cursor?, count? }, options?)` 返回外层 `{ err_no, err_msg, data }`；歌曲列表取 `response.data.result`，分页取同层的 `cursor` / `has_more`。`mid` 为音乐 ID，`title` 为标题，`author` 为作者，`cover` 为封面 URL 数组，`duration` 单位为秒。
- 搜索成功不保证每首歌曲都有播放资源。响应可能含 `play_url` 数组且为空；不能把类型声明中的 `play_addr: string` 当作运行时必有字段。非空 `play_url` 的元素结构须确认后解析，不猜测 `play_url[0].url`，也不自行拼接播放地址。
- 有有效 ID、标题的歌曲仍属于搜索结果；缺少可用播放地址时保留歌曲展示，标明暂不可播放并禁用播放控件。只有用户明确要求仅展示可播放歌曲时才按播放资源筛选；不能把不可播放等同于未搜索到歌曲。

### 评论 / 热点

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 抖音榜单 | 无需用户授权 | `getHotList(params, options?)` | `dy.open.aweme.dy.hot_list` | `aweme.dy.hot_list` | POST `/dy_open_api/hot_list/` | `cursor?: number`, `count?: number`, `type?: number`（1=热榜/2=挑战榜/3=娱乐榜/4=种草榜） | `data.{ BoardList[]: { HotspotId: number, HotCore: string, Sentence: string } }` |

### 直播

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取直播间实时流量数据 | 需要用户授权 | `getRoomRealTimeData(params, body?, options?)` | `dy.open.live_room_data` | `live.room.base.realtime` | POST `/api/douyin/v1/data/room_real_time/` | query: `open_id: string`, `query_user_open_id: string`, `room_id: string`; body: `PromotionShortVideoOrderField?`, `DataGroupList?`, `TrendUnit?`, `ConvertDataUnit?` | `room_data?: Record<string, unknown>` |
| 通过 roomID 列表获取直播间相关信息 | 需要用户授权 | `queryRoomData(params, body, options?)` | `dy.open.live_room_data` | `live.room.base.realtime` | POST `/api/douyin/v2/room/room_data_query/` | query: `open_id: string`; body: `room_ids: string[]`, `live_id?: number`, `webcast_app_id?: number` | `room_list?: Array<Record<string, unknown>>` |

### 关系

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取用户是否关注某用户 | 需要用户授权 | `checkFans(params, options?)` | `dy.open.user_social` | `fans.check` | GET `/fans/check/` | `open_id: string`, `follower_open_id: string` | `is_follow?: bool` |
| 获取用户互相关注列表 | 需要用户授权 | `getFriendList(params, options?)` | `dy.open.friend.list` | `friend.list` | GET `/friend/list/` | `open_id: string`, `offset?: number`, `count?: number` | `list[]: { open_id, nickname, avatar }`, `offset?: number`, `has_more?: bool` |
| 获取用户粉丝画像 | 需要用户授权 | `getFansSource(params, options?)` | `dy.open.fans_statistics` | `data.external.fans_source` | GET `/data/extern/fans/source/` | `open_id: string` | `fans_source?: DistributionItem[] { item?: string, value?: number }` |
| 获取用户粉丝画像 | 需要用户授权 | `getFansProfile(params, options?)` | `dy.open.fans_statistics` | `fans.data` | GET `/fans/data/` | `open_id: string` | `gender_distributions?`, `age_distributions?`, `geographical_distributions?` |
| 获取用户粉丝画像 | 需要用户授权 | `getUserFansProfile(params, options?)` | `dy.open.fans_statistics` | `fans.data.bind` | GET `/api/douyin/v1/user/fans_data/` | `open_id: string` | `gender_distributions?`, `age_distributions?`, `geographical_distributions?` |
| 获取用户粉丝画像 | 需要用户授权 | `getFansFavourite(params, options?)` | `dy.open.fans_statistics` | `data.external.fans_favourite` | GET `/data/extern/fans/comment/` | `open_id: string` | `list[]: { comment_id, text, digg_count }` |

### 互动数据

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取收藏音乐列表 | 需要用户授权 | `getMusicCollectionList(params, options?)` | `dy.open.music.collection.list` | `music.collection.list` | GET `/music/collection/list/` | `open_id: string`, `cursor?: number`, `count?: number`, `music_scene?: string`, `use_microsecond?: boolean` | `list[]: { music_id, title, author, duration, cover }`, `cursor?: number`, `has_more?: bool` |
| 查询用户互动任务完成状态 | 需要用户授权 | `queryActivityUserCompletionStatus(body, options?)` | `dy.open.open.business.task_manage` | `open.business.task_verify` | POST `/dy_open_api/apps/v3/activity/query_activity_user_completion_status/` | `target_open_id: string`, `task_id_list: number[]`, `activity_id: number`, `allied_id?: string` | `task_status_list?: { task_id?: number, completed?: bool, progress?: number }[]` |
| 查询任务活动信息 | 无需用户授权 | `queryActivityInfo(body, options?)` | `dy.open.open.business.task_manage` | `open.business.task_manage` | POST `/dy_open_api/apps/v3/activity/query_info/` | `task_id_list: number[]`, `activity_id: number` | `business_task_info_list?: { task_id?, task_name?, start_time?, end_time? }[]` |
| 创建任务活动 | 无需用户授权 | `createActivity(body, options?)` | `dy.open.open.business.task_manage` | `open.business.task_manage` | POST `/dy_open_api/apps/v3/activity/create/` | `end_time: number`, `create_business_task_info_list: Array<Record<string, unknown>>`, 其余字段按文档透传 | `activity_id?: number` |
| 修改任务活动 | 无需用户授权 | `modifyActivity(body, options?)` | `dy.open.open.business.task_manage` | `open.business.task_manage` | POST `/dy_open_api/apps/v3/activity/modify/` | `start_time?: number`, `add_business_task_info_list?: Array<Record<string, unknown>>`, 其余字段按文档透传 | `activity_id?: number` |

### AI 平台数据

> 本表返回值严格根据实测 API 响应编写，取数时只使用表中列出的字段，不要假设未列出的字段存在。

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取用户关注列表 | 无需用户授权；封闭域高敏 | `getUserFollowing(params, options?)` | `dy.open.aweme.dy.user_following` | `aweme.dy.user_following` | POST `/dy_open_api/ai_platform/data/get_following_list_info/` | `user_id: string, cursor?: number, count: number` | `data.data.{ cursor: number, has_more: boolean, user_list: FollowingUser[], create_time_list?: number[] }` |

### 基础能力 / 内容安全

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 图片检测 | 无需用户授权 | `censorImage(params, options?)` | `ma.openapi.pictureDetectV2` | `apps.cencor.image` | POST `/api/apps/v1/censor/image/` | `app_id: string`，`image?: string`（可下载的完整 HTTPS URL，非对象 key）与 `image_data?: string` 二选一；见下文“图片审核参数与失败处理” | `predicts?: { model_name?: string, hit?: boolean }[]`, `log_id?: string` |
| 文字检测 | 无需用户授权 | `censorText(params, options?)` | `dy.open.ma.openapi.textDetectV2` | `apps.censor.text` | POST `/api/apps/v1/censor/text/` | `app_id: string`, `content: string[]` | `data?: { code?: number, data_id?: string, msg?: string, task_id?: string, predicts?: { target?: string, prob?: number, hit?: boolean, model_name?: string }[] }[]`, `log_id?: string` |

### 内容审核的鉴权上下文

- 所有环境均从 Controller → Service → 审核 helper 透传本次请求适用的 `CallOptions`，调用 `censorText(params, options)` / `censorImage(params, options)`；不能只给后续业务传 options。凭证类型按前文规则选择，Header 与云代理差异交由 SDK 处理，不按 DEV 条件省略 options，也不在云环境强制要求 `delegateToken` 非空。
- 联调覆盖“输入 → 审核 → 后续业务”，审核失败或未完成时阻断后续流程；不能仅以 HTTP 200 或后续业务成功判定审核通过。请求鉴权上下文不跨用户共享，凭证不输出到日志。

### 图片审核参数与失败处理

- `censorImage()` 的 `image` 必须是审核服务可下载的完整 `https://` 图片 URL；禁止传 TOS 对象 key（如 `image-cloud/example.jpg`）、相对路径、本地临时路径或 `blob:` URL。`image` 与 `image_data` 二选一；使用 `image_data` 时先核对当前 SDK / 接口的编码与大小要求，不把对象 key 当图片数据。
- 区分存储字段 `tosPath` 与审核字段 `imageUrl`：入库保留上传返回的对象路径；审核使用上传接口返回的可访问 URL，或通过项目实际支持的存储接口获取有效访问 URL。禁止猜测、硬编码或自行拼接存储域名；浏览器登录态下可预览不代表审核服务可下载，需确认访问权限与有效期。无法取得可访问 URL 或合法图片数据时，明确报告审核未完成，不跳过审核。
- 调用前校验 URL 协议和主机；调用后按当前 SDK 契约检查异常及业务错误码（如 `err_no` / `err_msg`），不能仅凭 HTTP 200、无异常或空 `predicts` 判断通过。仅在审核调用成功且检测结果明确通过后继续业务流程。
- 图片下载失败、URL 无效、签名过期或审核服务异常属于“审核未完成”，应阻断后续业务并向前端返回可定位的错误信息与重试提示；不得误报为“内容违规”或“审核通过”。仅明确命中违规结果时提示内容不合规；不向前端或日志暴露 token、签名等凭据。

## 已知限制和注意事项

- `searchVideo` 用于按关键词搜索真实抖音视频。SDK 列表取 `resp.data.video_list`，不要写成 `resp.data.data.video_list`。`item_id` 经常为空，必须同时从同条 `link` 解析：`String(link).match(/\/video\/(\d+)/)?.[1] ?? ''`（`link` 常带 query，不要写成必须有尾斜杠的 `/\/video\/(\d+)\//`）；解析不到就跳过该条。用返回的 `cover` 做封面；**禁止**编造 itemid / 封面。跳转用落地页或卡片的 `Button openType="navigateToVideoView"`，`dataVideoType` 默认 `'raw'`，细则见场景 reference 的 `navigateToVideoView` 说明。
- `getRoomRealTimeData()`、`queryRoomData()`、`createActivity()`、`modifyActivity()` 请求体结构较宽，生成代码时优先复用 SDK type 或按开放平台文档透传，不要自行压缩字段。
- `getRelatedId` / `getAffiliateId` 可能因应用未迁移返回失败；生成业务时必须保留错误处理和降级说明。
- `searchPoi` 当前已确认参数定义，但真实调用可能仍受设备参数、`sort_params` 或网关约束影响；使用前需要单独联调。
- `searchVision` 必须按 SDK 封装传 `image`，不要生成旧的 `image_url/count` JSON 请求。
- 生成代码时不要把过期能力名写入文档或代码，例如 `parseVideoInfo`、`getIndustryMusic`、`getIndustryItem`、`getIndustryAuthor`、`getIndustryChallenge`。

- 失败时服务端必须返回明确错误结构，前端能展示错误并保留恢复路径。
