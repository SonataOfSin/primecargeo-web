export interface GoogleReviewItem {
  author: string;
  rating: 5;
  text: string;
}

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/PrimeCarGeo/@41.6930929,44.8019041,17z/data=!4m8!3m7!1s0x40440dbdfa545127:0xe0469458ab11d1d7!8m2!3d41.6930929!4d44.8019041!9m1!1b1!16s%2Fg%2F11nw7srm6b";

export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 6;

/* Verbatim written reviews from PrimeCarGeo Google Maps listing (no profile images) */
export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: "cotne cxadaia",
    rating: 5,
    text: "Excellent service from start to finish! Very professional and friendly team, comfortable and clean cars, and a smooth, hassle-free experience. Everything was handled perfectly. Highly recommend PrimeCarGeo to anyone looking for reliable car rental services in Georgia. Definitely a 5-star experience!",
  },
  {
    author: "ლუკას",
    rating: 5,
    text: "Best company in georgia, comfortable cars, smooth driving, you will not be disappointed.",
  },
  {
    author: "Nikaa",
    rating: 5,
    text: "Quick and professional, with good costs and service. Thank you, 5 stars",
  },
];
