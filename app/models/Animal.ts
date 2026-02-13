export class Animal {
  id: number;
  name: string;
  shortDescription: string;
  longDescription: string;
  imageUrl: string;
  isFed: boolean;
  lastFed?: string;

  constructor(
    id: number,
    name: string,
    shortDescription: string,
    longDescription: string,
    imageUrl: string,
    isFed: boolean = false,
    lastFed?: string
  ) {
    this.id = id;
    this.name = name;
    this.shortDescription = shortDescription;
    this.longDescription = longDescription;
    this.imageUrl = imageUrl;
    this.isFed = isFed;
    this.lastFed = lastFed;
  }
}
