import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList } from "../../address-helpers.js";
import config from "../../config";
import PropTypes from "prop-types";
import TokenService from "../../services/token-service";
import "./ListsForUsers.css";

export default class ListsForUsers extends Component {
  static propTypes = {
    match: PropTypes.shape({
      params: PropTypes.object,
    }),
    history: PropTypes.shape({
      push: PropTypes.func,
    }).isRequired,
  };

  static contextType = HometoHomeContext;

  state = {
    id: "",
    team: "",
    street: "",
    apt: "",
    city: "",
    state: "",
    zip: "",
    name: "",
    email: "",
    gospepresentation: "",
    newsalvations: "",
    notes: "",
    teamId: "",
  };

  handleChangeTeam = (e) => {
    this.setState({ team: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { addressId } = this.props.match.params;
    const { teamId } = this.state;
    const newAddress = { teamId };
    fetch(config.API_ENDPOINT + `/${addressId}`, {
      method: "PATCH",
      body: JSON.stringify(newAddress),
      headers: {
        "content-type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) return res.json().then((error) => Promise.reject(error));
      })
      .then(() => {
        this.resetFields(newAddress);
        this.context.updateAddress(newAddress);
      })
      .catch((error) => {
        console.error(error);
        this.setState({ error });
      });
  };

  parseTeams = () => {
    return this.context.teams.map((team) => (
      <option key={team.team_id} value={team.id}>
        {team.name}
      </option>
    ));
  };
  render() {
    const { lists = [], addresses = [] } = this.context;
    const { listId } = this.props.match.params;
    const list = findList(lists, listId) || {};
    const addressId = this.props.match.params.addressId;

    const address = addresses.filter(
      (address) =>
        address.team == addressId && address.gospelpresentation == "NA"
    );
    const affiliation = address.filter(
      (f) =>
        f.affiliation === TokenService.getAffiliation() ||
        TokenService.getAffiliation() === "NA"
    );
    return (
      <div className="listsTeams">
        <section>
          <h3 className="listTitle">{addressId}</h3>
          <div className="listButtons">
            <div className="AddressSubmit__buttons">
              <button
                type="button"
                className="addressButton"
                onClick={this.props.history.goBack}
              >
                Go Back
              </button>
            </div>
            <div className="AddressSubmit__buttons">
              <Link className="addressButton" to={`/add-address`}>
                Add Addresses
              </Link>
            </div>
          </div>
          <section className="addrSec" onSubmit={this.handleSubmit}>
            <ol className="addrSecLinkorderList">
              {affiliation.map((a) => (
                <li className="addrSecLinkList">
                  <Link
                    className="addrSecLink"
                    to={`/main/address-submission/${a.id}`}
                  >
                    <h3 className="addrSecLinkH3">
                      {a.number} {a.street} {a.apt} {a.city} {a.state} {a.zip}
                    </h3>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </section>
      </div>
    );
  }
}
