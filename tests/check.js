(async () => {
    const get = id => document.getElementById(id);
    let fails = 0;
    function expect(condition, message) {
        const item = document.createElement('li');
        if (!condition) fails++;
        item.textContent = (condition ? '通过 · ' : '失败 · ') + message;
        get('results').append(item);
    }
    const setChinese = createOaLocalizer(document);
    setChinese(true);
    expect(get('new-chat-btn').textContent === '新建对话', '新建对话按钮');
    expect(get('message-input').getAttribute('placeholder') === '想问点什么？', '输入框提示');
    expect(get('message-input').value === 'New Chat', '输入值保持不变');
    expect(get('messages-container').textContent === 'Settings', '对话保持不变');
    expect(get('sessions-list').textContent === 'New Chat', '历史标题保持不变');
    const extra = document.createElement('button');
    extra.textContent = 'Privacy';
    extra.title = 'Settings';
    get('settings-menu').append(extra);
    await new Promise(resolve => setTimeout(resolve, 25));
    expect(extra.textContent === '隐私' && extra.title === '设置', '动态添加的按钮和悬停提示');
    setChinese(false);
    expect(extra.textContent === 'Privacy' && extra.title === 'Settings', '关闭后恢复英文');
    get('summary').textContent = fails ? fails + ' 项未通过' : '全部通过';
})();
