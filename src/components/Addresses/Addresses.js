import React, { Component } from "react";
import { Link } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findAddress } from "../../address-helpers.js";
import { Button } from "../Utils/Utils";

import "./Addresses.css";

export default class Addresses extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;
  render() {
    const { addresses = [] } = this.context;
    const { addressId } = this.props.match.params;
    const a = findAddress(addresses, addressId) || {};
    return (
      <div className="totalAddress">
        <section>
          <Button
            type="button"
            // className="goBack"
            onClick={this.props.history.goBack}
          >
            Go Back
          </Button>
        </section>

        <div className="AddressInfoTitle">
          <h2>Address Information</h2>
        </div>
        <div>
          <h3 className="addressSt">
            <b>
              {a.number} {a.street}
            </b>
          </h3>
          <p className="addressP">
            <b>City:</b> {a.city}
            <br></br>
            <b>State:</b> {a.state}
            <br></br>
            <b>Zip:</b> {a.zip}
            <br></br>
            <b>Name:</b> {a.name}
            <br></br>
            <b>Phone:</b> {a.phone}
            <br></br>
            <b>Was the Gospel Presented?</b> {a.gospelpresentation}
            <br></br>
            <b>Were there any new salvations?</b> {a.newsalvations}
            <br></br>
            <b>Notes:</b> {a.notes}
          </p>
        </div>
        {/* <div className="editAddress__button">
          <button type="submit" className="editAddress">
            <Link className="editAddressLink" to={`/edit-address/${a.id}`}>
              Edit Address
            </Link>
          </button>
        </div> */}
      </div>
    );
  }
}
