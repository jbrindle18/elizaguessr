// The game's content. Swap the sample rounds for real ones:
// img: file in photos/ · year: year taken · lat/lng: where (right-click a spot in Google Maps to copy them)
// place: name shown on the reveal · caption: the one-liner shown after she guesses
window.GAME = {
  title: "When & Where",
  intro: "Five photos. For each one, guess the year it was taken and drop a pin where you think it was.",
  sample: true, // set to false once the real photos are in
  rounds: [
    { img: "photos/sample-1.svg", year: 2004, lat: 53.3811, lng: -1.4701, place: "Sheffield", caption: "Sample caption: first day at big school." },
    { img: "photos/sample-2.svg", year: 2011, lat: 54.4858, lng: -0.6206, place: "Whitby", caption: "Sample caption: chips, gulls, regret." },
    { img: "photos/sample-3.svg", year: 2015, lat: 55.9533, lng: -3.1883, place: "Edinburgh", caption: "Sample caption: Fringe week, no sleep." },
    { img: "photos/sample-4.svg", year: 2018, lat: 41.3874, lng: 2.1686, place: "Barcelona", caption: "Sample caption: the sunburn trip." },
    { img: "photos/sample-5.svg", year: 2023, lat: 51.5072, lng: -0.1276, place: "London", caption: "Sample caption: the missed last train." }
  ]
};
