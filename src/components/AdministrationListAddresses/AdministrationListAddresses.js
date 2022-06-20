import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import "./AdministrationListAddresses.css";
import Lists from "../Lists/Lists.js";
import AddressCard from "../AddressCard/AddressCard.js";
import { findList } from "../../address-helpers.js";

export default class AdministrationListAddresses extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    const listId = this.props.match.params.addressId;
    const l = findList(lists, listId) || {};
    const list = findList(lists, listId) || {};
    const address = addresses.filter((address) => listId == address.team);
    console.log("jon", this.props.match.params);
    return (
      <div className="Administration">
        <div className="adminPage2">
          <div className="adlistTitle">
            <h2>{list.name}</h2>
          </div>

          <div className="List-cards">
            <ol className="listCardOrderList">
              {address.map((a) => (
                <li>
                  <Link className="listCardLink" to={`/main/address/${a.id}`}>
                    <p className="listCardLinkContent">
                      {a.number} {a.apt} {a.street} {a.city} {a.state} {a.zip}{" "}
                    </p>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    );
  }
}
