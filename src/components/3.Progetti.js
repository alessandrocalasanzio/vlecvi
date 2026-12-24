import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Carousel, Card } from 'react-bootstrap';

import { Link } from 'react-router-dom';

import vlecvihurst from '../img/Progetti/vlecvi/sfondoVlecvi.jpg';
import fotoJanay from '../img/Progetti/Janay/Presentazione IG Janay/Img Instagram/1.Janay.png';
import fotoJanayOrizzontale from '../img/Progetti/Janay/sito-1-janay.png';




const Progetti = () => {
  return (
    <div>
      <Container fluid>
        <Row>

          <Col className=" ProgettiColonna">
          <div data-aos="fade-right">

          <Carousel className="hideCarouselControls" interval={4000} pause={false} >

        <Carousel.Item>
                 <Card className='marginiCard' style={{ textAlign: "center" }}>
                   {/* Copertina: orizzontale da tablet in su, verticale su telefono (card stretta e alta) */}
                   <picture>
                     <source media="(min-width: 768px)" srcSet={fotoJanayOrizzontale} />
                     <Card.Img variant="top" src={fotoJanay} className='imgBordi2 imgCopertina' alt="Janay, copertina" />
                   </picture>
                   <span className="badge bg-light text-dark ms-auto"> Progetto</span>
                   <Card.Body className='posizioneTesto'>
                     <Card.Title>Janay - Segretario AI personale</Card.Title>
                     <Card.Text>
                    Un segretario AI personale con un cruscotto privato e regole decise da me.
                    </Card.Text>
                    <Link to="/janay" className='buttonRadius btn btn-dark buttonSpacing'>Apri il Progetto</Link>
                   </Card.Body>
                 </Card>
               </Carousel.Item>

        <Carousel.Item>
                 <Card className='marginiCard' style={{ textAlign: "center" }}>
                   <Card.Img variant="top" src={vlecvihurst} className='imgBordi2' />
                   <span className="badge bg-light text-dark ms-auto"> Progetto</span>
                   <Card.Body className='posizioneTesto'>
                     <Card.Title>VlecviBot - Dolcevita</Card.Title>
                     <Card.Text>
                    Progetto inerente la costruzione di un software algoritmico per operare sui mercati finanziari in particolare sul mercato dell'oro.
                    </Card.Text>
                    <Link to="/vlecvibot" className='buttonRadius btn btn-dark buttonSpacing'>Apri il Progetto</Link>
                   </Card.Body>
                 </Card>
               </Carousel.Item>
               

            


            </Carousel>
            </div>
            


          </Col>
         
          <Col id="ColHover" className=' thumb1 colRight ' md={2}>
            <div data-aos="fade-left">
            <Link to="progetti">
              <h1 className='vertical-rl1'><small className='more'>More to</small> Progetti</h1>
            </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Progetti;
