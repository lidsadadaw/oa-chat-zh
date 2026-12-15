const button = document.querySelector('#toggle');
const note = document.querySelector('#status');
function show(on) {
    button.setAttribute('aria-checked', String(on));
    note.textContent = on ? '已开启 · 中文' : '已关闭 · English';
    button.disabled = false;
}
function failed() {
    note.textContent = '无法读写设置，请重新打开扩展';
}
chrome.storage.local.get({enabled:true}).then(({enabled}) => show(enabled)).catch(failed);
button.addEventListener('click', async () => {
    button.disabled = true;
    const enabled = button.getAttribute('aria-checked') !== 'true';
    try {
        await chrome.storage.local.set({enabled});
        show(enabled);
    } catch { failed(); }
});
