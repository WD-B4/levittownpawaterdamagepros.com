(function(){
var b=document.querySelector('.burger'),n=document.getElementById('navlinks');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
document.querySelectorAll('.has-dd>button.dd').forEach(function(btn){
btn.addEventListener('click',function(e){var li=btn.parentNode;var o=li.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.has-dd.open').forEach(function(li){li.classList.remove('open');});}});
})();
