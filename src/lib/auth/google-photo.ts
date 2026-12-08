const GOOGLE_PHOTO_SIZE = /=s\d+-c$/;

/** Google serves the profile photo at any size through the address suffix; 96 px covers the 44 px avatar on a 2x screen. */
export default function avatarPhotoUrl(image: string): string {
	return image.includes("googleusercontent.com/") &&
		GOOGLE_PHOTO_SIZE.test(image)
		? image.replace(GOOGLE_PHOTO_SIZE, "=s96-c")
		: image;
}
