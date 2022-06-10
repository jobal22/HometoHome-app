import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../Context/HometoHomeContext";
import "./AdministrationList.css";
import Lists from "../Lists/Lists.js";
import AddressCard from "../AddressCard/AddressCard.js";
import { findList } from "../address-helpers.js";

export default class AdministrationList extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    const listId = this.props.match.params.adminListId;
    const l = findList(lists, listId) || {};
    const list = findList(lists, listId) || {};
    const address = addresses.filter(
      (address) =>
        list.gpid == address.gospelpresentation &&
        list.nsid == address.newsalvations
    );
    console.log("jon", list);
    return (
      <div className="Administration">
        <div className="adminPage2">
          {/* {lists.map((list) => (
            <div className="adminList" key={list.id}>
              <Lists
                key={list.id}
                id={list.id}
                name={list.name}
                gpid={list.gpid}
                nsid={list.nsid}
                addresses={addresses.filter(
                  (address) =>
                    address.gospelpresentation === list.gpid &&
                    address.newsalvations === list.nsid
                )}
              />
            </div>
          ))} */}
          <div className="listCatTitle">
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

                // <AddressCard
                //   key={address.id}
                //   id={address.id}
                //   team={address.team}
                //   number={address.number}
                //   apt={address.apt}
                //   street={address.street}
                //   city={address.city}
                //   state={address.state}
                //   zip={address.zip}
                //   name={address.name}
                //   email={address.email}
                //   gospelpresentation={address.gospelpresentation}
                //   newsalvations={address.newsalvations}
                //   notes={address.notes}
                // />
              ))}
            </ol>
          </div>
        </div>
      </div>
    );
  }
}
