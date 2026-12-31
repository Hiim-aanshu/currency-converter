import { useId } from "react"


function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOption = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = ""
}) {

  const amountInputId = useId()
  return (
    <>
      <div>
        <label htmlFor={amountInputId}>{label}</label>
        <input 
          type="number"
          placeholder="amount"
          id={amountInputId}
          disabled={amountDisable}
          value={amount}
          onChange={(e)=> onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>
      <div>
        <p>Currency type</p>
        <select
          value={selectCurrency}
          onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOption.map((currency)=>(
            <option 
              key={currency}
              value={currency}
            >
                {currency}
            </option>
          ))}
        </select>
      </div>
    
    </>
  )
}

export default InputBox