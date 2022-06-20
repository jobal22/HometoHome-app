import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList, findAddByDate } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import ListByDate from "../ListByDate/ListByDate";
import "./ByDate.css";
import { number } from "prop-types";

export default class ByDate extends Component {
  static contextType = HometoHomeContext;

  render() {
    const props = this.props;
    const date = props.date;
    const { lists = [], addresses = [] } = this.context;
    // const list = findList(lists, listId) || {};
    const add = findAddByDate(addresses, date) || {};
    const address = addresses.filter(
      (address) => add.created_at == address.created_at
    );
    const totalAmount = address.length;
    const dateFormat = date.replace(/\//g, "-");
    // console.log("laura", date);
    return (
      <div className="listCatContainer">
        <div className="listCat1">
          <div className="listCatTitle">
            <h2>{date}</h2>
          </div>
          <div className="adminList">
            <div className="listAddNum1">
              <p>
                {lists.map((list) => (
                  <ListByDate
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
                    date={date}
                  />
                ))}
              </p>
              <div className="listCatContainer2">
                <p className="lccNum2">Total: </p>
                <p className="lccNum2"> {totalAmount}</p>
              </div>
              <div className="listCat__buttonCat1">
                {/* <button className="listCat__button" type="submit"> */}
                <Link
                  className="listCatLink1"
                  to={`/admin/listCat/${dateFormat}`}
                >
                  <p>View Address List</p>
                </Link>
                {/* </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
