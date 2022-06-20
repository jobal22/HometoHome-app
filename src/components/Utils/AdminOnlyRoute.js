import React, { useState } from "react";
import { Route, Redirect } from "react-router-dom";
import HometoHomeContext from "../../Context/HometoHomeContext";
import TokenService from "../../services/token-service";

export default function AdminOnlyRoute({ component, ...props }) {
  const Component = component;
  // const contextType = HometoHomeContext;
  console.log("herer", TokenService.getRole());
  return (
    <Route
      {...props}
      render={(componentProps) =>
        TokenService.hasAuthToken() && TokenService.getRole() === "admin" ? (
          <Component {...componentProps} />
        ) : (
          <Redirect
            to={{
              pathname: "/login",
              state: { from: componentProps.location },
            }}
          />
        )
      }
    />
  );
}
