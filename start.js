(() => {
    const toggle = createOaLocalizer(document, /^\/login\/?$/.test(location.pathname));
    let updated = false;
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' || !changes.enabled) return;
        updated = true;
        toggle(changes.enabled.newValue !== false);
    });
    chrome.storage.local.get({enabled: true}).then(({enabled}) => {
        if (!updated) toggle(enabled);
    });
})();
