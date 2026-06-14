import './index.css'

const MoneyDetails = ({balance, income, expenses}) => (
  <div className="money-details-container">
    {/* Balance */}
    <div className="card balance-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
        alt="balance"
        className="image"
      />
      <div>
        <p>Your Balance</p>
        <p data-testid="balanceAmount">{balance}</p>
      </div>
    </div>

    {/* Income */}
    <div className="card income-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
        alt="income"
        className="image"
      />
      <div>
        <p>Your Income</p>
        <p data-testid="incomeAmount">{income}</p>
      </div>
    </div>

    {/* Expenses */}
    <div className="card expenses-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
        alt="expenses"
        className="image"
      />
      <div>
        <p>Your Expenses</p>
        <p data-testid="expensesAmount">{expenses}</p>
      </div>
    </div>
  </div>
)

export default MoneyDetails
