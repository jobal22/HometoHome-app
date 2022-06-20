import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import "./DlbAddresses.css";
import Lists from "../Lists/Lists.js";
import AddressCard from "../AddressCard/AddressCard.js";
import { findList } from "../../address-helpers.js";

export default class DlbAddresses extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    const pageId = this.props.match.params.addressId;
    const date = pageId.substring(0, pageId.indexOf("&"));
    const dateFormat = date.replace(/-/g, "/");
    const endString = pageId.substring(pageId.indexOf("&") + 1);
    const teamId = endString.substring(0, endString.indexOf("_"));
    const listId = endString.substring(endString.indexOf("_") + 1);
    const list = findList(lists, listId) || {};
    const address = addresses.filter(
      (address) =>
        teamId == address.team &&
        dateFormat == address.created_at &&
        list.gpid == address.gospelpresentation &&
        list.nsid == address.newsalvations
    );
    console.log("jon", list);
    return (
      <div className="Administration">
        <div className="adminPage2">
          <div className="adlistTitle">
            <h2>Team {teamId}</h2>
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
