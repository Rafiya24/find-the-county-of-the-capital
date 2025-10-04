import {Component} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

// Write your code here

class Capitals extends Component {
  state = {
    activeId: countryAndCapitalsList[0].id,
  }

  getActiveId = event => {
    this.setState({activeId: event.target.value})
  }

  getCountry = activeId => {
    const updatedCountry = countryAndCapitalsList.find(
      each => each.id === activeId,
    )
    return updatedCountry.country
  }

  render() {
    const {activeId} = this.state
    const country = this.getCountry(activeId)
    console.log(country)

    return (
      <div className="bg-container">
        <div className="sub-container">
          <h1 className="heading">Countries And Capitals</h1>
          <div className="select-container">
            <select
              className="capitals"
              onChange={this.getActiveId}
              value={activeId}
            >
              {countryAndCapitalsList.map(each => {
                return (
                  <option key={each.id} value={each.id}>
                    {each.capitalDisplayText}
                  </option>
                )
              })}
            </select>
            <p className="para">is capital of which country?</p>
          </div>
          <p className="country">{country}</p>
        </div>
      </div>
    )
  }
}

export default Capitals
