import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findList, findAddByDate } from "../../address-helpers.js";
import AddressCard from "../AddressCard/AddressCard.js";
import ListByDate from "../ListByDate/ListByDate";
import { number } from "prop-types";
import "./Prayer.css";

export default class Prayer extends Component {
  static contextType = HometoHomeContext;
  constructor(props) {
    super(props);
    this.state = { time: Date.now() };
  }

  // componentDidMount() {
  //   setTimeout(function () {
  //     location.reload();
  //   }, 60000);
  // }
  // componentWillUnmount() {
  //   clearInterval(this.interval);
  // }

  render() {
    var currentDate = new Date();
    const currentDayOfMonth = currentDate.getDate();
    const dateString = new Intl.DateTimeFormat("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    }).format(currentDate);
    const { lists = [], addresses = [] } = this.context;
    const address = addresses.filter(
      (address) => dateString == address.created_at && address.prayer != ""
    );
    const pr = address.map((p) => p.team_leader);
    // const pray = pr.filter(p) => p.
    // console.log(pr);
    return (
      <div className="listCatContainer">
        <p className="prayerInst">
          This page will display prayer request in real time.
        </p>
        <div className="listCat1">
          <div className="listCatTitle">
            <h2>Prayer List</h2>
            <h5>{dateString}</h5>
          </div>
          <div className="adminList">
            <div className="listAddNum1">
              <ol className="prayerList">
                {address.map((p) => (
                  <div className="prayerCon">
                    {/* <p className="prayerName">
                      <b>{p.team_leader}:</b>
                    </p>{" "}
                    <p className="prayer">
                      {p.name}: {p.prayer}
                    </p> */}
                    <p>
                      <b>Name:</b> {p.name}
                    </p>
                    <p>
                      <b>Request:</b> {p.prayer}
                    </p>
                    {/* <br></br> */}
                    <div className="prayerBorder"></div>
                  </div>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
