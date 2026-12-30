import {Component} from 'react'
import './index.css'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

const constantApiStatus = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  inProgress: 'IN_PROGRESS',
}

class Profile extends Component {
  state = {apiStatus: constantApiStatus.initial, profileDetails: {}}

  componentDidMount() {
    this.setState(
      {apiStatus: constantApiStatus.inProgress},
      this.fetchProfileDetails,
    )
  }

  formatProfileData = data => ({
    name: data.name,
    profileImageUrl: data.profile_image_url,
    shortBio: data.short_bio,
  })

  fetchProfileDetails = async () => {
    const apiUrl = 'https://apis.ccbp.in/profile'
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
        const formattedData = this.formatProfileData(data.profile_details)
        this.setState({
          apiStatus: constantApiStatus.success,
          profileDetails: formattedData,
        })
      } else {
        console.log(data)
        this.setState({apiStatus: constantApiStatus.failure})
      }
    } catch (error) {
      console.log(error)
      this.setState({apiStatus: constantApiStatus.failure})
    }
  }

  onClickRetry = () => {
    this.setState(
      {apiStatus: constantApiStatus.inProgress},
      this.fetchProfileDetails,
    )
  }

  renderProfileView = () => {
    const {profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails
    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-img" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="profile-failure-container">
      <button
        type="button"
        onClick={this.onClickRetry}
        className="profile-retry-btn"
      >
        Retry
      </button>
    </div>
  )

  renderProfileContainer = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case constantApiStatus.initial:
        return this.renderLoaderView()
      case constantApiStatus.success:
        return this.renderProfileView()
      case constantApiStatus.inProgress:
        return this.renderLoaderView()
      case constantApiStatus.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return this.renderProfileContainer()
  }
}
export default Profile
