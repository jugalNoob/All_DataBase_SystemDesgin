import { BloomFilter } from "bloom-filters";

const userBloom = BloomFilter.create(1000000, 0.01);

export default userBloom;