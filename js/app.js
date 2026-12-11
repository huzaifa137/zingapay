/* ZingaPay js/app.js: start-up: close handler for sheets, first render, service worker. Loaded in order from index.html (classic scripts share one scope). */
$('#sheet').onclick=e=>{if(e.target.id==='sheet')close()};render();swSetup();
