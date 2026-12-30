import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsStarFill, BsBriefcaseFill, BsBoxArrowUpRight} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'
import './index.css'

const constantApiStatus = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    apiStatus: constantApiStatus.initial,
    jobDetails: {},
    similarJobs: {},
  }

  componentDidMount() {
    this.fetchJobDetails()
  }

  componentDidUpdate(prevProps) {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const {match: prevMatch} = prevProps
    const {params: prevParams} = prevMatch
    const {id: prevId} = prevParams

    if (prevId !== id) {
      this.fetchJobDetails()
    }
  }

  formatJobDetailsData = data => {
    const jobDetails = data.job_details
    const formattedJobDetails = {
      companyLogoUrl: jobDetails.company_logo_url,
      companyWebsiteUrl: jobDetails.company_website_url,
      employmentType: jobDetails.employment_type,
      id: jobDetails.id,
      jobDescription: jobDetails.job_description,
      lifeAtCompany: {
        description: jobDetails.life_at_company.description,
        imageUrl: jobDetails.life_at_company.image_url,
      },
      location: jobDetails.location,
      packagePerAnnum: jobDetails.package_per_annum,
      rating: jobDetails.rating,
      skills: jobDetails.skills.map(eachSkill => ({
        imageUrl: eachSkill.image_url,
        name: eachSkill.name,
      })),
      title: jobDetails.title,
    }

    const formattedSimilarJobs = data.similar_jobs.map(eachJob => ({
      companyLogoUrl: eachJob.company_logo_url,
      employmentType: eachJob.employment_type,
      id: eachJob.id,
      jobDescription: eachJob.job_description,
      location: eachJob.location,
      rating: eachJob.rating,
      title: eachJob.title,
    }))

    this.setState({
      jobDetails: formattedJobDetails,
      similarJobs: formattedSimilarJobs,
    })
  }

  onClickJobsRetry = () => {
    this.fetchJobDetails()
  }

  fetchJobDetails = async () => {
    this.setState({apiStatus: constantApiStatus.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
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
        this.formatJobDetailsData(data)
        this.setState({apiStatus: constantApiStatus.success})
      } else {
        this.setState({apiStatus: constantApiStatus.failure})
      }
    } catch (error) {
      this.setState({apiStatus: constantApiStatus.failure})
    }
  }

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button type="button" onClick={this.onClickJobsRetry}>
        Retry
      </button>
    </div>
  )

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderSkillsList = skills => (
    <ul className="job-details-skills-list">
      {skills.map(item => (
        <li key={item.name} className="skills-item">
          <img src={item.imageUrl} alt={item.name} className="skill-item-img" />
          <p className="skill-item-name">{item.name}</p>
        </li>
      ))}
    </ul>
  )

  renderSimilarJobsView = () => {
    const {similarJobs} = this.state

    return (
      <ul className="job-item-details-list">
        {similarJobs.map(item => (
          <SimilarJobItem key={item.id} item={item} />
        ))}
      </ul>
    )
  }

  renderJobDetailsView = () => {
    const {jobDetails} = this.state
    const {companyLogoUrl, companyWebsiteUrl, employmentType} = jobDetails
    const {jobDescription, lifeAtCompany, location} = jobDetails
    const {rating, skills, title, packagePerAnnum} = jobDetails
    const {description, imageUrl} = lifeAtCompany

    return (
      <div className="job-item-details-container">
        <div className="job-item-details-sub-container">
          <div className="job-details-company-name-container">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="job-details-company-logo"
            />
            <div className="job-item-title-ratings-container">
              <h1 className="job-details-title">{title}</h1>
              <div className="jobs-list-ratings-container">
                <BsStarFill className="star-icon" />
                <p className="job-details-paragraph">{rating}</p>
              </div>
            </div>
          </div>

          <div className="jobitem-location-emptype-pkg-container">
            <div className="job-item-location-container">
              <MdLocationOn className="md-location-icon" />
              <p className="job-details-paragraph">{location}</p>
            </div>
            <div className="job-item-emptype-container">
              <BsBriefcaseFill className="bs-briefcase-icon" />
              <p className="job-details-paragraph">{employmentType}</p>
            </div>
            <p className="job-details-pkg">{packagePerAnnum}</p>
          </div>
          <hr />
          <div>
            <div className="job-details-description-container">
              <h1 className="job-details-title">Description</h1>
              <a href={companyWebsiteUrl} className="company-website-url">
                <div className="job-details-visit-container">
                  <p>Visit</p>
                  <BsBoxArrowUpRight className="bs-arrow-up-right" />
                </div>
              </a>
            </div>
            <p className="job-details-paragraph">{jobDescription}</p>
          </div>
          <h1 className="job-details-title">Skills</h1>
          {this.renderSkillsList(skills)}
          <h1 className="job-details-title">Life at Company</h1>
          <div>
            <p className="job-details-paragraph">{description}</p>
            <img
              src={imageUrl}
              alt="life at company"
              className="life-at-company-img"
            />
          </div>
        </div>
        <div className="similar-jobs-container">
          <h1 className="job-details-title">Similar Jobs</h1>
          {this.renderSimilarJobsView()}
        </div>
      </div>
    )
  }

  renderSuccessView = () => <div>{this.renderJobDetailsView()}</div>

  renderJobContainer = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case constantApiStatus.initial:
        return this.renderLoaderView()
      case constantApiStatus.success:
        return this.renderSuccessView()
      case constantApiStatus.inProgress:
        return this.renderLoaderView()
      case constantApiStatus.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <Header />
        {this.renderJobContainer()}
      </div>
    )
  }
}
export default JobItemDetails
