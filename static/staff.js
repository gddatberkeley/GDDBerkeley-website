// Clicking a staff card opens a popup with the bio and quote.
document.addEventListener("DOMContentLoaded", function () {
	var dialog = document.createElement("dialog");
	dialog.className = "staff-dialog";
	dialog.innerHTML =
		'<button class="staff-dialog-close" aria-label="Close">&times;</button>' +
		'<div class="staff-dialog-head">' +
		'<img class="staff-dialog-img" alt="">' +
		'<div><p class="staff-dialog-name"></p><p class="staff-dialog-title"></p></div>' +
		"</div>" +
		'<p class="staff-dialog-bio"></p>' +
		'<p class="staff-dialog-quote"></p>';
	document.body.appendChild(dialog);

	function part(name) {
		return dialog.querySelector(".staff-dialog-" + name);
	}

	function open(card) {
		var d = card.dataset;
		part("img").src = d.img;
		part("name").textContent = d.name;
		part("title").textContent = d.title;
		part("bio").textContent = d.bio || "No bio yet.";
		part("bio").classList.toggle("staff-dialog-empty", !d.bio);
		part("quote").textContent = "Quote: " + d.quote;
		part("quote").hidden = !d.quote;
		dialog.showModal();
	}

	document.querySelectorAll(".staff-card-clickable").forEach(function (card) {
		card.addEventListener("click", function () {
			open(card);
		});
		card.addEventListener("keydown", function (e) {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				open(card);
			}
		});
	});

	part("close").addEventListener("click", function () {
		dialog.close();
	});
	// A click on the dimmed area outside the box lands on the dialog element itself.
	dialog.addEventListener("click", function (e) {
		if (e.target === dialog) dialog.close();
	});
});
