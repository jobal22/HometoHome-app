import React, { Component } from "react";
import HometoHomeContext from "../../Context/HometoHomeContext";
import AuthApiService from "../../services/auth-api-service";
import { Button, Input } from "../Utils/Utils";
import PrivateRoute from "../Utils/PrivateRoute";
import AdminOnlyRoute from "../Utils/AdminOnlyRoute";
import "./LoginForm.css";

export default class LoginForm extends Component {
  static defaultProps = {
    onLoginSuccess: () => {},
  };

  state = { error: null, role: "", affiliation: "" };

  static contextType = HometoHomeContext;

  handleSubmitJwtAuth = (ev) => {
    ev.preventDefault();
    this.setState({ error: null });
    const { username, password } = ev.target;

    AuthApiService.postLogin({
      username: username.value,
      password: password.value,
    })
      .then((res) => {
        username.value = "";
        password.value = "";
        this.setState({ role: res.role });
        this.setState({ affiliation: res.affiliation });

        <PrivateRoute role={this.state.role} />;
        <AdminOnlyRoute role={this.state.role} />;
        // console.log("rjobal", this.state.username);
        this.props.onLoginSuccess();
      })
      .catch((res) => {
        this.setState({ error: res.error });
      });
  };

  render() {
    const { error } = this.state;
    // console.log("syoyoy", this.state);
    return (
      <form className="LoginForm" onSubmit={this.handleSubmitJwtAuth}>
        <div role="alert">{error && <p className="red">{error}</p>}</div>
        <div className="user_name">
          <label htmlFor="LoginForm__user_name">User name</label>
          <Input required name="username" id="LoginForm__user_name"></Input>
        </div>
        <div className="password">
          <label htmlFor="LoginForm__password">Password</label>
          <Input
            required
            name="password"
            type="password"
            id="LoginForm__password"
          ></Input>
        </div>
        <Button type="submit">Login</Button>
      </form>
    );
  }
}
