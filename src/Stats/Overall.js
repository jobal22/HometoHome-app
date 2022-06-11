import React, { useCallback, useState, useContext, Component } from "react";
import HometoHomeContext from "../Context/HometoHomeContext";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { findList } from "../address-helpers.js";
import "./Overall.css";

// const data = [
//   { name: "Group A", value: 400 },
//   { name: "Group B", value: 300 },
//   { name: "Group C", value: 300 },
//   { name: "Group D", value: 200 },
// ];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

// const RADIAN = Math.PI / 180;
// const renderCustomizedLabel = ({
//   cx,
//   cy,
//   midAngle,
//   innerRadius,
//   outerRadius,
//   percent,
//   index,
// }: any) => {
//   const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
//   const x = cx + radius * Math.cos(-midAngle * RADIAN);
//   const y = cy + radius * Math.sin(-midAngle * RADIAN);

//   return (
//     <text
//       x={x}
//       y={y}
//       fill="black"
//       textAnchor={x > cx ? "start" : "end"}
//       dominantBaseline="central"
//     >
//       {`${(percent * 100).toFixed(0)}%`}
//     </text>
//   );
// };

export default class Overall extends Component {
  static defaultProps = {
    match: {
      params: {},
    },
  };
  static contextType = HometoHomeContext;
  render() {
    const { lists = [], addresses = [] } = this.context;
    const unengaged = addresses.filter(
      (address) =>
        address.gospelpresentation === "NA" && address.newsalvations === 0
    );
    const needsGospel = addresses.filter(
      (address) =>
        address.gospelpresentation === "no" && address.newsalvations === 0
    );
    const heardGospel = addresses.filter(
      (address) =>
        address.gospelpresentation === "yes" && address.newsalvations === 0
    );
    const newBeliever = addresses.filter(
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
