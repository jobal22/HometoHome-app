import React, { useCallback, useState, useContext, Component } from "react";
import HometoHomeContext from "../../Context/HometoHomeContext";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import TokenService from "../../services/token-service";
// import { findList } from "../address-helpers.js";
import "./Overall.css";

const COLORS = ["#FF8042", "#FFBB28", "#00C49F", "#0088FE"];

export default class Overall extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;
  render() {
    const { lists = [], addresses = [] } = this.context;
    const affiliation = addresses.filter(
      (f) =>
        f.affiliation === TokenService.getAffiliation() ||
        TokenService.getAffiliation() === "NA"
    );
    const unengaged = affiliation.filter(
      (address) =>
        address.gospelpresentation === "NA" && address.newsalvations === 0
    );
    const needsGospel = affiliation.filter(
      (address) =>
        address.gospelpresentation === "no" && address.newsalvations === 0
    );
    const heardGospel = affiliation.filter(
      (address) =>
        address.gospelpresentation === "yes" && address.newsalvations === 0
    );
    const newBeliever = affiliation.filter(
      (address) =>
        address.gospelpresentation === "yes" && address.newsalvations > 0
    );
    const UA = unengaged.length;
    const FUNG = needsGospel.length;
    const FUHG = heardGospel.length;
    const FUNB = newBeliever.length;
    // console.log("ollie", UA, FUNG, FUHG, FUNB);
    const data = [
      { name: "Unengaged", value: UA },
      { name: "Follow-Up: Need Gospel", value: FUNG },
      { name: "Follow-Up: Heard Gospel", value: FUHG },
      { name: "Follow-Up: New Believers", value: FUNB },
    ];
    return (
      <PieChart width={300} height={300} className="pieChart">
        <Pie
          data={data}
          // labelLine={false}
          label
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
          nameKey="name"
          className="pieChart"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    );
  }
}
