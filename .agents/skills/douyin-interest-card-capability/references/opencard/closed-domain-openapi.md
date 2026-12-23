# OpenCard 封闭域 OpenAPI

本文件补充兴趣卡卡片场景可使用的封闭域高敏 OpenAPI。方法签名、参数、返回字段和凭证要求读取当前目录命中的 OpenAPI 原子详情。

## 接口授权要求与卡片调用

OpenCard 不支持用户授权。下表列出的 7 个封闭域接口均无需用户授权，调用时透传平台委托令牌。

- 其他需要用户授权获取 token 的接口在卡片中不支持，不能通过其他场景补授权。
- 卡片索引直接给出 `constraints.supported` 和不支持原因；`false` 时不生成能力申报、授权、凭证换取或调用代码。
- 封闭域支持范围以下表的 7 个接口为准。
- 不支持的接口保留详情用于识别限制，且 `has_code_example` 为 `false`；收录不代表可调用。

## 调用位置

- 服务端实现放在 `closed-domain-server/`。
- 直接依赖封闭域高敏 OpenAPI 的业务接口由封闭域服务承接。
- 从可信入口请求读取 `x-dy-delegatetoken`，经 Controller 和 Service 传到 SDK 的 `CallOptions.delegateToken`。用户授权后的 `access_token` 用于用户态 OpenAPI。
- 兴趣卡前端通过项目封闭域网络收敛层调用对应业务接口。

## 当前支持的封闭域 OpenAPI 清单

### 账号

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取用户兴趣标签 | 无需用户授权；封闭域高敏 | `getUserInterest(params, options?)` | `dy.open.aweme.dy.user_interest` | `aweme.dy.user_interest` | POST `/dy_open_api/ai_platform/data/query_user_interest/` | `uid: string` | `long_interest?: string`, `short_interest?: string` |
| 获取用户星座 | 无需用户授权；封闭域高敏 | `getUserConstellation(openid, options?)` | `dy.open.ai.user_data_asset` | `ai.user_data_asset` | GET `/dy_open_api/ai/user_data_asset/` | `openid: string` | `string`（星座名，非 `OpenAPIResponse` 包装） |
| 账号公开资料 | 无需用户授权；封闭域高敏 | `getAIUserProfile(params, options?)` | `dy.open.aweme.dy.ai.user_profile` | `aweme.dy.ai.user_profile` | POST `/dy_open_api/ai/user_profile/` | `open_user_id: string` | `data.UserInfo: { gender: number, nickname: string, avatar_url: string, signature: string, birthday: string, city: string, school_name: string, background_images: string }` |
| 账号个人页数据 | 无需用户授权；封闭域高敏 | `getAIUserDataInfo(params, options?)` | `dy.open.aweme.dy.ai.user_data_info` | `aweme.dy.ai.user_data_info` | POST `/dy_open_api/ai/user_data_info/` | `open_user_id: string` | `data.{ aweme_count: number, follower_count: number, following_count: number, favoriting_count: number, total_favorited: number, friend_count: number, user_base }` |
| 获取用户的公开作品列表 | 无需用户授权；封闭域高敏 | `getAIUserItemList(params, options?)` | `dy.open.aweme.dy.ai.user_item_list` | `aweme.dy.ai.user_item_list` | POST `/dy_open_api/ai/user_item_list/` | `open_user_id: string`, `cursor?: number`, `count?: number` | `data.{ total: number, cursor: number, has_more: bool, video_list[] }` |

### AI 平台数据

| 中文能力 | 授权类型 | 方法 | 能力 key | scope | method/path | 入参要点 | 返回要点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 获取用户关注列表 | 无需用户授权；封闭域高敏 | `getUserFollowing(params, options?)` | `dy.open.aweme.dy.user_following` | `aweme.dy.user_following` | POST `/dy_open_api/ai_platform/data/get_following_list_info/` | `user_id: string`, `cursor?: number`, `count: number` | `data.data.cursor: number, has_more: bool, user_list[] 含 open_id/union_id?/nickname/avatar/city/province/country/gender, create_time_list?: number[]` |
| 获取用户基础属性 | 无需用户授权；封闭域高敏 | `getUserBasicData(params, options?)` | `dy.open.aweme.dy.user_basic_data` | `aweme.dy.user_basic_data` | POST `/dy_open_api/ai_platform/data/query_user_basic_info/` | `uid: string` | `data.user_info.open_user_id/birthday/register_age/register_gender/is_hide_location/user_create_days` |

## 维护来源

- 能力范围和服务域标记来自封闭域建设分支中的 OpenAPI 清单。
- 方法签名、HTTP method/path 和授权标记由生成脚本使用当前模板安装的 `@open-dy/ai_coding_sdk` 校验。
