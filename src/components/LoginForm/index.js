import {Component} from 'react'
import Cookies from 'js-cookie'
import './index.css'

class LoginForm extends Component {
  state = {username: '', password: '', isError: false, errorMsg: ''}

  componentDidMount() {
    Cookies.remove('jwt_token')
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      const {history} = this.props
      history.replace('/')
    }
  }

  fetchUserCredentials = async () => {
    const {username, password} = this.state
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()
      console.log(data)
      if (response.ok) {
        const jwtToken = data.jwt_token
        Cookies.set('jwt_token', jwtToken, {expires: 1})
        const {history} = this.props
        history.replace('/')
      } else {
        const errorMsg = data.error_msg
        this.setState({isError: true, errorMsg})
      }
    } catch (error) {
      console.log(error)
      this.setState({
        isError: true,
        errorMsg:
          'Something went wrong. Please check your connection and try again.',
      })
    }
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSumbitForm = event => {
    event.preventDefault()
    this.fetchUserCredentials()
  }

  renderUsernameField = () => {
    const {username} = this.state
    return (
      <div className="input-container">
        <label htmlFor="username-input" className="input-label">
          USERNAME
        </label>
        <input
          id="username-input"
          value={username}
          placeholder="Username"
          onChange={this.onChangeUsername}
          type="text"
          className="input-el"
        />
      </div>
    )
  }

  renderPasswordField = () => {
    const {password} = this.state
    return (
      <div className="input-container">
        <label htmlFor="password-input" className="input-label">
          PASSWORD
        </label>
        <input
          id="password-input"
          value={password}
          placeholder="Password"
          onChange={this.onChangePassword}
          type="password"
          className="input-el"
        />
      </div>
    )
  }

  renderFormField = () => {
    const {isError, errorMsg} = this.state
    return (
      <form onSubmit={this.onSumbitForm} className="form-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-logo"
        />
        {this.renderUsernameField()}
        {this.renderPasswordField()}
        <button type="submit" className="login-btn">
          Login
        </button>
        {isError ? <p className="error-msg">{errorMsg}</p> : null}
      </form>
    )
  }

  render() {
    return <div className="login-container">{this.renderFormField()}</div>
  }
}
export default LoginForm
