
const api = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    params: {
        "api_key": API_KEY,
        "language": "es-ES",
    },
    headers: {
        "Content-Type": "application/json;charset=utf-8",
    }
});

// Utils

const lazyLoader = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            let url = entry.target.getAttribute('data-img');
            entry.target.setAttribute('src', url);
        }
    });
});

function createMedia
    (movies, container, { uselazyLoader = false, clean = true } = {}) {
    if (clean) {
        container.innerHTML = "";
    }
    movies.forEach(mediaElement => {
        const mediaContainer = document.createElement("div");
        mediaContainer.classList.add("movie-container-trend");
        if (!mediaElement.poster_path) return;


        const mediaImg = document.createElement("img");
        mediaImg.classList.add("movie-img");
        mediaImg.setAttribute('alt', mediaElement.title);
        mediaImg.setAttribute(lazyLoader ? 'data-img' : 'src',
            "https://image.tmdb.org/t/p/w200" + mediaElement.poster_path);

        //mediaImg.addEventListener('error', () =>{
        // mediaContainer.classList.add('display:none');
        //})


        if (uselazyLoader) {
            lazyLoader.observe(mediaImg);
        }

        container.appendChild(mediaImg);
        mediaImg.addEventListener('click', () => {
            location.hash = '#movie=' + mediaElement.id;
        });
    });
}

function createCategory(category, container) {

    container.innerHTML = "";

    category.forEach(category => {
        const categoryitem = document.createElement("div");
        categoryitem.setAttribute('id', "id" + category.id); // Set the id here
        categoryitem.classList.add("category_item");
        const categoryTitle = document.createElement("h3");
        categoryTitle.classList.add("item_title");
        categoryTitle.setAttribute('id', "id" + category.id);
        categoryTitle.addEventListener('click', () => {
            location.hash = `#category=${category.id}-${category.name}`;
        })
        const categoryText = document.createTextNode(category.name);

        categoryTitle.appendChild(categoryText);
        categoryitem.appendChild(categoryTitle);
        container.appendChild(categoryitem);
    });
}

// Llamados a la API

async function getTrendMoviesPreview() {
    const { data } = await api("trending/movie/day");
    const media = data.results;
    console.log(media);


    createMedia(media, trendMovieListContainer, { uselazyLoader: true, clean: true });

}


async function getTrendTvPreview() {
    const { data } = await api("trending/tv/day");

    const media = data.results;
    createMedia(media, trendTvListContainer, { uselazyLoader: true, clean: true });
}


async function getCategoriesPreview() {
    const { data } = await api("genre/movie/list");
    const categories = data.genres;
    createCategory(categories, categoryMovies, { uselazyLoader: true, clean: true });


}


async function getMoviesCategory(id) {
    const { data } = await api("discover/movie", {
        params: {
            with_genres: id,
        }
    });
    window.scrollTo(0, 0);
    const media = data.results;
    maxPage = data.total_pages;
    randomListContainer.innerHTML = "";
    createMedia(media, randomListContainer, { uselazyLoader: true, clean: true });

}

function getCategoryPage(id) {
    return async function () {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

        const scrollComplete = (scrollTop + clientHeight >= scrollHeight - 15);

        const pageIsNotMax = (page < maxPage);

        if (scrollComplete && pageIsNotMax) {
            page++;
            const { data } = await api("discover/movie", {
                params: {
                    with_genres: id,
                    page,
                }
            });
            const media = data.results;
            createMedia(media, randomListContainer, { uselazyLoader: true, clean: false });
        }
    }
}


async function getmoviesSearch(query) {
    const { data } = await api("search/multi", {
        params: {
            query,
        }
    });

    const media = data.results;
    maxPage = data.total_pages;
    console.log(maxPage);
    window.scrollTo(0, 0);
    createMedia(media, randomListContainer, { uselazyLoader: true, clean: true });

}

function getPageMoviesSearch(query) {
    return async function () {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

        const scrollComplete = (scrollTop + clientHeight >= scrollHeight - 15);

        const pageIsNotMax = (page < maxPage);

        console.log('Scroll event fired!', {
            scrollTop, scrollHeight,
            clientHeight, scrollComplete, pageIsNotMax
        });

        if (scrollComplete && pageIsNotMax) {
            page++;
            const { data } = await api("trending/all/day", {
                params: {
                    query,
                    page,
                },
            });
            const media = data.results;
            createMedia(media, randomListContainer, { uselazyLoader: true, clean: false });
        }
    }
}

async function getTrendMovies() {
    const { data } = await api("trending/all/day");
    const media = data.results;

    maxPage = data.total_pages;

    createMedia(media, randomListContainer, { uselazyLoader: true, clean: true });

}


async function getPageMovies() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

    const scrollComplete = (scrollTop + clientHeight >= scrollHeight - 15);

    const pageIsNotMax = (page < maxPage);

    console.log('Scroll event fired!', {
        scrollTop, scrollHeight,
        clientHeight, scrollComplete, pageIsNotMax
    });

    if (scrollComplete && pageIsNotMax) {
        page++;
        const { data } = await api("trending/all/day", {
            params: {
                page,
            },
        });
        const media = data.results;
        createMedia(media, randomListContainer, { uselazyLoader: true, clean: false });
    }
}


async function getMovieId(id) {
    const { data: movie } = await api("movie/" + id);

    const mediaImg = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
    console.log(mediaImg)
    headerSection.style.background = `
        linear-gradient(
    180deg, 
    rgba(0, 0, 0, 0.35) 19.27%, 
    rgba(0, 0, 0, 0) 29.17%
    ),
    url(${mediaImg})
    `;


    movieDetailTitle.textContent = movie.title;
    movieDetailScore.textContent = movie.vote_count;
    movieDetailDescription.textContent = movie.overview;

    createCategory(movie.genres, categoriesListDetail);
    getRelatedMovies(id);
}

async function getSeriesId(id) {
    const { data: tv } = await api("tv/" + id);

    const mediaImg = "https://image.tmdb.org/t/p/w500" + tv.poster_path;
    console.log(mediaImg)
    headerSection.style.background = `
        linear-gradient(
    180deg, 
    rgba(0, 0, 0, 0.35) 19.27%, 
    rgba(0, 0, 0, 0) 29.17%
    ),
    url(${mediaImg})
    `;


    movieDetailTitle.textContent = tv.name;
    movieDetailScore.textContent = tv.vote_count;
    movieDetailDescription.textContent = tv.overview;

    createCategory(tv.genres, categoriesListDetail);
    getRelatedTv(id);
}




async function getRelatedMovies(id) {
    const { data } = await api(`movie/${id}/recommendations`);
    const relatedMovies = data.results;

    createMedia(relatedMovies, relatedMoviesScrollContainer, { uselazyLoader: true, clean: true });
}

async function getRelatedTv(id) {
    const { data } = await api(`tv/${id}/recommendations`);
    const relatedMovies = data.results;

    createMedia(relatedMovies, relatedMoviesScrollContainer, { uselazyLoader: true, clean: true });
}

getCategoriesPreview();



























