// The game's content, in play order (shuffled once; everyone gets this order).
// img: file in photos/ · year: year taken · lat/lng: where
// place: name shown on the reveal · caption: the one-liner shown after she guesses
window.GAME = {
  title: "ElizaGuessr",
  minYear: 2007, // year slider starts here (the year she was born)
  rounds: [
    { img: "photos/photo-6.jpg", year: 2018, lat: 35.4967, lng: 23.9554, place: "Dim. Katsifaraki, Galatas, Crete", caption: "Exploring Crete" },
    { img: "photos/photo-4.jpg", year: 2025, lat: 42.4057, lng: 19.8152, place: "Valbona Pass, Albania", caption: "Hiking Theth in Albania" },
    { img: "photos/photo-10.jpg", year: 2025, lat: 41.1456, lng: -8.6026, place: "Av. de Rodrigues de Freitas, Porto", caption: "Are we models?" },
    { img: "photos/photo-5.jpg", year: 2024, lat: 52.253, lng: 21.0414, place: "Brzeska Street, Praga, Warsaw", caption: "Visiting Praga in Warsaw, to see some BVMs" },
    { img: "photos/photo-1.jpg", year: 2014, lat: 50.957, lng: -2.062, place: "Larmer Tree Gardens", caption: "End of the Road festival" },
    { img: "photos/photo-8.jpg", year: 2022, lat: 51.5152, lng: -0.1418, place: "Oxford Circus, London", caption: "Londinium" },
    { img: "photos/photo-9.jpg", year: 2026, lat: 53.3921, lng: -1.4738, place: "Yellow Arch Studios, Sheffield", caption: "Halloween unicorns" },
    { img: "photos/photo-2.jpg", year: 2020, lat: 51.3398, lng: -1.9924, place: "31 Fruitfields Close, Devizes", caption: "Heading to a climate strike" },
    { img: "photos/photo-3.jpg", year: 2025, lat: 51.231, lng: -2.3235, place: "Catherine Hill, Frome", caption: "The cobble wobble!" },
    { img: "photos/photo-7.jpg", year: 2021, lat: 53.6058, lng: -1.571, place: "Yorkshire Sculpture Park", caption: "Torn ligament and a big leg at Yorkshire Sculpture Park" }
  ]
};
