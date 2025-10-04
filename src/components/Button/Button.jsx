import React, { Component } from "react";
import { ButtonS } from "./Button";

export class Button extends Component {
  state = {};
  render() {
    return (
      <ButtonS onClick={this.props.addPage} type="button">
        Load more
      </ButtonS>
    );
  }
}
