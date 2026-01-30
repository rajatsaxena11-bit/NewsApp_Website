import React, { Component } from 'react'
import NewsItems from './NewsItems'
import InfiniteScroll from 'react-infinite-scroll-component';

export default class Home extends Component {
  constructor() {
    super()
    this.state = {
      articles: [],
      totalResults: 0
    }
  }

  async getApiData() {
  let response = await fetch(
    `/api/news?q=${this.props.q}&language=${this.props.language}&page=1`
  );
  response = await response.json();

  if (response.status === "ok") {
    this.setState({
      articles: response.articles,
      totalResults: response.totalResults,
      page: 1
    });
  }
}

  // async getApiData() {
  //   let response = await fetch(`https://newsapi.org/v2/everything?q=${this.props.q}&language=${this.props.language}&page=1&pageSize=24&sortBy=publishedAt&apiKey=bb9037a0c9b249d5888d3c43c30b492a`)
  //   response = await response.json()
  //   if (response.status === "ok") {
  //     this.setState({
  //       articles: response.articles,
  //       totalResults: response.totalResults,
  //       page: 1
  //     })
  //   }
  // }

  // fetchData = async () => {
  //   this.setState({ page: this.state.page + 1 })
  //   let response = await fetch(`https://newsapi.org/v2/everything?q=${this.props.q}&language=${this.props.language}&page=${this.state.page}&pageSize=24&sortBy=publishedAt&apiKey=bb9037a0c9b249d5888d3c43c30b492a`)
  //   response = await response.json()
  //   if (response.status === "ok") {
  //     this.setState({
  //       articles: this.state.articles.concat(response.articles),
  //       page: 1
  //     })
  //   }
  // }

  fetchData = async () => {
  let nextPage = this.state.page + 1;

  let response = await fetch(
    `/api/news?q=${this.props.q}&language=${this.props.language}&page=${nextPage}`
  );
  response = await response.json();

  if (response.status === "ok") {
    this.setState({
      articles: this.state.articles.concat(response.articles),
      page: nextPage
    });
  }
};

  componentDidMount() {
    this.getApiData()
  }
  componentDidUpdate(oldprops) {
    if (oldprops !== this.props)
      this.getApiData()
  }
  render() {
    return (
      <div className="container-fluid">
        <h3 className=' text-capitalize text-center'>{this.props.q} Article</h3>
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchData}
          hasMore={this.state.articles.length < this.state.totalResults}
          loader={
            <div className='my-5 text-center'>
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          }

        >
          <div className="row">
            {
              this.state.articles.map((item, index) => {
                return <NewsItems key={index}
                  title={item.title}
                  description={item.description}
                  url={item.url}
                  pic={item.urlToImage}
                  date={item.publishedAt}
                  source={item.source?.name}
                />
              })
            }
          </div>
        </InfiniteScroll>
      </div>
    )
  }
}
