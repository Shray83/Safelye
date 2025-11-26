// example file: maps.js

function initMap() {
    const map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 12.9716, lng: 77.5946 }, // Example coordinates
        zoom: 10,
    });
}

window.initMap = initMap;
