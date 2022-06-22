import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import TokenService from "../../services/token-service";
import "./ListCat.css";
import { number } from "prop-types";

export default class Categories extends Component {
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
        list.nsid == address.newsalvations
    );
    const addressLength = address.length;
    // console.log("nownownow", listId);
    return (
      <div className="listCatContainer">
        <div className="listCat">
          <div className="listCatTitle">
            <h2>{list.name}</h2>
          </div>
          <div className="listAddNum">
            <p>{addressLength}</p>
          </div>

          <div className="listCat__buttonCat">
            {/* <button className="listCat__button" type="submit"> */}
            <Link className="listCatLink" to={`/adminList/${list.id}`}>
              <p>View Address List</p>
            </Link>
            {/* </button> */}
          </div>
        </div>
      </div>
    );
  }
}
