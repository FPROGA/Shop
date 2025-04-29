
export function chooseLocation() {
    const locationCity = document.querySelector('.location__city');
    const locationCityName= document.querySelector('.location__city-name');
    const sublinks = document.querySelectorAll('.location__sublink');

    sublinks.forEach(item =>{
    item.addEventListener('click', (e) => {
        console.log(e.currentTarget.textContent);
        console.log(locationCityName.textContent);
            if (e.currentTarget.textContent === "Оренбург"){
                locationCityName.textContent = "Оренбург";
            }
            else if(e.currentTarget.textContent === "Москва"){
                locationCityName.textContent = "Москва";
                console.log(locationCityName);
            }
            else if (e.currentTarget.textContent === "Санкт-Петербург") {
                locationCityName.textContent = "Санкт-Петербург";
            }
        locationCity.classList.remove('location__city--active');
    });
    })
    locationCity.addEventListener('click', (e) => {
        locationCity.classList.toggle('location__city--active');
    });
}

