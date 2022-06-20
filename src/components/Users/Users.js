import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { countAddressesForList } from "../../address-helpers";
import "./Users.css";

export default class Users extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };

  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    const relevantAddresses = addresses.filter(
      (a) => a.gospelpresentation === "NA" && a.newsalvations === 0
    );
    const ads = relevantAddresses.map((a) => a.team);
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
    // console.log("danny", relevantAddresses);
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
              to={`/main/users/address/${address}`}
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
