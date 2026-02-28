const UnitModule = (() => {

  const units = {
    Meter: 1,
    Kilometer: 1000,
    Centimeter: 0.01
  };

  function init() {
    const from = document.getElementById("unitFrom");
    const to = document.getElementById("unitTo");

    Object.keys(units).forEach(name => {
      from.innerHTML += `<option value="${units[name]}">${name}</option>`;
      to.innerHTML += `<option value="${units[name]}">${name}</option>`;
    });

    document.getElementById("unitInput").addEventListener("input", convert);
    from.addEventListener("change", convert);
    to.addEventListener("change", convert);
  }

  function convert() {
    const val = document.getElementById("unitInput").value;
    const from = document.getElementById("unitFrom").value;
    const to = document.getElementById("unitTo").value;

    if(!val) return;

    const result = val * (from / to);
    Anim.countUp(document.getElementById("unitResult"), result.toFixed(2));
  }

  return { init };

})();