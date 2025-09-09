import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../styles/delivery.css';
import { MenuItem } from '../components/MenuItem';
import { menuItems, categories } from '../data/menu';

export function Home() {
  const [minutes, setMinutes] = useState(42);
  const [seconds, setSeconds] = useState(38);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(s => {
        if (s === 0) {
          setMinutes(m => {
            if (m === 0) return 0;
            return m - 1;
          });
          return 59;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (item: any) => {
    console.log('Adding to cart:', item);
  };

  return (
    <>
      <div id="opacidade" className="fechar"></div>
      <div>
        <header id="topo">
          <div className="cover main" style={{
            backgroundImage: 'url(/images/fundo2.png)'
          }}>
            <div className="logo">
              <figure>
                <img src="/images/logo-sushi.jpeg" alt="Sushi Express" title="Sushi Express" />
              </figure>
            </div>
            <div className="borda"></div>
          </div>
          <div className="container">
            <div className="info">
              <h1>Sushi Delivery</h1>
              <div className="icones">
                <a href="https://www.instagram.com/" title="Instagram" target="_blank">
                  <i className="fab fa-instagram"></i>
                </a>
                <a className="informacoes" href="#info" title="Info">
                  <i className="fa-solid fa-info"></i>
                </a>
              </div>
              <div className="detalhe">
                <span><i className="fa-solid fa-coins"></i> Pedido Mínimo
                  <b>R$ 10,00</b></span>
                <div>
                  <span><i className="fa-solid fa-motorcycle"></i> <b>40-60</b> min</span> • <span style={{ color: '#077c22' }}>Grátis</span>
                </div>
              </div>
              <div className="detalhe" style={{ gap: '3px' }}>
                <i className="fa fa-map-marker-alt" aria-hidden="true"></i><span id="localCidade">Cidade</span> -
                <span id="localEstado">UF</span> • 1,6km de você
              </div>
              <div className="detalhe">
                <i className="fa fa-star" aria-hidden="true"></i><b>4,8</b> (136 avaliações)
              </div>
              <div className="aberto">
                <i className="fa-solid fa-circle btn-pisca"></i>
                <span id="status-loja">ABERTO</span>
              </div>
            </div>
          </div>
          <div id="menuCategorias">
            <div className="container">
              <div className="categorias">
                <a href="#pague-1-leve-2" title="Pague 1, Leve 2">
                  Pague 1, Leve 2
                </a>
              </div>
            </div>
          </div>
        </header>

        <main id="lista" style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="alert alert-success">
              <b>Entrega Grátis</b> para <b id="localCidade">sua região</b>!
            </div>

            {/* Timer Section */}
            <div 
              className="alert alert-success" 
              style={{
                color: '#ff0000',
                outline: '2px solid #ff0000',
                backgroundColor: 'rgb(255, 217, 217)'
              }}
            >
              <b>A promoção vai acabar em:</b>
              <div className="countdown" style={{ marginTop: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '15px' }}>
                  <div className="box" style={{
                    background: '#ff0000',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    color: 'white',
                    minWidth: '100px',
                    textAlign: 'center'
                  }}>
                    <span style={{ fontSize: '24px', fontWeight: 'bold', display: 'block' }}>
                      {String(minutes).padStart(2, '0')}
                    </span>
                    <p style={{ fontSize: '14px', marginTop: '5px' }}>Minutos</p>
                  </div>
                  <div className="box" style={{
                    background: '#ff0000',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    color: 'white',
                    minWidth: '100px',
                    textAlign: 'center'
                  }}>
                    <span style={{ fontSize: '24px', fontWeight: 'bold', display: 'block' }}>
                      {String(seconds).padStart(2, '0')}
                    </span>
                    <p style={{ fontSize: '14px', marginTop: '5px' }}>Segundos</p>
                  </div>
                </div>
                <a 
                  href="#pague-1-leve-2" 
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    color: '#5b0e5c',
                    display: 'inline-block',
                    textDecoration: 'none',
                    fontWeight: 'bold'
                  }}
                >
                  Comprando hoje, leve 1 sobremesa grátis ❤️
                </a>
              </div>
            </div>

            {/* Menu Items Section */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4">Pague 1, Leve 2</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {menuItems.map((item) => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>

            {/* Categories Sections */}
            {categories.map((category) => (
              <div key={category.id} className="mt-8">
                <h2 className="text-xl font-semibold mb-4">{category.name}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((item) => (
                    <MenuItem
                      key={item.id}
                      item={item}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}