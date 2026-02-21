const map = L.map("map").setView(
  [listing.geometry.coordinates[1], listing.geometry.coordinates[0]],
  12,
);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

console.log(listing.geometry.coordinates);

const redIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.marker([listing.geometry.coordinates[1], listing.geometry.coordinates[0]], {
  icon: redIcon,
})
  .addTo(map)
  .bindPopup(
    `<h4>${listing.title}</h4><p>Exact location will be provided after booking</p>`,
    {
      offset: L.point(0, -25),
    },
  );
