import React, { Component } from "react";
import { Header, Form, Button, Input } from "./GifSearch.js";

export class GifSearch extends Component {
  state = {
    search: "",
  };

  handleChange = (e) => {
    this.setState({ search: e.target.value || "" });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { search } = this.state;
    this.props.onSubmit({ search });
    this.setState({ search: "" });
  };

  render() {
    return (
      <Header>
        <Form onSubmit={this.handleSubmit}>
          <Button type="submit">Search</Button>
          <Input
            type="text"
            name="search"
            autoComplete="off"
            autoFocus
            required
            placeholder="Search gifs"
            value={this.state.search}
            onChange={this.handleChange}
          />
        </Form>
      </Header>
    );
  }
}
