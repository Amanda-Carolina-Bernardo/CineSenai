import { useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard"; //.. -> Subi uma pasta

//tratar a informação recebida
const GENERO_LABELS = {
  ACAO: "Ação",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
  ANIME: "Anime",
};

const filmes = [
  {
    id: 1,
    titulo: "Duna: Parte Dois",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 166,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    descricao: "Paul Atreides une-se aos Fremen em busca de vingança.",
  },
  {
    id: 2,
    titulo: "Divertida Mente 2",
    genero: "ANIMACAO",
    duracaoMinutos: 96,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    descricao: "Riley entra na adolescência e novas emoções chegam.",
  },
  {
    id: 3,
    titulo: "Oppenheimer",
    genero: "DRAMA",
    duracaoMinutos: 180,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    descricao: "A história do pai da bomba atômica.",
  },
  {
    id: 4,
    titulo: "Interestelar",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 169,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    descricao:
      "Exploradores viajam através de um buraco de minhoca para salvar a humanidade.",
  },
  {
    id: 5,
    titulo: "Parasita",
    genero: "DRAMA",
    duracaoMinutos: 132,
    // confirmado em busca
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    descricao: "Uma família pobre se infiltra na vida de uma família rica.",
  },
  {
    id: 6,
    titulo: "Homem-Aranha: No Aranhaverso",
    genero: "ANIMACAO",
    duracaoMinutos: 117,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    descricao: "Miles Morales descobre um multiverso de heróis aranha.",
  },
  {
    id: 7,
    titulo: "Blade Runner 2049",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 164,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    descricao:
      "Um novo replicante descobre um segredo que pode mudar a sociedade.",
  },
  {
    id: 8,
    titulo: "Matrix",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 136,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    descricao: "Um hacker descobre que a realidade é uma simulação.",
  },
  {
    id: 9,
    titulo: "O Poderoso Chefão",
    genero: "DRAMA",
    duracaoMinutos: 175,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    descricao: "A saga de uma família mafiosa e a sucessão do poder.",
  },
   {
    id: 10,
    titulo: "Batman: O Cavaleiro das Trevas",
    genero: "ACAO",
    duracaoMinutos: 152,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    descricao: "Batman enfrenta o Coringa, que mergulha Gotham no caos.",
  },
  {
    id: 11,
    titulo: "A Origem",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 148,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
    descricao: "Um ladrão invade sonhos para plantar uma ideia na mente de um alvo.",
  },
  {
    id: 12,
    titulo: "Pulp Fiction: Tempo de Violência",
    genero: "DRAMA",
    duracaoMinutos: 154,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    descricao: "Histórias de criminosos de Los Angeles se cruzam de forma inesperada.",
  },
  {
    id: 13,
    titulo: "Forrest Gump: O Contador de Histórias",
    genero: "DRAMA",
    duracaoMinutos: 142,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    descricao: "Um homem de bom coração atravessa décadas marcantes da história americana.",
  },
  {
    id: 14,
    titulo: "Um Sonho de Liberdade",
    genero: "DRAMA",
    duracaoMinutos: 142,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    descricao: "Um banqueiro condenado injustamente encontra esperança na prisão.",
  },
  {
    id: 15,
    titulo: "A Viagem de Chihiro",
    genero: "ANIMACAO",
    duracaoMinutos: 125,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    descricao: "Uma menina fica presa em um mundo de espíritos e precisa salvar os pais.",
  },
  {
    id: 16,
    titulo: "Toy Story",
    genero: "ANIMACAO",
    duracaoMinutos: 81,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    descricao: "Os brinquedos de Andy ganham vida quando os humanos não estão olhando.",
  },
  {
    id: 17,
    titulo: "Gladiador",
    genero: "ACAO",
    duracaoMinutos: 155,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    descricao: "Um general romano traído busca vingança como gladiador.",
  },
  {
    id: 18,
    titulo: "Coringa",
    genero: "DRAMA",
    duracaoMinutos: 122,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    descricao: "A origem sombria de Arthur Fleck, um comediante fracassado de Gotham.",
  },
  {
    id: 19,
    titulo: "Avatar",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 162,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    descricao: "Um ex-fuzileiro se une aos nativos de Pandora em um conflito pelo planeta.",
  },
    {
    id: 20,
    titulo: "Titanic",
    genero: "DRAMA",
    duracaoMinutos: 195,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    descricao: "Um romance improvável nasce a bordo do navio que está prestes a naufragar.",
  },
  {
    id: 21,
    titulo: "O Senhor dos Anéis: A Sociedade do Anel",
    genero: "ACAO",
    duracaoMinutos: 178,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/56zTpe2xvaA4alU51sRWPoKPYZy.jpg",
    descricao: "Frodo inicia a jornada para destruir o Um Anel e salvar a Terra-média.",
  },
  {
    id: 22,
    titulo: "Mad Max: Estrada da Fúria",
    genero: "ACAO",
    duracaoMinutos: 120,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    descricao: "Em um deserto pós-apocalíptico, Furiosa foge de um tirano com a ajuda de Max.",
  },
  {
    id: 23,
    titulo: "Vingadores: Ultimato",
    genero: "ACAO",
    duracaoMinutos: 181,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    descricao: "Os heróis restantes se reúnem para desfazer o estrago causado por Thanos.",
  },
  {
    id: 24,
    titulo: "O Rei Leão",
    genero: "ANIMACAO",
    duracaoMinutos: 88,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    descricao: "Simba, exilado após a morte do pai, precisa voltar para reivindicar seu reino.",
  },
  {
    id: 25,
    titulo: "Jurassic Park: Parque dos Dinossauros",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 127,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    descricao: "Um parque com dinossauros clonados foge do controle e ameaça os visitantes.",
  },
  {
    id: 26,
    titulo: "Whiplash: Em Busca da Perfeição",
    genero: "DRAMA",
    duracaoMinutos: 107,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    descricao: "Um jovem baterista é levado ao limite por um professor implacável.",
  },
  {
    id: 27,
    titulo: "Clube da Luta",
    genero: "DRAMA",
    duracaoMinutos: 139,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    descricao: "Um homem insone cria um clube secreto de lutas ao lado de um vendedor de sabão.",
  },
  {
    id: 28,
    titulo: "Shrek",
    genero: "ANIMACAO",
    duracaoMinutos: 90,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg",
    descricao: "Um ogro rabugento embarca em uma missão para resgatar uma princesa.",
  },
  {
    id: 29,
    titulo: "Os Incríveis",
    genero: "ANIMACAO",
    duracaoMinutos: 115,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
    descricao: "Uma família de super-heróis aposentados precisa voltar à ativa para salvar o mundo.",
  },
  {
    id: 30,
    titulo: "Viva: A Vida é uma Festa",
    genero: "ANIMACAO",
    duracaoMinutos: 105,
    // não verificado
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    descricao: "Miguel viaja à Terra dos Mortos para descobrir a história de sua família.",
  },
];


export const Home = () => {

  const [search, setSearch] = useState ("");
  const [selectedGenre, setSelectedGenre] = useState ("");
  const [activeIndex, setActiveIndex] = useState (0);

  const featuredMovies = filmes.slice(0, 5); //slice corta o array nos primeiros 5
  const featuredMovie = featuredMovies [activeIndex] //variavel guarda o card mais atual
  
  const filteredFilmes = filmes.filter ((filme)=> {

    const matchesSearch = filme.titulo.toLowerCase().includes(search.toLocaleLowerCase()) || (filme.descricao && filme.descricao.toLowerCase().includes(search.toLowerCase()));

    const matchesGenre = selectedGenre === "" || filme.genero === selectedGenre

    return matchesSearch && matchesGenre;
  })


  return (
    <div className="container">

    {featuredMovie && (
      <div 
      className="featured-banner"
      key={featuredMovie.id}
      style={{backgroundImage: featuredMovie.urlPoster ? `url(${featuredMovie.urlPoster})`: 'none'}} //primeira chave ->  java, segunda chave-> css
      >
        <div className="featured-content">
          <span className="badge badge-primary fetured-badge">Em Destaque</span>
          <h1 className="fetured-title">{featuredMovie.titulo}</h1>
          <p className="featured-desc">
            {featuredMovie.descricao ? featuredMovie.descricao.substring(0, 180) + ".." : "Sem descrição disponível."}
          </p>
          
          <div className="featured-actions">
            <span className="featured-meta">
              <strong>Duração:</strong> {featuredMovie.duracaoMinutos} min
            </span>

            <span className="badge badge-success">
              {GENERO_LABELS[featuredMovie.genero] || featuredMovie.genero}
            </span>

            <a href={`/sessoes?filmeId=${featuredMovie.id}`} className="btn btn-primary featured-cta"> Ver sessões</a>
          </div>
        </div>

        {featuredMovies.length > 1 && (
          <div className="featured-dots">
            {featuredMovies.map((filme, index)=> (
              <button 
              key={filme.id}
              type="button"
              className= {'featured-dot' + (index === activeIndex ? 'featured-dot--active' : '')}
              aria-label={`Mostrar destaque ${filme.titulo}`}
              onClick={()=> setActiveIndex(index)}
              />
            ))}

          </div>
        )}
      </div>
    )}

      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso Catálogo</h2>
      </div>

      <div className="catalog-filters">
        <div className="filter-search">
          <input type="text" 
          className="form-control"
          placeholder="Pesquisar filmes por título ou descrição..."
          value = {search}
          onChange= {(e)=> setSearch(e.target.value)}
          />
        </div>

        <div className="filter-genre">
          <select 
          className="form-control"
          value={selectedGenre}
          onChange={(e)=> setSelectedGenre(e.target.value)}
          >
            <option value=""> Todos os Gêneros</option>
            {Object.entries(GENERO_LABELS).map (([value, label])=> (
              <option key= {value} value= {value}>{label}</option>
            ))}
          </select>

          {(search !== "" || selectedGenre !== "") && ( 
            <button className="btn btn-secondary" onClick={()=> {setSearch(""); selectedGenre("");}}> 
            Limpar🧹
            </button>
            ) }
        </div>

        
          
      </div>

      {/* <div className="movie-grid">
              {filmes.map((filme)=> (
                    <FilmeCard
                    key={filme.id}
                    titulo={filme.titulo}
                    genero= {GENERO_LABELS [filme.genero] || filme.genero}
                    duracaoMinutos={filme.duracaoMinutos}
                    urlPoster={filme.urlPoster}
                    descricao={filme.descricao}
                    />
                ))}
            </div> */}
      
      <p> {filmes.length} {filmes.length === 1 ? "filme": "filmes"} em cartaz.</p>

      {filteredFilmes.length > 0 ? (

        <div className="movie-grid">
          {filteredFilmes.map((filme) => (
            <FilmeCard
              key={filme.id}
              titulo={filme.titulo}
              genero={GENERO_LABELS[filme.genero] || filme.genero}
              duracaoMinutos={filme.duracaoMinutos}
              urlPoster={filme.urlPoster}
              descricao={filme.descricao}
            />
          ))}
        </div>
      ) : (
        <div className="glass home-empty">
          <svg
            className="home-empty-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>

          <h3 className="home-empty-title">Nenhum filme encontrado</h3>
          <p className="home-empty-title">
            Tente alterar os termos da busca ou selecionar outro gênero.
          </p>
        </div>
      )}
    </div>
  );
};
