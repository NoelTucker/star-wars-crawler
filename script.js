const play = document.querySelector('#play');
const audio = document.querySelector('audio');

play.addEventListener('click', () => {
	play.setAttribute('hidden', '');
	document.body.classList.add('active');
	audio.play();
	setTimeout(() => {
		location.reload();
	}, 95000);
});
