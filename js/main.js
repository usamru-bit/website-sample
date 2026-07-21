var ribbon = document.getElementById('ribbon');
function updateRibbon(){
  var scrollTop = window.scrollY || document.documentElement.scrollTop;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  if(ribbon){ ribbon.style.height = pct + '%'; }
}
window.addEventListener('scroll', updateRibbon, {passive:true});
window.addEventListener('resize', updateRibbon);
updateRibbon();

var form = document.querySelector('.order-form');
if(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var btn = form.querySelector('button');
    btn.textContent = 'Заявка отправлена';
    btn.disabled = true;
  });
}
