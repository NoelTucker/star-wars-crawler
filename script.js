document.querySelector('#play').addEventListener('click', () => {
	document.body.classList.add('active');
	document.querySelector('audio').play();
	setTimeout(() => {
		location.reload();
	}, 95000);
});
