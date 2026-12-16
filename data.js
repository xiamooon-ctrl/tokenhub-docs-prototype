window.INITIAL_API_KEYS = [
  {
    id: 'key-1',
    name: '示例应用 A',
    masked: 'demo-••••••0001',
    createdAt: '2026-01-10 10:00:00',
    lastUsed: '2026-01-10 10:00:00'
  },
  {
    id: 'key-2',
    name: '示例应用 B',
    masked: 'demo-••••••0002',
    createdAt: '2026-01-10 10:00:00',
    lastUsed: '2026-01-10 10:00:00'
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
    updated_by: '示例编辑员',
    updated_at: '2026-01-10 10:00',
    published_at: '2026-01-10 10:00'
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
    updated_by: '示例编辑员',
    updated_at: '2026-01-10 10:00',
    published_at: '2026-01-10 10:00',
    content_md: `> **公开演示**：下方示例仅用于展示文档结构。地址和密钥均为占位符，请勿填入真实密钥。

## 各接口请求地址

| 接口 | 请求地址 |
| :--- | :--- |
| OpenAI 兼容接口 | \`https://api.example.invalid/v1/chat/completions\` |
| Anthropic 兼容接口 | \`https://api.example.invalid/v1/messages\` |
| Responses 兼容接口 | \`https://api.example.invalid/v1/responses\` |

## 快速开始

使用 SenseNova TokenHub API 只需 3 步：

1. 打开演示控制台
2. 在 [企业控制台 → API Keys](./) 创建演示密钥
3. OpenAI / Responses SDK 将 \`base_url\` 设为 \`https://api.example.invalid/v1\`；Anthropic SDK 将 \`ANTHROPIC_BASE_URL\` 设为 \`https://api.example.invalid\`（SDK 会请求 \`/v1/messages\`）；模型用 \`deepseek-v4.1-flash\`

\`\`\`bash
# v1/chat/completions
curl --location 'https://api.example.invalid/v1/chat/completions' \\
--header 'x-session-id: test-session' \\
--header 'Authorization: Bearer {demo_api_key}' \\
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
Authorization: Bearer {demo_api_key}
\`\`\`

这里只展示鉴权格式，不会向任何服务发起真实请求。客户端示例使用占位符。

> **Anthropic 鉴权**：TokenHub 上 \`/v1/messages\` 可使用 \`Authorization: Bearer {demo_api_key}\`；亦支持 Anthropic 官方常用的 \`x-api-key: {demo_api_key}\`。SDK 可将 \`base_url\` 设为 \`https://api.example.invalid\`，并通过 \`api_key\` 传入密钥。

## 模型规格与限制

| 项目 | 示例值 |
| :--- | :--- |
| 消息类型 | 文本、图像 |
| 输出格式 | 文本、JSON |
| 请求方式 | 流式、非流式 |

### 使用限制

演示环境不提供真实模型调用。接入参数与限制以正式服务文档为准。

## 图像输入

下方展示如何在用户消息里同时包含文本和图片地址。

\`\`\`bash
curl --location 'https://api.example.invalid/v1/chat/completions' \\
--header 'x-session-id: test-session' \\
--header 'Authorization: Bearer {demo_api_key}' \\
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
                        "url": "https://images.example.invalid/demo.jpg",
                        "detail": "auto"
                    }
                }
            ]
        }
    ]
}'
\`\`\`

## 工具调用（Function Calling）

下面展示如何将模型消息追加到对话历史。

\`\`\`python
messages.append(response.choices[0].message)  # 含 content / reasoning_content / tool_calls
\`\`\`

## 思考模式与 Python SDK 示例

\`\`\`python
from openai import OpenAI

client = OpenAI(
    api_key="{demo_api_key}",
    base_url="https://api.example.invalid/v1",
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

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| model | string | 是 | 模型标识 |
| messages | array | 是 | 对话消息 |
| stream | boolean | 否 | 是否流式输出 |
| max_tokens | integer | 否 | 请求中的输出长度上限 |

### 常见错误示例

| 状态码 | 示例原因 | 处理建议 |
| :--- | :--- | :--- |
| 400 | 请求格式有误 | 检查字段类型及必填参数 |
| 401 | 鉴权失败 | 检查鉴权头 |
| 429 | 调用过于频繁 | 稍后重试 |

## Anthropic 兼容接口

便于接入 Claude Code、Claude Desktop 等生态。SDK \`base_url\` 设为 \`https://api.example.invalid\`，请求地址 \`https://api.example.invalid/v1/messages\`。

\`\`\`bash
curl --location 'https://api.example.invalid/v1/messages' \\
--header 'Content-Type: application/json' \\
--header 'x-session-id: test-session' \\
--header 'Authorization: Bearer {demo_api_key}' \\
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

便于接入 Codex 等生态（无状态，服务端不存储会话历史）。请求地址 \`POST https://api.example.invalid/v1/responses\`。

\`\`\`bash
curl --location 'https://api.example.invalid/v1/responses' \\
--header 'x-session-id: test-session' \\
--header 'Content-Type: application/json' \\
--header 'Authorization: Bearer {demo_api_key}' \\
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
    updated_by: '示例编辑员',
    updated_at: '2026-01-10 10:00',
    published_at: '2026-01-10 10:00',
    content_md: `> **公开演示**：以下为 GLM-5.3 的示例请求。地址和密钥均为占位符，请勿填入真实密钥。

## Base URL（各协议请求地址）

| 兼容协议 | 请求地址 |
| :--- | :--- |
| OpenAI 兼容接口 | \`https://api.example.invalid/v1/chat/completions\` |
| Anthropic 兼容接口 | \`https://api.example.invalid/v1/messages\` |
| Responses 兼容接口（仅支持无状态接口） | \`https://api.example.invalid/v1/responses\` |

## cURL 调用示例

### OpenAI 兼容接口

\`\`\`bash
curl --location 'https://api.example.invalid/v1/chat/completions' \\
--header 'Content-Type: application/json' \\
--header 'Authorization: Bearer {demo_api_key}' \\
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
curl --location 'https://api.example.invalid/v1/messages' \\
--header 'X-Api-Key: {demo_api_key}' \\
--header 'Content-Type: application/json' \\
--data '{
    "model": "glm-5.3",
    "messages": [
        {
            "role": "user",
            "content": "请用一句话介绍春天。"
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
curl --location 'https://api.example.invalid/v1/responses' \\
--header 'Content-Type: application/json' \\
--header 'Authorization: Bearer {demo_api_key}' \\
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
    external_url: 'https://example.com/#video-generation',
    title: 'minimax-h3/h3-highspeed/h3-lite（视频生成）',
    slug: 'minimax-h3-video',
    sort_order: 30,
    status: 'published',
    updated_by: '示例编辑员',
    updated_at: '2026-01-10 10:00',
    published_at: '2026-01-10 10:00',
    content_md: ''
  },
  {
    id: 'doc-minimax-image',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'external',
    external_url: 'https://example.org/#image-generation',
    title: 'minimax-h3-image（图片生成）',
    slug: 'minimax-h3-image',
    sort_order: 40,
    status: 'published',
    updated_by: '示例编辑员',
    updated_at: '2026-01-10 10:00',
    published_at: '2026-01-10 10:00',
    content_md: ''
  },
  {
    id: 'doc-draft-next-model',
    parent_id: 'folder-models',
    node_type: 'doc',
    doc_mode: 'internal',
    external_url: '',
    title: '【草稿】示例模型',
    slug: 'example-model',
    sort_order: 50,
    status: 'draft',
    updated_by: '示例编辑员',
    updated_at: '2026-01-10 10:00',
    published_at: null,
    content_md: `> 本篇模型文档目前为 **草稿状态（Draft）**，前台 \`/docs\` 不可见。在管理后台点击 **「发布（实时生效）」** 后，前台「可用模型」目录将立即展示！

## 一、接入地址与鉴权

- **Base URL**：\`https://api.example.invalid/v1\`
- **接口路径**：\`POST /v1/chat/completions\`
- **模型标识**：\`example-model\`
- **鉴权方式**：\`Authorization: Bearer {demo_api_key}\`

\`\`\`bash
curl https://api.example.invalid/v1/chat/completions \\
  -H "Authorization: Bearer {demo_api_key}" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"example-model","messages":[{"role":"user","content":"你好"}]}'
\`\`\``
  }
];
