const greenButton = document.querySelector('.green');
const blueShape = document.querySelector('.blue');

greenButton.addEventListener('click', () => {
    blueShape.classList.toggle('show');
    console.log('blue shape visible:', blueShape.classList.contains('show'));
});
