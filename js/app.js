document.addEventListener("DOMContentLoaded", () => {

  Anim.pageEnter();

  UnitModule.init();
  CurrencyModule.init();
  ImageModule.init();

  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {

      if(btn.classList.contains("active")) return;

      const activeTab = document.querySelector(".tab.active");
      const activeContent = document.querySelector(".tab-content.active");
      const newContent = document.getElementById(btn.dataset.tab);

      activeTab.classList.remove("active");
      btn.classList.add("active");

      Anim.fadeSwitch(activeContent, newContent);
    });
  });

});