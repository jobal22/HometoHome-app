import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import Overall from "./../Stats/Overall";
import Categories from "./Categories";
import { findList } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import TokenService from "../../services/token-service";
import "./ListCat.css";
import { number } from "prop-types";

export default class ListCat extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { lists = [], addresses = [] } = this.context;
    const affiliation = addresses.filter(
      (f) =>
        f.affiliation === TokenService.getAffiliation() ||
        TokenService.getAffiliation() === "NA"
    );
    return (
      <div className="Administration">
        <div className="adminPage1">
          <Overall />
          {lists.map((list) => (
            <div className="adminList" key={list.id}>
              <Categories
                key={list.id}
                id={list.id}
                name={list.name}
                gpid={list.gpid}
                nsid={list.nsid}
                addresses={affiliation.filter(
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
