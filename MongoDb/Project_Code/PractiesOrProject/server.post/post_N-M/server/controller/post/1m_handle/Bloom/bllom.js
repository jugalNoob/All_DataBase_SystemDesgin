import pkg from "bloom-filters";

const { BloomFilter } = pkg;

const userBlooms = new BloomFilter(1000000, 7);

export default userBlooms;