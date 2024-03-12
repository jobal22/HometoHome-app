import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.css";
import { BrowserRouter, Route, Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import HomePage from "./../HomePage/HomePage.js";
import AdministrationList from "./../AdministrationList/AdministrationList.js";
import Administration from "../Administration/Administration";
import EditAddress from "./../EditAddress/EditAddress.js";
import Addresses from "./../Addresses/Addresses.js";
import AddAddress from "./../AddAddress/AddAddress.js";
import AdminAddAddress from "./../AdminAddAddress/AdminAddAddress.js";
import AddressSubmission from "./../AddressSubmission/AddressSubmission.js";
import AdministrationListAddresses from "./../AdministrationListAddresses/AdministrationListAddresses";
import DateList from "./../DateList/DateList";
import Users from "./../Users/Users.js";
import Help from "../../Help/Help.js";
import ListsForUsers from "./../ListsForUsers/ListsForUsers.js";
import config from "../../config";
import LandingPage from "./../LandingPage/LandingPage.js";
import ListCat from "./../ListCat/ListCat";
import LoadingSpinner from "../../loadingSpinner/loadingSpinner.js";
import logo from "../../Img/hometohome-Logo-3.png";
import HM from "../HM/HM.js";
import DateListBreakdown from "./../DateListBreakdown/DateListBreakdown";
import DlbAddresses from "./../DlbAddresses/DlbAddresses";
import Header from "../Header/Header";
import AuthApiService from "../../services/auth-api-service";
import TokenService from "../../services/token-service";
import PrivateRoute from "../Utils/PrivateRoute";
import AdminOnlyRoute from "../Utils/AdminOnlyRoute";
import PublicOnlyRoute from "../Utils/PublicOnlyRoute";
import LoginPage from "../../routes/LoginPage/LoginPage";
import NotFoundPage from "../../routes/NotFoundPage/NotFoundPage";
import IdleService from "../../services/idle-service";
// import Prayer from "../Prayer/Prayer";

import "./App.css";

export default class App extends Component {
  state = {
    addresses: [],
    lists: [],
    newAddress: {
      hassError: false,
      touched: false,
      name: "",
    },
  };

  setAddresses = (addresses) => {
    this.setState({
      addresses,
    });
  };

  setLists = (lists) => {
    this.setState({
      lists,
    });
  };

  componentDidMount() {
    this.setState({ loading: true }, () => {
      Promise.all([
        fetch(`${config.API_ENDPOINT}/api/addresses`),
        fetch(`${config.API_ENDPOINT}/api/lists`),
      ])
        .then(([addressesRes, listsRes]) => {
          if (!addressesRes.ok)
            return addressesRes.json().then((e) => Promise.reject(e));
          if (!listsRes.ok)
            return listsRes.json().then((e) => Promise.reject(e));
          return Promise.all([addressesRes.json(), listsRes.json()]);
        })
        .then(([addresses, lists]) => {
          this.setState({ loading: false, addresses, lists });
        })
        .catch((error) => {
          console.error({ error });
        });
    });
    /*
      set the function (callback) to call when a user goes idle
      we'll set this to logout a user when they're idle
    */
    // IdleService.setIdleCallback(this.logoutFromIdle);

    // /* if a user is logged in */
    // if (TokenService.hasAuthToken()) {
    //   /*
    //     tell the idle service to register event listeners
    //     the event listeners are fired when a user does something, e.g. move their mouse
    //     if the user doesn't trigger one of these event listeners,
    //       the idleCallback (logout) will be invoked
    //   */
    //   IdleService.regiserIdleTimerResets();

    //   /*
    //     Tell the token service to read the JWT, looking at the exp value
    //     and queue a timeout just before the token expires
    //   */
    //   TokenService.queueCallbackBeforeExpiry(() => {
    //     /* the timoue will call this callback just before the token expires */
    //     AuthApiService.postRefreshToken();
    //   });
    // }
  }

  // componentWillUnmount() {
  //   /*
  //     when the app unmounts,
  //     stop the event listeners that auto logout (clear the token from storage)
  //   */
  //   IdleService.unRegisterIdleResets();
  //   /*
  //     and remove the refresh endpoint request
  //   */
  //   TokenService.clearCallbackBeforeExpiry();
  // }

  // logoutFromIdle = () => {
  //   /* remove the token from localStorage */
  //   TokenService.clearAuthToken();
  //   /* remove any queued calls to the refresh endpoint */
  //   TokenService.clearCallbackBeforeExpiry();
  //   /* remove the timeouts that auto logout when idle */
  //   IdleService.unRegisterIdleResets();
  //   /*
  //     react won't know the token has been removed from local storage,
  //     so we need to tell React to rerender
  //   */
  //   this.forceUpdate();
  // };

  handleAddAddress = (address) => {
    this.setState({
      addresses: [...this.state.addresses, address],
    });
  };

  updateAddress = (updatedAddress) => {
    this.setState({
      addresses: this.state.addresses.map((ad) =>
        ad.id !== updatedAddress.id ? ad : updatedAddress
      ),
    });
  };

  handleDeleteAddress = (addressId) => {
    this.setState({
      addresses: this.state.addresses.filter(
        (address) => address.id !== addressId
      ),
    });
  };

  renderMainRoutes() {
    return (
      <>
        <Route exact path="/" component={LandingPage} />
        {/* <Route exact path="/main" component={HomePage} /> */}
        <AdminOnlyRoute exact path="/admin" component={Administration} />
        <AdminOnlyRoute
          exact
          path="/adminList/:adminListId"
          component={AdministrationList}
        />
        <AdminOnlyRoute
          exact
          path="/date/:listId"
          component={DateListBreakdown}
        />
        <AdminOnlyRoute
          exact
          path="/adm/:addressId"
          component={AdministrationListAddresses}
        />
        <AdminOnlyRoute exact path="/dlb/:addressId" component={DlbAddresses} />
        <AdminOnlyRoute exact path="/admin/listCat" component={ListCat} />
        <AdminOnlyRoute
          exact
          path="/admin/listCat/:dateId"
          component={DateList}
        />
        <PrivateRoute exact path="/users" component={Users} />
        <PrivateRoute
          path="/main/users/address/:addressId"
          component={ListsForUsers}
        />
        <AdminOnlyRoute path="/main/address/:addressId" component={Addresses} />
        <PrivateRoute
          path="/main/address-submission/:addressId"
          component={AddressSubmission}
        />
        <PrivateRoute path="/add-address" component={AddAddress} />
        <AdminOnlyRoute path="/admin-add-address" component={AdminAddAddress} />
        <AdminOnlyRoute
          path="/edit-address/:addressId"
          component={EditAddress}
        />
        {/* <PrivateRoute path="/prayer" component={Prayer} /> */}
        <Route path="/help" component={Help} />
        <PublicOnlyRoute path={"/login"} component={LoginPage} />
        {/* <Route component={NotFoundPage} /> */}
      </>
    );
  }

  render() {
    const contextValue = {
      addresses: this.state.addresses,
      lists: this.state.lists,
      // addTeam: this.handleAddTeam,
      // newTeam: this.state.newTeam,
      // updateNewTeamName: this.updateNewTeamName,
      updateAddress: this.updateAddress,
      handleAddAddress: this.handleAddAddress,
      deleteAddress: this.handleDeleteAddress,
    };
    const { loading } = this.state;
    return (
      <BrowserRouter>
        <div className="grid-container">
          <header>
            <Link className="navLink" to={"/users"}>
              <img className="logo img" src={logo} alt="Logo" />
            </Link>
            <Header />
            <div className="topnav">
              <div className="hamburger">
                <HM />
              </div>
            </div>
          </header>
          <main className="main">
            <div>
              <HometoHomeContext.Provider value={contextValue}>
                <div className="App__link">
                  <main className="App__main">{this.renderMainRoutes()}</main>
                </div>
              </HometoHomeContext.Provider>
            </div>
            {loading ? <LoadingSpinner /> : <></>}
          </main>
          <footer className="">
            <p>Plant | Water | Grow</p>
          </footer>
        </div>
      </BrowserRouter>
    );
  }
}
