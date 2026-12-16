(function () {
  const STORAGE_DOCS_KEY = 'sensenova_tokenhub_public_docs_v5';
  const STORAGE_KEYS_KEY = 'sensenova_tokenhub_public_keys_v1';
  const initialTitle = document.title;
  // Both consoles share one static docs entry, independent of console query parameters.
  const docsEntryUrl = new URL('#/docs', window.location.href);
  docsEntryUrl.search = '';
  const docPrefix = docsEntryUrl.hash + '/';
  const isDocsEntry = window.location.hash === docsEntryUrl.hash || window.location.hash.startsWith(docPrefix);
  const publicDocUrl = slug => docsEntryUrl.href + '/' + encodeURIComponent(slug);
  // Local simulation only. No real credentials are stored or sent.
  const demoCode = 'demo-' + window.crypto.getRandomValues(new Uint32Array(1))[0].toString(36);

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
    } catch (e) {}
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

  // ==================== LIGHTWEIGHT MARKDOWN RENDERER ====================
  function renderInline(text) {
    let out = escHtml(text);
    // Images: ![alt](src)
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');
    // Links: [label](href)
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      if (href.startsWith('#doc-')) {
        const docId = href.slice(1);
        return `<a href="javascript:void(0)" data-jump-doc="${docId}">${label}</a>`;
      }
      return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
    });
    // Inline code
    out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    // Bold
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return out;
  }

  function renderMarkdown(md) {
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    const toc = [];
    let i = 0;
    let headingIdx = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Code block ```lang
      if (line.trim().startsWith('```')) {
        const lang = line.trim().slice(3).trim() || 'text';
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing ```
        const rawCode = codeLines.join('\n');
        const encoded = encodeURIComponent(rawCode);
        html.push(`
          <div class="code-block-wrap">
            <div class="code-block-header">
              <span>${escHtml(lang)}</span>
              <button class="copy-code-btn" data-copy-code="${encoded}">${ICONS.copy}<span>复制</span></button>
            </div>
            <pre class="code-block-pre">${escHtml(rawCode)}</pre>
          </div>
        `);
        continue;
      }

      // Headings
      const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const rawTitle = hMatch[2].trim();
        const id = `sec-${++headingIdx}`;
        if (level === 2 || level === 3) {
          toc.push({ id, level, title: rawTitle.replace(/[*`]/g, '') });
        }
        html.push(`<h${level} id="${id}">${renderInline(rawTitle)}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (line.trim().startsWith('>')) {
        const bqLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          bqLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        html.push(`<blockquote>${bqLines.map(renderInline).join('<br/>')}</blockquote>`);
        continue;
      }

      // Table
      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
        const parseRow = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
          rows.push(parseRow(lines[i]));
          i++;
        }
        const ths = headers.map((h) => `<th>${renderInline(h)}</th>`).join('');
        const trs = rows
          .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
          .join('');
        html.push(`<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`);
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
          i++;
        }
        html.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
          i++;
        }
        html.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ol>`);
        continue;
      }

      // Empty line
      if (line.trim() === '') {
        i++;
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !lines[i].trim().startsWith('```') &&
        !/^(#{1,3})\s+/.test(lines[i]) &&
        !lines[i].trim().startsWith('>') &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i])
      ) {
        pLines.push(lines[i]);
        i++;
      }
      html.push(`<p>${pLines.map(renderInline).join('<br/>')}</p>`);
    }

    return { html: html.join('\n'), toc };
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

    temp.querySelectorAll('.code-block-wrap').forEach((wrap) => {
      const pre = wrap.querySelector('.code-block-pre');
      const btn = wrap.querySelector('.copy-code-btn');
      if (pre && btn) {
        btn.setAttribute('data-copy-code', encodeURIComponent(pre.textContent || ''));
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
    if (!node.content_html && node.content_md) {
      return `# ${node.title}\n\n${node.content_md}\n`;
    }
    const temp = document.createElement('div');
    temp.innerHTML = getDocHtml(node);
    const inlineToMd = (el) => {
      let res = '';
      el.childNodes.forEach((child) => {
        if (child.nodeType === 3) {
          res += child.textContent;
        } else if (child.nodeType === 1) {
          const tag = child.tagName;
          if (tag === 'STRONG' || tag === 'B') res += `**${inlineToMd(child)}**`;
          else if (tag === 'EM' || tag === 'I') res += `*${inlineToMd(child)}*`;
          else if (tag === 'CODE') res += `\`${child.textContent}\``;
          else if (tag === 'A') res += `[${inlineToMd(child)}](${child.getAttribute('href') || ''})`;
          else if (tag === 'IMG') res += `![${child.getAttribute('alt') || 'image'}](${child.getAttribute('src') || ''})`;
          else if (tag === 'BR') res += '\n';
          else res += inlineToMd(child);
        }
      });
      return res;
    };
    const blocks = [`# ${node.title}`];
    temp.childNodes.forEach((el) => {
      if (el.nodeType === 3) {
        const t = el.textContent.trim();
        if (t) blocks.push(t);
        return;
      }
      if (el.nodeType !== 1) return;
      const tag = el.tagName;
      if (tag === 'H1') blocks.push(`# ${el.textContent.trim()}`);
      else if (tag === 'H2') blocks.push(`## ${el.textContent.trim()}`);
      else if (tag === 'H3') blocks.push(`### ${el.textContent.trim()}`);
      else if (tag === 'BLOCKQUOTE') blocks.push(`> ${inlineToMd(el).trim().replace(/\n/g, '\n> ')}`);
      else if (tag === 'UL') {
        const items = Array.from(el.querySelectorAll(':scope > li')).map((li) => `- ${inlineToMd(li).trim()}`);
        blocks.push(items.join('\n'));
      } else if (tag === 'OL') {
        const items = Array.from(el.querySelectorAll(':scope > li')).map((li, idx) => `${idx + 1}. ${inlineToMd(li).trim()}`);
        blocks.push(items.join('\n'));
      } else if (tag === 'TABLE') {
        const rows = Array.from(el.querySelectorAll('tr')).map((tr) =>
          Array.from(tr.querySelectorAll('th,td')).map((td) => inlineToMd(td).trim().replace(/\n/g, ' '))
        );
        if (rows.length) {
          const header = `| ${rows[0].join(' | ')} |`;
          const sep = `| ${rows[0].map(() => ':---').join(' | ')} |`;
          const body = rows.slice(1).map((r) => `| ${r.join(' | ')} |`);
          blocks.push([header, sep, ...body].join('\n'));
        }
      } else if (el.classList.contains('code-block-wrap')) {
        const lang = (el.querySelector('.code-block-header span')?.textContent || '').trim();
        const code = el.querySelector('.code-block-pre')?.textContent || '';
        blocks.push(`\`\`\`${lang}\n${code}\n\`\`\``);
      } else {
        const txt = inlineToMd(el).trim();
        if (txt) blocks.push(txt);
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
    view: isDocsEntry ? 'docs' : 'console',
    consoleTab: 'keys', // 'keys' | 'usage' | 'details'
    apiKeys: loadStorage(STORAGE_KEYS_KEY, window.INITIAL_API_KEYS),
    docs: loadStorage(STORAGE_DOCS_KEY, window.INITIAL_DOC_NODES),
    activeDocId: null, // renderDocsView selects the first published internal document.
    activeAdminId: 'doc-deepseek',
    expandedFolders: new Set(['folder-models']),
    searchQuery: '',
    adminAuth: null, // null | { username, name, role, allowed: boolean }
    loginError: '',
    modal: null
  };

  if (window.location.hash.startsWith(docPrefix)) {
    const requestedDoc = getPublishedDocsOrdered().find(d =>
      d.doc_mode !== 'external' && docPrefix + encodeURIComponent(d.slug) === window.location.hash
    );
    if (requestedDoc) {
      state.activeDocId = requestedDoc.id;
      state.expandedFolders.add(requestedDoc.parent_id);
    }
  }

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
  function openDocs(docId) {
    state.view = 'docs';
    state.searchQuery = '';
    const publishedInternal = getPublishedDocsOrdered().filter((d) => d.doc_mode !== 'external');
    if (docId && publishedInternal.some((d) => d.id === docId)) {
      state.activeDocId = docId;
    } else if (!publishedInternal.some((d) => d.id === state.activeDocId)) {
      state.activeDocId = publishedInternal[0] ? publishedInternal[0].id : null;
    }
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openAdmin(nodeId) {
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
    if (isDocsEntry && window.location.hash) {
      history.replaceState(null, '', window.location.href.split('#')[0]);
    }
    state.view = 'console';
    state.consoleTab = tab;
    render();
  }

  // ==================== RENDER: CONSOLE ====================
  function renderConsoleTopbar() {
    return `
      <header class="topbar">
        <div class="topbar-left">
          <div class="brand-wrap" id="brand-home">
            ${LOGO_SVG}
            <div class="brand-text">
              <span class="brand-title">日日新</span>
              <span class="brand-sub">sensenova</span>
            </div>
          </div>
          <span class="context-pill">企业控制台</span>
        </div>
        <div class="topbar-right">
          <a class="nav-doc-btn" id="topbar-open-docs" href="${escHtml(docsEntryUrl.href)}" target="_blank" rel="noopener noreferrer" title="新标签页打开正式 API 文档站">
            ${ICONS.book}
            <span>API 文档</span>
            ${ICONS.ext}
          </a>
          <span class="lang-pill">${ICONS.globe} 中</span>
          <span class="avatar-circle" title="演示账号">D</span>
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
        <div class="page-tab" onclick="alert('演示原型聚焦 API 文档中心闭环，模型调用限制保持原控制台结构')">模型调用限制</div>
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

    // Search results (published docs including external titles)
    let searchDropdown = '';
    const q = (state.searchQuery || '').trim().toLowerCase();
    if (q) {
      const matches = publishedDocs.filter((d) => {
        const text = (d.content_html ? d.content_html.replace(/<[^>]+>/g, ' ') : d.content_md || '').toLowerCase();
        return d.title.toLowerCase().includes(q) || text.includes(q);
      });
      searchDropdown = `
        <div class="search-dropdown">
          ${
            matches.length
              ? matches
                  .map((m) => {
                    if (m.doc_mode === 'external') {
                      return `
                        <div class="search-item" data-open-ext="${escHtml(m.external_url || '')}" data-ext-title="${escHtml(m.title)}">
                          <div class="search-item-title" style="display:flex;align-items:center;justify-content:space-between;">
                            <span>${escHtml(m.title)}</span>
                            <span class="status-badge draft" style="font-size:10px;">外部文档 ↗</span>
                          </div>
                          <div class="search-item-snippet">点击新标签页跳转：${escHtml(m.external_url || '')}</div>
                        </div>
                      `;
                    }
                    const plain = (m.content_html ? m.content_html.replace(/<[^>]+>/g, ' ') : m.content_md || '')
                      .replace(/[#*`>|_-]/g, ' ')
                      .replace(/\s+/g, ' ')
                      .trim();
                    return `
                      <div class="search-item" data-search-pick="${m.id}">
                        <div class="search-item-title">${escHtml(m.title)}</div>
                        <div class="search-item-snippet">${escHtml(plain.slice(0, 110))}...</div>
                      </div>
                    `;
                  })
                  .join('')
              : `<div style="padding:16px;text-align:center;color:#90a1b9;font-size:12.5px;">未找到与“${escHtml(state.searchQuery)}”匹配的已发布文档</div>`
          }
        </div>
      `;
    }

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
          暂无已发布的站内文档，请前往文档管理后台发布文档。
        </div>
      `;
    }

    return `
      <header class="topbar">
        <div class="topbar-left">
          <div class="brand-wrap" id="docs-brand">
            ${LOGO_SVG}
            <div class="brand-text">
              <span class="brand-title">日日新</span>
              <span class="brand-sub">sensenova</span>
            </div>
          </div>
          <span class="context-pill">API 文档</span>
        </div>
        <div class="topbar-center">
          <div class="search-box">
            <span class="search-icon">${ICONS.search}</span>
            <input type="text" class="search-input" id="docs-search-input" placeholder="搜索模型、参数、错误码（如 Deepseek、429）..." value="${escHtml(state.searchQuery)}" />
            ${searchDropdown}
          </div>
        </div>
        <div class="topbar-right">
          <button class="btn-outline" id="btn-to-admin">${ICONS.settings}<span>文档管理后台（演示）</span></button>
          <button class="btn-primary btn-sm" id="btn-back-console" style="height:34px;border-radius:9999px;padding:0 16px;">返回控制台</button>
        </div>
      </header>
      <div class="docs-shell">
        <aside class="docs-sidebar">${foldersHtml}</aside>
        <main class="docs-center">${centerHtml}</main>
        ${tocHtml}
      </div>
    `;
  }

  // ==================== RENDER: ADMIN CMS (/docs-admin) ====================
  function renderAdminAuthGate() {
    const isDenied = state.adminAuth && !state.adminAuth.allowed;
    return `
      <header class="topbar">
        <div class="topbar-left">
          <div class="brand-wrap">
            ${LOGO_SVG}
            <div class="brand-text">
              <span class="brand-title">日日新</span>
              <span class="brand-sub">sensenova</span>
            </div>
          </div>
          <span class="context-pill mint">文档管理后台</span>
        </div>
        <div class="topbar-right">
          <button class="nav-doc-btn" id="btn-admin-to-docs">${ICONS.book}<span>查看前台文档 (/docs)</span>${ICONS.ext}</button>
          <button class="btn-outline" id="btn-admin-to-console">返回控制台</button>
        </div>
      </header>
      <div class="auth-gate-shell">
        <div class="auth-gate-card">
          ${
            isDenied
              ? `
                <div style="width:44px;height:44px;border-radius:12px;background:rgba(231,0,11,0.1);color:#e7000b;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;margin-bottom:14px;">403</div>
                <h2 style="font-size:19px;font-weight:800;color:#0f172b;margin-bottom:6px;">无文档管理后台编辑权限</h2>
                <p style="font-size:13px;color:#62748e;line-height:1.65;margin-bottom:20px;">
                  账号 <strong>${escHtml(state.adminAuth.username)}</strong>（${escHtml(state.adminAuth.name)}）登录验证通过，但<strong>不在文档编辑白名单中</strong>，仅可浏览公开 API 文档站。如需维护权限，请联系管理员加入白名单。
                </p>
                <div style="display:flex;gap:10px;">
                  <button class="btn-primary" id="btn-switch-sso" style="flex:1;height:38px;border-radius:10px;">切换账号重新登录</button>
                  <button class="btn-outline" id="btn-denied-to-docs" style="height:38px;">前往前台文档</button>
                </div>
              `
              : `
                <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;background:var(--primary-soft);color:var(--primary);font-size:11.5px;font-weight:600;margin-bottom:12px;">演示账号登录 · 白名单权限校验</div>
                <h2 style="font-size:20px;font-weight:800;color:#0f172b;margin-bottom:6px;">登录 TokenHub 文档管理后台</h2>
                <p style="font-size:13px;color:#62748e;line-height:1.6;margin-bottom:18px;">
                  仅供原型演示。请用下方按钮填入模拟账号，请勿输入真实账号或密码。编辑内容仅保存在当前浏览器。
                </p>
                <div class="field-group" style="margin-bottom:12px;">
                  <label>登录账号</label>
                  <input class="field-input" id="login-username" placeholder="请输入账号，如 demo_editor" autocomplete="off" />
                </div>
                <div class="field-group" style="margin-bottom:14px;">
                  <label>密码</label>
                  <input class="field-input" id="login-password" type="password" autocomplete="off" placeholder="使用下方按钮填入演示密码" />
                </div>
                ${
                  state.loginError
                    ? `<div style="font-size:12.5px;color:#e7000b;background:rgba(231,0,11,0.06);border:1px solid rgba(231,0,11,0.2);padding:8px 12px;border-radius:8px;margin-bottom:12px;">${escHtml(state.loginError)}</div>`
                    : ''
                }
                <button class="btn-primary" id="btn-login-submit" style="width:100%;height:38px;border-radius:10px;margin-bottom:16px;">登录管理后台</button>
                <div style="border-top:1px solid #f1f5f9;padding-top:14px;">
                  <div style="font-size:11.5px;color:#90a1b9;margin-bottom:8px;">演示账号快捷填入：</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button class="btn-outline btn-sm" id="btn-fill-whitelist" type="button">填入白名单账号（示例编辑员）</button>
                    <button class="btn-outline btn-sm" id="btn-fill-normal" type="button">填入非白名单账号（测试 403）</button>
                  </div>
                </div>
              `
          }
        </div>
      </div>
    `;
  }

  function renderAdminView() {
    if (!state.adminAuth || !state.adminAuth.allowed) {
      return renderAdminAuthGate();
    }
    const activeNode = state.docs.find((d) => d.id === state.activeAdminId) || state.docs.find((d) => d.node_type === 'doc') || null;
    if (activeNode) state.activeAdminId = activeNode.id;

    const folders = getFolders();
    const treeHtml = folders
      .map((f) => {
        const children = getChildren(f.id, false);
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
            <div style="padding-left:16px;">
              ${children
                .map(
                  (d) => `
                  <div class="admin-node-row ${activeNode && activeNode.id === d.id ? 'active' : ''}" draggable="true" data-drag-id="${d.id}" data-drag-type="doc" data-parent-id="${f.id}" data-admin-select="${d.id}">
                    <div class="admin-node-left">
                      <span class="drag-handle" title="长按拖动排序或跨目录移动">⋮⋮</span>
                      <span style="color:${d.doc_mode === 'external' ? '#6948e2' : '#90a1b9'};">${d.doc_mode === 'external' ? ICONS.ext : ICONS.file}</span>
                      <span class="admin-node-name">${escHtml(d.title)}</span>
                    </div>
                    <div class="admin-node-actions">
                      ${d.doc_mode === 'external' ? `<span class="status-badge" style="background:rgba(105,72,226,0.1);color:#6948e2;">外链</span>` : ''}
                      <span class="status-badge ${d.status}">${d.status === 'published' ? '已发布' : '草稿'}</span>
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
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="status-badge ${activeNode.status}" style="font-size:12px;padding:3px 10px;">
                ${activeNode.status === 'published' ? '已发布（前台可见）' : '草稿（仅后台可见）'}
              </span>
              <span style="font-size:12px;color:#62748e;">
                最后编辑：${escHtml(activeNode.updated_by)} · ${escHtml(activeNode.updated_at)}
              </span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button class="btn-outline btn-sm" id="btn-save-draft" style="height:34px;padding:0 14px;">保存草稿</button>
              ${
                activeNode.status === 'published'
                  ? `<button class="btn-danger-outline" id="btn-offline-doc">下线（隐藏）</button>`
                  : ''
              }
              <button class="btn-primary" id="btn-publish-doc" style="height:34px;border-radius:10px;padding:0 16px;">
                ${activeNode.status === 'published' ? '更新并发布（实时生效）' : '发布（实时生效）'}
              </button>
            </div>
          </div>
          <div class="admin-meta-fields" style="grid-template-columns:1fr 1fr 1.6fr;">
            <div class="field-group">
              <label>文档类型</label>
              <select class="field-input" id="edit-doc-mode">
                <option value="internal" ${!isExternal ? 'selected' : ''}>站内文档（自主编辑维护）</option>
                <option value="external" ${isExternal ? 'selected' : ''}>外链跳转（外部团队维护）</option>
              </select>
            </div>
            <div class="field-group">
              <label>所属目录</label>
              <select class="field-input" id="edit-parent">${folderOptions}</select>
            </div>
            <div class="field-group">
              <label>${isExternal ? '外部跳转地址（客户点击将直接跳转）' : '对外访问链接（系统自动生成，无需手动填写）'}</label>
              ${
                isExternal
                  ? `<div style="display:flex;gap:6px;">
                      <input class="field-input" id="edit-external-url" value="${escHtml(activeNode.external_url || '')}" placeholder="粘贴外部文档链接..." style="font-family:var(--font-mono);font-size:12px;" />
                      <button class="btn-outline btn-sm" id="btn-test-ext-url" style="height:34px;flex-shrink:0;">测试跳转</button>
                    </div>`
                  : `<div style="display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;">
                      <span style="font-family:var(--font-mono);font-size:12px;color:#62748e;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${escHtml(publicDocUrl(activeNode.slug))}</span>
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
                  <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;background:rgba(105,72,226,0.08);color:#6948e2;font-size:12px;font-weight:600;margin-bottom:14px;">外链跳转模式 · 无需维护正文</div>
                  <div class="field-group" style="margin-bottom:16px;">
                    <label>目录展示标题（模型名称）</label>
                    <input class="field-input" id="edit-title" value="${escHtml(activeNode.title)}" style="height:40px;font-size:15px;font-weight:700;" />
                  </div>
                  <p style="font-size:13px;color:#62748e;line-height:1.7;">
                    当前文档设置为<strong>「外链跳转」</strong>（适用于 MiniMax 等由第三方维护的文档）。在前台 <code>/docs</code> 左侧目录中将展示标题及外链图标 <code>↗</code>，客户点击后会直接新标签页打开上方配置的外部文档地址。
                  </p>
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
                <span style="font-size:11.5px;color:#90a1b9;">所见即所得 · 支持导入 .md 与粘贴截图</span>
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
            <p style="font-size:12px;color:#90a1b9;margin-bottom:16px;">提示：可直接在左侧目录树长按拖动调整目录顺序。</p>
            <div style="display:flex;gap:10px;">
              <button class="btn-primary" id="btn-save-folder" style="height:34px;border-radius:10px;">保存目录修改</button>
              <button class="btn-outline" id="btn-add-doc-here">+ 在此目录下新建文档</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <header class="topbar">
        <div class="topbar-left">
          <div class="brand-wrap" id="admin-brand">
            ${LOGO_SVG}
            <div class="brand-text">
              <span class="brand-title">日日新</span>
              <span class="brand-sub">sensenova</span>
            </div>
          </div>
          <span class="context-pill mint">文档管理后台</span>
          <span class="sso-pill"><span class="sso-dot"></span>${escHtml(state.adminAuth.name)} · 白名单已认证</span>
        </div>
        <div class="topbar-right">
          <button class="btn-outline btn-sm" id="btn-admin-logout" style="height:32px;">退出登录</button>
          <button class="btn-outline btn-sm" id="btn-reset-demo" style="height:32px;">重置演示数据</button>
          <button class="nav-doc-btn" id="btn-admin-to-docs">${ICONS.book}<span>查看前台文档 (/docs)</span>${ICONS.ext}</button>
          <button class="btn-outline" id="btn-admin-to-console">返回控制台</button>
        </div>
      </header>
      <div class="admin-shell">
        <aside class="admin-sidebar">
          <div class="admin-sidebar-top">
            <button class="btn-outline btn-sm" id="btn-new-folder" style="flex:1;">${ICONS.plus}<span>新建目录</span></button>
            <button class="btn-primary btn-sm" id="btn-new-doc" style="flex:1;box-shadow:none;">${ICONS.plus}<span>新建文档</span></button>
          </div>
          <div style="padding:6px 14px;font-size:11px;color:#90a1b9;border-bottom:1px solid #f1f5f9;">长按拖动 ⋮⋮ 可调整目录或文档顺序</div>
          <div class="admin-tree-scroll">${treeHtml}</div>
        </aside>
        <section class="admin-editor-area">${editorHtml}</section>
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
                <input class="field-input" id="input-new-key-name" placeholder="例如：示例应用测试" autofocus />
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
              <p style="font-size:13px;color:#45556c;">此处仅生成演示密钥，不能调用真实服务。关闭弹窗后将无法再次查看完整明文：</p>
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
    document.title = state.view === 'docs' ? 'API 文档 · 日日新 SenseNova' : initialTitle;
    let body = '';
    if (state.view === 'console') body = renderConsoleView();
    else if (state.view === 'docs') body = renderDocsView();
    else body = renderAdminView();

    root.innerHTML = body + renderModal();
    bindEvents();
  }

  function bindEvents() {
    // Copy code buttons everywhere
    document.querySelectorAll('[data-copy-code]').forEach((btn) => {
      btn.onclick = () => copyText(decodeURIComponent(btn.dataset.copyCode), '代码已复制到剪贴板');
    });

    // Jump doc links inside Markdown
    document.querySelectorAll('[data-jump-doc]').forEach((a) => {
      a.onclick = () => openDocs(a.dataset.jumpDoc);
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
    const backConsoleBtn = document.getElementById('btn-back-console');
    if (backConsoleBtn) backConsoleBtn.onclick = () => openConsole('keys');
    const toAdminBtn = document.getElementById('btn-to-admin');
    if (toAdminBtn) toAdminBtn.onclick = () => openAdmin(state.activeDocId);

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

    // External link docs in /docs sidebar or search dropdown
    document.querySelectorAll('[data-open-ext]').forEach((el) => {
      el.onclick = () => {
        const url = el.dataset.openExt;
        const title = el.dataset.extTitle || '外部文档';
        if (url) {
          window.open(url, '_blank', 'noopener');
          showToast(`已在新标签页打开外部文档「${title}」`);
        } else {
          showToast('该外链文档尚未配置跳转地址');
        }
      };
    });

    // Top search in /docs
    const searchInput = document.getElementById('docs-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const fresh = document.getElementById('docs-search-input');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      };
    }

    document.querySelectorAll('[data-search-pick]').forEach((el) => {
      el.onclick = () => openDocs(el.dataset.searchPick);
    });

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

    // Admin Password + Whitelist Auth Gate events
    const DEMO_ACCOUNTS = {
      demo_editor: { username: 'demo_editor', password: demoCode, name: '示例编辑员', role: '编辑员', allowed: true },
      demo_viewer: { username: 'demo_viewer', password: demoCode, name: '示例访客', role: '访客', allowed: false }
    };

    const fillWhitelistBtn = document.getElementById('btn-fill-whitelist');
    if (fillWhitelistBtn) {
      fillWhitelistBtn.onclick = () => {
        const u = document.getElementById('login-username');
        const p = document.getElementById('login-password');
        if (u) u.value = 'demo_editor';
        if (p) p.value = demoCode;
      };
    }

    const fillNormalBtn = document.getElementById('btn-fill-normal');
    if (fillNormalBtn) {
      fillNormalBtn.onclick = () => {
        const u = document.getElementById('login-username');
        const p = document.getElementById('login-password');
        if (u) u.value = 'demo_viewer';
        if (p) p.value = demoCode;
      };
    }

    const submitLogin = () => {
      const u = (document.getElementById('login-username')?.value || '').trim().toLowerCase();
      const p = (document.getElementById('login-password')?.value || '').trim();
      if (!u || !p) {
        state.loginError = '请输入登录账号和密码';
        render();
        return;
      }
      const acct = DEMO_ACCOUNTS[u];
      if (!acct || acct.password !== p) {
        state.loginError = '账号或密码错误（可使用下方快捷按钮填入演示账号）';
        render();
        return;
      }
      state.loginError = '';
      state.adminAuth = { username: acct.username, name: acct.name, role: acct.role, allowed: acct.allowed };
      if (acct.allowed) showToast(`欢迎回来，${acct.name}！已通过白名单校验`);
      render();
    };

    const loginSubmitBtn = document.getElementById('btn-login-submit');
    if (loginSubmitBtn) loginSubmitBtn.onclick = submitLogin;
    const loginPwdInput = document.getElementById('login-password');
    if (loginPwdInput) {
      loginPwdInput.onkeydown = (e) => {
        if (e.key === 'Enter') submitLogin();
      };
    }

    const switchSsoBtn = document.getElementById('btn-switch-sso');
    if (switchSsoBtn) {
      switchSsoBtn.onclick = () => {
        state.adminAuth = null;
        state.loginError = '';
        render();
      };
    }
    const deniedToDocs = document.getElementById('btn-denied-to-docs');
    if (deniedToDocs) deniedToDocs.onclick = () => openDocs();
    const adminLogoutBtn = document.getElementById('btn-admin-logout');
    if (adminLogoutBtn) {
      adminLogoutBtn.onclick = () => {
        state.adminAuth = null;
        state.loginError = '';
        showToast('已退出文档管理后台');
        render();
      };
    }

    const copyDocUrlBtn = document.getElementById('btn-copy-doc-url');
    if (copyDocUrlBtn) {
      copyDocUrlBtn.onclick = () => {
        const node = state.docs.find((d) => d.id === state.activeAdminId);
        if (node) copyText(publicDocUrl(node.slug), '演示文档链接已复制');
      };
    }

    const docModeSelect = document.getElementById('edit-doc-mode');
    if (docModeSelect) {
      docModeSelect.onchange = () => {
        const node = state.docs.find((d) => d.id === state.activeAdminId);
        if (!node) return;
        node.title = (document.getElementById('edit-title')?.value || '').trim() || node.title;
        node.doc_mode = docModeSelect.value;
        saveStorage(STORAGE_DOCS_KEY, state.docs);
        render();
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

    // Import .md file directly into WYSIWYG editor
    const importMdBtn = document.getElementById('btn-import-md');
    const hiddenMdInput = document.getElementById('hidden-md-input');
    if (importMdBtn && hiddenMdInput) {
      importMdBtn.onclick = () => hiddenMdInput.click();
      hiddenMdInput.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          let rawMd = String(reader.result || '').replace(/\r\n/g, '\n');
          const node = state.docs.find((d) => d.id === state.activeAdminId);
          if (!node) return;
          const h1Match = rawMd.match(/^#\s+(.+)\n?/);
          if (h1Match) {
            node.title = h1Match[1].trim();
            rawMd = rawMd.replace(/^#\s+.+\n?/, '').trim();
          } else {
            node.title = file.name.replace(/\.(md|markdown|txt)$/i, '');
          }
          node.content_md = rawMd;
          node.content_html = renderMarkdown(rawMd).html;
          node.updated_by = (state.adminAuth && state.adminAuth.name) || '示例编辑员';
          node.updated_at = nowStr();
          saveStorage(STORAGE_DOCS_KEY, state.docs);
          showToast(`已成功导入「${file.name}」，检查后点击「发布」即可同步前台`);
          render();
        };
        reader.readAsText(file, 'utf-8');
        hiddenMdInput.value = '';
      };
    }

    // Admin events
    const adminToDocs = document.getElementById('btn-admin-to-docs');
    if (adminToDocs) adminToDocs.onclick = () => openDocs(state.activeAdminId);
    const adminToConsole = document.getElementById('btn-admin-to-console');
    if (adminToConsole) adminToConsole.onclick = () => openConsole('keys');

    const resetBtn = document.getElementById('btn-reset-demo');
    if (resetBtn) {
      resetBtn.onclick = () => {
        state.docs = JSON.parse(JSON.stringify(window.INITIAL_DOC_NODES));
        state.apiKeys = JSON.parse(JSON.stringify(window.INITIAL_API_KEYS));
        saveStorage(STORAGE_DOCS_KEY, state.docs);
        saveStorage(STORAGE_KEYS_KEY, state.apiKeys);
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
        slug: 'new-doc-' + String(Date.now()).slice(-4),
        sort_order: 50,
        status: 'draft',
        updated_by: (state.adminAuth && state.adminAuth.name) || '示例编辑员',
        updated_at: nowStr(),
        published_at: null,
        content_md: `## 一、接口说明\n\n在此输入接口描述与调用示例...\n\n\`\`\`bash\ncurl https://api.example.invalid/v1/chat/completions \\\n  -H "Authorization: Bearer {demo_api_key}"\n\`\`\``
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
          updated_by: (state.adminAuth && state.adminAuth.name) || '示例编辑员',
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

    // Live Markdown preview in Admin
    const mdTextarea = document.getElementById('edit-md-textarea');
    const titleInput = document.getElementById('edit-title');
    if (mdTextarea) {
      mdTextarea.oninput = () => {
        const previewBody = document.getElementById('preview-md-body');
        if (previewBody) {
          previewBody.innerHTML = renderMarkdown(mdTextarea.value).html;
        }
      };
    }
    if (titleInput) {
      titleInput.oninput = () => {
        const previewTitle = document.getElementById('preview-title');
        if (previewTitle) previewTitle.textContent = titleInput.value;
      };
    }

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
            `<div class="code-block-wrap"><div class="code-block-header" contenteditable="false"><span>python</span><button class="copy-code-btn" data-copy-code="${encodeURIComponent(sample)}">${ICONS.copy}<span>复制</span></button></div><pre class="code-block-pre" contenteditable="true">${escHtml(sample)}</pre></div><p><br/></p>`,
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
      node.title = (document.getElementById('edit-title')?.value || '').trim() || '未命名文档';
      node.parent_id = document.getElementById('edit-parent')?.value || node.parent_id;
      node.doc_mode = document.getElementById('edit-doc-mode')?.value || node.doc_mode || 'internal';
      if (node.doc_mode === 'external') {
        node.external_url = (document.getElementById('edit-external-url')?.value || '').trim();
      } else if (wysiwygEl) {
        node.content_html = wysiwygEl.innerHTML;
      }
      node.updated_by = (state.adminAuth && state.adminAuth.name) || '示例编辑员';
      node.updated_at = nowStr();
      if (targetStatus) {
        node.status = targetStatus;
        if (targetStatus === 'published') node.published_at = nowStr();
      }
      saveStorage(STORAGE_DOCS_KEY, state.docs);
      return node;
    };

    const saveDraftBtn = document.getElementById('btn-save-draft');
    if (saveDraftBtn) {
      saveDraftBtn.onclick = () => {
        syncAdminDocFields(null);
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
          showToast('发布成功！前台 /docs 已秒级生效', '立即前往前台查看 →', () => openDocs(node.id));
          render();
        }
      };
    }

    const offlineBtn = document.getElementById('btn-offline-doc');
    if (offlineBtn) {
      offlineBtn.onclick = () => {
        syncAdminDocFields('draft');
        showToast('文档已下线回草稿，前台 /docs 已立即隐藏', '前往前台验证 →', () => openDocs());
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
        const name = (document.getElementById('input-new-key-name')?.value || '').trim() || '新建演示 Key';
        const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
        const fullKey = `demo-key-${Math.random().toString(36).slice(2, 14)}${suffix}`;
        state.apiKeys.unshift({
          id: 'key-' + Date.now(),
          name,
          masked: `demo-••••••${suffix}`,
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

  render();
})();
