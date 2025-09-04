import React, { useEffect } from 'react'
import { Badge } from 'react-bootstrap'
import NewsList from './NewsList';

const News = ({categories}) => {
    const [articles, setArticles] = React.useState([]);

    useEffect(()=>{
        let url= `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_KEY}`;

        fetch(url) //js predefined fiunction
        .then(response => response.json())  //convert the url to json formate
        .then (data =>setArticles(data.articles))
        .then(err => console.error("Error is fetching:",err))
    },[categories])
  return (
    <div>
      <h3 className='text-center mt-3'>Latest  &nbsp;&nbsp;<Badge bg='dark'> News </Badge>  </h3>
      {/* map function to pass all my data in an  array */}
      {articles.map((news, index) =>{
        return <NewsList key={index} 
            title ={news.title}
            description = {news.description}
            src={news.urlToImage}
            url={news.url}
        />
      }
      )}
    </div>
  )
}

export default News
