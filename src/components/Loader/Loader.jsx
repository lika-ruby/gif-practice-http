import { Component } from "react";
import { ColorRing } from "react-loader-spinner";

export class Loader extends Component {
  render() {
    return (
      <ColorRing
        visible={true}
        height="80"
        width="80"
        ariaLabel="color-ring-loading"
        wrapperStyle={{}}
        wrapperClass="color-ring-wrapper"
        colors={[
          "rgb(6, 18, 77)",
          "rgb(13, 31, 117)",
          "rgb(26, 48, 163)",
          "rgb(45, 71, 204)",
          "rgb(60, 88, 226)",
        ]}
      />
    );
  }
}
