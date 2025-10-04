import React, { Component } from "react";
import { GifItem } from "../GifItem/GifItem.jsx";
import { List } from "./GifList.js";

export class GifList extends Component {
  state = {};
  render() {
    return (
      <List>
        {this.props.gifs.map((gif) => (
          <GifItem
            key={gif.id}
            url={gif.images.original.url}
            title={gif.title}
          />
        ))}
      </List>
    );
  }
}
