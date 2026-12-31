import { useState } from "react"
import { InputBox } from "./components/index.js"
import useCurrencyInfo from "./customHook/useCurrencyInfo.js"

function App() {
  const [amount, setAmount] = useState(null)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = ()=>{
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }
  const convert = ()=>{
    setConvertedAmount(amount * currencyInfo[to])  
  }

  return (
    <>
      <div>
        <div>
          <div>
            <form
              onSubmit={(e)=> e.preventDefault()}
            >
              <div>
                <InputBox
                  label="from"
                  amount={amount}
                  currencyOption={options}
                  onCurrencyChange={(currency)=> setAmount(amount)}
                  selectCurrency={from}
                  onAmountChange={(amount)=>setAmount(amount)}
                />
              </div>
              <div>
                <button
                  onClick={swap}
                >swap</button>
              </div>
              <div>
                <InputBox
                  label="to"
                  amount={convertedAmount}
                  currencyOption={options}
                  onCurrencyChange={(currency)=>setTo(currency)}
                  selectCurrency={to}
                  amountDisable
                />
              </div>
              <button
              onClick={convert}
              >
                convert {from} to {to}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App