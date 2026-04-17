outdatedBrowserRework({
    browserSupport: {
		Chrome: 94, // Includes Chrome for mobile devices
		Edge: 94,
		Safari: 13,
		"Mobile Safari": 13,
		Firefox: 94,
		Opera: 80,
		Vivaldi: 1,
		// You could specify minor version too for those browsers that need it.
		Yandex: { major: 12, minor: 10 },
		// You could specify a version here if you still support IE in 2017.
		// You could also instead seriously consider what you're doing with your time and budget
		IE: false
	},
	requireChromeOnAndroid: false,
	isUnknownBrowserOK: true,
	messages: {
		en: {
			outOfDate: "Your browser is out of date!",
			unsupported: "Your browser is not supported!",
			update: {
				web: "Please update your browser to view this website correctly.",
				googlePlay: "Please install Chrome from Google Play",
				appStore: "Please update iOS from the Settings App"
			},
			// You can set the URL to null if you do not want a clickable link or provide
			// your own markup in the `update.web` message.
			url: null,
			callToAction: "Update my browser now",
			close: "Close"
		}
	}
});