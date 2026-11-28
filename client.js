window.__ModuleLoader__.load({
  id: 'dsh-chat-process-colors',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    // ---------------------------------------------------------------------
    // The seven label types. `scope` is the CSS anchor inside the Chat flow:
    // every Chat row wrapper carries `data-chat-flow-kind` (ChatNodeSeat), and
    // every process label is a shared DisclosureRow whose header is marked
    // with `data-disclosure-row`. Only the label word and its leading icon are
    // recoloured; summaries, paths and bodies keep their own tones.
    // ---------------------------------------------------------------------
    const SCOPES = {
      base: ':is([data-chat-flow-kind])',
      think: ':is([data-chat-flow-kind="assistant-step"]) :is([data-variant="think"])',
      context: ':is([data-chat-flow-kind="context"])',
      tool: ':is([data-chat-flow-kind="tool-call"])',
      command: ':is([data-chat-flow-kind="command"], [data-chat-flow-kind="command-input"])',
      process: ':is([data-chat-flow-kind="turn-process"])',
      error: ':is([data-chat-flow-kind="turn-error"], [data-chat-flow-kind="turn-max-tokens"], [data-chat-flow-kind="model-retry"])',
    }

    /**
     * Tool families. The Host already classifies every tool row with
     * `data-variant` (ToolRow: read / write / edit / bash / search / code /
     * others), so a family is one more scope inside `tool-call` — no tool-name
     * collection is involved.
     */
    const FAMILY_SCOPES = {
      read: ':is([data-chat-flow-kind="tool-call"]) :is([data-variant="read"])',
      write: ':is([data-chat-flow-kind="tool-call"]) :is([data-variant="write"], [data-variant="edit"])',
      shell: ':is([data-chat-flow-kind="tool-call"]) :is([data-variant="bash"])',
      search: ':is([data-chat-flow-kind="tool-call"]) :is([data-variant="search"])',
    }

    const TYPE_KEYS = ['think', 'context', 'tool', 'command', 'process', 'error', 'other']
    const FAMILY_KEYS = ['read', 'write', 'shell', 'search']
    const ALL_KEYS = TYPE_KEYS.concat(FAMILY_KEYS)

    /** Default inks: one hue per process family, plus the tool sub-families. */
    const DEFAULTS = {
      think: '#7c5cc4',
      context: '#2f8a6a',
      tool: '#b07a24',
      command: '#4f6a8f',
      process: '#8a7458',
      error: '#c2504a',
      other: '#6b7280',
      read: '#3d7fa6',
      write: '#b5563f',
      shell: '#5a6b7d',
      search: '#2f7f8f',
    }

    /** Quick starting points; each keeps the seven families distinguishable. */
    const PRESETS = {
      candy: {
        think: '#8a5cd6', context: '#2fa37a', tool: '#c98a22', command: '#4b74a8',
        process: '#9c7a5a', error: '#d0554c', other: '#7b7b8c',
      },
      paper: {
        think: '#6f6a86', context: '#5d7a6b', tool: '#8a7454', command: '#5c6b7d',
        process: '#7d6f5f', error: '#9a5f59', other: '#767676',
      },
      contrast: {
        think: '#5b34c8', context: '#0f7a52', tool: '#9a6200', command: '#25507f',
        process: '#7a5c33', error: '#bd2f28', other: '#4d5566',
      },
    }

    const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/
    const ROUTE = 'api/chat-process-colors/palette'
    const CACHE_KEY = 'dsh.chat-process-colors.v1'
    const NS = 'chatColors'

    const DICT_ZH = {
      'section.label': '对话过程配色',
      'page.title': '对话过程配色',
      'page.desc': '只给「对话」里那些过程标签上色：思考、上下文注入、工具调用、命令、回合摘要、失败告警，其余保持中性。轨迹视图不受影响。',
      'type.think': '思考',
      'type.context': '上下文注入',
      'type.tool': '工具调用（默认）',
      'type.command': '命令',
      'type.process': '回合摘要',
      'type.error': '失败 / 告警',
      'type.other': '其它过程',
      'group.process': '过程类型',
      'group.tool': '工具调用细分',
      'type.read': '读取',
      'type.write': '编辑 / 写入',
      'type.shell': '命令（shell）',
      'type.search': '搜索',
      'presets.heading': '预设',
      'preset.candy': '糖果',
      'preset.paper': '纸灰',
      'preset.contrast': '高对比',
      'action.reset': '恢复默认',
      'action.enable': '启用',
      'status.saved': '已保存',
      'status.saving': '保存中…',
      'status.local': '仅本地暂存',
      'hint.labels': '只改文字和图标的颜色，不改底色；浅色主题下自动压暗一点保证可读。',
      'hint.cache': '配色存在插件目录的 palette.json，浏览器里另留一份缓存。',
      'sample.prefix': '示例',
    }
    const DICT_EN = {
      'section.label': 'Chat process colours',
      'page.title': 'Chat process colours',
      'page.desc': 'Colours only the process labels of the Chat view: thinking, injected context, tool calls, commands, turn summary, failures. The Trajectory view is untouched.',
      'type.think': 'Thinking',
      'type.context': 'Context injection',
      'type.tool': 'Tool call (default)',
      'type.command': 'Command',
      'type.process': 'Turn summary',
      'type.error': 'Failure / warning',
      'type.other': 'Other process',
      'group.process': 'Process types',
      'group.tool': 'Tool call families',
      'type.read': 'Read',
      'type.write': 'Edit / write',
      'type.shell': 'Shell command',
      'type.search': 'Search',
      'presets.heading': 'Presets',
      'preset.candy': 'Candy',
      'preset.paper': 'Paper',
      'preset.contrast': 'Contrast',
      'action.reset': 'Reset',
      'action.enable': 'Enabled',
      'status.saved': 'Saved',
      'status.saving': 'Saving…',
      'status.local': 'Local only',
      'hint.labels': 'Text and icon ink only — no background. Ink is mixed with the secondary label tone so it stays readable in both themes.',
      'hint.cache': 'The palette lives in the plugin folder as palette.json, with a browser cache beside it.',
      'sample.prefix': 'Sample',
    }

    /** Resolve one key through the seat translator, then the built-in copy. */
    function makeTranslator(t) {
      return function translate(key) {
        if (typeof t === 'function') {
          try {
            const value = t(key)
            if (typeof value === 'string' && value !== '' && value !== key) return value
          } catch (_translatorFailed) {
            // Fall through to the built-in copy.
          }
        }
        const fallback = DICT_ZH[key]
        return fallback === undefined ? key : fallback
      }
    }

    /** CSS `color-mix()` expression for one ink colour. */
    function inkOf(color) {
      return `color-mix(in srgb, ${color} 72%, var(--dsw-alias-label-secondary))`
    }

    /** The complete stylesheet for one palette; empty while disabled. */
    function buildCss(palette) {
      if (palette.enabled !== true) return '/* chat-process-colors: disabled */\n'
      const parts = []
      const labelRule = (scope, key) => {
        const ink = inkOf(palette.colors[key] || DEFAULTS[key])
        parts.push(
          `${scope} [data-disclosure-row][data-disclosure-row] > :first-child,`
          + `\n${scope} [data-disclosure-row][data-disclosure-row] > :nth-child(2) > :first-child > :first-child`
          + ` { color: ${ink}; }`,
        )
      }
      // Base: every process label takes the neutral ink first…
      labelRule(SCOPES.base, 'other')
      // …then each family overrides it (later rules win at equal specificity).
      labelRule(SCOPES.think, 'think')
      labelRule(SCOPES.context, 'context')
      labelRule(SCOPES.tool, 'tool')
      labelRule(FAMILY_SCOPES.read, 'read')
      labelRule(FAMILY_SCOPES.write, 'write')
      labelRule(FAMILY_SCOPES.shell, 'shell')
      labelRule(FAMILY_SCOPES.search, 'search')
      labelRule(SCOPES.command, 'command')
      labelRule(SCOPES.error, 'error')
      // The Turn summary is not a DisclosureRow: its whole button carries the ink.
      parts.push(
        `${SCOPES.process} button[data-turn-process][data-turn-process]`
        + ` { color: ${inkOf(palette.colors.process || DEFAULTS.process)}; }`,
      )
      // Failure rows fall back to the row text where the label chrome differs.
      parts.push(
        `${SCOPES.error}[data-chat-node-key] { color: ${inkOf(palette.colors.error || DEFAULTS.error)}; }`,
      )
      return `${parts.join('\n')}\n`
    }

    // ---------------------------------------------------------------------
    // Palette store: one module-level source shared by the stylesheet and the
    // settings page.
    // ---------------------------------------------------------------------
    let snapshot = { enabled: true, colors: Object.assign({}, DEFAULTS), status: 'idle', save: 'idle', error: null }
    let saveTimer = null
    let loadPromise = null
    const listeners = new Set()

    function publish(patch) {
      snapshot = Object.assign({}, snapshot, patch)
      for (const listener of Array.from(listeners)) listener()
    }

    function subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    }

    function getSnapshot() {
      return snapshot
    }

    /** Normalize one incoming palette; missing keys keep the previous ink, then the default. */
    function normalize(value, fallback) {
      const source = value !== null && typeof value === 'object' ? value : {}
      const incoming = source.colors !== null && typeof source.colors === 'object' ? source.colors : {}
      const previous = fallback !== null && fallback !== undefined && typeof fallback === 'object' ? fallback : {}
      const colors = {}
      for (const key of ALL_KEYS) {
        const color = incoming[key]
        if (typeof color === 'string' && HEX_RE.test(color)) colors[key] = color
        else if (typeof previous[key] === 'string' && HEX_RE.test(previous[key])) colors[key] = previous[key]
        else colors[key] = DEFAULTS[key]
      }
      return { enabled: source.enabled !== false, colors }
    }

    function readCache() {
      try {
        const raw = window.localStorage.getItem(CACHE_KEY)
        return raw === null ? null : normalize(JSON.parse(raw))
      } catch (_cacheUnavailable) {
        return null
      }
    }

    function writeCache(palette) {
      try {
        window.localStorage.setItem(CACHE_KEY, JSON.stringify({ version: 1, enabled: palette.enabled, colors: palette.colors }))
      } catch (_cacheUnavailable) {
        // Private mode or quota: the in-memory palette still works this run.
      }
    }

    async function requestPalette(method, body) {
      const url = new URL(ROUTE, document.baseURI)
      const init = { method, headers: {}, cache: 'no-store' }
      if (body !== undefined) {
        init.headers['content-type'] = 'application/json'
        init.body = JSON.stringify(body)
      }
      const carrier = globalThis.__DSH_TRANSPORT__ !== undefined && globalThis.__DSH_TRANSPORT__ !== null
        ? globalThis.__DSH_TRANSPORT__.fetch
        : undefined
      const response = typeof carrier === 'function' ? await carrier(url.href, init) : await fetch(url.href, init)
      if (!response.ok) {
        let text = ''
        try { text = await response.text() } catch (_unreadable) { text = '' }
        return { ok: false, error: { code: `http/${response.status}`, message: text.slice(0, 200) } }
      }
      return response.json()
    }

    async function flushPalette() {
      try {
        const response = await requestPalette('POST', { version: 1, enabled: snapshot.enabled, colors: snapshot.colors })
        publish(response !== null && response.ok === true
          ? { save: 'saved', error: null }
          : { save: 'failed', error: response !== null && response.error !== undefined ? response.error.message : null })
      } catch (error) {
        publish({
          save: 'failed',
          error: error !== null && typeof error === 'object' && error.message !== undefined ? String(error.message) : String(error),
        })
      }
    }

    function queueSave() {
      writeCache(snapshot)
      publish({ save: 'pending' })
      if (saveTimer !== null) window.clearTimeout(saveTimer)
      saveTimer = window.setTimeout(() => { saveTimer = null; void flushPalette() }, 300)
    }

    function setColor(key, color) {
      if (!HEX_RE.test(color)) return
      const colors = Object.assign({}, snapshot.colors)
      colors[key] = color.toLowerCase()
      publish({ colors })
      queueSave()
    }

    function setEnabled(enabled) {
      publish({ enabled: enabled === true })
      queueSave()
    }

    function applyPreset(name) {
      const preset = PRESETS[name]
      if (preset === undefined) return
      // Presets carry the seven process hues; tool families keep their defaults.
      publish({ colors: Object.assign({}, DEFAULTS, preset) })
      queueSave()
    }

    function resetColors() {
      publish({ colors: Object.assign({}, DEFAULTS) })
      queueSave()
    }

    /** Load the Host copy once per page; a browser cache covers an offline route. */
    function ensurePalette() {
      if (loadPromise !== null) return loadPromise
      loadPromise = (async () => {
        const cached = readCache()
        if (cached !== null) publish({ enabled: cached.enabled, colors: cached.colors })
        publish({ status: 'loading' })
        try {
          const response = await requestPalette('GET')
          if (response !== null && response.ok === true && response.value !== undefined && response.value !== null) {
            const host = normalize(response.value, snapshot.colors)
            publish({ status: 'ready', enabled: host.enabled, colors: host.colors, error: null })
            writeCache(host)
          } else {
            publish({
              status: 'ready',
              error: response !== null && response.error !== undefined ? response.error.message : null,
            })
          }
        } catch (error) {
          publish({
            status: 'ready',
            error: error !== null && typeof error === 'object' && error.message !== undefined ? String(error.message) : String(error),
          })
        }
        return snapshot
      })()
      return loadPromise
    }

    // ---------------------------------------------------------------------
    // Settings page
    // ---------------------------------------------------------------------
    function Row(props) {
      const { keyName, t, color, onColor } = props
      const [draft, setDraft] = React.useState(color)
      React.useEffect(() => { setDraft(color) }, [color])
      const commit = (value) => {
        if (HEX_RE.test(value)) onColor(value)
      }
      return h('div', { className: 'cpc-row' }, [
        h('span', { key: 'name', className: 'cpc-name' }, t(`type.${keyName}`)),
        h('span', {
          key: 'sample',
          className: 'cpc-sample',
          style: { color: inkOf(color) },
        }, `${t('sample.prefix')} · ${t(`type.${keyName}`)}`),
        h('input', {
          key: 'picker',
          className: 'cpc-picker',
          type: 'color',
          value: color,
          'aria-label': t(`type.${keyName}`),
          onChange: (event) => { commit(event.target.value) },
        }),
        h('input', {
          key: 'hex',
          className: 'cpc-hex',
          type: 'text',
          spellCheck: false,
          value: draft,
          onBlur: () => { commit(draft) },
          onChange: (event) => {
            setDraft(event.target.value)
            const value = event.target.value.trim()
            if (HEX_RE.test(value)) onColor(value)
          },
          onKeyDown: (event) => { if (event.key === 'Enter') commit(draft) },
        }),
      ])
    }

    function SettingsPage(props) {
      const t = makeTranslator(props !== null && props !== undefined ? props.t : undefined)
      const state = React.useSyncExternalStore(subscribe, getSnapshot)
      const status = state.save === 'pending'
        ? t('status.saving')
        : state.save === 'failed'
          ? t('status.local')
          : t('status.saved')
      return h('div', { className: 'cpc-page' }, [
        h('div', { key: 'head', className: 'cpc-head' }, [
          h('div', { key: 't', className: 'cpc-title' }, t('page.title')),
          h('button', {
            key: 'enable',
            type: 'button',
            className: 'cpc-switch',
            role: 'switch',
            'aria-checked': state.enabled ? true : false,
            onClick: () => setEnabled(!state.enabled),
          }, [
            h('span', { key: 'dot', className: state.enabled ? 'cpc-dot is-on' : 'cpc-dot' }),
            h('span', { key: 'l' }, t('action.enable')),
          ]),
        ]),
        h('p', { key: 'desc', className: 'cpc-desc' }, t('page.desc')),
        h('div', { key: 'rows', className: state.enabled ? 'cpc-rows' : 'cpc-rows is-off' }, [
          h('div', { key: 'g1', className: 'cpc-grouphead' }, t('group.process')),
          ...TYPE_KEYS.map(keyName => h(Row, {
            key: keyName,
            keyName,
            t,
            color: state.colors[keyName],
            onColor: (value) => setColor(keyName, value),
          })),
          h('div', { key: 'g2', className: 'cpc-grouphead' }, t('group.tool')),
          ...FAMILY_KEYS.map(keyName => h(Row, {
            key: keyName,
            keyName,
            t,
            color: state.colors[keyName],
            onColor: (value) => setColor(keyName, value),
          })),
        ]),
        h('div', { key: 'presets', className: 'cpc-presets' }, [
          h('span', { key: 'h', className: 'cpc-label' }, t('presets.heading')),
          ...[['candy', 'preset.candy'], ['paper', 'preset.paper'], ['contrast', 'preset.contrast']].map(([name, labelKey]) => h('button', {
            key: name,
            type: 'button',
            className: 'cpc-btn',
            onClick: () => applyPreset(name),
          }, t(labelKey))),
          h('button', {
            key: 'reset',
            type: 'button',
            className: 'cpc-btn',
            onClick: resetColors,
          }, t('action.reset')),
        ]),
        h('div', { key: 'foot', className: 'cpc-foot' }, [
          h('span', { key: 'st', className: state.save === 'failed' ? 'cpc-err' : '' }, status),
          h('span', { key: 'hint' }, t('hint.labels')),
        ]),
      ])
    }

    const CSS = `
.cpc-page{display:flex;flex-direction:column;gap:12px;padding:4px 2px 18px;color:var(--dsw-alias-label-primary)}
.cpc-head{display:flex;align-items:center;gap:10px}
.cpc-title{font-size:14px;font-weight:600}
.cpc-switch{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}
.cpc-switch[aria-checked="true"]{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary)}
.cpc-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}
.cpc-dot.is-on{background:var(--dsw-alias-brand-primary)}
.cpc-desc{margin:0;max-width:60ch;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.6}
.cpc-rows{display:flex;flex-direction:column;gap:2px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;overflow:hidden}
.cpc-rows.is-off{opacity:.5}
.cpc-grouphead{padding:8px 10px 6px;font-size:11px;font-weight:600;letter-spacing:.03em;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-top:1px solid var(--dsw-alias-border-l1)}
.cpc-grouphead:first-child{border-top:0}
.cpc-row{display:grid;grid-template-columns:104px minmax(120px,1fr) 34px 84px;align-items:center;gap:10px;padding:7px 10px;background:var(--dsw-alias-bg-layer-1)}
.cpc-row+.cpc-row{border-top:1px solid var(--dsw-alias-border-l1)}
.cpc-name{font-size:12px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cpc-sample{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cpc-picker{width:26px;height:26px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-2);cursor:pointer}
.cpc-hex{height:26px;padding:0 7px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:12px/1 var(--ds-font-family-code);outline:none}
.cpc-hex:focus{border-color:var(--dsw-alias-brand-primary)}
.cpc-presets{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cpc-label{font-size:11px;color:var(--dsw-alias-label-secondary)}
.cpc-btn{height:26px;padding:0 10px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
.cpc-btn:hover{background:var(--dsw-alias-bg-layer-1)}
.cpc-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;color:var(--dsw-alias-label-secondary);font-size:11px}
.cpc-err{color:var(--dsw-alias-state-error-primary)}
@media (max-width: 720px){.cpc-row{grid-template-columns:84px minmax(80px,1fr) 30px 78px}}
    `

    // ---------------------------------------------------------------------
    // Plugin body
    // ---------------------------------------------------------------------
    return {
      inject: ['slots'],
      apply(ctx) {
        let locale
        try {
          locale = ctx.get('locale')
        } catch (_noLocaleService) {
          locale = undefined
        }
        if (locale !== undefined && locale !== null && typeof locale.register === 'function') {
          ctx.effect(() => locale.register(NS, 'zh', DICT_ZH), 'chat-process-colors: zh copy')
          ctx.effect(() => locale.register(NS, 'en', DICT_EN), 'chat-process-colors: en copy')
        }
        // The nav label follows the active locale without re-registering.
        let sectionLabel = () => DICT_ZH['section.label']
        try {
          if (locale !== undefined && locale !== null && typeof locale.bind === 'function') {
            const bound = locale.bind(NS)
            sectionLabel = () => {
              try {
                const value = bound('section.label')
                return typeof value === 'string' && value !== '' ? value : DICT_ZH['section.label']
              } catch (_missingCopy) {
                return DICT_ZH['section.label']
              }
            }
          }
        } catch (_noBind) {
          // Keep the built-in label.
        }

        // One package-owned stylesheet, rebuilt whenever the palette changes.
        ctx.effect(() => {
          const element = document.createElement('style')
          element.setAttribute('data-plugin', 'chat-process-colors')
          element.textContent = buildCss(snapshot)
          const page = document.createElement('style')
          page.setAttribute('data-plugin', 'chat-process-colors/page')
          page.textContent = CSS
          document.head.appendChild(element)
          document.head.appendChild(page)
          const unsubscribe = subscribe(() => { element.textContent = buildCss(snapshot) })
          return () => {
            unsubscribe()
            element.remove()
            page.remove()
          }
        }, 'chat-process-colors: label ink')

        ctx.effect(() => { void ensurePalette() }, 'chat-process-colors: palette load')

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'chat-process-colors',
          order: 60,
          label: sectionLabel,
          locale: NS,
        }, SettingsPage))
      },
    }
  },
})