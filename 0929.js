// 이벤트 리스너
// 태그.addEventListener('<이벤트 이름>',<이벤트 리스트>);

const onClickButton = () => {
    console.log("버튼 클릭");
}

const $button = document.querySelector('button');
$button.addEventListener('click', onClickButton);

$button.onclick

const onInput = (event) => {
    console.log('글자 입력: ', event.target.value);
}

const $input = document.querySelector('input');
$input.addEventListener('input', onInput);
// 제거 : $input.removeEventListener('input',onInput);

const $button = document.createElement('button');

const parent = document.querySelector('.add');
const $button = document.createElement('button');

$button.textContent = "클릭";
parent.appendChild($button)

