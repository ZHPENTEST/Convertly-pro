const Anim = (() => {

  function pageEnter() {
    anime({
      targets: '.app',
      opacity: [0,1],
      translateY: [20,0],
      duration: 800,
      easing: 'easeOutExpo'
    });
  }

  function fadeSwitch(oldEl, newEl) {
    anime({
      targets: oldEl,
      opacity: [1,0],
      duration: 250,
      easing: 'easeInQuad',
      complete: () => {
        oldEl.classList.remove('active');
        newEl.classList.add('active');

        anime({
          targets: newEl,
          opacity: [0,1],
          translateY: [10,0],
          duration: 400,
          easing: 'easeOutExpo'
        });
      }
    });
  }

  function countUp(target, value) {
    const obj = { val: 0 };

    anime({
      targets: obj,
      val: value,
      duration: 600,
      round: 1,
      easing: 'easeOutExpo',
      update: () => target.textContent = obj.val
    });
  }

  return { pageEnter, fadeSwitch, countUp };

})();