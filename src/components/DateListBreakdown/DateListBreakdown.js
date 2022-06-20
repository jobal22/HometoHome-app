import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
// import { countAddressesForList } from "../address-helpers";
import { findList } from "../../address-helpers.js";
import "./DateListBreakdown.css";

export default class DateListBreakdown extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };

  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    const pageId = this.props.match.params.listId;
    const listId = pageId[pageId.length - 1];
    const date = pageId.substring(0, pageId.length - 1);
    const dateFormat = date.replace(/-/g, "/");
    const l = findList(lists, listId) || {};
    const list = findList(lists, listId) || {};
    const address = addresses.filter(
      (address) =>
        list.gpid == address.gospelpresentation &&
        list.nsid == address.newsalvations &&
        dateFormat == address.created_at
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
              to={`/dlb/${date}&${address}_${listId}`}
            >
              <h1 className="listLinkTx">Team {address}</h1>
            </Link>
          ))}
        </ol>
        {/* <ul className="Users__list">
          {lists.map((list) => (
            <li key={list.id}>
              <Link
                className="UsersListLink"
                key={list.id}
                to={`/main/users/list/${list.id}`}
              >
                <h3>{list.name}</h3>
              </Link>
              <div className="ULNum">
                <span className="UserAddressNumbers">
                  ({countAddressesForList(addresses, list.gpid, list.nsid)})
                </span>
              </div>
            </li>
          ))}
        </ul> */}
      </div>
    );
  }
}
