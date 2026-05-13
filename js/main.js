window.addEventListener("load", () => {
  // Isotope 레이아웃 정리 도구
  const grid = new Isotope("section", {
    itemSelector: "article",
    columnWidth: "article",
    transitionDuration: "0.3s",
  });

  // 메뉴 클릭
  const btns = document.querySelectorAll("main ul li");

  btns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log(e.target);
      // 클릭한 a태그의 href 가져오기
      const sort = e.target.getAttribute("href");
      console.log(sort);
      grid.arrange({
        //sort 변수에 들어 있는 조건으로 정렬해라
        filter: sort,
      });
      //모든 버튼에서 "on"클래스를 제거 (초기화)
      btns.forEach((btn) => {
        btn.classList.remove("on");
      });
      // 지금 클릭한 버트에만 on 클래스 추가
      e.currentTarget.classList.add("on");
    });
  });
});
