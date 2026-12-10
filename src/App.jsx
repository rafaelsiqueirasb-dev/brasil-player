import React from 'react'

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>BRASIL <span>PLAYER</span></h2>

        <nav>
          <a className="active">Dashboard</a>
          <a> Anunciantes</a>
          <a>Estabelecimentos</a>
          <a>Telas</a>
          <a>Campanhas</a>
          <a>Biblioteca de mídias</a>
          <a>Configurações</a>
        </nav>

        <p className="version">BRASIL PLAYER v1.0</p>
      </aside>

      <main className="content">
        <header>
          <div>
            <h1>Painel administrativo</h1>
            <p>Bem-vindo ao BRASIL PLAYER</p>
          </div>
          <div className="admin">Administrador</div>
        </header>

        <section className="welcome">
          <h2>Sua rede de mídia indoor começa aqui.</h2>
          <p>Gerencie telas, anunciantes e campanhas em um só lugar.</p>
        </section>

        <section className="cards">
          <div className="card">
            <span>Anunciantes</span>
            <strong>0</strong>
          </div>

          <div className="card">
            <span>Estabelecimentos</span>
            <strong>0</strong>
          </div>

          <div className="card">
            <span>Telas cadastradas</span>
            <strong>0</strong>
          </div>

          <div className="card">
            <span>Campanhas ativas</span>
            <strong>0</strong>
          </div>
        </section>

        <section className="activity">
          <h2>Visão geral</h2>
          <p>Seu painel está pronto para receber os primeiros cadastros.</p>
        </section>
      </main>
    </div>
  )
}
