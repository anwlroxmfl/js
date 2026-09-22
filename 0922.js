// 카페 배달

// 1. 배경색 변경
// -배경색 변경 버튼을 눌렀을 때 prompt로 입력을 받고
// -색상(영어)이나 rgb값을 입력 받았을 때 배경색을 변경
// -배경색을 변경하면서 변경되는 색상을 alert로

// 2. 메뉴를 선택하고(체크박스) 메뉴의 총 합을 출력
// -실시간 되면 하기 안되면 계산하기 버튼을 눌렀을 때 prompt로 알려주소
//  계산할 것인지

// 3. 리뷰 등록
// - 입력받는 부분을 통해서 글씨를 입력할 수 있게 만들기
// - 입력 받는 부분의 글자수를 카운트해서 보여주기
// - 다른사람의 리뷰(예시로 만들어 놓기)에 좋아요 기능
//  좋아요 버튼을 누르면 숫자 올라가기, 빈 하트에서 빨간 하트로 변경



// 1
const button = document.querySelector(".bg");

button.onclick = () => {
    const cc = prompt("값을 입력해주세요");
    document.body.style.backgroundColor = cc;
    alert(`선택하신 값은 ${cc}입니다`);

}

// 2
const menu = document.querySelectorAll("[name = menu]");
let price = 0;
menu.forEach((checkbox) => {
    checkbox.onchange = (event) => {
        const selectedBox = event.target
        if (selectedBox.checked) {
            if (selectedBox.value === "치킨") {
                alert("치킨을 선택하셨습니다 +20000")
                price += 20000

            }
            else if (selectedBox.value === "피자") {
                alert("피자를 선택하셨습니다 +30000")
                price += 30000

            }
            else if (selectedBox.value === "떡볶이") {
                alert("떡볶이를 선택하셨습니다 +10000")
                price += 10000

            }
        }
        else {
            if (selectedBox.value === "치킨") {
                alert("치킨을 해제하셨습니다 -20000")
                price -= 20000

            }
            else if (selectedBox.value === "피자") {
                alert("피자를 해제하셨습니다 -30000")
                price -= 30000

            }
            else if (selectedBox.value === "떡볶이") {
                alert("떡볶이를 해제하셨습니다 -10000")
                price -= 10000

            }
        }
    }
})

const button2 = document.querySelector(".bu");

button2.onclick = () => {
    alert(`선택하신 금액은 총 ${price}원 입니다`);

}
