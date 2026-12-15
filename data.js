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
    updated_at: '2026-12-15 11:45',
    published_at: '2026-12-15 11:45'
  },
  {
    id: 'doc-deepseek',
    parent_id: 'folder-models',
    node_type: 'doc',
    title: 'Deepseek-4.1-flash',
    slug: 'deepseek-4-1-flash',
    sort_order: 10,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-15 11:45',
    published_at: '2026-12-15 11:45',
    content_md: `**Deepseek-4.1-flash** 是面向高并发推理、代码生成与多步 Agent 工具调用的轻量高速模型，兼容 OpenAI Chat Completions 协议。

## 一、接入地址与鉴权

- **Base URL**：\`https://token.sensenova.cn/v1\`
- **接口路径**：\`POST /v1/chat/completions\`
- **模型标识（Model ID）**：\`Deepseek-4.1-flash\`
- **鉴权方式**：HTTP Header 携带 \`Authorization: Bearer <YOUR_API_KEY>\`（在控制台 **API Keys** 页面创建获取）

\`\`\`python
from openai import OpenAI

client = OpenAI(
    base_url="https://token.sensenova.cn/v1",
    api_key="sk-your-api-key"
)

response = client.chat.completions.create(
    model="Deepseek-4.1-flash",
    messages=[
        {"role": "system", "content": "你是一个专业的代码与研发助手。"},
        {"role": "user", "content": "用 Python 写一个带指数退避重试的 HTTP 请求函数。"}
    ],
    stream=False,
    max_tokens=4096
)

print(response.choices[0].message.content)
\`\`\`

## 二、核心参数说明

| 参数名 | 类型 | 是否必填 | 说明 |
| :--- | :--- | :--- | :--- |
| \`model\` | string | 是 | 固定传 \`Deepseek-4.1-flash\` |
| \`messages\` | array | 是 | 对话消息列表（支持 \`system / user / assistant / tool\`） |
| \`stream\` | boolean | 否 | 是否开启 SSE 流式输出，默认 \`false\` |
| \`temperature\` | number | 否 | 采样温度（\`0.0 ~ 2.0\`），代码场景建议 \`0.2\` |
| \`tools\` | array | 否 | Agent 场景函数调用工具定义列表 |

## 三、常见错误码与排查

| HTTP 状态码 | 常见原因 | 处理建议 |
| :--- | :--- | :--- |
| \`400\` | 超出最大上下文窗口或 JSON 格式错误 | 精简历史上下文或校验请求体格式 |
| \`401\` | API Key 无效或未带 \`Bearer \` 前缀 | 检查控制台 API Keys 状态并重新复制 |
| \`403\` | 账号未开通该模型或额度已耗尽 | 联系企业管理员确认模型权限 |
| \`429\` | 超出账号 TPM / RPM / RPS 限流 | 实施指数退避重试，或在控制台排查高消耗 Key |
| \`500 / 503\` | 上游推理节点瞬时抖动 | 保留 \`request_id\` 并重试 |`
  },
  {
    id: 'doc-glm',
    parent_id: 'folder-models',
    node_type: 'doc',
    title: 'GLM-5.3',
    slug: 'glm-5-3',
    sort_order: 20,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-15 11:45',
    published_at: '2026-12-15 11:45',
    content_md: `**GLM-5.3** 具备优秀的中文理解、长文本总结与复杂指令遵循能力，适用于企业知识问答、办公文档生成与智能体编排场景。

## 一、接入地址与鉴权

- **Base URL**：\`https://token.sensenova.cn/v1\`
- **接口路径**：\`POST /v1/chat/completions\`
- **模型标识（Model ID）**：\`GLM-5.3\`
- **鉴权方式**：HTTP Header 携带 \`Authorization: Bearer <YOUR_API_KEY>\`

\`\`\`bash
curl --location 'https://token.sensenova.cn/v1/chat/completions' \\
  --header 'Content-Type: application/json' \\
  --header 'Authorization: Bearer sk-your-api-key' \\
  --data '{
    "model": "GLM-5.3",
    "messages": [
      {"role": "user", "content": "请帮我总结这份季度经营分析报告的核心结论。"}
    ],
    "temperature": 0.6
  }'
\`\`\`

## 二、核心参数说明

| 参数名 | 类型 | 是否必填 | 说明 |
| :--- | :--- | :--- | :--- |
| \`model\` | string | 是 | 固定传 \`GLM-5.3\` |
| \`messages\` | array | 是 | 对话历史消息列表 |
| \`max_tokens\` | integer | 否 | 最大输出 Token 数，默认 \`4096\` |
| \`top_p\` | number | 否 | 核采样概率阈值（\`0.0 ~ 1.0\`） |

## 三、常见错误码与排查

| HTTP 状态码 | 含义 | 处理建议 |
| :--- | :--- | :--- |
| \`400\` | 参数格式错误或超长上下文 | 校验请求体参数并精简输入 |
| \`401\` | 鉴权失败 | 核对 Header 中的 Bearer Token |
| \`403\` | 模型未开通或额度耗尽 | 联系企业管理员确认该模型权限 |
| \`429\` | 触发限流 | 降低并发频次或开启退避重试 |`
  },
  {
    id: 'doc-minimax-text',
    parent_id: 'folder-models',
    node_type: 'doc',
    title: 'minimax-h3/h3-highspeed/h3-lite',
    slug: 'minimax-h3-series',
    sort_order: 30,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-15 11:45',
    published_at: '2026-12-15 11:45',
    content_md: `**MiniMax H3 系列**包含标准旗舰版（\`minimax-h3\`）、极速低延迟版（\`minimax-h3-highspeed\`）与高性价比轻量版（\`minimax-h3-lite\`）。

## 一、系列模型选型对照

| Model ID | 定位 | 典型适用场景 |
| :--- | :--- | :--- |
| \`minimax-h3\` | 综合旗舰 | 复杂推理、多轮深度对话、高质量内容创作 |
| \`minimax-h3-highspeed\` | 极速响应 | 实时交互助手、低首包延迟（TTFT）要求高的在线业务 |
| \`minimax-h3-lite\` | 高性价比 | 分类提取、摘要清洗、大流量批量处理 |

## 二、接入地址与鉴权

- **Base URL**：\`https://token.sensenova.cn/v1\`
- **接口路径**：\`POST /v1/chat/completions\`
- **鉴权方式**：HTTP Header 携带 \`Authorization: Bearer <YOUR_API_KEY>\`

\`\`\`python
from openai import OpenAI

client = OpenAI(
    base_url="https://token.sensenova.cn/v1",
    api_key="sk-your-api-key"
)

resp = client.chat.completions.create(
    model="minimax-h3-highspeed",  # 可按需切换为 minimax-h3 或 minimax-h3-lite
    messages=[{"role": "user", "content": "你好，请介绍一下你自己"}],
    stream=True
)

for chunk in resp:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
\`\`\`

## 三、常见错误码与排查

| HTTP 状态码 | 含义 | 处理建议 |
| :--- | :--- | :--- |
| \`400\` | \`model\` 名称拼写错误或参数非法 | 确认传值为 \`minimax-h3\` / \`minimax-h3-highspeed\` / \`minimax-h3-lite\` |
| \`401\` | 鉴权失败 | 检查 API Key 有效性 |
| \`429\` | 触发限流 | 建议切换至 \`minimax-h3-lite\` 或配置重试策略 |`
  },
  {
    id: 'doc-minimax-image',
    parent_id: 'folder-models',
    node_type: 'doc',
    title: 'minimax-h3-image',
    slug: 'minimax-h3-image',
    sort_order: 40,
    status: 'published',
    updated_by: '先闽楠',
    updated_at: '2026-12-15 11:45',
    published_at: '2026-12-15 11:45',
    content_md: `**minimax-h3-image** 是面向企业营销海报、创意素材与图文配图的高清图像生成模型，通过标准图像生成接口调用。

## 一、接入地址与鉴权

- **Base URL**：\`https://token.sensenova.cn/v1\`
- **接口路径**：\`POST /v1/images/generations\`
- **模型标识（Model ID）**：\`minimax-h3-image\`
- **鉴权方式**：HTTP Header 携带 \`Authorization: Bearer <YOUR_API_KEY>\`

\`\`\`bash
curl --location 'https://token.sensenova.cn/v1/images/generations' \\
  --header 'Content-Type: application/json' \\
  --header 'Authorization: Bearer sk-your-api-key' \\
  --data '{
    "model": "minimax-h3-image",
    "prompt": "极简科技感企业级 AI 控制台宣传主视觉，紫色与薄荷绿渐变光效，高清 4K",
    "size": "1024x1024",
    "n": 1
  }'
\`\`\`

## 二、核心参数说明

| 参数名 | 类型 | 是否必填 | 说明 |
| :--- | :--- | :--- | :--- |
| \`model\` | string | 是 | 固定传 \`minimax-h3-image\` |
| \`prompt\` | string | 是 | 图像生成的中文或英文提示词描述 |
| \`size\` | string | 否 | 分辨率规格，如 \`1024x1024\`、\`1280x720\` |
| \`n\` | integer | 否 | 单次生成张数，默认 \`1\` |

## 三、常见错误码与排查

| HTTP 状态码 | 含义 | 处理建议 |
| :--- | :--- | :--- |
| \`400\` | 提示词触发内容安全审核或分辨率不支持 | 调整 \`prompt\` 描述或改用支持的 \`size\` 规格 |
| \`401\` | 鉴权失败 | 检查 Header 中 API Key 是否有效 |
| \`429\` | 图像并发超限 | 降低并发请求数并间隔重试 |`
  },
  {
    id: 'doc-draft-next-model',
    parent_id: 'folder-models',
    node_type: 'doc',
    title: '【草稿】SenseNova-7.0-Pro',
    slug: 'sensenova-7-0-pro',
    sort_order: 50,
    status: 'draft',
    updated_by: '先闽楠',
    updated_at: '2026-12-15 11:45',
    published_at: null,
    content_md: `> 本篇模型文档目前为 **草稿状态（Draft）**，前台 \`/docs\` 不可见。在管理后台点击 **「发布（实时生效）」** 后，前台「可用模型」目录将立即展示！

## 一、接入地址与鉴权

- **Base URL**：\`https://token.sensenova.cn/v1\`
- **接口路径**：\`POST /v1/chat/completions\`
- **模型标识**：\`SenseNova-7.0-Pro\`
- **鉴权方式**：\`Authorization: Bearer <YOUR_API_KEY>\`

\`\`\`bash
curl https://token.sensenova.cn/v1/chat/completions \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"SenseNova-7.0-Pro","messages":[{"role":"user","content":"你好"}]}'
\`\`\``
  }
];
