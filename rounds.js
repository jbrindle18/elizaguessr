// The game's content. Swap the sample rounds for real ones:
// img: file in photos/ · year: year taken · lat/lng: where (right-click a spot in Google Maps to copy them)
// place: name shown on the reveal · caption: the one-liner shown after she guesses
window.GAME = {
  title: "When & Where",
  intro: "Five photos. For each one, guess the year it was taken and drop a pin where you think it was.",
  sample: true, // set to false once the real photos are in
  rounds: [
    { img: "photos/photo-1.jpg", year: 2014, lat: 50.957, lng: -2.062, place: "Larmer Tree Gardens", caption: "End of the Road festival" },
    { img: "photos/photo-2.jpg", year: 2020, lat: 51.3398, lng: -1.9924, place: "31 Fruitfields Close, Devizes", caption: "Heading to a climate strike" },
    { img: "photos/sample-3.svg", year: 2015, lat: 55.9533, lng: -3.1883, place: "Edinburgh", caption: "Sample caption: Fringe week, no sleep." },
    { img: "photos/sample-4.svg", year: 2018, lat: 41.3874, lng: 2.1686, place: "Barcelona", caption: "Sample caption: the sunburn trip." },
    { img: "photos/sample-5.svg", year: 2023, lat: 51.5072, lng: -0.1276, place: "London", caption: "Sample caption: the missed last train." }
  ]
};
