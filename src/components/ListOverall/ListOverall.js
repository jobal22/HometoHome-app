import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import "./ListOverall.css";
import TokenService from "../../services/token-service";
import { number } from "prop-types";

export default class ListOverall extends Component {
  static contextType = HometoHomeContext;

  render() {
    const props = this.props;
    const listId = props.id;
    const { lists = [], addresses = [] } = this.context;
    const list = findList(lists, listId) || {};
    const affiliation = addresses.filter(
      (f) =>
        f.affiliation === TokenService.getAffiliation() ||
        TokenService.getAffiliation() === "NA"
    );
    const address = affiliation.filter(
      (address) =>
        list.gpid == address.gospelpresentation &&
        (address.newsalvations > 0 ? list.nsid === 1 : list.nsid === 0)
    );
    const addressLength = address.length;
    return (
      <div className="listCatContainer1">
        {/* <p>
          <b>{list.name}:</b> {addressLength}
        </p> */}
        <p className="lccName">{list.name}: </p>
        <p className="lccNum"> {addressLength}</p>
      </div>
    );
  }
}
