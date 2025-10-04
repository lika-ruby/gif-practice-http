import React, { Component } from "react";
import { Image } from "./GifItem";

export class GifItem extends Component {
  state = {};
  render() {
    return (
      <li>
        <Image src={this.props.url} alt={this.props.title} />
      </li>
    );
  }
}
