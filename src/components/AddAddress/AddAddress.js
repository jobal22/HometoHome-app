import React from "react";
import PropTypes from "prop-types";
import HometoHomeContext from "../../Context/HometoHomeContext";
import config from "../../config";
import "./AddAddress.css";
import Swal from "sweetalert2";
import TokenService from "../../services/token-service";

const Required = () => <span className="AddAddress__required">*</span>;
// Date
var currentDate = new Date();
const currentDayOfMonth = currentDate.getDate();
const dateString = new Intl.DateTimeFormat("en-US", {
  month: "2-digit",
  day: "2-digit",
  year: "numeric",
}).format(currentDate);

export default class AddAddress extends React.Component {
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
    team: {
      touched: false,
      value: "",
    },
    number: {
      touched: false,
      value: "",
    },
    street: {
      touched: false,
      value: "",
    },
    apt: {
      touched: false,
      value: "",
    },
    city: {
      touched: false,
      value: "",
    },
    state: {
      touched: false,
      value: "",
    },
    zip: {
      touched: false,
      value: "0",
    },
    name: {
      touched: false,
      value: "N/A",
    },
    email: {
      touched: false,
      value: "N/A",
    },
    gospelpresentation: {
      touched: false,
      value: "N/A",
    },
    newsalvations: {
      touched: false,
      value: "0",
    },
    notes: {
      touched: false,
      value: "N/A",
    },
    team_leader: {
      touched: false,
      value: "N/A",
    },
    created_at: dateString,
    // prayer: {
    //   touched: false,
    //   value: "",
    // },
    affiliation: TokenService.getAffiliation(),
  };

  handleAddressTeam = (e) => {
    let { team } = this.state;
    team.value = e.target.value;
    this.setState({ team });
  };

  handleAddressNumber = (e) => {
    let { number } = this.state;
    number.value = e.target.value;
    this.setState({ number });
  };

  handleAddressStreet = (e) => {
    let { street } = this.state;
    street.value = e.target.value;
    this.setState({ street });
  };

  handleAddressApt = (e) => {
    let { apt } = this.state;
    apt.value = e.target.value;
    this.setState({ apt });
  };

  handleAddressCity = (e) => {
    let { city } = this.state;
    city.value = e.target.value;
    this.setState({ city });
  };

  handleAddressState = (e) => {
    let { state } = this.state;
    state.value = e.target.value;
    this.setState({ state });
  };

  handleAddressZip = (e) => {
    let { zip } = this.state;
    zip.value = e.target.value;
    this.setState({ zip });
  };

  handleAddressName = (e) => {
    let { name } = this.state;
    name.value = e.target.value;
    this.setState({ name });
  };

  handleAddressEmail = (e) => {
    let { email } = this.state;
    email.value = e.target.value;
    this.setState({ email });
  };

  handleAddressGospelPresentation = (e) => {
    let { gospelpresentation } = this.state;
    gospelpresentation.value = e.target.id;
    this.setState({ gospelpresentation });
  };

  handleAddressNewSalvations = (e) => {
    let { newsalvations } = this.state;
    newsalvations.value = e.target.value;
    this.setState({ newsalvations });
  };

  handleAddressNotes = (e) => {
    let { notes } = this.state;
    notes.value = e.target.value;
    this.setState({ notes });
  };

  handleAddressTeamLeader = (e) => {
    let { team_leader } = this.state;
    team_leader.value = e.target.value;
    this.setState({ team_leader });
  };

  // handleAddressPrayer = (e) => {
  //   let { prayer } = this.state;
  //   prayer.value = e.target.value;
  //   this.setState({ prayer });
  // };

  handleFormSubmit = (e) => {
    e.preventDefault(e);
    const newAddress = {
      team: this.state.team.value,
      number: this.state.number.value,
      street: this.state.street.value,
      apt: this.state.apt.value,
      city: this.state.city.value,
      state: this.state.state.value,
      zip: this.state.zip.value,
      name: this.state.name.value,
      email: this.state.email.value,
      gospelpresentation: this.state.gospelpresentation.value,
      newsalvations: this.state.newsalvations.value,
      notes: this.state.notes.value,
      team_leader: this.state.team_leader.value,
      // prayer: this.state.prayer.value,
      affiliation: this.state.affiliation,
      created_at: this.state.created_at,
    };

    fetch(`${config.API_ENDPOINT}/api/addresses`, {
      method: "POST",
      body: JSON.stringify(newAddress),
      headers: {
        "content-type": "application/json",
      },
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        this.context.handleAddAddress(data);
        Swal.fire("Congrats!", "Address saved", "success").then(() => {
          this.props.history.goBack();
        });
      })
      .catch((error) => {
        Swal.fire("Oops!", "Address failed", "error");
        console.error(error);
        this.setState({ error });
      });
  };

  handleClickCancel = () => {
    this.props.history.push("/main/users");
  };

  render() {
    const { salvation } = this.state;
    return (
      <section className="AddAddress">
        <h2 className="AddAddressHeader">Add Address</h2>
        <form
          className="AddAddress__form"
          onSubmit={(e) => this.handleFormSubmit(e)}
        >
          <div className="formInfo">
            <label htmlFor="team">
              Team: <Required />{" "}
            </label>
            <input
              className="textInfo1"
              type="text"
              name="team"
              id="team"
              aria-label="Team"
              placeholder="1"
              onChange={this.handleAddressTeam}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="team_leader">
              Team Leader: <Required />{" "}
            </label>
            <input
              className="textInfo11"
              type="text"
              name="team_leader"
              id="team_leader"
              aria-label="Team Leader"
              placeholder="Brad"
              onChange={this.handleAddressTeamLeader}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="number">
              Number: <Required />{" "}
            </label>
            <input
              className="textInfo10"
              type="text"
              name="number"
              id="street"
              aria-label="Street"
              placeholder="123"
              onChange={this.handleAddressNumber}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="street">
              Street: <Required />{" "}
            </label>
            <input
              className="textInfo"
              type="text"
              name="street"
              id="street"
              aria-label="Street"
              placeholder="123 Lake Ln"
              onChange={this.handleAddressStreet}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="apt">Apartment: </label>
            <input
              className="textInfo4"
              type="text"
              name="apt"
              id="apt"
              defaultValue="N/A"
              onChange={this.handleAddressApt}
            />
          </div>
          <div className="formInfo">
            <label htmlFor="city">
              City: <Required />{" "}
            </label>
            <input
              className="textInfo3"
              type="text"
              name="city"
              id="city"
              aria-label="city"
              placeholder="Fort Worth"
              onChange={this.handleAddressCity}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="state">
              State: <Required />{" "}
            </label>
            <input
              className="textInfo5"
              type="text"
              name="state"
              id="state"
              aria-label="state"
              placeholder="LA"
              onChange={this.handleAddressState}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="zip">Zip: </label>
            <input
              className="textInfo6"
              type="text"
              name="zip"
              id="zip"
              defaultValue="N/A"
              aria-label="zip"
              onChange={this.handleAddressZip}
              required
            />
          </div>
          <div className="formInfo">
            <label htmlFor="name">Name: </label>
            <input
              className="textInfo7"
              type="text"
              name="name"
              id="name"
              defaultValue="N/A"
              onChange={this.handleAddressName}
            />
          </div>
          <div className="formInfo">
            <label htmlFor="email">Email: </label>
            <input
              className="textInfo8"
              type="text"
              name="email"
              id="email"
              defaultValue="N/A"
              onChange={this.handleAddressEmail}
            />
          </div>
          <div className="formInfo">
            <label htmlFor="gospel">
              Was the Gospel presented? <Required />{" "}
            </label>{" "}
            <label>
              <input
                type="radio"
                name="gospel"
                id="yes"
                required
                onChange={this.handleAddressGospelPresentation}
              />{" "}
              Yes{" "}
              <input
                type="radio"
                name="gospel"
                id="no"
                onChange={this.handleAddressGospelPresentation}
              />{" "}
              No
            </label>
          </div>
          <div className="formInfo">
            <label htmlFor="salvation">
              Were there new professions of faith?
            </label>{" "}
            <input
              className="numbInfo"
              type="number"
              name="salvation"
              id="salvation"
              defaultValue="0"
              min="0"
              max="300"
              value={salvation}
              onChange={this.handleAddressNewSalvations}
            />
          </div>
          {/* <div className="formInfo">
            <label htmlFor="prayer">Prayer Request:</label> {""}
            <textarea
              className="prayerInfo"
              type="text"
              name="prayer"
              id="prayer"
              placeholder="Enter Prayer Request"
              onChange={this.handleAddressPrayer}
            />
          </div> */}
          <div className="formInfo">
            <label htmlFor="notes">Notes </label>
            <textarea
              className="notesInfo"
              type="text"
              name="notes"
              id="notes"
              placeholder="Enter Notes Here"
              onChange={this.handleAddressNotes}
            />
          </div>
          <div className="AddressSubmit__buttons">
            <button
              className="AddressSubmit"
              type="button"
              onClick={this.props.history.goBack}
            >
              Cancel
            </button>{" "}
            <button className="AddressSubmit" type="submit">
              Save
            </button>
          </div>
        </form>
      </section>
    );
  }
}
