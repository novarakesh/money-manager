import {Component} from 'react'
import {v4 as uuid} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {optionId: 'INCOME', displayText: 'Income'},
  {optionId: 'EXPENSES', displayText: 'Expenses'},
]

class MoneyManager extends Component {
  state = {
    balance: 0,
    income: 0,
    expenses: 0,
    title: '',
    amount: '',
    type: 'INCOME',
    transactionHistory: [],
  }

  componentDidMount() {
    this.loadTransactions()
  }

  loadTransactions = () => {
    const storedTransactions = localStorage.getItem('transactionHistory')
    const transactionHistory = storedTransactions
      ? JSON.parse(storedTransactions)
      : []

    let income = 0
    let expenses = 0

    transactionHistory.forEach(each => {
      const amount = Number(each.amount)

      if (each.type === 'INCOME') {
        income += amount
      } else {
        expenses += amount
      }
    })

    this.setState({
      transactionHistory,
      income,
      expenses,
      balance: income - expenses,
    })
  }

  onChangeTitle = e => this.setState({title: e.target.value})

  onChangeAmount = e => this.setState({amount: e.target.value})

  onChangeType = e => this.setState({type: e.target.value})

  addTransaction = e => {
    e.preventDefault()
    const {title, amount, type} = this.state
    const numAmount = parseInt(amount)

    const newTransaction = {
      id: uuid(),
      title,
      amount: numAmount,
      type,
    }

    this.setState(prev => {
      let {income, expenses} = prev

      if (type === 'INCOME') income += numAmount
      else expenses += numAmount

      const transactionHistory = [...prev.transactionHistory, newTransaction]

      return {
        income,
        expenses,
        balance: income - expenses,
        transactionHistory,
        title: '',
        amount: '',
      }
    }, this.saveTransactions)
  }

  deleteTransaction = id => {
    this.setState(prev => {
      const list = prev.transactionHistory.filter(each => each.id !== id)

      let income = 0
      let expenses = 0

      list.forEach(each => {
        const amount = Number(each.amount)

        if (each.type === 'INCOME') {
          income += amount
        } else {
          expenses += amount
        }
      })

      return {
        transactionHistory: list,
        income,
        expenses,
        balance: income - expenses,
      }
    }, this.saveTransactions)
  }

  saveTransactions = () => {
    const {transactionHistory} = this.state
    localStorage.setItem(
      'transactionHistory',
      JSON.stringify(transactionHistory),
    )
  }

  render() {
    const {
      balance,
      income,
      expenses,
      title,
      amount,
      type,
      transactionHistory,
    } = this.state

    return (
      <div className="app-container">
        <div className="name-container">
          <h1>Hi, Richard</h1>
          <p>Welcome back to your Money Manager</p>
        </div>

        <MoneyDetails balance={balance} income={income} expenses={expenses} />

        <div className="transaction-items">
          <div className="add-transaction">
            <h1>Add Transaction</h1>

            <form onSubmit={this.addTransaction}>
              <label htmlFor="title">TITLE</label>
              <input value={title} id="title" onChange={this.onChangeTitle} />

              <label htmlFor="amount">AMOUNT</label>
              <input
                value={amount}
                id="amount"
                onChange={this.onChangeAmount}
              />

              <label htmlFor="item">TYPE</label>
              <select value={type} id="item" onChange={this.onChangeType}>
                {transactionTypeOptions.map(each => (
                  <option key={each.optionId} value={each.optionId}>
                    {each.displayText}
                  </option>
                ))}
              </select>

              <button type="submit">Add</button>
            </form>
          </div>

          <div className="transaction-history">
            <h1>History</h1>

            <div className="details">
              <p>Title</p>
              <p>Amount</p>
              <p>Type</p>
            </div>

            <ul>
              {transactionHistory.map(each => (
                <TransactionItem
                  key={each.id}
                  details={each}
                  deleteTransaction={this.deleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
