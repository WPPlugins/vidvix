(function(){
	document.addEventListener('DOMContentLoaded', function(){
		document.querySelectorAll('#adminmenu a').forEach(function(link){
			if (link.href.indexOf('theappmill.com/vidvix/index.html') !== -1) {
				link.target = '_blank';
				link.rel = 'noopener noreferrer';
			}
		});
	});
})();
