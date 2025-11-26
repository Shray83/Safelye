function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 12.9716, lng: 77.5946 }, // Example coordinates
    zoom: 12,
  });

  const marker = new google.maps.Marker({
    position: { lat: 12.9716, lng: 77.5946 },
    map: map,
    title: "Safety Location",
  });
}

window.initMap = initMap;

