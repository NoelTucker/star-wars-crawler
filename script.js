const play = document.querySelector('#play');
const audio = document.querySelector('audio');

play.addEventListener('click', () => {
	play.hidden = true;
	document.body.classList.add('active');
	audio.play();
	setTimeout(() => {
		location.reload();
	}, 95000);
});
