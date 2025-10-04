import React, { Component } from "react";

import { GifSearch } from "./components/GifSearch/GifSearch.jsx";
import { GifList } from "./components/GifList/GifList.jsx";
import { Button } from "./components/Button/Button.jsx";
import { GlobalStyle } from "./GlobalStyle.js";
import { Main, Container } from "./App.js";
import { Loader } from "./components/Loader/Loader.jsx";

import axios from "axios";

class App extends Component {
  state = {
    gifs: [],
    isLoading: false,
    api: axios.create({
      baseURL: "https://api.giphy.com/v1/gifs/search",
    }),
    filter: "hi",
    page: 1,
    hasMore: true,
  };

  async getGifs() {
    try {
      const response = await this.state.api.get("", {
        params: {
          api_key: "8ueEyo6KOk22e1JdvOowyi5thE07NPVi",
          q: this.state.filter,
          limit: 25 * this.state.page,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Помилка:", error);
    }
  }

  async getGifsLeft() {
    try {
      const response = await this.state.api.get("", {
        params: {
          api_key: "8ueEyo6KOk22e1JdvOowyi5thE07NPVi",
          q: this.state.filter,
          limit: 25 * (this.state.page + 1),
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Помилка:", error);
    }
  }

  async componentDidUpdate(prevProps, prevState) {
    if (prevState.page !== this.state.page) {
      this.setState({ loading: true });

      const gifs = await this.getGifs();

      const data = await this.getGifsLeft();

      this.setState({
        gifs: gifs,
        loading: false,
        hasMore: data.length - this.state.page * 25 === 0 ? false : true,
      });
    }

    if (prevState.filter !== this.state.filter) {
      const gifs = await this.getGifs();

      const data = await this.getGifsLeft();

      this.setState({
        gifs: gifs,
        loading: false,
        hasMore: data.length - this.state.page * 25 === 0 ? false : true,
      });
    }
  }

  addPage = () => {
    this.setState((prevState) => ({
      page: prevState.page + 1,
    }));
  };

  async componentDidMount() {
    this.setState({ loading: true });

    const gifs = await this.getGifs();

    const data = await this.getGifsLeft();

    this.setState({
      gifs: gifs,
      loading: false,
      hasMore: data.length - this.state.page * 25 === 0 ? false : true,
    });
  }

  handleSearch = ({ search }) => {
    this.setState({ filter: search, page: 1, gifs: [] });
  };

  render() {
    return (
      <Main>
        <Container>
          {" "}
          <GlobalStyle />
        </Container>
        <Container>
          <GifSearch onSubmit={this.handleSearch} />
        </Container>
        <Container>
          <GifList gifs={this.state.gifs} />
        </Container>
        {this.state.isLoading && <Loader />}
        {this.state.hasMore === true && !this.state.isLoading ? (
          <Container>
            <Button addPage={this.addPage} />
          </Container>
        ) : (
          ""
        )}
      </Main>
    );
  }
}

export default App;
