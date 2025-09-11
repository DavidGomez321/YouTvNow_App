const $ = (id) => document.querySelector(id);


// Sections
const headerSection = $("#header");
const trendMovieSection = $("#trendSection");
const trendTvSection = $("#trendSectionTv");
const categorySection = $("#categorySection");
const movieDetailSection = $("#movieDetail");

// Lists / Containers
const navSection = $(".nav_section");
const trendMovieListContainer = $(".trend_movieList_container");
const trendTvListContainer = $(".trend_TvList_container");
const categoryMovies = $(".category_movies");
const relatedMoviesScrollContainer = $(".relatedMovies-scrollContainer");
const randomListContainer = $("#randomList");

// Elements
const searchForm = $(".searchbar");
const searchInput = $("#search");
const searchButton = $("#searchBtn")
const arrowBtn = $(".header-arrow");
const trendMoviesInfoBtn = $(".trend_movies_info");
const trendMoviesInfoTvBtn = $(".trend_movies_infoTv");
const categoryText = $(".category_text");
const headerTitleMain = $(".headerTitleMain");
const headerTitle = $(".header-title");
const headerTitleCategoryView = $(".header-title--categoryView");
const movieDetailScore = $(".movieDetail-score");
const movieDetailTitle = $(".movieDetail-title");
const movieDetailDescription = $(".movieDetail-description");
const categoriesListDetail = $(".categories-list");