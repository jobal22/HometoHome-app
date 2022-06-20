import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import "./Administration.css";
import ListOverall from "./../ListOverall/ListOverall";
import ListCat from "./../ListCat/ListCat";
import Overall from "./../Stats/Overall";
import ByDate from "./../ByDate/ByDate";
import { findList } from "../../address-helpers.js";

export default class Administration extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    const addressNarrow = addresses.filter((a) => a.created_at != null);
    const addressDate = addressNarrow.map((a) => a.created_at);
    // var uniq = addressDate
    //   .map((ad) => {
    //     return { count: 1, ad: ad };
    //   })
    //   .reduce((a, b) => {
    //     a[b.ad] = (a[b.ad] || 0) + b.count;
    //     return a;
    //   }, []);
    var uniqueChars = addressDate.filter((element, index) => {
      return addressDate.indexOf(element) === index;
    });
    var sorted = uniqueChars.sort(function (a, b) {
      return new Date(b) - new Date(a);
    });
    const sort = uniqueChars.sort();
    const order = sort.reverse();
    const addressTotal = addresses.length;
    console.log("fabc", order);
    return (
      <div className="Administration">
        <div className="adminPage1">
          <Overall />
          <div className="listCatContainer">
            <div className="listCat1">
              <div className="listCatTitle">
                <h2>Overall Stats</h2>
              </div>
              <div className="adminList">
                <div className="listAddNum1">
                  <p>
                    {lists.map((list) => (
                      <ListOverall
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
                    ))}
                  </p>
                  <div className="listCatContainer2">
                    <p className="lccNum2">Total: </p>
                    <p className="lccNum2"> {addressTotal}</p>
                  </div>

                  <div className="listCat__buttonCat1">
                    <Link className="listCatLink1" to={`/admin/listCat`}>
                      <p>View Address List</p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="statTitle">
            <h2>Stats By Date</h2>
          </div>
          {order.map((a) => (
            <ByDate date={a} />
          ))}
        </div>
      </div>
    );
  }
}
