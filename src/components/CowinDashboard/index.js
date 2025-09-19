// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

import VaccinationCoverage from '../VaccinationCoverage'

import VaccinationByGender from '../VaccinationByGender'

import VaccinationByAge from '../VaccinationByAge'

import './index.css'

const apiStatusResults = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class CowinDashboard extends Component {
  state = {
    coverage: [],
    gender: [],
    age: [],
    apiStatus: apiStatusResults.initial,
  }

  componentDidMount() {
    this.getApiDetails()
  }

  getApiDetails = async () => {
    this.setState({apiStatus: apiStatusResults.inProgress})
    const apiUrl = 'https://apis.ccbp.in/covid-vaccination-data'
    const response = await fetch(apiUrl)
    if (response.ok) {
      const data = await response.json()
      const last7DaysVaccinationData = data.last_7_days_vaccination
      const vaccinationByAge = data.vaccination_by_age
      const vaccinationByGender = data.vaccination_by_gender

      const updateCoverageData = last7DaysVaccinationData.map(eachDay => ({
        vaccineDate: eachDay.vaccine_date,
        dose1: eachDay.dose_1,
        dose2: eachDay.dose_2,
      }))
      this.setState({
        coverage: updateCoverageData,
        age: vaccinationByAge,
        gender: vaccinationByGender,
        apiStatus: apiStatusResults.success,
      })
    } else {
      this.setState({apiStatus: apiStatusResults.failure})
    }
  }

  loadingView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  chartsView = () => {
    const {coverage, age, gender} = this.state
    return (
      <div>
        <VaccinationCoverage resourceOfCoverage={coverage} />
        <VaccinationByGender resourceOfGender={gender} />
        <VaccinationByAge resourceOfAge={age} />
      </div>
    )
  }

  failureView = () => (
    <div>
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1>Something went wrong</h1>
    </div>
  )

  apiStatusCheck = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusResults.success:
        return this.chartsView()
      case apiStatusResults.failure:
        return this.failureView()
      case apiStatusResults.inProgress:
        return this.loadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="dashboardContainer">
        <div className="page-headContainer">
          <img
            className="page-icon"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
          />
          <h1 className="icon-text">Co-WIN</h1>
        </div>
        <h1 className="page-head-text">CoWIN Vaccination in india</h1>
        {this.apiStatusCheck()}
      </div>
    )
  }
}

export default CowinDashboard
