const GOOGLE_PHOTO_SIZE = /=s\d+-c$/;

function isGooglePhoto(image: string): boolean {
	try {
		return new URL(image).hostname.endsWith(".googleusercontent.com");
	} catch {
		return false;
	}
}

/** Google serves the profile photo at any size through the address suffix; 96 px covers the 44 px avatar on a 2x screen. */
export default function avatarPhotoUrl(image: string): string {
	return isGooglePhoto(image) && GOOGLE_PHOTO_SIZE.test(image)
		? image.replace(GOOGLE_PHOTO_SIZE, "=s96-c")
		: image;
}
