import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import Profile from '../Profile'
import EmploymentType from '../EmploymentType'
import SalaryRange from '../SalaryRange'
import JobItem from '../JobItem'
import './index.css'

const constantApiStatus = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    jobsList: [],
    search: '',
    selectedEmploymentTypesList: [],
    selectedSalaryRangeId: '',
    apiStatus: constantApiStatus.initial,
  }

  componentDidMount() {
    this.setState(
      {apiStatus: constantApiStatus.inProgress},
      this.fetchJobDetails,
    )
  }

  formatJobData = data => {
    const {jobs} = data
    const formattedJobsData = jobs.map(eachJob => ({
      id: eachJob.id,
      title: eachJob.title,
      rating: eachJob.rating,
      location: eachJob.location,
      companyLogoUrl: eachJob.company_logo_url,
      employmentType: eachJob.employment_type,
      jobDescription: eachJob.job_description,
      packagePerAnnum: eachJob.package_per_annum,
    }))
    console.log(formattedJobsData)

    this.setState({jobsList: formattedJobsData})
  }

  fetchJobDetails = async () => {
    this.setState({apiStatus: constantApiStatus.inProgress})
    const {search, selectedEmploymentTypesList} = this.state
    const {selectedSalaryRangeId} = this.state
    const employementType = selectedEmploymentTypesList.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employementType}&minimum_package=${selectedSalaryRangeId}&search=${search}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()
      if (response.ok) {
        this.formatJobData(data)
        this.setState({apiStatus: constantApiStatus.success})
      } else {
        this.setState({apiStatus: constantApiStatus.failure})
      }
    } catch (error) {
      console.log(error)
      this.setState({apiStatus: constantApiStatus.failure})
    }
  }

  onChangeEmploymentFilter = selectedEmploymentTypesList => {
    this.setState({selectedEmploymentTypesList}, this.fetchJobDetails)
  }

  onChangeSalaryFilter = selectedSalaryRangeId => {
    this.setState({selectedSalaryRangeId}, this.fetchJobDetails)
  }

  onClickJobsRetry = () => {
    this.fetchJobDetails()
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.onClickJobsRetry}>
        Retry
      </button>
    </div>
  )

  onChangeSearch = event => {
    this.setState({search: event.target.value})
  }

  onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      this.fetchJobDetails()
    }
  }

  onClickSearch = () => {
    this.fetchJobDetails()
  }

  renderJobView = () => {
    const {jobsList} = this.state
    if (jobsList.length === 0) {
      return (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }
    return (
      <ul className="jobs-list">
        {jobsList.map(item => (
          <JobItem key={item.id} item={item} />
        ))}
      </ul>
    )
  }

  renderJobContainer = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case constantApiStatus.initial:
        return this.renderLoaderView()
      case constantApiStatus.success:
        return this.renderJobView()
      case constantApiStatus.inProgress:
        return this.renderLoaderView()
      case constantApiStatus.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {selectedEmploymentTypesList, selectedSalaryRangeId} = this.state
    const {search, jobsList} = this.state
    console.log(jobsList)
    return (
      <div className="main-container">
        <Header />
        <div className="jobs-main-sm-container">
          <div className="search-container">
            <input
              type="search"
              value={search}
              onChange={this.onChangeSearch}
              onKeyDown={this.onKeyDownSearch}
              className="search-input"
            />
            <button
              type="button"
              onClick={this.onClickSearch}
              data-testid="searchButton"
            >
              <BsSearch className="search-icon" />
            </button>
          </div>
          <div>
            <Profile />
            <hr />
            <EmploymentType
              selectedEmploymentTypesList={selectedEmploymentTypesList}
              onChangeEmploymentFilter={this.onChangeEmploymentFilter}
            />
            <hr />
            <SalaryRange
              selectedSalaryRangeId={selectedSalaryRangeId}
              onChangeSalaryFilter={this.onChangeSalaryFilter}
            />
          </div>
          <div>{this.renderJobContainer()}</div>
        </div>
        <div className="jobs-main-lg-container">
          <div className="jobs-control-container">
            <Profile />
            <hr />
            <EmploymentType
              selectedEmploymentTypesList={selectedEmploymentTypesList}
              onChangeEmploymentFilter={this.onChangeEmploymentFilter}
            />
            <hr />
            <SalaryRange
              selectedSalaryRangeId={selectedSalaryRangeId}
              onChangeSalaryFilter={this.onChangeSalaryFilter}
            />
          </div>

          <div className="jobs-list-md-container">
            <div className="search-container">
              <input
                type="search"
                value={search}
                onChange={this.onChangeSearch}
                onKeyDown={this.onKeyDownSearch}
                className="search-input"
              />
              <button
                type="button"
                onClick={this.onClickSearch}
                data-testid="searchButton"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobContainer()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
