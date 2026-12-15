// Only localize known controls. Avoid chat titles, messages, user input, model lists and payment dialogs.
function createOaLocalizer(doc, login = false) {
    const controls = [
        'show-right-panel-btn','show-sidebar-btn','delete-history-btn','new-chat-btn','search-rooms',
        'sidebar-filter-btn','sidebar-filter-menu','sessions-skeleton','account-bootstrap-status',
        'account-settings-menu','account-security-menu-item','account-logout-menu-item','wide-mode-btn','share-btn',
        'drop-zone-overlay','message-input','scrubber-shortcut-hint','scrubber-preview-hint',
        'model-picker-btn','council-secondary-model-btn','composer-more-control','composer-file-action',
        'file-upload-btn','settings-btn','settings-menu','search-toggle','memory-context-toggle',
        'chat-mode-toggle','send-btn','model-picker-modal','auth-arrival-title'
    ];
    const selector = login ? 'main, header, nav, footer' : controls.map(id => '#' + id).join(',');
    const excluded = 'script, style, svg, code, pre, template, noscript, [contenteditable], [translate="no"], ' +
        '#sessions-list, #messages-container, #file-previews-container, #scrubber-preview-diff, ' +
        '#models-list, #account-identity-label, [data-message-id], [role="log"], [role="textbox"]' +
        (login ? ', [role="dialog"], dialog, #app, #chat-area, #chat-composer' : '');
    const attrs = ['placeholder','aria-label','title','data-tooltip','data-info-tooltip'];
    const saved = new Map();
    let active = false;
    function change(node, attr) {
        const value = attr ? node.getAttribute(attr) : node.data;
        if (!value || value.length > 600) return;
        const key = value.trim().replace(/\s+/g, ' ');
        const zh = oaLabels.get(key);
        if (!zh) return;
        const output = value.replace(value.trim(), zh);
        if (!saved.has(node)) saved.set(node, new Map());
        saved.get(node).set(attr, { value, output });
        if (attr) node.setAttribute(attr, output);
        else node.data = output;
    }
    function visit(element) {
        if (element.matches(excluded)) return;
        for (const attr of attrs) if (element.hasAttribute(attr)) change(element, attr);
        if (element.matches('input, textarea, select:not(#sidebar-filter-range), option:not(#sidebar-filter-range > option[value])')) return;
        for (const child of element.childNodes) {
            if (child.nodeType === 1) visit(child);
            else if (child.nodeType === 3) change(child, '');
        }
    }
    function scan(root) {
        if (root.nodeType !== 1 || root.closest(excluded)) return;
        if (root.closest(selector)) visit(root);
        else for (const el of root.querySelectorAll(selector)) {
            if (!el.closest(excluded)) visit(el);
        }
    }
    const observer = new MutationObserver(records => {
        if (!active) return;
        const roots = new Set();
        let removed = false;
        for (const rec of records) {
            const el = rec.target.nodeType === 1 ? rec.target : rec.target.parentElement;
            if (!el || !el.isConnected || el.closest(excluded)) continue;
            if (rec.type === 'childList') {
                if (rec.removedNodes.length) removed = true;
                for (const child of rec.addedNodes) {
                    if (child.nodeType === 1) roots.add(child);
                    else if (child.nodeType === 3 && el.closest(selector)) roots.add(el);
                }
            } else if (el.closest(selector)) roots.add(el);
        }
        if (removed) for (const n of saved.keys()) if (!n.isConnected) saved.delete(n);
        for (const root of roots) if (root.isConnected) scan(root);
    });
    return function enable(on) {
        if (active === on) return;
        active = on;
        if (on) {
            scan(doc.body);
            observer.observe(doc.body, {subtree:true, childList:true, characterData:true,
                attributes:true, attributeFilter:attrs});
        } else {
            observer.disconnect();
            for (const [node, changes] of saved) {
                for (const [attr, {value, output}] of changes) {
                    if (attr && node.getAttribute(attr) === output) node.setAttribute(attr, value);
                    if (!attr && node.data === output) node.data = value;
                }
            }
            saved.clear();
        }
    };
}
