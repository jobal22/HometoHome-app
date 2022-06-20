import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import Overall from "../Stats/Overall";
import Categories from "./Categories";
// import { findList } from "../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import "./DateList.css";
import { number } from "prop-types";

export default class DateList extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { lists = [], addresses = [] } = this.context;
    const props = this.props;
    const dateId = props.match.params.dateId;
    // console.log("robert", props);
    return (
      <div className="Administration">
        <div className="adminPage1">
          {lists.map((list) => (
            <div className="adminList" key={list.id}>
              <Categories
                key={list.id}
                id={list.id}
                name={list.name}
                gpid={list.gpid}
                nsid={list.nsid}
                date={dateId}
                addresses={addresses.filter(
                  (address) =>
                    address.gospelpresentation === list.gpid &&
                    address.newsalvations === list.nsid
                )}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
}
