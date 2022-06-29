import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList, findAddByDate } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
// import "./ListOverall.css";
import { number } from "prop-types";

export default class ListByDate extends Component {
  static contextType = HometoHomeContext;

  render() {
    const props = this.props;
    const listId = props.id;
    const date = props.date;
    const { lists = [], addresses = [] } = this.context;
    const list = findList(lists, listId) || {};
    const add = findAddByDate(addresses, date) || {};
    const address = addresses.filter(
      (address) =>
        list.gpid == address.gospelpresentation &&
        (address.newsalvations > 0 ? list.nsid === 1 : list.nsid === 0) &&
        add.created_at == address.created_at
    );
    const addressLength = address.length;
    // console.log("fabc", date);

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
