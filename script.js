let locationButton = document.getElementById("get-location");
let locationDiv = document.getElementById("location-details");

locationButton.onclick = function(){
    //Geolocation to get geogaphical position
    if(navigator.geolocation){
        //return position
        navigator.geolocation.getCurrentPosition(showLocation,checkError);
    }else{
        //for old browsers
        locationDiv.innerText = "The browser does not support geoLocation";
    }
}

//Error Check
const checkError = (error) => {
    switch(error.code){
        case error.PERMISSION_DENIED :
            locationDiv.innerText = "Please allow acces to location";
            break;
            case error.POSITION_UNVAIABLE:
                locationDiv.innerText = "Location Information unvaiable";
                break;
                case error.TIMEOUT:
                    locationDiv.innerText = "The request to get user location timed out";
    }
};

const showLocation = async(position) => {
    let response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`);
    let data = await response.json();
    locationDiv.innerText = `${data.address.city}, ${data.address.country}`;
};