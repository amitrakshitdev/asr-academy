export interface ReviewItem {
    id: string;
    author: string;
    rating: number;
    quote: string;
    label?: string;
}

/**
 * Configurable list of Google Business reviews shown in the Reviews carousel.
 * Add new reviews by appending an object with id, author, rating (1-5), and quote.
 */
export const reviews: ReviewItem[] = [
    {
        id: "debayan-purkait",
        author: "Debayan Purkait",
        rating: 5,
        label: "Google Review",
        quote: "Respected Amit sir is the most perfect teacher as well as person for teaching 'Physics'. I think, for learning and understanding the subject of physics will be easy in this coaching.",
    },
    {
        id: "mou-khan",
        author: "Mou Khan",
        rating: 5,
        label: "Google Review",
        quote: "Amit sir is a very good teacher. He told us we were going to learn how to deal with very simple questions.",
    },
    {
        id: "trisha-chakroborty",
        author: "Trisha Chakraborty",
        rating: 5,
        label: "Google Review",
        quote: "Respected sir, I 've never seen an intelligent teacher and a good person like you. The intelligency you put into your students is really appreciable. I am blessed to have you as my Physics teacher. And also it is true that I have never seen an intellectual man as you who imply the factual examples to convince the theory of physics so easily. Thank you for your guidance.",
    },
];
