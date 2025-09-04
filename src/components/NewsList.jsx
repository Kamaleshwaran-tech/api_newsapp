
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import DummyImage from '../images/News+article.png'


const NewsList = ({title,description,src,url}) => {
  return (
  
   <div className='d-inline-block'>  
    <Card className=' mb-4 d-inline-block mx-3 my-3 px-3 py-3'  style={{maxWidth:'345px' }} >
      <Card.Img style={{height:'200px' ,width:'300px'}} variant="top" src={src?src: DummyImage  }/>
      <Card.Body>
        <Card.Title>{title.slice(0,50)}</Card.Title>
        <Card.Text>
            {description?description.slice(0,60): "zxcvbnm, wertyui ertyuiosxdcfv xcvbnm dfghjk wertyui zxcvbn ertyu"}
        </Card.Text>
        <Button variant="primary" href={url}>Read more..</Button>
      </Card.Body>
    </Card>
   </div>     
   
  )
}

export default NewsList
