let page = 1;
let maxPage;
let infiniteScroll;

window.addEventListener('DOMContentLoaded', navigator, false)
window.addEventListener('hashchange', navigator, false)
//window.addEventListener('scroll', infiniteScroll, false);

searchButton.addEventListener('click', () => {

    location.hash = '#search=' + searchInput.value;
})

trendMoviesInfoBtn.addEventListener('click', () => {
    location.hash = '#trends';
})

trendMoviesInfoTvBtn.addEventListener('click', () => {
    location.hash = '#trends';
})

arrowBtn.addEventListener('click', () => {
    //history.back();
    location.hash = '#home';
});


function navigator() {
    console.log(location);

    if (infiniteScroll) {
        window.removeEventListener('scroll', infiniteScroll,);
        infiniteScroll = undefined;
    }

    if (location.hash.startsWith('#trends')) {
        trendsPage();
    } else if (location.hash.startsWith('#search=')) {
        searchPage();
    } else if (location.hash.startsWith('#movie=')) {
        MovieDetailsPage();
    }
    else if (location.hash.startsWith('#category=')) {
        categoryPage();
    } else {
        homePage();
    }

    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;

    console.log('Infinete scroll:', infiniteScroll)
    if (infiniteScroll) {
        window.addEventListener('scroll', infiniteScroll);
    }
}

function homePage() {
    console.log('home');

    headerSection.classList.remove('header-container--long');
    headerSection.style.background = '';
    arrowBtn.classList.add('inactive');
    arrowBtn.classList.remove('header-arrow--white');
    headerTitleMain.classList.remove('inactive');
    headerTitle.classList.remove('inactive');
    headerTitleCategoryView.classList.add('inactive');
    searchForm.classList.remove('inactive');
    lenguajeSelector.classList.remove('inactive');

    trendMovieSection.classList.remove('inactive');
    trendTvSection.classList.remove('inactive');
    categorySection.classList.remove('inactive');
    randomListContainer.classList.remove('inactive');
    movieDetailSection.classList.add('inactive');

    const childrenLiked = Array.from(likedContainer.children);
    if(!childrenLiked.length){
        likedMoviesSection.classList.add('inactive');
    } else{
        likedMoviesSection.classList.remove('inactive');
    }



    const childrenTrendsPreview = Array.from(trendMovieListContainer.children || trendTvListContainer.children);
    if (!childrenTrendsPreview.length) {
        getTrendMoviesPreview();
        getTrendTvPreview();
    }



    infiniteScroll = getPageMovies;
    getlikedMovies();
}

function categoryPage() {


    headerSection.classList.remove('header-container--long');
    headerSection.style.background = '';
    arrowBtn.classList.remove('inactive');
    arrowBtn.classList.remove('header-arrow--white');
    headerTitleMain.classList.add('inactive');
    headerTitle.classList.remove('inactive');
    headerTitleCategoryView.classList.remove('inactive');
    searchForm.classList.add('inactive');

    trendMovieSection.classList.add('inactive');

    trendTvSection.classList.add('inactive');
    categorySection.classList.add('inactive');
    likedMoviesSection.classList.add('inactive');
    lenguajeSelector.classList.add('inactive');
    randomListContainer.classList.remove('inactive');
    movieDetailSection.classList.add('inactive');

    const [_, categoryData] = location.hash.split("=")
    const [id, name] = categoryData.split("-");

    headerTitle.innerText = decodeURIComponent(name);;

    getMoviesCategory(id);
    infiniteScroll = getCategoryPage(id);

}

function MovieDetailsPage() {
    console.log('Navigating to movie details');

    headerSection.classList.add('header-container--long');
    headerSection.style.background = '';
    arrowBtn.classList.remove('inactive');
    arrowBtn.classList.add('header-arrow--white');
    headerTitleMain.classList.add('inactive');
    headerTitle.classList.add('inactive');
    headerTitleCategoryView.classList.add('inactive');
    searchForm.classList.add('inactive');

    trendMovieSection.classList.add('inactive');
    lenguajeSelector.classList.add('inactive');
    trendTvSection.classList.add('inactive');
    likedMoviesSection.classList.add('inactive');
    categorySection.classList.add('inactive');
    randomListContainer.classList.add('inactive');
    movieDetailSection.classList.remove('inactive');

    //    [Movie y Id]
    const [_, id] = location.hash.split("=")

    getMovieId(id)
    getSeriesId(id)


}

function searchPage() {
    console.log('Navigating to search');

    headerSection.classList.remove('header-container--long');
    headerSection.style.background = '';
    arrowBtn.classList.remove('inactive');
    arrowBtn.classList.remove('header-arrow--white');
    headerTitleMain.classList.add('inactive');
    headerTitle.classList.add('inactive');
    headerTitleCategoryView.classList.remove('inactive');
    searchForm.classList.remove('inactive');

    trendMovieSection.classList.add('inactive');
    lenguajeSelector.classList.add('inactive');
    trendTvSection.classList.add('inactive');
    likedMoviesSection.classList.add('inactive');
    categorySection.classList.add('inactive');
    randomListContainer.classList.remove('inactive');
    movieDetailSection.classList.add('inactive');

    const [_, query] = location.hash.split("=")
    getmoviesSearch(query);

    infiniteScroll = getPageMoviesSearch(query);

}

function trendsPage() {
    console.log('Navigating to trends');

    headerSection.classList.remove('header-container--long');
    headerSection.style.background = '';
    arrowBtn.classList.remove('inactive');
    arrowBtn.classList.remove('header-arrow--white');
    headerTitleMain.classList.add('inactive');
    headerTitle.classList.add('inactive');
    headerTitleCategoryView.classList.add('inactive');
    searchForm.classList.add('inactive');

    trendMovieSection.classList.add('inactive');
    lenguajeSelector.classList.add('inactive');
    trendTvSection.classList.add('inactive');
    categorySection.classList.add('inactive');
    likedMoviesSection.classList.add('inactive');
    randomListContainer.classList.remove('inactive');
    movieDetailSection.classList.add('inactive');


    infiniteScroll = getPageMovies;
}

getTrendMovies();
