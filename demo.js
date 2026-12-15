const toggle=createOaLocalizer(document);
function select(zh){
    toggle(zh);
    document.querySelector('#zh').setAttribute('aria-pressed',String(zh));
    document.querySelector('#en').setAttribute('aria-pressed',String(!zh));
}
document.querySelector('#zh').onclick=()=>select(true);
document.querySelector('#en').onclick=()=>select(false);
select(true);
