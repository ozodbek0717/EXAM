const movies = [
    {
      title: "Along For The Ride",
      img: "movies/m1.png",
      desc: "Romantic drama about love and life.",
      genre: "Romance, Drama",
      rating: 7.5
    },
    {
      title: "Red Notice",
      img: "movies/m2.png",
      desc: "Action comedy about art thieves.",
      genre: "Action, Comedy",
      rating: 8.1
    },
    {
      title: "Legacies",
      img: "movies/m3.png",
      desc: "Supernatural fantasy series.",
      genre: "Fantasy, Drama",
      rating: 7.9
    },
    {
      title: "The White Queen",
      img: "movies/m4.png",
      desc: "Historical royal drama.",
      genre: "History, Drama",
      rating: 8.0
    },
  
    {
      title: "Movie 5",
      img: "movies/m5.png",
      desc: "Interesting movie story.",
      genre: "Drama",
      rating: 7.2
    },
    {
      title: "Movie 6",
      img: "movies/m6.png",
      desc: "Amazing adventure movie.",
      genre: "Adventure",
      rating: 7.8
    }
    
    
  ];
  
  const grid = document.getElementById("movieGrid");
  const modal = document.getElementById("movieModal");
  
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalGenre = document.getElementById("modalGenre");
  const modalRating = document.getElementById("modalRating");
  
  const closeBtn = document.querySelector(".close");
  
  
  
  movies.forEach(movie => {
  
    const card = document.createElement("div");
    card.classList.add("movie-card");
  
    const img = document.createElement("img");
    img.src = movie.img;
  
    card.appendChild(img);
    grid.appendChild(card);
  
  
  
    card.addEventListener("click", () => {
  
      modalImg.src = movie.img;
      modalTitle.textContent = movie.title;
      modalDesc.textContent = movie.desc;
      modalGenre.textContent = movie.genre;
      modalRating.textContent = movie.rating;
  
      modal.style.display = "flex";
    });
  
  });
  
  
  
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
  
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
  