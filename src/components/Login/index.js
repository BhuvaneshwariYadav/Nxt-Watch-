// <img src='' alt=''/>
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    isError: false,
    errorMessage: '',
  }

  chnageUsername = e => {
    this.setState({username: e.target.value})
  }

  showPasswordChange = () => {
    this.setState(prev => ({showPassword: !prev.showPassword}))
  }

  chnagePassword = e => {
    this.setState({password: e.target.value})
  }

  sucess = x => {
    Cookies.set('jwt_token', x, {expires: 30})
    this.setState({isError: false})
    const {history} = this.props
    history.replace('/')
  }

  submit = async e => {
    e.preventDefault()
    const {username, password} = this.state
    if (username === '' || password === '') {
      this.setState({
        isError: true,
        errorMessage: '*Username or password is invalid',
      })
      return
    }

    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }
    const res = await fetch('https://apis.ccbp.in/login', options)

    const data = await res.json()
    if (res.ok) this.sucess(data.jwt_token)
    else this.setState({isError: true, errorMessage: data.error_msg})
  }

  render() {
    const key = Cookies.get('jwt_token')
    if (key !== undefined) return <Redirect to="/" />
    const {username, password, showPassword, isError, errorMessage} = this.state
    return (
      <div className="login-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="website logo"
          className="logo"
        />
        <form onSubmit={this.submit} className="form">
          <label htmlFor="username" className="label">
            USERNAME
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={this.chnageUsername}
            className="input"
          />

          <label htmlFor="password" className="label">
            PASSWORD
          </label>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={this.chnagePassword}
            className="input"
          />

          <div className="checkbox-container">
            <input
              id="checkbox"
              type="checkbox"
              checked={showPassword}
              onChange={this.showPasswordChange}
            />
            <label htmlFor="checkbox">Show Password</label>
          </div>

          <button
            type="submit"
            className="styled-button"
            data-testid="login-button"
          >
            Login
          </button>

          {isError && <p className="error-text">{errorMessage}</p>}
        </form>
      </div>
    )
  }
}
export default Login
