import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../Context/HometoHomeContext";
import { findList } from "../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import "./ListCat.css";
import { number } from "prop-types";

export default class ListCat extends Component {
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
    // console.log("nownownow", addressLength);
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

          {/* <div className="List-cards">
            {address.map((address) => (
              <AddressCard
                key={address.id}
                id={address.id}
                team={address.team}
                number={address.number}
                apt={address.apt}
                street={address.street}
                city={address.city}
                state={address.state}
                zip={address.zip}
                name={address.name}
                email={address.email}
                gospelpresentation={address.gospelpresentation}
                newsalvations={address.newsalvations}
                notes={address.notes}
              />
            ))}
          </div> */}
        </div>
      </div>
    );
  }
}
