window.addEventListener("load", () => {
  // Icotope 레이아웃 정리 도구
  const grid = new Isotope("section", {
    //정리할 대상은
    itemSelector: "article",
    //article 너비를 기준으로 줄을 맞춰라
    columWidth: "article",
    //움직일때 0.5s동안 부드럽게 이동해라
    transitionDuration: "0.5s",
  });
});
