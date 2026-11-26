document.addEventListener('securitypolicyviolation',function(e){if(/google/.test(e.blockedURI||'')){window.__nomap=1;var b=document.getElementById('mapBox');if(b)b.classList.add('nomap')}});
window.addEventListener('DOMContentLoaded',function(){if(window.__nomap)document.getElementById('mapBox').classList.add('nomap')});
