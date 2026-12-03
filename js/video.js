var video;

window.addEventListener("load", function() {
	video = document.querySelector("#player1"); // select the video using the id of player1
	console.log("Good job opening the window");

	video.autoplay = false; // turn off autoplay
	video.loop = false; // turn off loop

	document.querySelector("#play").addEventListener("click", function() { // add event listener to play button
		console.log("Play Video");
		video.play();
		document.querySelector("#volume").textContent = Math.round(video.volume * 100) + "%";
	});

	document.querySelector("#slider").addEventListener("input", function() { // add event listener to slider id 
		video.volume = Number(this.value) / 100; // Divide by 100 because the slider it out of 100 
		document.querySelector("#volume").textContent = this.value + "%";
	});

	document.querySelector("#pause").addEventListener("click", function() { // add event listener to pause button
		console.log("Pause Video");
		video.pause();
		document.querySelector("#volume").textContent = Math.round(video.volume * 100) + "%";
	});

	document.querySelector("#slower").addEventListener("click", function() { // Keep 90% of the current speed to slow down by 10% incrementally
		video.playbackRate *= 0.9;
		console.log(video.playbackRate);
	});

	document.querySelector("#faster").addEventListener("click", function() { // Divide by 0.9 to undo one slowdown proportional
		video.playbackRate /= 0.9;
		console.log(video.playbackRate);
	});

	document.querySelector("#skip").addEventListener("click", function() {  // Go back to the start if the skip would pass the end.
		if (video.currentTime + 10 > video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime += 10;
		}
		console.log("Current location: " + video.currentTime);
	});

	document.querySelector("#mute").addEventListener("click", function() { // add event listener to mute button
		if (video.muted) {
			video.muted = false;
			document.querySelector("#mute").textContent = "Mute";
		} else {
			video.muted = true;
			document.querySelector("#mute").textContent = "Unmute";
		}
		console.log("Muted", video.muted);
	});

	document.querySelector("#vintage").addEventListener("click", function() { // add event listener to vintage button
		video.classList.add("oldSchool"); 
		console.log("Vintage", video.classList.contains("oldSchool"));
	});

	document.querySelector("#orig").addEventListener("click", function() { // add event listener to original button
		video.classList.remove("oldSchool"); // remove the oldSchool class from the video
		console.log("Original", video.classList.contains("oldSchool"));
	});

});

// resources used: https://www.w3schools.com/tags/ref_av_dom.asp, https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement, https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener, I asked ChatGPT why clicking Original logged false, and it helped me understand that false meant the oldSchool class had been removed.
// The autograder said the volume was wrong after clicking Play, so I asked ChatGPT for help. It showed me how to display the current volume as a percentage in the Play listener.

