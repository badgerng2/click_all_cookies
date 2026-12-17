// Golden Cookie Clicker ES3
// Original by RainSlide
// Updated by BadgerNG
// Automatically click golden cookies and reindeers and wrath cookies. ES3 compatible.
// Version 1.0
// Updated 2026-12-16

// Cookie Clicker: https://orteil.dashnet.org/cookieclicker/

if (typeof Game !== "object" || Game === null || !Array.isArray(Game.shimmers)) {

	console.error(
		"Golden Cookie Clicker: Cookie Clicker API is not ready or invalid.\n" +
		"Please make sure you are running this script on a Cookie Clicker webpage, " +
		"and the page is fully loaded."
	);

} else {

	setInterval(function () {
		// When a shimmer is popped, it will be removed from Game.shimmers,
		// and affect the array index. We have to traverse reversely to migrate this.
		for (var i = Game.shimmers.length - 1; i >= 0; i--) {
			var shimmer = Game.shimmers[i];
			if (shimmer.type === "golden" || shimmer.type === "reindeer") {
				shimmer.pop();
			}
		}
	}, 500);

	typeof Game.Win === "function" &&
	Game.Win("Third-party");

}
