(function () {
  const STORAGE_DOCS_KEY = 'sensenova_tokenhub_docs_v5';
  const STORAGE_KEYS_KEY = 'sensenova_tokenhub_keys_v1';
  const STORAGE_NOTICE_KEY = 'sensenova_tokenhub_login_notice_v1';
  const STORAGE_UPDATES_KEY = 'sensenova_tokenhub_updates_v1';
  const DEFAULT_UPDATES = [
    {
      id: 'release-deepseek', title: 'DeepSeek-V4.1-Flash 正式上线',
      content: '新模型支持 1M 上下文与 Agent 工具调用。可在 API 文档中查看接入方式、请求参数和调用示例。',
      targetId: 'doc-deepseek', status: 'published', publishedAt: '2026-10-26 11:35', updatedAt: '2026-10-26 11:35'
    },
    {
      id: 'release-glm', title: '新增 GLM-5.3 接入说明',
      content: 'GLM-5.3 的接口地址、鉴权方式和多轮对话示例已整理到 API 文档中。',
      targetId: 'doc-glm', status: 'published', publishedAt: '2026-10-10 10:00', updatedAt: '2026-10-10 10:00'
    }
  ];
  const DISMISSED_NOTICE_KEY = 'sensenova_tokenhub_dismissed_notice_v1';
  const DEMO_SESSION_KEY = 'sensenova_tokenhub_demo_session_v1';
  const DEFAULT_NOTICE = {
    enabled: true,
    message: 'DeepSeek-V4.1-Flash 已正式上线 TokenHub，支持 1M 上下文与 Agent 工具调用，欢迎体验！',
    targetId: 'doc-deepseek',
    revision: 'default'
  };
  const initialTitle = document.title;
  // Both consoles share one static docs entry, independent of console query parameters.
  const docsEntryUrl = new URL('#/docs', window.location.href);
  docsEntryUrl.search = '';
  const loginEntryUrl = new URL('#/login', docsEntryUrl);
  const consoleHash = '#/console';
  const opsHash = '#/ops/api-docs';
  const updatesAdminHash = '#/ops/updates';
  const updatesUrl = new URL('#/updates', docsEntryUrl);
  const publicUpdateUrl = (item) => updatesUrl.href + '/' + encodeURIComponent(item.id);
  const publicDocUrl = (doc) => docsEntryUrl.href + '/' + encodeURIComponent(doc.slug);

  const LOGO_SVG = `
    <svg class="brand-logo" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="11" height="11" rx="2" fill="#6948E2"/>
      <rect x="17" y="4" width="11" height="11" rx="2" fill="#9A84F0" opacity="0.55"/>
      <rect x="4" y="17" width="11" height="11" rx="2" fill="#5B3EC6"/>
      <rect x="17" y="17" width="11" height="11" rx="2" fill="#00C4A0"/>
      <rect x="12" y="12" width="8" height="8" rx="1.5" fill="#FFFFFF"/>
    </svg>
  `;

  const ICONS = {
    announce: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9 8H5a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3h4l10 4V4L9 8Zm0 0v7M5 15l2 6h3l-2-6M22 10v3"/></svg>`,
    key: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
    chart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
    scroll: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/></svg>`,
    book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>`,
    ext: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    globe: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    folder: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
    file: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    chevronRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
    plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
    upload: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
    settings: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return JSON.parse(JSON.stringify(fallback));
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function nowStr() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Shared by the editor and the public reader. Raw HTML is displayed as text.
  const markdown = window.markdownit({ html: false, breaks: true });
  const rules = markdown.renderer.rules;
  rules.code_inline = (tokens, i) => `<code class="inline-code">${escHtml(tokens[i].content)}</code>`;
  rules.code_block = rules.fence = (tokens, i, options, env) => {
    const lang = tokens[i].info.trim() || 'text';
    const code = tokens[i].content.replace(/\n$/, '');
    if (/^(mermaid|math|latex)\b/i.test(lang)) env.notes.add('图表和公式按源码显示');
    return `<div class="code-block-wrap"><div class="code-block-header">
      <span>${escHtml(lang)}</span><button class="copy-code-btn">${ICONS.copy}<span>复制</span></button>
      </div><pre class="code-block-pre">${escHtml(code)}</pre></div>\n`;
  };
  rules.link_open = (tokens, i, options, env) => {
    const href = tokens[i].attrGet('href') || '';
    if (/^#doc-[\w-]+$/.test(href)) {
      return `<a href="${href}" data-jump-doc="${href.slice(1)}">`;
    }
    if (/^(https?:\/\/|mailto:)/i.test(href)) {
      return `<a href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">`;
    }
    env.notes.add('相对路径和不支持的链接需重新配置');
    return `<a data-missing-href="${escHtml(href)}">`;
  };
  rules.image = (tokens, i, options, env) => {
    const src = tokens[i].attrGet('src') || '';
    const alt = tokens[i].content;
    if (!/^(https?:\/\/|data:image\/(?:png|jpe?g|gif|webp);base64,)/i.test(src)) {
      env.notes.add('本地图片需用「插入图片」补充');
      return `<span class="md-missing-image">![${escHtml(alt)}](${escHtml(src)})</span>`;
    }
    return `<img src="${escHtml(src)}" alt="${escHtml(alt)}" referrerpolicy="no-referrer">`;
  };

  function renderMarkdown(source, extractTitle = false) {
    const env = { notes: new Set() };
    const tokens = markdown.parse(source, env);
    let title = '';
    if (extractTitle && tokens[0]?.type === 'heading_open' && tokens[0].tag === 'h1') {
      title = tokens[1].children.map(t => t.content).join('').trim();
      if (title) tokens.splice(0, 3);
    }
    const html = markdown.renderer.render(tokens, markdown.options, env).trim();
    return { title, html, notes: [...env.notes] };
  }

  // Try legacy Chinese text only if strict UTF-8 decoding fails.
  async function readMarkdownFile(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const bom = (bytes[0] << 8) | bytes[1];
    let encoding = bom === 0xfffe ? 'utf-16le' : bom === 0xfeff ? 'utf-16be' : 'utf-8';
    let source;
    try {
      source = new TextDecoder(encoding, { fatal: true }).decode(bytes);
    } catch {
      if (encoding !== 'utf-8' || bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
        throw new Error('文件编码有误，请另存为 UTF-8 后重试。');
      }
      encoding = 'gb18030';
      try {
        source = new TextDecoder(encoding, { fatal: true }).decode(bytes);
      } catch {
        throw new Error('无法识别文件编码，请另存为 UTF-8 后重试。');
      }
    }
    if (!source.trim()) throw new Error('文件为空，已保留当前内容。');
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(source)) throw new Error('请导入纯文本 Markdown 文件。');
    const result = renderMarkdown(source, true);
    if (encoding === 'gb18030') result.notes.unshift('已按 GB18030 解码，请核对中文');
    return result;
  }

  function getDocHtml(node) {
    if (!node) return '';
    if (typeof node.content_html === 'string') return node.content_html;
    return renderMarkdown(node.content_md || '').html;
  }

  function preparePublicDocHtml(node) {
    const rawHtml = getDocHtml(node);
    const temp = document.createElement('div');
    temp.innerHTML = rawHtml;
    const toc = [];
    let idx = 0;

    temp.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));

    temp.querySelectorAll('h2, h3').forEach((h) => {
      const id = `sec-${++idx}`;
      h.id = id;
      const text = (h.textContent || '').trim();
      if (text) {
        toc.push({ id, level: h.tagName === 'H2' ? 2 : 3, title: text });
      }
    });

    return { html: temp.innerHTML, toc };
  }

  function prepareEditorDocHtml(node) {
    const rawHtml = getDocHtml(node);
    const temp = document.createElement('div');
    temp.innerHTML = rawHtml;
    temp.querySelectorAll('.code-block-header').forEach((h) => h.setAttribute('contenteditable', 'false'));
    temp.querySelectorAll('.code-block-pre').forEach((p) => p.setAttribute('contenteditable', 'true'));
    return temp.innerHTML;
  }

  function htmlToMarkdown(node) {
    if (!node) return '';
    if (typeof node.content_html !== 'string' && node.content_md) {
      return `# ${node.title}\n\n${node.content_md}\n`;
    }
    const temp = document.createElement('div');
    temp.innerHTML = getDocHtml(node);
    const ticksFor = (text, minimum) => {
      const longest = (text.match(/`+/g) || []).reduce((n, run) => Math.max(n, run.length), 0);
      return '`'.repeat(Math.max(minimum, longest + 1));
    };

    const inline = (parent) => Array.from(parent.childNodes, child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const value = child.textContent;
        return child.previousSibling?.nodeName === 'BR' ? value.replace(/^\n/, '') : value;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) return '';
      const tag = child.tagName;
      if (tag === 'BR') return '\n';
      if (tag === 'CODE') {
        const text = child.textContent;
        const ticks = ticksFor(text, 1);
        const pad = /^`|`$/.test(text) ? ' ' : '';
        return ticks + pad + text + pad + ticks;
      }
      if (tag === 'IMG') return `![${child.getAttribute('alt') || ''}](${child.getAttribute('src') || ''})`;
      if (tag === 'OL' || tag === 'UL') return '\n' + list(child);
      if (child.classList.contains('code-block-wrap')) return '\n' + codeBlock(child);
      const text = inline(child);
      if (tag === 'STRONG' || tag === 'B') return `**${text}**`;
      if (tag === 'EM' || tag === 'I') return `*${text}*`;
      if (tag === 'S' || tag === 'DEL') return `~~${text}~~`;
      if (tag === 'A') {
        const href = child.dataset.jumpDoc ? '#' + child.dataset.jumpDoc : child.getAttribute('href') || child.dataset.missingHref;
        return href ? `[${text}](${href})` : text;
      }
      return text;
    }).join('');

    const list = el => Array.from(el.children, (li, i) => {
      const bullet = el.tagName === 'OL' ? `${el.start + i}. ` : '- ';
      return bullet + inline(li).trim().replace(/\n+/g, '\n' + ' '.repeat(bullet.length));
    }).join('\n');

    const codeBlock = el => {
      const lang = (el.querySelector('.code-block-header span')?.textContent || '').trim();
      const code = el.querySelector('.code-block-pre')?.textContent || '';
      const fence = ticksFor(code, 3);
      return fence + lang + '\n' + code + '\n' + fence;
    };

    const blocks = [`# ${node.title}`];
    temp.childNodes.forEach(el => {
      if (el.nodeType === Node.TEXT_NODE) {
        if (el.textContent.trim()) blocks.push(el.textContent.trim());
        return;
      }
      if (el.nodeType !== Node.ELEMENT_NODE) return;
      const tag = el.tagName;
      if (/^H[1-6]$/.test(tag)) blocks.push('#'.repeat(Number(tag[1])) + ' ' + inline(el).trim());
      else if (tag === 'HR') blocks.push('---');
      else if (tag === 'BLOCKQUOTE') blocks.push('> ' + inline(el).trim().replace(/\n/g, '\n> '));
      else if (tag === 'UL' || tag === 'OL') blocks.push(list(el));
      else if (tag === 'TABLE') {
        const rows = Array.from(el.rows, tr => Array.from(tr.cells, td =>
          inline(td).trim().replace(/\n/g, ' ').replace(/\|/g, '\\|')
        ));
        if (!rows.length) return;
        const alignment = Array.from(el.rows[0].cells, th =>
          ({ center: ':---:', right: '---:', left: ':---' })[th.style.textAlign] || '---'
        );
        rows.splice(1, 0, alignment);
        blocks.push(rows.map(row => `| ${row.join(' | ')} |`).join('\n'));
      } else if (el.classList.contains('code-block-wrap')) blocks.push(codeBlock(el));
      else if (tag === 'IMG') blocks.push(`![${el.alt}](${el.getAttribute('src')})`);
      else {
        const text = inline(el).trim();
        if (text) blocks.push(text);
      }
    });
    return blocks.join('\n\n') + '\n';
  }

  function downloadMarkdownFile(node) {
    const mdText = htmlToMarkdown(node);
    const blob = new Blob([mdText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (node.title || 'api-doc').replace(/[\\/:*?"<>|]/g, '-');
    a.href = url;
    a.download = `${safeName}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`已导出 ${safeName}.md`);
  }

  // ==================== APP STATE ====================
  const state = {
    view: 'login',
    signedIn: false,
    consoleTab: 'keys', // 'keys' | 'usage' | 'details'
    apiKeys: loadStorage(STORAGE_KEYS_KEY, window.INITIAL_API_KEYS),
    docs: loadStorage(STORAGE_DOCS_KEY, window.INITIAL_DOC_NODES),
    notice: loadStorage(STORAGE_NOTICE_KEY, DEFAULT_NOTICE),
    opsSection: 'docs',
    updates: loadStorage(STORAGE_UPDATES_KEY, DEFAULT_UPDATES),
    activeDocId: null, // renderDocsView selects the first published internal document.
    activeAdminId: 'doc-deepseek',
    expandedFolders: new Set(['folder-models']),
    searchQuery: '',
    modal: null
  };

  function getFolders() {
    return state.docs
      .filter((n) => n.node_type === 'folder')
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  function getChildren(folderId, publishedOnly) {
    return state.docs
      .filter((n) => n.node_type === 'doc' && n.parent_id === folderId && (!publishedOnly || n.status === 'published'))
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  function getPublishedDocsOrdered() {
    const res = [];
    for (const f of getFolders()) {
      res.push(...getChildren(f.id, true));
    }
    const orphan = state.docs
      .filter((n) => n.node_type === 'doc' && !n.parent_id && n.status === 'published')
      .sort((a, b) => a.sort_order - b.sort_order);
    return [...res, ...orphan];
  }

  function showToast(message, actionLabel, onAction) {
    const wrap = document.getElementById('toast-wrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>${escHtml(message)}</span>${actionLabel ? `<span class="toast-action">${escHtml(actionLabel)}</span>` : ''}`;
    if (actionLabel && onAction) {
      el.querySelector('.toast-action').onclick = () => {
        onAction();
        el.remove();
      };
    }
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }

  function copyText(text, label = '已复制到剪贴板') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(label);
  }

  // ==================== NAVIGATION HELPERS ====================
  function setRoute(hash) {
    if (window.location.hash === hash) return;
    history.replaceState(null, '', window.location.href.split('#')[0] + hash);
  }

  function renderRoute() {
    const hash = window.location.hash;
    document.querySelector('.notice-drawer[open]')?.close();
    state.modal = null;
    if (hash === consoleHash) {
      openConsole();
    } else if (hash === opsHash || hash === updatesAdminHash) {
      const section = hash === updatesAdminHash ? 'updates' : 'docs';
      if (state.view === 'admin') showOpsSection(section);
      else openAdmin(null, section);
    } else if (hash === updatesUrl.hash || hash.startsWith(updatesUrl.hash + '/')) {
      state.view = 'updates';
      render();
      window.scrollTo(0, 0);
    } else if (hash === docsEntryUrl.hash || hash.startsWith(docsEntryUrl.hash + '/')) {
      const requested = getPublishedDocsOrdered().find((doc) =>
        doc.doc_mode !== 'external' && hash === docsEntryUrl.hash + '/' + encodeURIComponent(doc.slug)
      );
      state.activeDocId = null;
      openDocs(requested?.id);
    } else {
      openLogin();
    }
  }

  // Demo sign-in is scoped to this tab. Opening the shared homepage always starts at login.
  function setDemoSession(signedIn) {
    state.signedIn = signedIn;
    try {
      if (signedIn) sessionStorage.setItem(DEMO_SESSION_KEY, '1');
      else sessionStorage.removeItem(DEMO_SESSION_KEY);
    } catch {}
  }

  function openLogin() {
    setDemoSession(false);
    if (window.location.hash) setRoute(loginEntryUrl.hash);
    state.view = 'login';
    render();
  }

  function openDocs(docId) {
    state.view = 'docs';
    state.searchQuery = '';
    const publishedInternal = getPublishedDocsOrdered().filter((d) => d.doc_mode !== 'external');
    if (docId && publishedInternal.some((d) => d.id === docId)) {
      state.activeDocId = docId;
    } else if (!publishedInternal.some((d) => d.id === state.activeDocId)) {
      state.activeDocId = publishedInternal[0] ? publishedInternal[0].id : null;
    }
    const active = publishedInternal.find((doc) => doc.id === state.activeDocId);
    if (active?.parent_id) state.expandedFolders.add(active.parent_id);
    setRoute(active && docId === active.id ? new URL(publicDocUrl(active)).hash : docsEntryUrl.hash);
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openAdmin(nodeId, section = 'docs') {
    state.opsSection = section;
    setRoute(section === 'updates' ? updatesAdminHash : opsHash);
    state.view = 'admin';
    if (nodeId && state.docs.some((d) => d.id === nodeId)) {
      state.activeAdminId = nodeId;
    } else if (!state.docs.some((d) => d.id === state.activeAdminId)) {
      const firstDoc = state.docs.find((d) => d.node_type === 'doc');
      state.activeAdminId = firstDoc ? firstDoc.id : null;
    }
    render();
  }

  function openConsole(tab = 'keys') {
    if (!state.signedIn) return openLogin();
    setRoute(consoleHash);
    state.view = 'console';
    state.consoleTab = tab;
    render();
  }

  // ==================== LOGIN & ANNOUNCEMENTS ====================
  function noticeUrl(doc) {
    if (!doc || doc.status !== 'published') return '';
    if (doc.kind === 'update') return publicUpdateUrl(doc);
    if (doc.doc_mode !== 'external') return publicDocUrl(doc);
    try {
      const url = new URL(doc.external_url);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }

  function noticeTargets() {
    return getPublishedDocsOrdered().filter(noticeUrl)
      .concat(publishedUpdates().map(item => ({ ...item, kind: 'update' })));
  }

  function renderLoginView() {
    return `
      <main class="login-preview">
        <div id="login-notice" aria-live="polite"></div>
        <section class="login-stage">
          <div class="login-card">
            <div class="brand-wrap">
              ${LOGO_SVG}
              <div class="brand-text">
                <span class="brand-title">日日新</span>
                <span class="brand-sub">sensenova</span>
              </div>
            </div>
            <h1>登录 TokenHub</h1>
            <p class="login-subtitle">使用企业账号登录控制台</p>
            <div class="login-example">
              <div class="login-field"><span>企业账号</span><div>demo@example.com</div></div>
              <div class="login-field"><span>密码</span><div aria-label="演示密码">••••••••••••</div></div>
              <button class="btn-primary" id="demo-signin">登录（演示）</button>
            </div>
            <nav class="login-quick-links">
              <a class="login-docs-link" href="${escHtml(docsEntryUrl.href)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.book} 查看 API 文档 ${ICONS.ext}
              </a>
              <a class="login-docs-link" href="${escHtml(updatesUrl.href)}" target="_blank" rel="noopener noreferrer">更新日志 ${ICONS.ext}</a>
            </nav>
          </div>
        </section>
      </main>
    `;
  }

  // Dismissal belongs to one browser tab, never to the shared configuration.
  let dismissedRevision;
  try { dismissedRevision = sessionStorage.getItem(DISMISSED_NOTICE_KEY); } catch {}

  function updateLoginBanner() {
    const region = document.getElementById('login-notice');
    if (!region) return;
    const notice = state.notice;
    const doc = noticeTargets().find((item) => item.id === notice?.targetId);
    const url = noticeUrl(doc);
    if (!notice?.enabled || !notice.message?.trim() || dismissedRevision === notice.revision || !url) {
      region.replaceChildren();
      return;
    }
    region.innerHTML = `
      <aside class="login-banner" aria-label="登录页公告">
        <div class="notice-message">${ICONS.announce}<span>${escHtml(notice.message)}</span></div>
        <a class="notice-details" href="${escHtml(url)}" target="_blank" rel="noopener noreferrer">
          点击查看详情 ${ICONS.ext}
        </a>
        <button class="notice-close" aria-label="关闭本条公告" title="关闭本条公告">×</button>
      </aside>
    `;
    region.querySelector('.notice-close').onclick = () => {
      dismissedRevision = notice.revision;
      try { sessionStorage.setItem(DISMISSED_NOTICE_KEY, dismissedRevision); } catch {}
      region.replaceChildren();
    };
  }

  // Keep the editor mounted so opening, cancelling or saving never resets a draft.
  function openNoticeSettings() {
    const config = state.notice;
    const targets = noticeTargets();
    const dialog = document.createElement('dialog');
    dialog.className = 'notice-drawer';
    dialog.setAttribute('aria-labelledby', 'notice-settings-title');
    dialog.innerHTML = `
      <form class="notice-form">
        <header class="notice-form-head">
          <h2 id="notice-settings-title">公告管理</h2>
          <button type="button" class="notice-close" aria-label="关闭配置" data-cancel>×</button>
        </header>
        <div class="notice-form-body">
          <label class="notice-toggle-row">
            <span>在登录页顶部展示公告</span>
            <input type="checkbox" id="notice-enabled" role="switch" ${config.enabled ? 'checked' : ''}>
          </label>
          <div class="field-group">
            <label for="notice-message">公告文案</label>
            <textarea class="field-input" id="notice-message" placeholder="填写模型上线、服务异常或系统维护等公告" rows="4">${escHtml(config.message)}</textarea>
          </div>
          <div class="field-group">
            <label for="notice-target">公告详情跳转目标</label>
            <select class="field-input" id="notice-target">
              <option value="">${targets.length ? '请选择已发布的更新日志、文档或外链' : '暂无已发布内容'}</option>
              ${['更新日志', 'API 文档及外链'].map(label => {
                const group = targets.filter(doc => (doc.kind === 'update') === (label === '更新日志'));
                if (!group.length) return '';
                return `<optgroup label="${label}">${group.map(doc => `
                  <option value="${escHtml(doc.id)}" ${doc.id === config.targetId ? 'selected' : ''}>
                    ${escHtml(doc.title)}${doc.doc_mode === 'external' ? '（外链 ↗）' : ''}
                  </option>
                `).join('')}</optgroup>`;
              }).join('')}
            </select>
            <p class="notice-hint" id="notice-target-hint"></p>
          </div>
          <section class="notice-preview-section">
            <h3>登录页公告预览</h3>
            <div class="notice-mini-banner">
              <div class="notice-message">${ICONS.announce}<span></span></div>
              <a class="notice-details" target="_blank" rel="noopener noreferrer">点击查看详情 ${ICONS.ext}</a>
            </div>
            <p class="notice-hint" id="notice-preview-hint"></p>
          </section>
          <p class="notice-error" role="alert"></p>
        </div>
        <footer class="notice-form-foot">
          <button type="button" class="btn-outline" data-cancel>取消</button>
          <button type="submit" class="btn-primary">保存并生效</button>
        </footer>
      </form>
    `;
    document.body.appendChild(dialog);
    const form = dialog.querySelector('form');
    const enabled = form.querySelector('#notice-enabled');
    const message = form.querySelector('#notice-message');
    const target = form.querySelector('#notice-target');
    const error = form.querySelector('.notice-error');
    const targetHint = form.querySelector('#notice-target-hint');
    const details = form.querySelector('.notice-details');
    const selectedDoc = () => targets.find((item) => item.id === target.value);
    function preview() {
      error.textContent = '';
      const doc = selectedDoc();
      targetHint.textContent = !doc
        ? (targets.length ? '请选择有效目标。草稿和已下线的内容不会出现在列表中。' : '请先发布文档或更新日志。')
        : doc.doc_mode === 'external'
          ? '在新标签页打开外链，阅读权限由目标网站决定。'
          : `在新标签页免登录查看${doc.kind === 'update' ? '更新日志' : '文档'}。目标下线或删除后，横幅自动隐藏。`;
      if (doc) details.href = noticeUrl(doc);
      else details.removeAttribute('href');
      form.querySelector('.notice-message span').textContent = message.value.trim() || '输入公告文案后在此预览';
      form.querySelector('#notice-preview-hint').textContent = !enabled.checked
        ? '保存后，登录页将隐藏这条公告。'
        : doc && message.value.trim() ? '保存后，登录页将立即展示这条公告。' : '填写文案并选定跳转目标后即可开启公告。';
    }
    form.oninput = preview;
    form.onsubmit = (event) => {
      event.preventDefault();
      const text = message.value.trim();
      if (enabled.checked && !text) {
        error.textContent = '开启公告前，请填写公告文案。';
        message.focus();
        return;
      }
      if (enabled.checked && !selectedDoc()) {
        error.textContent = '开启公告前，请选择已发布的更新日志、文档或外链。';
        target.focus();
        return;
      }
      const unchanged = config.enabled === enabled.checked && config.message === text && config.targetId === target.value;
      const next = {
        enabled: enabled.checked,
        message: text,
        targetId: target.value,
        revision: unchanged ? config.revision : String(Date.now())
      };
      if (!saveStorage(STORAGE_NOTICE_KEY, next)) {
        error.textContent = '保存失败，请检查浏览器是否允许本地存储。';
        return;
      }
      state.notice = next;
      dialog.close();
      showToast(next.enabled ? '公告已保存，登录页已同步' : '已关闭登录页公告');
    };
    dialog.querySelectorAll('[data-cancel]').forEach((btn) => btn.onclick = () => dialog.close());
    dialog.onclick = (event) => { if (event.target === dialog) dialog.close(); };
    dialog.onclose = () => dialog.remove();
    preview();
    dialog.showModal();
  }

  // ==================== PRODUCT UPDATES ====================
  function publishedUpdates() {
    return state.updates.filter(item => item.status === 'published')
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  function renderUpdatesView() {
    const hash = window.location.hash;
    const single = hash !== updatesUrl.hash;
    const entries = publishedUpdates().filter(item => !single || new URL(publicUpdateUrl(item)).hash === hash);
    const docs = getPublishedDocsOrdered();
    return `
      ${renderConsoleTopbar()}
      <main class="updates-reader">
        ${single ? `<a href="${escHtml(updatesUrl.href)}">← 全部更新日志</a>` : '<h1>更新日志</h1>'}
        ${entries.map(item => {
          const doc = docs.find(entry => entry.id === item.targetId);
          const href = noticeUrl(doc);
          return `
            <article>
              <time>${escHtml(item.publishedAt.slice(0, 10))}</time>
              <h2><a href="${escHtml(publicUpdateUrl(item))}">${escHtml(item.title)}</a></h2>
              <p>${escHtml(item.content)}</p>
              ${href ? `<a class="update-related" href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.book} ${escHtml(doc.title)} ${ICONS.ext}
              </a>` : ''}
            </article>`;
        }).join('') || `<p class="updates-empty">${single ? '这条更新日志已下线或不存在。' : '暂无已发布的更新日志。'}</p>`}
      </main>`;
  }

  function renderUpdatesAdmin() {
    return `
      <div class="ops-heading">
        <h1>更新日志</h1>
        <div class="ops-actions">
          <a class="btn-outline" href="${escHtml(updatesUrl.href)}" target="_blank" rel="noopener noreferrer">查看前台日志 ${ICONS.ext}</a>
          <button id="update-notice" class="btn-outline ops-notice">${ICONS.announce}公告管理</button>
          <button id="new-update" class="btn-primary">${ICONS.plus}新建日志</button>
        </div>
      </div>
      <div class="updates-card">
        <div class="updates-filters">
          <div id="updates-status" role="group" aria-label="更新日志状态">
            <button data-status="all" aria-pressed="true">全部</button>
            <button data-status="published" aria-pressed="false">已发布</button>
            <button data-status="draft" aria-pressed="false">草稿</button>
          </div>
          <label class="updates-search">${ICONS.search}<input type="search" id="updates-query" placeholder="搜索日志标题或内容" aria-label="搜索日志标题或内容"></label>
        </div>
        <div class="updates-table-scroll">
          <table class="updates-table">
            <thead><tr><th>日志标题</th><th>关联文档</th><th>状态</th><th>更新时间</th><th>操作</th></tr></thead>
            <tbody id="updates-rows"></tbody>
          </table>
        </div>
        <div id="updates-total" aria-live="polite"></div>
      </div>`;
  }

  function refreshUpdateRows() {
    const status = document.querySelector('#updates-status [aria-pressed="true"]').dataset.status;
    const query = document.getElementById('updates-query').value.trim().toLowerCase();
    const entries = state.updates.filter(item =>
      (status === 'all' || item.status === status) &&
      (!query || [item.title, item.content].some(text => text.toLowerCase().includes(query)))
    );
    const docs = getPublishedDocsOrdered();
    document.getElementById('updates-rows').innerHTML = entries.map(item => {
      const doc = docs.find(entry => entry.id === item.targetId);
      const url = noticeUrl(doc);
      const live = item.status === 'published';
      return `
        <tr data-update-id="${escHtml(item.id)}">
          <td>
            <strong title="${escHtml(item.title)}">${live
              ? `<a href="${escHtml(publicUpdateUrl(item))}" target="_blank" rel="noopener noreferrer">${escHtml(item.title)}</a>`
              : escHtml(item.title)}</strong>
            <small>${escHtml(item.content)}</small>
          </td>
          <td>${url ? `<a href="${escHtml(url)}" title="${escHtml(doc.title)}" target="_blank" rel="noopener noreferrer">${escHtml(doc.title)} ${ICONS.ext}</a>` : (item.targetId ? '文档已失效' : '—')}</td>
          <td><span class="update-status ${live ? 'live' : ''}">${live ? '已发布' : '草稿'}</span></td>
          <td>${escHtml(item.updatedAt)}</td>
          <td>
            <button data-action="edit">编辑</button>
            <button data-action="toggle">${live ? '下线' : '发布'}</button>
            <button data-action="delete">删除</button>
          </td>
        </tr>`;
    }).join('') || `<tr><td colspan="5" class="updates-empty">${query || status !== 'all' ? '没有匹配的更新日志' : '暂无更新日志，点击「新建日志」添加第一条。'}</td></tr>`;
    document.getElementById('updates-total').textContent = `共 ${entries.length} 条`;
  }

  function saveUpdate(item, remove = false, resetFilters = false) {
    const next = state.updates.filter(entry => entry.id !== item.id);
    if (!remove) {
      const now = nowStr();
      next.unshift({ ...item, updatedAt: now, publishedAt: item.status === 'published' ? item.publishedAt || now : '' });
    }
    if (!saveStorage(STORAGE_UPDATES_KEY, next)) return false;
    state.updates = next;
    if (resetFilters) {
      document.getElementById('updates-query').value = '';
      setUpdateFilter('all');
    }
    refreshUpdateRows();
    showToast(remove ? '更新日志已删除' : item.status === 'published' ? '更新日志已发布' : '更新日志已保存为草稿');
    return true;
  }

  function openUpdateForm(item) {
    const dialog = document.createElement('dialog');
    const published = item?.status === 'published';
    const docs = getPublishedDocsOrdered().filter(noticeUrl);
    dialog.className = 'notice-drawer update-drawer';
    dialog.setAttribute('aria-labelledby', 'update-form-title');
    dialog.innerHTML = `
      <form class="notice-form">
        <header class="notice-form-head">
          <h2 id="update-form-title">${item ? '编辑' : '新建'}日志</h2>
          <button type="button" class="notice-close" aria-label="关闭编辑" data-cancel>×</button>
        </header>
        <div class="notice-form-body">
          <div class="field-group">
            <label for="update-title">日志标题</label>
            <input id="update-title" name="title" class="field-input" placeholder="输入更新标题" value="${escHtml(item?.title)}" required>
          </div>
          <div class="field-group">
            <label for="update-content">更新内容</label>
            <textarea id="update-content" name="content" class="field-input" placeholder="说明本次更新的内容和影响" required>${escHtml(item?.content)}</textarea>
          </div>
          <div class="field-group">
            <label for="update-doc">关联 API 文档（选填）</label>
            <select id="update-doc" name="doc" class="field-input">
              <option value="">不关联文档</option>
              ${docs.map(doc => `<option value="${escHtml(doc.id)}" ${doc.id === item?.targetId ? 'selected' : ''}>${escHtml(doc.title)}${doc.doc_mode === 'external' ? '（外链）' : ''}</option>`).join('')}
            </select>
            <p class="notice-hint">${item?.targetId && !docs.some(doc => doc.id === item.targetId) ? '原关联文档已下线或删除，请重新选择。' : '关联后，读者可在日志末尾直接打开文档。'}</p>
          </div>
          <p class="notice-error" role="alert"></p>
        </div>
        <footer class="notice-form-foot">
          <button type="button" class="btn-outline" data-cancel>取消</button>
          ${published ? '' : '<button type="submit" class="btn-outline" value="draft">保存草稿</button>'}
          <button type="submit" class="btn-primary" value="published">${published ? '更新发布' : '发布日志'}</button>
        </footer>
      </form>`;
    document.body.appendChild(dialog);
    const form = dialog.querySelector('form');
    dialog.querySelectorAll('[data-cancel]').forEach(btn => btn.onclick = () => dialog.close());
    dialog.onclose = () => dialog.remove();
    form.onsubmit = (event) => {
      event.preventDefault();
      const error = form.querySelector('.notice-error');
      const fields = new FormData(form);
      const title = fields.get('title').trim();
      const content = fields.get('content').trim();
      if (!title || !content) {
        error.textContent = '请填写日志标题和更新内容。';
        return;
      }
      if (item && !state.updates.includes(item)) {
        error.textContent = '日志已在其他页面变更，请重新打开后编辑。';
        return;
      }
      const next = {
        ...item, id: item?.id || 'release-' + Date.now(), title, content,
        targetId: fields.get('doc'), status: event.submitter?.value || (published ? 'published' : 'draft')
      };
      if (!saveUpdate(next, false, true)) {
        error.textContent = '保存失败，请检查浏览器是否允许本地存储。';
        return;
      }
      dialog.close();
    };
    dialog.showModal();
  }

  function setUpdateFilter(status) {
    document.querySelectorAll('#updates-status button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.status === status));
    });
  }

  function bindUpdatesAdmin() {
    document.getElementById('new-update').onclick = () => openUpdateForm();
    document.getElementById('update-notice').onclick = openNoticeSettings;
    document.getElementById('updates-query').oninput = refreshUpdateRows;
    document.querySelectorAll('#updates-status button').forEach(button => button.onclick = () => {
      setUpdateFilter(button.dataset.status);
      refreshUpdateRows();
    });
    document.getElementById('updates-rows').onclick = event => {
      const button = event.target.closest('[data-action]');
      if (!button) return;
      const item = state.updates.find(entry => entry.id === button.closest('tr').dataset.updateId);
      if (!item) return;
      if (button.dataset.action === 'edit') return openUpdateForm(item);
      const remove = button.dataset.action === 'delete';
      const live = item.status === 'published';
      const warning = live && state.notice.enabled && state.notice.targetId === item.id ? '登录页对应公告将同时隐藏。' : '';
      if ((remove || live) && !window.confirm(`确认${remove ? '删除' : '下线'}「${item.title}」？${warning}`)) return;
      if (!saveUpdate({ ...item, status: live ? 'draft' : 'published' }, remove)) {
        showToast('保存失败，请检查浏览器本地存储');
      }
    };
    refreshUpdateRows();
  }

  // ==================== RENDER: CONSOLE ====================
  function renderConsoleTopbar(searchDropdown = '') {
    const reading = state.view === 'docs' || state.view === 'updates';
    const nav = `
      <nav class="read-nav" aria-label="企业控制台公开内容">
        <a href="${escHtml(docsEntryUrl.href)}" ${state.view === 'docs' ? 'aria-current="page"' : ''}>API 文档</a>
        <a href="${escHtml(updatesUrl.href)}" ${state.view === 'updates' ? 'aria-current="page"' : ''}>更新日志</a>
      </nav>`;
    return `
      <header class="topbar ${reading ? 'reading-bar' : 'console-bar'}">
        <div class="topbar-left">
          <div class="brand-wrap" id="brand-home">
            ${LOGO_SVG}
            <div class="brand-text">
              <span class="brand-title">日日新</span>
              <span class="brand-sub">sensenova</span>
            </div>
          </div>
          <span class="context-pill">企业控制台</span>
          ${reading ? nav : ''}
        </div>
        ${state.view === 'docs' ? `
        <div class="topbar-center">
          <div class="search-box">
            <span class="search-icon">${ICONS.search}</span>
            <input type="text" class="search-input" id="docs-search-input" role="combobox" aria-label="搜索 API 文档" aria-autocomplete="list" autocomplete="off" aria-expanded="false" aria-controls="docs-search-results" placeholder="搜索模型、参数、错误码（如 GLM、400）" value="${escHtml(state.searchQuery)}" />
            ${searchDropdown}
          </div>
        </div>
        ` : ''}
        <div class="topbar-right">
          ${reading ? `
          ${state.view === 'docs' ? `<button class="btn-outline btn-sm" id="btn-to-admin">${ICONS.settings}<span>运营后台（演示）</span></button>` : ''}
          <button class="btn-outline btn-sm" id="btn-back-console">${state.signedIn ? '返回控制台' : '登录控制台'}</button>
          ` : `
          <a class="nav-doc-btn" id="topbar-open-docs" href="${escHtml(docsEntryUrl.href)}" target="_blank" rel="noopener noreferrer" title="新标签页打开 API 文档">
            ${ICONS.book}
            <span>API 文档</span>
            ${ICONS.ext}
          </a>
          <a class="nav-doc-btn" id="topbar-open-updates" href="${escHtml(updatesUrl.href)}" target="_blank" rel="noopener noreferrer">更新日志 ${ICONS.ext}</a>
          <span class="lang-pill">${ICONS.globe} 中</span>
          <span class="avatar-circle" title="企业账号">X</span>
          `}
        </div>
      </header>
    `;
  }

  function renderConsoleKeysPage() {
    const rows = state.apiKeys
      .map(
        (k) => `
        <tr>
          <td style="font-weight:600;color:#0f172b;">${escHtml(k.name)}</td>
          <td><span class="key-mono">${escHtml(k.masked)}</span></td>
          <td>${escHtml(k.createdAt)}</td>
          <td>${escHtml(k.lastUsed)}</td>
          <td><button class="link-danger" data-del-key="${k.id}">删除</button></td>
        </tr>
      `
      )
      .join('');

    return `
      <div class="page-tabs">
        <div class="page-tab active">API Keys</div>
        <div class="page-tab" onclick="alert('模型调用限制仅作导航展示')">模型调用限制</div>
      </div>

      <div class="page-header-row">
        <div>
          <h1 class="page-h1">API Keys</h1>
          <p class="page-subtitle">创建和管理您的企业 API 密钥，用于接入 SenseNova TokenHub 大模型推理服务。</p>
        </div>
        <button class="btn-primary" id="btn-create-key">${ICONS.plus}<span>创建 API Key</span></button>
      </div>

      <div class="amber-banner">
        <span class="amber-dot"></span>
        <span>安全提示：API Key 仅在创建成功时展示一次完整明文，请妥善保存，切勿泄露给他人或提交至公开代码仓库。</span>
      </div>

      <h2 class="section-heading">已创建的 API Key</h2>
      <p class="section-sub">管理当前企业账号下的所有 API Key。</p>

      <div class="card">
        <table class="data-table">
          <thead>
            <tr>
              <th>名称</th>
              <th>API key</th>
              <th>创建时间</th>
              <th>上次使用时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${rows || `<tr><td colspan="5" style="text-align:center;color:#90a1b9;padding:36px;">暂无 API Key，点击右上角「创建 API Key」体验弹窗引导</td></tr>`}
          </tbody>
        </table>
        <div class="card-footer">
          <span>共 ${state.apiKeys.length} 个 API Key</span>
        </div>
      </div>
    `;
  }

  function renderConsolePlaceholder(title, desc) {
    return `
      <div class="page-header-row">
        <div>
          <h1 class="page-h1">${escHtml(title)}</h1>
          <p class="page-subtitle">${escHtml(desc)}</p>
        </div>
      </div>
      <div class="card" style="padding:48px 24px;text-align:center;color:#90a1b9;font-size:13px;">
        维持官网现有「${escHtml(title)}」页面不变，无本次需求改动。
      </div>
    `;
  }

  function renderConsoleView() {
    const content =
      state.consoleTab === 'keys'
        ? renderConsoleKeysPage()
        : state.consoleTab === 'usage'
        ? renderConsolePlaceholder('用量统计', '维持官网现有页面不变。')
        : renderConsolePlaceholder('使用明细', '维持官网现有页面不变。');

    return `
      ${renderConsoleTopbar()}
      <div class="console-shell">
        <aside class="console-sidebar">
          <div class="sidebar-group-label">工作台</div>
          <button class="sidebar-nav-item ${state.consoleTab === 'keys' ? 'active' : ''}" data-console-tab="keys">
            ${ICONS.key}<span>API Keys</span>
          </button>
          <button class="sidebar-nav-item ${state.consoleTab === 'usage' ? 'active' : ''}" data-console-tab="usage">
            ${ICONS.chart}<span>用量统计</span>
          </button>
          <button class="sidebar-nav-item ${state.consoleTab === 'details' ? 'active' : ''}" data-console-tab="details">
            ${ICONS.scroll}<span>使用明细</span>
          </button>
        </aside>
        <main class="console-main">${content}</main>
      </div>
    `;
  }

  // ==================== RENDER: PUBLIC DOCS (/docs) ====================
  function searchKey(value) {
    return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  }

  function indexSearchDoc(doc) {
    // The inert template decodes entities without loading images or indexing HTML attributes.
    const template = document.createElement('template');
    if (doc.doc_mode !== 'external') template.innerHTML = getDocHtml(doc);
    const content = template.content;
    content.querySelectorAll('script,style,button,[hidden],.copy-code-btn').forEach(el => el.remove());
    content.querySelectorAll('p,div,br,li,h1,h2,h3,h4,h5,h6,td,th,pre').forEach(el => el.after(' '));
    const text = content.textContent.replace(/\s+/g, ' ').trim();
    return { doc, title: searchKey(doc.title), text, body: searchKey(text) };
  }

  function searchSnippet(text, offset, length) {
    // Map the compact match back to the original text, keeping parameter punctuation intact.
    let start = 0, end = 0;
    if (length) {
      for (const part of text.matchAll(/[\p{L}\p{N}]+/gu)) {
        const size = searchKey(part[0]).length;
        if (offset >= 0 && offset < size) start = part.index + offset;
        if (offset + length <= size) {
          end = part.index + offset + length;
          break;
        }
        offset -= size;
      }
    }
    const from = Math.max(0, start - 18);
    const to = Math.max(from + 100, end);
    return (from ? '…' : '') + escHtml(text.slice(from, start))
      + (end ? `<mark>${escHtml(text.slice(start, end))}</mark>` : '')
      + escHtml(text.slice(end, to)) + (text.length > to ? '…' : '');
  }

  function searchResults(index, query) {
    const key = searchKey(query);
    const terms = query.normalize('NFKC').replace(/(\p{Script=Han}+)/gu, ' $1 ')
      .split(/[\s,、/:]+/).map(searchKey).filter(Boolean);
    const matches = [];
    for (const { doc, title, text, body } of index) {
      const missing = terms.filter(term => !title.includes(term));
      if (!missing.every(term => body.includes(term))) continue;
      const phrase = body.indexOf(key);
      const rank = title === key ? 0 : title.includes(key) ? 1 : !missing.length ? 2
        : missing.length < terms.length ? 3 : phrase >= 0 ? 4 : 5;
      const hit = !missing.length ? '' : phrase >= 0 ? key : missing[0];
      matches.push({ doc, rank, snippet: searchSnippet(text, body.indexOf(hit), hit.length) });
    }
    if (!matches.length) return `<div class="search-empty">未找到与“${escHtml(query)}”匹配的已发布文档</div>`;
    return matches.sort((a, b) => a.rank - b.rank).map(({ doc, snippet }, i) => {
      const external = doc.doc_mode === 'external';
      const attrs = external ? `data-open-ext="${escHtml(doc.external_url)}" data-ext-title="${escHtml(doc.title)}"`
        : `data-search-pick="${escHtml(doc.id)}"`;
      return `<div class="search-item" id="docs-result-${i}" role="option" ${attrs}>
        <div class="search-item-title">${escHtml(doc.title)}</div>
        <div class="search-item-snippet">${external ? '在新标签页打开外部文档 ' + ICONS.ext : snippet}</div>
      </div>`;
    }).join('');
  }

  function bindDocsSearch(input, openExternal) {
    const results = document.getElementById('docs-search-results');
    let index, selected, composing = false;
    function select(item) {
      selected?.removeAttribute('aria-selected');
      selected = item;
      if (item) {
        item.setAttribute('aria-selected', 'true');
        input.setAttribute('aria-activedescendant', item.id);
      } else input.removeAttribute('aria-activedescendant');
    }

    function refresh() {
      state.searchQuery = input.value;
      const query = input.value.trim();
      const visible = Boolean(searchKey(query));
      input.setAttribute('aria-expanded', String(visible));
      results.hidden = !visible;
      results.innerHTML = visible ? searchResults(index ||= getPublishedDocsOrdered().map(indexSearchDoc), query) : '';
      results.scrollTop = 0;
      select(results.querySelector('.search-item'));
    }

    input.addEventListener('compositionstart', () => { composing = true; });
    input.addEventListener('compositionend', () => { composing = false; refresh(); });
    input.oninput = e => {
      if (!composing && !e.isComposing && input.value !== state.searchQuery) refresh();
    };
    input.onkeydown = e => {
      if (composing || e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') {
        input.value = '';
        refresh();
      } else if (e.key === 'Enter' && selected) {
        selected.click();
      } else if (selected && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        select(e.key === 'ArrowDown' ? selected.nextElementSibling || results.firstElementChild
          : selected.previousElementSibling || results.lastElementChild);
        selected.scrollIntoView({ block: 'nearest' });
      } else return;
      e.preventDefault();
    };
    input.onblur = () => {
      results.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      select(null);
    };
    input.onfocus = refresh;
    results.onmousedown = e => e.preventDefault();
    results.onmousemove = e => {
      const item = e.target.closest('.search-item');
      if (item && item !== selected) select(item);
    };
    results.onclick = e => {
      const item = e.target.closest('.search-item');
      if (item?.dataset.searchPick) openDocs(item.dataset.searchPick);
      else if (item) openExternal(item);
    };
    if (input.value) refresh();
  }

  function renderDocsView() {
    const publishedDocs = getPublishedDocsOrdered();
    const internalPublished = publishedDocs.filter((d) => d.doc_mode !== 'external');
    const activeDoc = internalPublished.find((d) => d.id === state.activeDocId) || internalPublished[0] || null;
    if (activeDoc) state.activeDocId = activeDoc.id;

    // Sidebar tree (published only; external docs open in new tab)
    const foldersHtml = getFolders()
      .map((f) => {
        const children = getChildren(f.id, true);
        if (children.length === 0) return '';
        const isOpen = state.expandedFolders.has(f.id);
        return `
          <div>
            <button class="tree-folder-btn" data-toggle-folder="${f.id}">
              ${isOpen ? ICONS.chevronDown : ICONS.chevronRight}
              <span>${escHtml(f.title)}</span>
            </button>
            ${
              isOpen
                ? `<div class="tree-children">
                    ${children
                      .map((d) =>
                        d.doc_mode === 'external'
                          ? `<button class="tree-doc-btn" data-open-ext="${escHtml(d.external_url || '')}" data-ext-title="${escHtml(d.title)}" title="跳转外部文档：${escHtml(d.external_url || '')}">
                              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(d.title)}</span>
                              <span style="color:#90a1b9;flex-shrink:0;">${ICONS.ext}</span>
                            </button>`
                          : `<button class="tree-doc-btn ${activeDoc && d.id === activeDoc.id ? 'active' : ''}" data-select-doc="${d.id}">
                              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(d.title)}</span>
                            </button>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    const searchDropdown = '<div class="search-dropdown" id="docs-search-results" role="listbox" aria-label="搜索结果" hidden></div>';

    // Center & TOC
    let centerHtml = '';
    let tocHtml = '';
    if (activeDoc) {
      const parentFolder = state.docs.find((f) => f.id === activeDoc.parent_id);
      const { html: renderedMd, toc } = preparePublicDocHtml(activeDoc);
      const idx = internalPublished.findIndex((d) => d.id === activeDoc.id);
      const prevDoc = idx > 0 ? internalPublished[idx - 1] : null;
      const nextDoc = idx < internalPublished.length - 1 ? internalPublished[idx + 1] : null;

      centerHtml = `
        <article class="doc-article-card">
          <div class="doc-breadcrumb">
            <span>API 文档</span>
            <span>/</span>
            <span>${escHtml(parentFolder ? parentFolder.title : '文档')}</span>
          </div>
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
            <h1 class="doc-title" style="margin-bottom:8px;">${escHtml(activeDoc.title)}</h1>
            <button class="btn-outline btn-sm" id="btn-download-md" style="height:32px;flex-shrink:0;" title="导出为 Markdown (.md) 文件">
              ${ICONS.download}<span>下载 .md</span>
            </button>
          </div>
          <div class="doc-meta-row">
            <span>最后更新：${escHtml(activeDoc.published_at || activeDoc.updated_at)}</span>
            <span class="doc-slug-chip">/docs/${escHtml(activeDoc.slug)}</span>
            <span style="color:#008c72;font-weight:600;">公网免登可访问</span>
          </div>
          <div class="md-body">${renderedMd}</div>
        </article>
        <div class="doc-prev-next">
          ${
            prevDoc
              ? `<div class="prev-next-card" data-select-doc="${prevDoc.id}">
                  <div class="prev-next-label">← 上一篇</div>
                  <div class="prev-next-title">${escHtml(prevDoc.title)}</div>
                </div>`
              : `<div></div>`
          }
          ${
            nextDoc
              ? `<div class="prev-next-card" style="text-align:right;" data-select-doc="${nextDoc.id}">
                  <div class="prev-next-label">下一篇 →</div>
                  <div class="prev-next-title">${escHtml(nextDoc.title)}</div>
                </div>`
              : `<div></div>`
          }
        </div>
      `;

      tocHtml = `
        <aside class="docs-toc">
          <div class="toc-title">本页目录</div>
          <div class="toc-list">
            ${
              toc.length
                ? toc
                    .map(
                      (item, i) => `
                      <a class="toc-link ${item.level === 3 ? 'h3' : ''} ${i === 0 ? 'active' : ''}" data-toc-target="${item.id}">${escHtml(item.title)}</a>
                    `
                    )
                    .join('')
                : `<div style="padding-left:12px;font-size:12px;color:#90a1b9;">暂无二级标题</div>`
            }
          </div>
        </aside>
      `;
    } else {
      centerHtml = `
        <div class="doc-article-card" style="text-align:center;padding:60px 24px;color:#62748e;">
          暂无已发布的站内文档。
        </div>
      `;
    }

    return `
      ${renderConsoleTopbar(searchDropdown)}
      <div class="docs-shell">
        <aside class="docs-sidebar">${foldersHtml}</aside>
        <main class="docs-center">${centerHtml}</main>
        ${tocHtml}
      </div>
    `;
  }

  // ==================== TOKENHUB OPERATIONS: API DOCUMENTS ====================
  // The prototype represents a signed-in operator with API document menu access.
  const OPERATIONS_EDITOR = '运营管理员';

  // Keep the document editor mounted so a menu switch leaves unsaved inputs intact.
  function showOpsSection(section) {
    state.opsSection = section;
    setRoute(section === 'updates' ? updatesAdminHash : opsHash);
    document.querySelectorAll('.ops-menu [aria-controls]').forEach((item) => {
      const id = item.getAttribute('aria-controls');
      const active = id === 'ops-' + section;
      document.getElementById(id).hidden = !active;
      item.classList.toggle('active', active);
      if (active) {
        item.setAttribute('aria-current', 'page');
        document.getElementById('ops-current').textContent = item.title;
        document.title = item.title + ' · TokenHub 运营后台';
      } else {
        item.removeAttribute('aria-current');
      }
    });
  }

  const compactOpsScreen = window.matchMedia('(max-width: 1120px)');
  let opsCollapsed = compactOpsScreen.matches;

  function setOpsCollapsed(collapsed) {
    opsCollapsed = collapsed;
    const button = document.getElementById('ops-collapse');
    if (!button) return;
    document.querySelector('.ops-shell').classList.toggle('ops-collapsed', collapsed);
    document.querySelector('.ops-main').inert = !collapsed && compactOpsScreen.matches;
    button.title = collapsed ? '展开菜单' : '收起菜单';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-expanded', String(!collapsed));
  }

  compactOpsScreen.onchange = (event) => setOpsCollapsed(event.matches);

  // A published document can have an unpublished edit. Only this editor reads it.
  function editableDoc(node) {
    return node?.pending ? { ...node, ...node.pending } : node;
  }

  function renderAdminView() {
    const selected = state.docs.find((d) => d.id === state.activeAdminId) || state.docs.find((d) => d.node_type === 'doc') || null;
    const activeNode = editableDoc(selected);
    if (activeNode) state.activeAdminId = activeNode.id;

    const folders = getFolders();
    const treeHtml = folders
      .map((f) => {
        const children = getChildren(f.id, false).map(editableDoc);
        return `
          <div style="margin-bottom:8px;">
            <div class="admin-node-row ${activeNode && activeNode.id === f.id ? 'active' : ''}" draggable="true" data-drag-id="${f.id}" data-drag-type="folder" data-admin-select="${f.id}">
              <div class="admin-node-left">
                <span class="drag-handle" title="长按拖动排序">⋮⋮</span>
                <span style="color:#6948e2;">${ICONS.folder}</span>
                <span class="admin-node-name" style="font-weight:700;">${escHtml(f.title)}</span>
              </div>
              <div class="admin-node-actions">
                <button class="icon-mini-btn" title="在此目录下新建文档" data-new-doc-in="${f.id}">${ICONS.plus}</button>
                <button class="icon-mini-btn danger" title="删除目录" data-del-node="${f.id}">${ICONS.trash}</button>
              </div>
            </div>
            <div class="admin-children">
              ${children
                .map(
                  (d) => `
                  <div class="admin-node-row ${activeNode && activeNode.id === d.id ? 'active' : ''}" draggable="true" data-drag-id="${d.id}" data-drag-type="doc" data-parent-id="${f.id}" data-admin-select="${d.id}">
                    <div class="admin-node-left">
                      <span class="drag-handle" title="长按拖动排序或跨目录移动">⋮⋮</span>
                      <span style="color:${d.doc_mode === 'external' ? '#6948e2' : '#90a1b9'};">${d.doc_mode === 'external' ? ICONS.ext : ICONS.file}</span>
                      <span class="admin-node-name" title="${escHtml(d.title)}">${escHtml(d.title)}</span>
                    </div>
                    <div class="admin-node-actions">
                      ${d.doc_mode === 'external' ? `<span class="status-badge external">外链</span>` : ''}
                      <span class="status-badge ${d.pending ? 'draft' : d.status}">${d.pending ? '有草稿' : d.status === 'published' ? '已发布' : '草稿'}</span>
                      <button class="icon-mini-btn danger" title="删除文档" data-del-node="${d.id}">${ICONS.trash}</button>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');

    let editorHtml = '';
    if (activeNode && activeNode.node_type === 'doc') {
      const isExternal = activeNode.doc_mode === 'external';
      const editableHtml = isExternal ? '' : prepareEditorDocHtml(activeNode);
      const folderOptions = folders
        .map((f) => `<option value="${f.id}" ${activeNode.parent_id === f.id ? 'selected' : ''}>${escHtml(f.title)}</option>`)
        .join('');

      editorHtml = `
        <div class="admin-meta-bar">
          <div class="admin-meta-top">
            <div class="admin-meta-info">
              <span class="status-badge ${activeNode.status}" style="font-size:12px;padding:3px 10px;">
                ${activeNode.pending ? '已发布 · 有草稿' : activeNode.status === 'published' ? '已发布' : '草稿'}
              </span>
              <span style="font-size:12px;color:#62748e;">
                最后编辑：${escHtml(activeNode.updated_by)} · ${escHtml(activeNode.updated_at)}
              </span>
            </div>
            <div class="admin-meta-actions">
              <button class="btn-outline btn-sm" id="btn-save-draft">保存草稿</button>
              ${
                activeNode.status === 'published'
                  ? `<button class="btn-danger-outline" id="btn-offline-doc">下线</button>`
                  : ''
              }
              <button class="btn-primary" id="btn-publish-doc">
                ${activeNode.status === 'published' ? '更新并发布' : '发布'}
              </button>
            </div>
          </div>
          <div class="admin-meta-fields">
            <div class="field-group">
              <label>文档类型</label>
              <select class="field-input" id="edit-doc-mode">
                <option value="internal" ${!isExternal ? 'selected' : ''}>站内文档</option>
                <option value="external" ${isExternal ? 'selected' : ''}>外链跳转</option>
              </select>
            </div>
            <div class="field-group">
              <label>所属目录</label>
              <select class="field-input" id="edit-parent">${folderOptions}</select>
            </div>
            <div class="field-group">
              <label>${isExternal ? '外部跳转地址' : '对外访问链接'}</label>
              ${
                isExternal
                  ? `<div style="display:flex;gap:6px;">
                      <input class="field-input" id="edit-external-url" value="${escHtml(activeNode.external_url || '')}" placeholder="粘贴飞书文档或第三方官方文档链接..." style="font-family:var(--font-mono);font-size:12px;" />
                      <button class="btn-outline btn-sm" id="btn-test-ext-url" style="height:34px;flex-shrink:0;">测试跳转</button>
                    </div>`
                  : `<div style="display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
                      <span style="font-family:var(--font-mono);font-size:12px;color:#62748e;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${escHtml(publicDocUrl(activeNode))}</span>
                      <button class="btn-outline btn-sm" id="btn-copy-doc-url" style="height:24px;padding:0 8px;font-size:11.5px;">复制链接</button>
                    </div>`
              }
            </div>
          </div>
        </div>
        ${
          isExternal
            ? `
              <div class="wysiwyg-scroll">
                <div class="wysiwyg-paper" style="max-width:660px;">
                  <div class="field-group">
                    <label>目录展示标题</label>
                    <input class="field-input" id="edit-title" value="${escHtml(activeNode.title)}" style="height:40px;font-size:15px;font-weight:700;" />
                  </div>
                </div>
              </div>
            `
            : `
              <div class="editor-toolbar">
                <div class="toolbar-btns">
                  <button class="toolbar-btn" id="btn-import-md" title="上传本地 Markdown (.md) 文件并回填编辑器" style="background:#f3f1fd;color:#5335c4;border-color:rgba(105,72,226,0.25);">${ICONS.upload}<span>导入 .md</span></button>
                  <input type="file" id="hidden-md-input" accept=".md,.markdown,.txt" class="hidden" />
                  <span class="toolbar-sep"></span>
                  <button class="toolbar-btn" data-wysiwyg-cmd="p" title="正文段落">正文</button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="h2" title="二级标题"><strong>H2</strong></button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="h3" title="三级标题"><strong>H3</strong></button>
                  <span class="toolbar-sep"></span>
                  <button class="toolbar-btn" data-wysiwyg-cmd="bold" title="加粗"><strong>B</strong></button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="italic" title="斜体"><em>I</em></button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="inlineCode" title="行内代码" style="font-family:var(--font-mono);font-size:11.5px;">&lt;/&gt;</button>
                  <span class="toolbar-sep"></span>
                  <button class="toolbar-btn" data-wysiwyg-cmd="ul" title="无序列表">• 列表</button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="ol" title="有序列表">1. 编号</button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="quote" title="引用提示块">❝ 提示块</button>
                  <span class="toolbar-sep"></span>
                  <button class="toolbar-btn" data-wysiwyg-cmd="table" title="在光标处插入表格">+ 表格</button>
                  <button class="toolbar-btn" data-wysiwyg-cmd="codeBlock" title="在光标处插入代码块">+ 代码块</button>
                  <button class="toolbar-btn" id="btn-insert-image" title="在光标处插入本地图片">+ 插入图片</button>
                  <input type="file" id="hidden-image-input" accept="image/*" class="hidden" />
                </div>
              </div>
              <div class="wysiwyg-scroll">
                <div class="wysiwyg-paper">
                  <input class="wysiwyg-title-input" id="edit-title" value="${escHtml(activeNode.title)}" placeholder="请输入文档标题..." />
                  <div class="md-body wysiwyg-canvas" id="wysiwyg-editor" contenteditable="true">${editableHtml}</div>
                </div>
              </div>
            `
        }
      `;
    } else if (activeNode && activeNode.node_type === 'folder') {
      const childCount = getChildren(activeNode.id, false).length;
      editorHtml = `
        <div style="padding:32px;max-width:560px;">
          <div class="card" style="padding:24px;">
            <h2 style="font-size:17px;font-weight:700;margin-bottom:4px;">编辑目录分组</h2>
            <p style="font-size:13px;color:#62748e;margin-bottom:18px;">当前目录下包含 ${childCount} 篇子文档。</p>
            <div class="field-group" style="margin-bottom:18px;">
              <label>目录名称</label>
              <input class="field-input" id="folder-edit-title" value="${escHtml(activeNode.title)}" />
            </div>
            <div style="display:flex;gap:10px;">
              <button class="btn-primary" id="btn-save-folder" style="height:34px;border-radius:10px;">保存目录修改</button>
                  <button class="btn-outline" id="btn-add-doc-here">+ 在此目录下新建文档</button>
            </div>
          </div>
        </div>
      `;
    }

    const lineIcon = (paths) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    const menuItem = (title, icon, section) => `
      <button title="${title}" aria-label="${title}" ${section ? `aria-controls="ops-${section}"` : ''}>
        ${icon}<span>${title}</span>
      </button>`;
    return `
      <div class="ops-shell">
        <aside class="ops-rail">
          <div class="ops-brand" title="TokenHub 运营后台 V1.1">
            <span>TokenHub 运营后台</span><span class="ops-version">V1.1</span>
          </div>
          <nav class="ops-menu" id="ops-menu" aria-label="运营后台一级菜单">
            <h2>模型管理</h2>
            ${menuItem('模型列表', lineIcon('<path d="M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11"/>'))}
            ${menuItem('模型管理', lineIcon('<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>'))}
            ${menuItem('实例管理', lineIcon('<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h1m-1 11h1"/>'))}
            <h2>客户管理</h2>
            ${menuItem('客户管理', lineIcon('<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 4a4 4 0 0 1 0 8m2 3a5 5 0 0 1 4 5v1"/>'))}
            <h2>用量对账</h2>
            ${menuItem('用量统计', ICONS.chart)}
            ${menuItem('消费明细', ICONS.scroll)}
            <h2>内容管理</h2>
            ${menuItem('API 文档管理', ICONS.book, 'docs')}
            ${menuItem('更新日志', lineIcon('<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2"/>'), 'updates')}
          </nav>
          <button id="ops-collapse" aria-controls="ops-menu">${ICONS.chevronRight}</button>
        </aside>
        <div class="ops-backdrop"></div>
        <div class="ops-main">
          <header class="ops-topbar">
            <div class="ops-breadcrumb">内容管理<span>/</span><strong id="ops-current"></strong></div>
            <button class="ops-account" popovertarget="ops-account-menu" aria-label="${OPERATIONS_EDITOR}">
              <span class="ops-avatar">${lineIcon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>')}</span>
              <span>${OPERATIONS_EDITOR}</span>${ICONS.chevronDown}
            </button>
            <div id="ops-account-menu" popover>
              <button id="btn-admin-to-console">${state.signedIn ? '返回控制台' : '登录控制台'}</button>
              <button id="btn-reset-demo">重置演示数据</button>
            </div>
          </header>
          <main class="ops-workspace">
            <section id="ops-docs" hidden>
              <div class="ops-heading">
                <h1>API 文档管理</h1>
              </div>
              <div class="admin-shell">
                <aside class="admin-sidebar" aria-label="文档目录">
                  <div class="admin-sidebar-top">
                    <button class="btn-outline btn-sm" id="btn-new-folder">${ICONS.plus}<span>新建目录</span></button>
                    <button class="btn-primary btn-sm" id="btn-new-doc">${ICONS.plus}<span>新建文档</span></button>
                  </div>
                  <div class="admin-tree-scroll">${treeHtml}</div>
                </aside>
                <section class="admin-editor-area">${editorHtml}</section>
              </div>
            </section>
            <section id="ops-updates" hidden>${renderUpdatesAdmin()}</section>
          </main>
        </div>
      </div>
    `;
  }

  // ==================== RENDER: MODALS ====================
  function renderModal() {
    if (!state.modal) return '';

    if (state.modal.type === 'create-key') {
      return `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <span class="modal-title">创建 API Key</span>
              <button class="icon-mini-btn" id="modal-close">✕</button>
            </div>
            <div class="modal-body">
              <div class="field-group">
                <label>API Key 名称（建议包含领用人或用途）</label>
                <input class="field-input" id="input-new-key-name" placeholder="例如：张三-Agent研发测试" autofocus />
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-outline" id="modal-cancel">取消</button>
              <button class="btn-primary" id="modal-confirm-key" style="height:34px;border-radius:10px;">确认创建</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.modal.type === 'key-created') {
      return `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <span class="modal-title">API Key 创建成功</span>
              <button class="icon-mini-btn" id="modal-close">✕</button>
            </div>
            <div class="modal-body">
              <p style="font-size:13px;color:#45556c;">请立即复制并妥善保存您的密钥，关闭弹窗后将无法再次查看完整明文：</p>
              <div class="key-result-box">
                <span>${escHtml(state.modal.fullKey)}</span>
                <button class="btn-outline btn-sm" id="btn-copy-created-key">${ICONS.copy}<span>复制</span></button>
              </div>
              <div class="key-guide-box">
                <span>已获取 Key？</span>
                <a class="key-guide-link" id="modal-jump-quickstart" href="${escHtml(docsEntryUrl.href)}" target="_blank" rel="noopener noreferrer" title="新标签页打开快速接入指南">查看快速接入指南（API 文档） →</a>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-primary" id="modal-done-key" style="height:34px;border-radius:10px;">我已保存，关闭</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.modal.type === 'confirm-delete') {
      const node = state.docs.find((d) => d.id === state.modal.nodeId);
      if (!node) return '';
      const childCount = node.node_type === 'folder' ? getChildren(node.id, false).length : 0;
      return `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <span class="modal-title" style="color:#e7000b;">确认删除${node.node_type === 'folder' ? '目录' : '文档'}</span>
              <button class="icon-mini-btn" id="modal-close">✕</button>
            </div>
            <div class="modal-body">
              <p style="font-size:13.5px;color:#0f172b;margin-bottom:8px;">确定要删除 <strong>「${escHtml(node.title)}」</strong> 吗？</p>
              ${
                childCount > 0
                  ? `<div class="amber-banner" style="margin-bottom:0;">
                      <span class="amber-dot"></span>
                      <span><strong>强提示：</strong>该目录下仍包含 <strong>${childCount} 篇子文档</strong>，删除目录将一并删除下属所有文档，且无法恢复！</span>
                    </div>`
                  : `<p style="font-size:12.5px;color:#62748e;">删除后前台 /docs 将立即同步移除，不可恢复。</p>`
              }
            </div>
            <div class="modal-footer">
              <button class="btn-outline" id="modal-cancel">取消</button>
              <button class="btn-danger-outline" id="modal-confirm-delete" style="background:#e7000b;color:#fff;border-color:#e7000b;">确认删除</button>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  // ==================== MAIN RENDER & EVENT BINDING ====================
  function render() {
    const root = document.getElementById('app');
    const titles = { login: '登录 TokenHub', docs: 'API 文档', updates: '更新日志', admin: 'TokenHub 运营后台' };
    document.title = titles[state.view] ? titles[state.view] + ' · 日日新 SenseNova' : initialTitle;
    let body = '';
    if (state.view === 'console') body = renderConsoleView();
    else if (state.view === 'login') body = renderLoginView();
    else if (state.view === 'docs') body = renderDocsView();
    else if (state.view === 'updates') body = renderUpdatesView();
    else body = renderAdminView();

    root.innerHTML = body + renderModal();
    bindEvents();
  }

  function bindEvents() {
    document.getElementById('demo-signin')?.addEventListener('click', () => {
      setDemoSession(true);
      openConsole();
    });
    if (state.view === 'login') updateLoginBanner();
    // Imported and newly inserted blocks share the same actions as existing documents.
    document.querySelectorAll('.md-body').forEach((body) => {
      body.onclick = (event) => {
        const copy = event.target.closest('.copy-code-btn');
        const link = event.target.closest('[data-jump-doc]');
        if (copy) {
          const pre = copy.closest('.code-block-wrap')?.querySelector('pre');
          if (pre) copyText(pre.innerText, '代码已复制到剪贴板');
        } else if (link) {
          event.preventDefault();
          if (state.view === 'docs') openDocs(link.dataset.jumpDoc);
        }
      };
    });

    // Console events
    document.querySelectorAll('[data-console-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.consoleTab = btn.dataset.consoleTab;
        render();
      };
    });

    const createKeyBtn = document.getElementById('btn-create-key');
    if (createKeyBtn) {
      createKeyBtn.onclick = () => {
        state.modal = { type: 'create-key' };
        render();
      };
    }

    document.querySelectorAll('[data-del-key]').forEach((btn) => {
      btn.onclick = () => {
        state.apiKeys = state.apiKeys.filter((k) => k.id !== btn.dataset.delKey);
        saveStorage(STORAGE_KEYS_KEY, state.apiKeys);
        showToast('API Key 已删除');
        render();
      };
    });

    // Public Docs events
    document.getElementById('brand-home')?.addEventListener('click', () => openConsole());
    const backConsoleBtn = document.getElementById('btn-back-console');
    if (backConsoleBtn) backConsoleBtn.onclick = () => openConsole('keys');
    const toAdminBtn = document.getElementById('btn-to-admin');
    if (toAdminBtn) toAdminBtn.onclick = () => {
      history.pushState(null, '', opsHash);
      openAdmin(state.activeDocId);
    };

    document.querySelectorAll('[data-toggle-folder]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.toggleFolder;
        if (state.expandedFolders.has(id)) state.expandedFolders.delete(id);
        else state.expandedFolders.add(id);
        render();
      };
    });

    document.querySelectorAll('[data-select-doc]').forEach((el) => {
      el.onclick = () => openDocs(el.dataset.selectDoc);
    });

    function openExternal(el) {
      const url = el.dataset.openExt;
      const title = el.dataset.extTitle || '外部文档';
      if (url) {
        window.open(url, '_blank', 'noopener');
        showToast(`已在新标签页打开外部文档「${title}」`);
      } else {
        showToast('该外链文档尚未配置跳转地址');
      }
    }
    document.querySelectorAll('[data-open-ext]').forEach(el => {
      el.onclick = () => openExternal(el);
    });
    const searchInput = document.getElementById('docs-search-input');
    if (searchInput) bindDocsSearch(searchInput, openExternal);

    // Download .md button on /docs
    const downloadMdBtn = document.getElementById('btn-download-md');
    if (downloadMdBtn) {
      downloadMdBtn.onclick = () => {
        const doc = state.docs.find((d) => d.id === state.activeDocId);
        if (doc) downloadMarkdownFile(doc);
      };
    }

    document.querySelectorAll('[data-toc-target]').forEach((el) => {
      el.onclick = () => {
        const target = document.getElementById(el.dataset.tocTarget);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          document.querySelectorAll('.toc-link').forEach((l) => l.classList.remove('active'));
          el.classList.add('active');
        }
      };
    });

    const copyDocUrlBtn = document.getElementById('btn-copy-doc-url');
    if (copyDocUrlBtn) {
      copyDocUrlBtn.onclick = () => {
        const node = state.docs.find((d) => d.id === state.activeAdminId);
        if (node) copyText(publicDocUrl(node), '文档链接已复制');
      };
    }

    const docModeSelect = document.getElementById('edit-doc-mode');
    if (docModeSelect) {
      docModeSelect.onchange = () => {
        if (syncAdminDocFields(null)) render();
        else docModeSelect.value = wysiwygEl ? 'internal' : 'external';
      };
    }

    const testExtUrlBtn = document.getElementById('btn-test-ext-url');
    if (testExtUrlBtn) {
      testExtUrlBtn.onclick = () => {
        const url = (document.getElementById('edit-external-url')?.value || '').trim();
        if (url) window.open(url, '_blank', 'noopener');
        else showToast('请先填写外部文档链接');
      };
    }

    // An import changes only the mounted editor. Published data changes on explicit publish.
    const importMdBtn = document.getElementById('btn-import-md');
    const hiddenMdInput = document.getElementById('hidden-md-input');
    if (importMdBtn && hiddenMdInput) {
      importMdBtn.onclick = () => hiddenMdInput.click();
      hiddenMdInput.onchange = async () => {
        const file = hiddenMdInput.files[0];
        if (!file) return;
        hiddenMdInput.value = '';
        importMdBtn.disabled = true;
        try {
          const { title, html, notes } = await readMarkdownFile(file);
          if (!wysiwygEl?.isConnected) return;
          const titleInput = document.getElementById('edit-title');
          const before = { title: titleInput.value, html: wysiwygEl.innerHTML };
          titleInput.value = title || file.name.replace(/\.(md|markdown|txt)$/i, '');
          wysiwygEl.innerHTML = prepareEditorDocHtml({ content_html: html });
          savedRange = null;
          wysiwygEl.closest('.wysiwyg-scroll').scrollTop = 0;
          const message = notes.length ? notes.join('。') : `已导入「${file.name}」，尚未发布`;
          showToast(message, '撤销导入', () => {
            if (!wysiwygEl?.isConnected) return;
            titleInput.value = before.title;
            wysiwygEl.innerHTML = before.html;
            savedRange = null;
          });
        } catch (error) {
          showToast(error.message || '导入失败，已保留原内容。');
        } finally {
          importMdBtn.disabled = false;
        }
      };
    }

    // Admin events
    if (state.view === 'admin') {
      bindUpdatesAdmin();
      showOpsSection(state.opsSection);
      setOpsCollapsed(opsCollapsed);
      const collapse = document.getElementById('ops-collapse');
      collapse.onclick = () => {
        setOpsCollapsed(!opsCollapsed);
        if (!opsCollapsed && compactOpsScreen.matches) document.querySelector('.ops-menu .active')?.focus();
      };
      document.querySelector('.ops-backdrop').onclick = () => setOpsCollapsed(true);
      document.querySelector('.ops-rail').onkeydown = (event) => {
        if (event.key === 'Escape') {
          setOpsCollapsed(true);
          collapse.focus();
        }
      };
      document.querySelectorAll('.ops-menu button').forEach((item) => {
        item.onclick = () => {
          const target = item.getAttribute('aria-controls');
          if (!target) return showToast(`${item.title}仅作导航展示`);
          showOpsSection(target.slice(4));
          if (compactOpsScreen.matches && !opsCollapsed) {
            setOpsCollapsed(true);
            collapse.focus();
          }
        };
      });
    }

    const adminToConsole = document.getElementById('btn-admin-to-console');
    if (adminToConsole) adminToConsole.onclick = () => openConsole('keys');

    const resetBtn = document.getElementById('btn-reset-demo');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (!window.confirm('确认重置全部演示数据？本地修改将丢失。')) return;
        state.docs = JSON.parse(JSON.stringify(window.INITIAL_DOC_NODES));
        state.updates = DEFAULT_UPDATES.slice();
        saveStorage(STORAGE_UPDATES_KEY, state.updates);
        state.apiKeys = JSON.parse(JSON.stringify(window.INITIAL_API_KEYS));
        saveStorage(STORAGE_DOCS_KEY, state.docs);
        saveStorage(STORAGE_KEYS_KEY, state.apiKeys);
        state.notice = { ...DEFAULT_NOTICE, revision: String(Date.now()) };
        saveStorage(STORAGE_NOTICE_KEY, state.notice);
        state.activeDocId = 'doc-deepseek';
        state.activeAdminId = 'doc-deepseek';
        showToast('已恢复初始演示数据');
        render();
      };
    }

    document.querySelectorAll('[data-admin-select]').forEach((row) => {
      row.onclick = (e) => {
        if (e.target.closest('button')) return;
        state.activeAdminId = row.dataset.adminSelect;
        render();
      };
    });

    const createDocInFolder = (folderId) => {
      const targetFolder = folderId || (getFolders()[0] && getFolders()[0].id) || null;
      const id = 'doc-' + Date.now();
      const newDoc = {
        id,
        parent_id: targetFolder,
        node_type: 'doc',
        title: '新建 API 文档',
        slug: 'new-' + id,
        sort_order: 50,
        status: 'draft',
        updated_by: OPERATIONS_EDITOR,
        updated_at: nowStr(),
        published_at: null,
        content_md: `## 一、接口说明\n\n在此输入接口描述与调用示例...\n\n\`\`\`bash\ncurl https://token.sensenova.cn/v1/chat/completions \\\n  -H "Authorization: Bearer sk-your-api-key"\n\`\`\``
      };
      state.docs.push(newDoc);
      saveStorage(STORAGE_DOCS_KEY, state.docs);
      state.activeAdminId = id;
      showToast('已新建草稿文档（仅后台可见，点击「发布」即可同步前台）');
      render();
    };

    const newDocBtn = document.getElementById('btn-new-doc');
    if (newDocBtn) newDocBtn.onclick = () => createDocInFolder(null);
    document.querySelectorAll('[data-new-doc-in]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        createDocInFolder(btn.dataset.newDocIn);
      };
    });
    const addDocHere = document.getElementById('btn-add-doc-here');
    if (addDocHere) addDocHere.onclick = () => createDocInFolder(state.activeAdminId);

    const newFolderBtn = document.getElementById('btn-new-folder');
    if (newFolderBtn) {
      newFolderBtn.onclick = () => {
        const id = 'folder-' + Date.now();
        const newFolder = {
          id,
          parent_id: null,
          node_type: 'folder',
          title: '新建目录分组',
          slug: 'folder-' + String(Date.now()).slice(-4),
          sort_order: 60,
          status: 'published',
          content_md: '',
          updated_by: OPERATIONS_EDITOR,
          updated_at: nowStr(),
          published_at: nowStr()
        };
        state.docs.push(newFolder);
        state.expandedFolders.add(id);
        saveStorage(STORAGE_DOCS_KEY, state.docs);
        state.activeAdminId = id;
        showToast('已新建目录分组');
        render();
      };
    }

    document.querySelectorAll('[data-del-node]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.modal = { type: 'confirm-delete', nodeId: btn.dataset.delNode };
        render();
      };
    });

    // Drag-and-drop sorting in Admin tree
    let draggedId = null;
    const clearDragStyles = () => {
      document.querySelectorAll('.admin-node-row').forEach((el) => {
        el.classList.remove('dragging', 'drag-over-top', 'drag-over-bottom', 'drag-over-inside');
      });
    };

    const reindexList = (list) => {
      list.forEach((item, idx) => {
        item.sort_order = (idx + 1) * 10;
      });
    };

    document.querySelectorAll('.admin-node-row[draggable="true"]').forEach((row) => {
      row.ondragstart = (e) => {
        draggedId = row.dataset.dragId;
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', draggedId);
      };

      row.ondragend = () => {
        draggedId = null;
        clearDragStyles();
      };

      row.ondragover = (e) => {
        e.preventDefault();
        if (!draggedId || draggedId === row.dataset.dragId) return;
        const draggedNode = state.docs.find((n) => n.id === draggedId);
        const targetNode = state.docs.find((n) => n.id === row.dataset.dragId);
        if (!draggedNode || !targetNode) return;

        row.classList.remove('drag-over-top', 'drag-over-bottom', 'drag-over-inside');
        const rect = row.getBoundingClientRect();
        const isTopHalf = e.clientY < rect.top + rect.height / 2;

        if (draggedNode.node_type === 'doc' && targetNode.node_type === 'folder') {
          row.classList.add('drag-over-inside');
        } else if (draggedNode.node_type === targetNode.node_type) {
          row.classList.add(isTopHalf ? 'drag-over-top' : 'drag-over-bottom');
        }
      };

      row.ondragleave = () => {
        row.classList.remove('drag-over-top', 'drag-over-bottom', 'drag-over-inside');
      };

      row.ondrop = (e) => {
        e.preventDefault();
        const targetId = row.dataset.dragId;
        if (!draggedId || draggedId === targetId) return;
        const draggedNode = state.docs.find((n) => n.id === draggedId);
        const targetNode = state.docs.find((n) => n.id === targetId);
        if (!draggedNode || !targetNode) return;

        const rect = row.getBoundingClientRect();
        const isTopHalf = e.clientY < rect.top + rect.height / 2;

        if (draggedNode.node_type === 'folder' && targetNode.node_type === 'folder') {
          const folders = getFolders().filter((f) => f.id !== draggedNode.id);
          const tIdx = folders.findIndex((f) => f.id === targetNode.id);
          folders.splice(isTopHalf ? tIdx : tIdx + 1, 0, draggedNode);
          reindexList(folders);
          saveStorage(STORAGE_DOCS_KEY, state.docs);
          showToast('目录顺序已更新并同步');
          render();
        } else if (draggedNode.node_type === 'doc' && targetNode.node_type === 'folder') {
          draggedNode.parent_id = targetNode.id;
          const siblings = getChildren(targetNode.id, false).filter((d) => d.id !== draggedNode.id);
          siblings.push(draggedNode);
          reindexList(siblings);
          saveStorage(STORAGE_DOCS_KEY, state.docs);
          showToast(`已移入「${targetNode.title}」目录`);
          render();
        } else if (draggedNode.node_type === 'doc' && targetNode.node_type === 'doc') {
          draggedNode.parent_id = targetNode.parent_id;
          const siblings = getChildren(targetNode.parent_id, false).filter((d) => d.id !== draggedNode.id);
          const tIdx = siblings.findIndex((d) => d.id === targetNode.id);
          siblings.splice(isTopHalf ? tIdx : tIdx + 1, 0, draggedNode);
          reindexList(siblings);
          saveStorage(STORAGE_DOCS_KEY, state.docs);
          showToast('文档顺序已更新并同步');
          render();
        }
        clearDragStyles();
      };
    });

    // WYSIWYG Editor & Toolbar (insert / format at exact cursor position)
    const wysiwygEl = document.getElementById('wysiwyg-editor');
    let savedRange = null;

    const saveSelection = () => {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && wysiwygEl && wysiwygEl.contains(sel.anchorNode)) {
        savedRange = sel.getRangeAt(0).cloneRange();
      }
    };

    const restoreSelection = () => {
      if (!wysiwygEl) return;
      wysiwygEl.focus();
      if (savedRange) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(savedRange);
      }
    };

    if (wysiwygEl) {
      wysiwygEl.onkeyup = saveSelection;
      wysiwygEl.onmouseup = saveSelection;
      wysiwygEl.oninput = saveSelection;
    }

    const insertHtmlAtCursor = (htmlStr, isBlock = false) => {
      if (!wysiwygEl) return;
      restoreSelection();
      const sel = window.getSelection();
      const temp = document.createElement('div');
      temp.innerHTML = htmlStr;
      const frag = document.createDocumentFragment();
      let lastNode = null;
      while (temp.firstChild) {
        lastNode = frag.appendChild(temp.firstChild);
      }
      if (sel && sel.rangeCount > 0 && wysiwygEl.contains(sel.anchorNode)) {
        const range = sel.getRangeAt(0);
        if (isBlock) {
          let block = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
          while (block && block.parentElement !== wysiwygEl) {
            block = block.parentElement;
          }
          if (block && block.parentElement === wysiwygEl && /^H[1-6]$/.test(block.tagName)) {
            block.after(frag);
            if (lastNode) {
              const nextRange = document.createRange();
              nextRange.setStartAfter(lastNode);
              nextRange.collapse(true);
              sel.removeAllRanges();
              sel.addRange(nextRange);
            }
            saveSelection();
            return;
          }
        }
        range.deleteContents();
        range.insertNode(frag);
        if (lastNode) {
          range.setStartAfter(lastNode);
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
        }
      } else {
        wysiwygEl.appendChild(frag);
      }
      saveSelection();
    };

    document.querySelectorAll('[data-wysiwyg-cmd]').forEach((btn) => {
      btn.onmousedown = (e) => e.preventDefault();
      btn.onclick = () => {
        if (!wysiwygEl) return;
        const cmd = btn.dataset.wysiwygCmd;
        restoreSelection();
        if (cmd === 'p') {
          document.execCommand('formatBlock', false, 'P');
        } else if (cmd === 'h2') {
          document.execCommand('formatBlock', false, 'H2');
        } else if (cmd === 'h3') {
          document.execCommand('formatBlock', false, 'H3');
        } else if (cmd === 'bold') {
          document.execCommand('bold', false);
        } else if (cmd === 'italic') {
          document.execCommand('italic', false);
        } else if (cmd === 'ul') {
          document.execCommand('insertUnorderedList', false);
        } else if (cmd === 'ol') {
          document.execCommand('insertOrderedList', false);
        } else if (cmd === 'inlineCode') {
          const sel = window.getSelection();
          const text = sel && sel.toString() ? escHtml(sel.toString()) : 'code_param';
          insertHtmlAtCursor(`<code class="inline-code">${text}</code>&nbsp;`);
        } else if (cmd === 'quote') {
          insertHtmlAtCursor(`<blockquote>提示：在此输入注意事项或补充说明...</blockquote><p><br/></p>`, true);
        } else if (cmd === 'table') {
          insertHtmlAtCursor(
            `<table><thead><tr><th>参数名</th><th>类型</th><th>是否必填</th><th>说明</th></tr></thead><tbody><tr><td><code class="inline-code">param_a</code></td><td>string</td><td>是</td><td>参数说明</td></tr><tr><td><code class="inline-code">param_b</code></td><td>integer</td><td>否</td><td>可选参数说明</td></tr></tbody></table><p><br/></p>`,
            true
          );
        } else if (cmd === 'codeBlock') {
          const sample = `from openai import OpenAI\nprint("Hello SenseNova TokenHub")`;
          insertHtmlAtCursor(
            `<div class="code-block-wrap"><div class="code-block-header" contenteditable="false"><span>python</span><button class="copy-code-btn">${ICONS.copy}<span>复制</span></button></div><pre class="code-block-pre" contenteditable="true">${escHtml(sample)}</pre></div><p><br/></p>`,
            true
          );
        }
        saveSelection();
      };
    });

    // Insert image at cursor (local image picker)
    const insertImgBtn = document.getElementById('btn-insert-image');
    const hiddenImgInput = document.getElementById('hidden-image-input');
    if (insertImgBtn && hiddenImgInput) {
      insertImgBtn.onmousedown = (e) => {
        e.preventDefault();
        saveSelection();
      };
      insertImgBtn.onclick = () => hiddenImgInput.click();
      hiddenImgInput.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const alt = escHtml(file.name.replace(/\.[^.]+$/, ''));
          insertHtmlAtCursor(`<p><img src="${reader.result}" alt="${alt}" /></p><p><br/></p>`, true);
          showToast(`已插入图片「${file.name}」`);
        };
        reader.readAsDataURL(file);
        hiddenImgInput.value = '';
      };
    }

    // Paste screenshot directly from clipboard into WYSIWYG canvas
    if (wysiwygEl) {
      wysiwygEl.onpaste = (e) => {
        const items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        for (const item of items) {
          if (item.type && item.type.startsWith('image/')) {
            e.preventDefault();
            const file = item.getAsFile();
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              insertHtmlAtCursor(`<p><img src="${reader.result}" alt="截图" /></p><p><br/></p>`, true);
              showToast('已粘贴并插入图片');
            };
            reader.readAsDataURL(file);
            break;
          }
        }
      };
    }

    const syncAdminDocFields = (targetStatus) => {
      const node = state.docs.find((d) => d.id === state.activeAdminId);
      if (!node || node.node_type !== 'doc') return null;
      const changes = {
        ...node.pending,
        title: document.getElementById('edit-title').value.trim() || '未命名文档',
        doc_mode: docModeSelect.value,
        updated_by: OPERATIONS_EDITOR,
        updated_at: nowStr()
      };
      const parent = document.getElementById('edit-parent').value;
      if (parent && parent !== node.parent_id) changes.parent_id = parent;
      else delete changes.parent_id;
      const ext = document.getElementById('edit-external-url');
      if (ext) changes.external_url = ext.value.trim();
      if (wysiwygEl) {
        const clean = wysiwygEl.cloneNode(true);
        clean.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
        clean.querySelectorAll('[data-copy-code]').forEach(el => el.removeAttribute('data-copy-code'));
        const liveCode = wysiwygEl.querySelectorAll('.code-block-pre');
        clean.querySelectorAll('.code-block-pre').forEach((pre, i) => { pre.textContent = liveCode[i].innerText; });
        changes.content_html = clean.innerHTML;
        changes.content_md = undefined;
      }
      let next;
      if (!targetStatus && node.status === 'published') {
        next = { ...node, pending: changes };
      } else {
        next = { ...node, ...changes, status: targetStatus || 'draft' };
        delete next.pending;
        if (targetStatus === 'published') next.published_at = changes.updated_at;
      }
      const docs = state.docs.map(d => d === node ? next : d);
      if (!saveStorage(STORAGE_DOCS_KEY, docs)) {
        showToast('保存失败，请检查浏览器存储空间。当前编辑内容已保留。');
        return null;
      }
      state.docs = docs;
      return next;
    };

    const saveDraftBtn = document.getElementById('btn-save-draft');
    if (saveDraftBtn) {
      saveDraftBtn.onclick = () => {
        if (!syncAdminDocFields(null)) return;
        showToast('草稿已保存');
        render();
      };
    }

    const publishBtn = document.getElementById('btn-publish-doc');
    if (publishBtn) {
      publishBtn.onclick = () => {
        const node = syncAdminDocFields('published');
        if (node) {
          state.activeDocId = node.id;
          state.expandedFolders.add(node.parent_id);
          showToast('文档已发布', '查看文档 →', () => openDocs(node.id));
          render();
        }
      };
    }

    const offlineBtn = document.getElementById('btn-offline-doc');
    if (offlineBtn) {
      offlineBtn.onclick = () => {
        if (!syncAdminDocFields('draft')) return;
        showToast('文档已下线，已保留为草稿');
        render();
      };
    }

    const saveFolderBtn = document.getElementById('btn-save-folder');
    if (saveFolderBtn) {
      saveFolderBtn.onclick = () => {
        const node = state.docs.find((d) => d.id === state.activeAdminId);
        if (!node) return;
        node.title = (document.getElementById('folder-edit-title')?.value || '').trim() || '未命名目录';
        node.updated_at = nowStr();
        saveStorage(STORAGE_DOCS_KEY, state.docs);
        showToast('目录已更新并同步');
        render();
      };
    }

    // Modal events
    const closeModal = () => {
      state.modal = null;
      render();
    };
    const mClose = document.getElementById('modal-close');
    if (mClose) mClose.onclick = closeModal;
    const mCancel = document.getElementById('modal-cancel');
    if (mCancel) mCancel.onclick = closeModal;
    const mDoneKey = document.getElementById('modal-done-key');
    if (mDoneKey) mDoneKey.onclick = closeModal;

    const confirmKeyBtn = document.getElementById('modal-confirm-key');
    if (confirmKeyBtn) {
      confirmKeyBtn.onclick = () => {
        const name = (document.getElementById('input-new-key-name')?.value || '').trim() || '新创建的企业 Key';
        const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
        const fullKey = `sk-sn-live-${Math.random().toString(36).slice(2, 14)}${suffix}`;
        state.apiKeys.unshift({
          id: 'key-' + Date.now(),
          name,
          masked: `sk-s••••••${suffix}`,
          createdAt: nowStr() + ':00',
          lastUsed: '-'
        });
        saveStorage(STORAGE_KEYS_KEY, state.apiKeys);
        state.modal = { type: 'key-created', fullKey };
        render();
      };
    }

    const copyCreatedKey = document.getElementById('btn-copy-created-key');
    if (copyCreatedKey) {
      copyCreatedKey.onclick = () => copyText(state.modal.fullKey, 'API Key 已复制');
    }

    const confirmDeleteBtn = document.getElementById('modal-confirm-delete');
    if (confirmDeleteBtn) {
      confirmDeleteBtn.onclick = () => {
        const id = state.modal.nodeId;
        state.docs = state.docs.filter((d) => d.id !== id && d.parent_id !== id);
        saveStorage(STORAGE_DOCS_KEY, state.docs);
        state.modal = null;
        const next = state.docs.find((d) => d.node_type === 'doc');
        state.activeAdminId = next ? next.id : null;
        showToast('已删除并实时同步前台');
        render();
      };
    }
  }

  window.addEventListener('hashchange', renderRoute);
  window.addEventListener('storage', (event) => {
    if (event.storageArea !== localStorage) return;
    if (event.key === STORAGE_NOTICE_KEY || event.key === null) {
      state.notice = loadStorage(STORAGE_NOTICE_KEY, DEFAULT_NOTICE);
    }
    if (event.key === STORAGE_UPDATES_KEY || event.key === null) {
      state.updates = loadStorage(STORAGE_UPDATES_KEY, DEFAULT_UPDATES);
      if (state.view === 'admin') refreshUpdateRows();
    }
    if ((event.key === STORAGE_DOCS_KEY || event.key === null) && state.view !== 'admin') {
      state.docs = loadStorage(STORAGE_DOCS_KEY, window.INITIAL_DOC_NODES);
      if (state.view === 'docs') render();
    }
    if (state.view === 'login') updateLoginBanner();
    if (state.view === 'updates' && [STORAGE_UPDATES_KEY, STORAGE_DOCS_KEY, null].includes(event.key)) render();
  });
  try { state.signedIn = sessionStorage.getItem(DEMO_SESSION_KEY) === '1'; } catch {}
  renderRoute();
})();
