import React, { Component } from "react";
import HometoHomeContext from "../Context/HometoHomeContext";
import "./Administration.css";
import ListCat from "../ListCat/ListCat";
import Overall from "../Stats/Overall";

export default class Administration extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;

  render() {
    const { addresses = [], lists = [] } = this.context;
    return (
      <div className="Administration">
        <div className="adminPage1">
          <Overall />
          {lists.map((list) => (
            <div className="adminList" key={list.id}>
              <ListCat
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
          ))}
        </div>
      </div>
    );
  }
}
