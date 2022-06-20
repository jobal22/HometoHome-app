import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import "./ListOverall.css";
import { number } from "prop-types";

export default class ListOverall extends Component {
  static contextType = HometoHomeContext;

  render() {
    const props = this.props;
    const listId = props.id;
    const { lists = [], addresses = [] } = this.context;
    const list = findList(lists, listId) || {};
    const address = addresses.filter(
      (address) =>
        list.gpid == address.gospelpresentation &&
        list.nsid == address.newsalvations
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
