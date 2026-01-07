import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setconvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);

    setAmount(convertedAmount);
    setconvertedAmount(amount);
  };
  const convert = () => {
    if (!currencyInfo[to]) return;
    setconvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="w-full h-screen caveat-font  flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/2653362/pexels-photo-2653362.jpeg')`,
      }}
    >
      <div className="w-full ">
        <div className="w-fullbg-linear-to-r from-zinc-500 via-stone-600 to-zinc-900 max-w-md mx-auto border border-gray-60 rounded-lg p-5 bg-white/30 backdrop-blur-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className=" w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                onAmountChange={(amount) => setAmount(Number(amount))}
                selectCurrency={from}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2  border-2 border-white rounded-md bg-slate-800 text-white px-2 py-0.5 "
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className=" w-full mb-4 mt-1">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              ></InputBox>
            </div>
            <button
              type="submit"
              className="w-full   px-4 py-3  bg-slate-800 no-underline group cursor-pointer relative shadow-2xl shadow-zinc-900 rounded-full p-px text-xs font-semibold leading-6  text-white inline-block"
            >
              <span>
                {" "}
                convert {from.toUpperCase()} to {to.toUpperCase()}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
