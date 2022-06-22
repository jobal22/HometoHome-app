import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
// import { countAddressesForList } from "./../address-helpers";
import { findList } from "../../address-helpers.js";
import TokenService from "../../services/token-service";
import "./AdministrationList.css";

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
    const relevantAddresses = addresses.filter(
      (a) => a.gospelpresentation === "NA" && a.newsalvations === 0
    );
    const ads = address.map((a) => a.team);
    var uniq = ads
      .map((ad) => {
        return { count: 1, ad: ad };
      })
      .reduce((a, b) => {
        a[b.ad] = (a[b.ad] || 0) + b.count;
        return a;
      }, {});
    // var sorted = Object.keys(uniq).sort((a, b) => uniq[a] < uniq[b]);
    var uniqueChars = ads.filter((element, index) => {
      return ads.indexOf(element) === index;
    });
    var sorted = uniqueChars.sort(function (a, b) {
      return a - b;
    });
    return (
      <div className="Users">
        <div className="">
          <h1 className="title">Teams</h1>
        </div>
        <ol className="Users__list">
          {sorted.map((address) => (
            <Link
              className="UsersListLink"
              key={address.id}
              to={`/adm/${address}`}
            >
              <h1 className="listLinkTx">Team {address}</h1>
            </Link>
          ))}
        </ol>
      </div>
    );
  }
}
