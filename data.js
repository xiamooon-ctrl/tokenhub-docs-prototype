window.INITIAL_API_KEYS = [
  {
    id: 'key-1',
    name: 'AI原生平台研发组-测试Key',
    masked: 'sk-u••••••bISw',
    createdAt: '2026-12-10 14:22:18',
    lastUsed: '2026-12-15 09:41:05'
  },
  {
    id: 'key-2',
    name: 'TokenHub架构组-Agent压测',
    masked: 'sk-a••••••9KpQ',
    createdAt: '2026-12-12 18:05:44',
    lastUsed: '2026-12-15 10:12:30'
  }
];

window.INITIAL_DOC_NODES = [
  {
    id: 'folder-models',
    parent_id: null,
    node_type: 'folder',
    title: '可用模型',
    slug: 'models',
    sort_order: 10,
    status: 'published',
    content_md: '',
    updated_by: '先闽楠',
    updated_at: '2026-12-16 11:35',
    published_at: '2026-12-16 11:35'
  },
  {
    id: 'doc-deepseek',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'internal',
    external_url: '',
    title: 'DeepSeek-V4.1-Flash',
    slug: 'deepseek-v4-1-flash',
    sort_order: 10,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-16 11:35',
    published_at: '2026-10-26',
    content_md: `深度求索新一代高效通用模型（\`model_id: deepseek-v4.1-flash\`），面向复杂推理、代码开发、多模态理解及多步骤 Agent 任务。

## 各接口请求地址

| 接口 | 请求地址 |
| :--- | :--- |
| OpenAI 兼容接口 | \`https://token.cn-sh-02.sensecore.cn/v1/chat/completions\` |
| Anthropic 兼容接口 | \`https://token.cn-sh-02.sensecore.cn/v1/messages\` |
| Responses 兼容接口 | \`https://token.cn-sh-02.sensecore.cn/v1/responses\` |

## 快速开始

使用 SenseNova TokenHub API 只需 3 步：

1. 注册账号并完成手机号验证
2. 在 [企业控制台 → API Keys](https://token-platform.cn-sh-02.sensecore.cn/console/usage-keys) 创建一枚 \`sk-\` 开头的密钥
3. OpenAI / Responses SDK 将 \`base_url\` 设为 \`https://token.cn-sh-02.sensecore.cn/v1\`；Anthropic SDK 将 \`ANTHROPIC_BASE_URL\` 设为 \`https://token.cn-sh-02.sensecore.cn\`（SDK 会请求 \`/v1/messages\`）；模型用 \`deepseek-v4.1-flash\`

\`\`\`bash
# v1/chat/completions
curl --location 'https://token.cn-sh-02.sensecore.cn/v1/chat/completions' \\
--header 'x-session-id: test-session' \\
--header 'Authorization: Bearer {your_sk}' \\
--header 'Content-Type: application/json' \\
--data '{
    "messages": [
        {
            "role": "user",
            "content": "Explain why the sky is blue, briefly."
        }
    ],
    "thinking": {
        "type": "enabled"
    },
    "reasoning_effort": "high",
    "model": "deepseek-v4.1-flash",
    "stream": true
}'
\`\`\`

## 鉴权

所有 API 请求必须在 HTTP Header 中携带 Bearer Token：

\`\`\`http
Authorization: Bearer {your_sk}
\`\`\`

将 \`{your_sk}\` 替换为控制台创建的 \`sk-\` 密钥。建议为不同应用/环境创建独立的 API Key，以便独立监控与轮换。密钥可在控制台随时注销。请求示例中可选携带 \`x-session-id\`（如 \`test-session\`）用于会话标识。

> **Anthropic 鉴权**：TokenHub 上 \`/v1/messages\` 可使用 \`Authorization: Bearer {your_sk}\`；亦支持 Anthropic 官方常用的 \`x-api-key: {your_sk}\`。SDK 可将 \`base_url\` 设为 \`https://token.cn-sh-02.sensecore.cn\`，并通过 \`api_key\` 传入密钥。

## 模型规格与限制

- 采用 552B 参数 MoE 与非对称 Causal-Encoder-Decoder 架构，优化 KV Cache 占用，适合高频和规模化 Agent 应用。

| 项目 | 取值 |
| :--- | :--- |
| 上下文长度 | 1M |
| 输出长度 | 最大 384K（max_tokens 上限 393216） |
| 思考模式 | 支持非思考与思考（默认开启，effort 默认 high） |
| Json Output | 支持（text / json_object） |
| Tool Calls | 支持 |
| 图像理解 | 支持（JPEG / PNG / GIF / WebP） |
| Anthropic / Responses API | 均支持 |
| 对话前缀续写 / FIM 补全（Beta） | 本期不支持 |

### 使用限制

1. **图片仅支持出现在 user 消息中**；system / assistant 携带图片会返回 400
2. 思考模式下，\`temperature\`、\`presence_penalty\`、\`frequency_penalty\` 不生效；传入不报错
3. \`top_p\` 思考模式最小值 0.95；非思考固定 1.0
4. \`thinking.type\` 仅 \`enabled\` / \`disabled\`；\`reasoning_effort\` 原生 \`none\` / \`low\` / \`high\` / \`max\`，其它档位按兼容映射
5. 思考模式下 \`tool_choice\` **不支持** \`required\` 与指定具体 tool（返回 400）
6. \`frequency_penalty\` / \`presence_penalty\` 已不再支持（传入无效果）
7. 未设置 \`max_tokens\` 时：非思考默认 8K；思考模式统一默认 128K

## 图像输入

支持单图、多图与图文混合；支持 Base64 data URL、外部 \`http(s)\` URL（最长 8192 字符，单图最大 32 MiB）以及 Files API \`file_id\`（单图最大 64 MiB）。

| 限制项 | 要求 |
| :--- | :--- |
| 支持格式 | JPEG、PNG、GIF、WebP |
| 请求体大小 | 48 MiB |
| 单图最大（base64 / 外部 URL） | 32 MiB |
| 单图最大（Files API file_id） | 64 MiB |
| 单请求最大图片数 | 144 |
| 图片最大尺寸 | 单边最长 8192 像素；单请求 ≥15 张时降为单边 4096 |

\`\`\`bash
curl --location 'https://token.cn-sh-02.sensecore.cn/v1/chat/completions' \\
--header 'x-session-id: test-session' \\
--header 'Authorization: Bearer {your_sk}' \\
--header 'Content-Type: application/json' \\
--data '{
    "model": "deepseek-v4.1-flash",
    "messages": [
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "这张图片里有什么？"},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": "https://www.sensetime.com/assets/logo-frame10.png",
                        "detail": "auto"
                    }
                }
            ]
        }
    ]
}'
\`\`\`

## 工具调用（Function Calling）

支持标准 OpenAI 格式的函数调用及多工具并行执行。携带 \`tools\` 时，后续请求必须完整回传历史 \`reasoning_content\`（即使该轮未实际调用工具），否则可能返回 400。

\`\`\`python
messages.append(response.choices[0].message)  # 含 content / reasoning_content / tool_calls
\`\`\`

## 思考模式与 Python SDK 示例

| 请求传入 effort | 实际映射 |
| :--- | :--- |
| minimal / low | low |
| medium / high / xhigh | high |
| max / ultra | max |
| none | 关闭思考（Chat / Responses） |

\`\`\`python
from openai import OpenAI

client = OpenAI(
    api_key="{your_sk}",
    base_url="https://token.cn-sh-02.sensecore.cn/v1",
)
response = client.chat.completions.create(
    model="deepseek-v4.1-flash",
    messages=[
        {"role": "user", "content": "Explain why the sky is blue, briefly."},
    ],
    stream=False,
    reasoning_effort="high",
    extra_body={"thinking": {"type": "enabled"}},
)
print(response.choices[0].message.content)
print(response.choices[0].message.reasoning_content)
\`\`\`

## 请求参数总表

| 字段 | 类型 | 必填 | 默认 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| \`model\` | string | 是 | — | \`deepseek-v4.1-flash\` |
| \`messages\` | array | 是 | — | system/user/assistant/tool；上下文 1M；user 支持 text / image_url |
| \`thinking\` | object | 否 | enabled | \`type: enabled / disabled\` |
| \`reasoning_effort\` | string | 否 | high | \`none / low / high / max\`；\`none\` 关闭思考 |
| \`max_tokens\` | integer | 否 | — | 范围 1–393216；未设置时非思考 8K、思考 128K |
| \`stream\` | boolean | 否 | — | \`true\` 时 SSE 流式，以 \`data: [DONE]\` 结束 |
| \`stream_options\` | object | 否 | — | 配合 \`stream=true\`，\`include_usage: true\` 末块附带用量 |
| \`temperature\` | number | 否 | 1 | [0, 2]；思考模式不生效 |
| \`top_p\` | number | 否 | 1 | 思考模式 0.95–1.0；非思考固定 1.0 |
| \`response_format\` | object | 否 | text | 支持 \`text / json_object\` |
| \`tools\` / \`tool_choice\` | array / string | 否 | auto | 思考模式下不支持 \`required\` 与指定具体 tool（400） |
| \`user\` | string | 否 | — | 自定义 user_id，可用于 KVCache 隔离与调度隔离 |

## Anthropic 兼容接口

便于接入 Claude Code、Claude Desktop 等生态。SDK \`base_url\` 设为 \`https://token.cn-sh-02.sensecore.cn\`，请求地址 \`https://token.cn-sh-02.sensecore.cn/v1/messages\`。

\`\`\`bash
curl --location 'https://token.cn-sh-02.sensecore.cn/v1/messages' \\
--header 'Content-Type: application/json' \\
--header 'x-session-id: test-session' \\
--header 'Authorization: Bearer {your_sk}' \\
--data '{
    "model": "deepseek-v4.1-flash",
    "messages": [
        {"role": "user", "content": "Explain why the sky is blue, briefly."}
    ],
    "thinking": {"type": "enabled"},
    "output_config": {"effort": "max"},
    "stream": false
}'
\`\`\`

## Responses 兼容接口

便于接入 Codex 等生态（无状态，服务端不存储会话历史）。请求地址 \`POST https://token.cn-sh-02.sensecore.cn/v1/responses\`。

\`\`\`bash
curl --location 'https://token.cn-sh-02.sensecore.cn/v1/responses' \\
--header 'x-session-id: test-session' \\
--header 'Content-Type: application/json' \\
--header 'Authorization: Bearer {your_sk}' \\
--data '{
    "model": "deepseek-v4.1-flash",
    "input": [
        {
            "role": "user",
            "content": [{"type": "input_text", "text": "Explain why the sky is blue, briefly."}]
        }
    ],
    "max_output_tokens": 100,
    "temperature": 0.1,
    "store": false,
    "stream": true
}'
\`\`\``
  },
  {
    id: 'doc-glm',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'internal',
    external_url: '',
    title: 'GLM-5.3',
    slug: 'glm-5-3',
    sort_order: 20,
    status: 'published',
    updated_by: '汪璐',
    updated_at: '2026-10-10',
    published_at: '2026-10-10',
    content_md: `**glm-5.3 ｜标准-GLM 测试账号接口说明**（部署环境：\`yc01\`，账号与 API Key 全局互通）。

## Base URL（各协议请求地址）

| 兼容协议 | 请求地址 |
| :--- | :--- |
| OpenAI 兼容接口 | \`https://token.cn-yc-01.sensecore.cn/v1/chat/completions\` |
| Anthropic 兼容接口 | \`https://token.cn-yc-01.sensecore.cn/v1/messages\` |
| Responses 兼容接口（仅支持无状态接口） | \`https://token.cn-yc-01.sensecore.cn/v1/responses\` |

## cURL 调用示例

### OpenAI 兼容接口

\`\`\`bash
curl --location 'https://token.cn-yc-01.sensecore.cn/v1/chat/completions' \\
--header 'Content-Type: application/json' \\
--header 'Authorization: Bearer {api key}' \\
--data '{
    "model": "glm-5.3",
    "messages": [
        {
            "role": "system",
            "content": "You are a helpful assistant."
        },
        {
            "role": "user",
            "content": "你好啊."
        }
    ],
    "stream": true,
    "reasoning_effort": "high",
    "max_tokens": 1000
}'
\`\`\`

### Anthropic 兼容接口

\`\`\`bash
curl --location 'https://token.cn-yc-01.sensecore.cn/v1/messages' \\
--header 'X-Api-Key: {your_api_key}' \\
--header 'Content-Type: application/json' \\
--data '{
    "model": "glm-5.3",
    "messages": [
        {
            "role": "user",
            "content": "你真正是什么模型？"
        }
    ],
    "thinking": {
        "type": "adaptive"
    },
    "output_config": {
        "effort": "max"
    },
    "stream": true
}'
\`\`\`

### Responses 接口

\`\`\`bash
curl --location 'https://token.cn-yc-01.sensecore.cn/v1/responses' \\
--header 'Content-Type: application/json' \\
--header 'Authorization: Bearer {your_api_key}' \\
--data '{
    "model": "glm-5.3",
    "input": [
        {
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "hello"
                }
            ]
        }
    ],
    "max_output_tokens": 100,
    "temperature": 0.1,
    "store": false,
    "stream": true
}'
\`\`\`

## 可选请求头说明

- \`--header 'session-id: your-session-id'\`：多轮会话的场景，为提升缓存命中率，可增加这个 Header
- \`--header 'request-id: your-request-id'\`：如有自己的 \`request_id\`，为方便排查问题，可在 Header 中将 \`request_id\` 传过来`
  },
  {
    id: 'doc-minimax-text',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'external',
    external_url: 'https://sensetime.feishu.cn/wiki/Pqw1weqFMihiEOku0QxcDEjpnGd?from=from_copylink',
    title: 'minimax-h3/h3-highspeed/h3-lite（视频生成）',
    slug: 'minimax-h3-video',
    sort_order: 30,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-16 11:35',
    published_at: '2026-12-16 11:35',
    content_md: ''
  },
  {
    id: 'doc-minimax-image',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'external',
    external_url: 'https://sensetime.feishu.cn/wiki/BvWMws2oaisH6EkHonucVGMInEd?from=from_copylink',
    title: 'minimax-h3-image（图片生成）',
    slug: 'minimax-h3-image',
    sort_order: 40,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-16 11:35',
    published_at: '2026-12-16 11:35',
    content_md: ''
  },
  {
    id: 'doc-draft-next-model',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'internal',
    external_url: '',
    title: '【草稿】SenseNova-7.0-Pro',
    slug: 'sensenova-7-0-pro',
    sort_order: 50,
    status: 'draft',
    updated_by: '先闽楠',
    updated_at: '2026-12-16 11:35',
    published_at: null,
    content_md: `> 本篇模型文档目前为 **草稿状态（Draft）**，前台 \`/docs\` 不可见。在管理后台点击 **「发布（实时生效）」** 后，前台「可用模型」目录将立即展示！

## 一、接入地址与鉴权

- **Base URL**：\`https://token.cn-sh-02.sensecore.cn/v1\`
- **接口路径**：\`POST /v1/chat/completions\`
- **模型标识**：\`SenseNova-7.0-Pro\`
- **鉴权方式**：\`Authorization: Bearer {your_sk}\`

\`\`\`bash
curl https://token.cn-sh-02.sensecore.cn/v1/chat/completions \\
  -H "Authorization: Bearer {your_sk}" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"SenseNova-7.0-Pro","messages":[{"role":"user","content":"你好"}]}'
\`\`\``
  }
];
