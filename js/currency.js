const CurrencyModule = (() => {

  const currencies = ["USD","MYR","EUR"];

  function init() {
    const from = document.getElementById("currencyFrom");
    const to = document.getElementById("currencyTo");

    currencies.forEach(c => {
      from.innerHTML += `<option>${c}</option>`;
      to.innerHTML += `<option>${c}</option>`;
    });

    document.getElementById("currencyAmount").addEventListener("input", convert);
    from.addEventListener("change", convert);
    to.addEventListener("change", convert);
  }

  async function convert() {
    const amount = document.getElementById("currencyAmount").value;
    const from = document.getElementById("currencyFrom").value;
    const to = document.getElementById("currencyTo").value;

    if(!amount) return;

    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();

    const result = amount * data.rates[to];
    Anim.countUp(document.getElementById("currencyResult"), result.toFixed(2));
  }

  return { init };

})();