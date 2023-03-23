import React, { Component } from "react";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { findAddress } from "../../address-helpers.js";
import GHM from "../GHM/GHM.js";
import config from "../../config";
import PropTypes from "prop-types";
import "./AddressSubmission.css";
import Swal from "sweetalert2";

const Required = () => <span className="AddressSubmit__required">*</span>;
// Date
var currentDate = new Date();
const currentDayOfMonth = currentDate.getDate();
// const currentMonth = currentDate.getMonth();
// const currentYear = currentDate.getFullYear();
// const dateString =
//   currentMonth + 1 + "-" + currentDayOfMonth + "-" + currentYear;

const dateString = new Intl.DateTimeFormat("en-US", {
  month: "2-digit",
  day: "2-digit",
  year: "numeric",
}).format(currentDate);
export default class AddressSubmission extends Component {
  static propTypes = {
    match: PropTypes.shape({
      params: PropTypes.object,
    }),
    history: PropTypes.shape({
      push: PropTypes.func,
    }).isRequired,
  };

  static contextType = HometoHomeContext;

  state = {
    error: null,
    id: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    name: "NA",
    email: "NA",
    gospelpresentation: "NA",
    newsalvations: 0,
    notes: "NA",
    team_leader: "NA",
    created_at: dateString,
    // prayer: "",
  };

  handleChangeName = (e) => {
    this.setState({ name: e.target.value });
  };

  handleChangeEmail = (e) => {
    this.setState({ email: e.target.value });
  };

  handleChangeGospelPresentation = (e) => {
    this.setState({ gospelpresentation: e.target.id });
  };

  handleChangeNewSalvations = (e) => {
    this.setState({ newsalvations: e.target.value });
  };

  handleChangeNotes = (e) => {
    this.setState({ notes: e.target.value });
    console.log("heynow", e.target.value);
  };

  handleChangeTeamLeader = (e) => {
    this.setState({ team_leader: e.target.value });
  };
  // handleChangePrayer = (e) => {
  //   this.setState({ prayer: e.target.value });
  // };

  handleSubmit = (e, address) => {
    e.preventDefault();
    const { addressId } = this.props.match.params;
    const {
      name,
      email,
      gospelpresentation,
      newsalvations,
      notes,
      team_leader,
      created_at,
      // prayer,
    } = this.state;
    const newAddress = {
      ...address,
      name,
      email,
      gospelpresentation,
      newsalvations,
      notes,
      team_leader,
      created_at,
      // prayer,
    };
    fetch(config.API_ENDPOINT + `/api/addresses/${addressId}`, {
      method: "PATCH",
      body: JSON.stringify(newAddress),
      headers: {
        "content-type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) return res.json().then((error) => Promise.reject(error));
      })
      .then(() => {
        this.context.updateAddress(newAddress);
        Swal.fire("Congrats!", "Address submitted", "success").then(() => {
          this.props.history.goBack();
        });
      })
      .catch((error) => {
        Swal.fire("Oops!", "Address failed", "error");
        console.error(error);
        this.setState({ error });
      });
  };

  render() {
    const { addresses = [] } = this.context;
    const { addressId } = this.props.match.params;
    const address = findAddress(addresses, addressId) || {};
    const { salvation, notes } = this.state;
    // console.log("eric", this.state);
    return (
      <div className="SubmissionAddress">
        {/* <GHM /> */}
        <section>
          <h2 className="SubmissionTitle">Address Form</h2>
          <a
            key={address.id}
            className="sTLink"
            href={`https://www.google.com/maps/place/${address.number}+${address.street},+${address.city}+${address.state}+${address.zip}`}
            target="_blank"
          >
            <h3 className="SubmissionAddressHeader">
              {address.number} {address.street} {address.city} {address.state}{" "}
              {address.zip}
            </h3>
          </a>
        </section>
        <section>
          <form
            className="submissionAddress__form"
            onSubmit={(e) => this.handleSubmit(e, address)}
          >
            <div className="submissionFormInfo">
              <label htmlFor="name">
                Team Leader: <Required />{" "}
              </label>
              <input
                className="textInfo2"
                type="text"
                name="name"
                id="name"
                placeholder="First and Last Name"
                required
                onChange={this.handleChangeTeamLeader}
              />
            </div>
            <div className="submissionFormInfo">
              <label htmlFor="name">Name:</label>
              <input
                className="textInfo"
                type="text"
                name="name"
                id="name"
                placeholder="Brad Tyler"
                onChange={this.handleChangeName}
              />
            </div>
            <div className="submissionFormInfo">
              <label htmlFor="email">Email: </label>
              <input
                className="emailInfo"
                type="text"
                name="email"
                id="email"
                placeholder="BradTyler@google.com"
                onChange={this.handleChangeEmail}
              />
            </div>
            <div className="submissionFormInfo">
              <label htmlFor="gospel">
                Was the Gospel presented? <Required />{" "}
              </label>
              <label>
                <input
                  type="radio"
                  name="gospel"
                  id="yes"
                  required
                  onChange={this.handleChangeGospelPresentation}
                />{" "}
                Yes{" "}
                <input
                  type="radio"
                  name="gospel"
                  id="no"
                  onChange={this.handleChangeGospelPresentation}
                />{" "}
                No
              </label>
            </div>
            <div className="submissionFormInfo">
              <label htmlFor="salvation">New professions of faith?</label>{" "}
              <input
                type="number"
                name="salvation"
                id="salvation"
                className="numbInfo"
                defaultValue="0"
                min="0"
                max="300"
                required
                value={salvation}
                onChange={this.handleChangeNewSalvations}
              />
            </div>
            {/* <div className="submissionFormInfo">
              <label htmlFor="prayer">Prayer Request:</label> {""}
              <textarea
                className="prayerInfo"
                type="text"
                name="prayer"
                id="prayer"
                placeholder="Enter Prayer Request"
                onChange={this.handleChangePrayer}
              />
            </div> */}
            <div className="submissionFormInfo">
              <label htmlFor="notes">Notes:</label> {""}
              <textarea
                className="notesInfo"
                type="text"
                name="notes"
                id="notes"
                placeholder="Enter Notes Here"
                // value={notes}
                onChange={this.handleChangeNotes}
              />
            </div>
            <div className="AddressSubmit__buttons">
              <button
                type="button"
                className="AddressSubmit"
                onClick={this.props.history.goBack}
              >
                Cancel
              </button>{" "}
              <button type="submit" className="AddressSubmit">
                Submit
              </button>
            </div>
          </form>
        </section>
      </div>
    );
  }
}
