export type Property = {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  type: 'Apartment' | 'Villa' | 'House' | 'Studio' | 'Commercial' | 'Land';
  transaction: 'Rent' | 'Buy';
  furnished: boolean;
  image: number;
};

export const propertyImages = [
  require('../../assets/photos/duplex.jpg'),
  require('../../assets/photos/villa.jpg'),
  require('../../assets/photos/living-room.jpg'),
  require('../../assets/photos/apartment.jpg'),
  require('../../assets/photos/bedroom.jpg'),
  require('../../assets/photos/kitchen.jpg'),
  require('../../assets/photos/bathroom.jpg'),
];

const locations = [
  ['Douala','Bonapriso'], ['Yaoundé','Bastos'], ['Douala','Akwa'], ['Limbe','Down Beach'],
  ['Buea','Molyko'], ['Yaoundé','Mvan'], ['Douala','Makepe'], ['Kribi','New Town'],
];
const types: Property['type'][] = ['Apartment','Villa','House','Studio','Commercial','Land','House','Apartment'];

export const demoProperties: Property[] = Array.from({ length: 24 }, (_, i) => {
  const [city, neighborhood] = locations[i % locations.length];
  return {
    id: `demo-${i + 1}`,
    title: `${types[i % types.length]} ${i % 3 === 0 ? 'Executive' : i % 3 === 1 ? 'Modern' : 'Family'} ${i + 1}`,
    city, neighborhood,
    beds: i % 6 + 1,
    baths: i % 3 + 1,
    area: 45 + i * 9,
    type: types[i % types.length],
    transaction: i % 6 === 1 ? 'Buy' : 'Rent',
    furnished: i % 2 === 0,
    price: i % 6 === 1 ? [28000000, 45000000, 65000000, 85000000][Math.floor(i / 6) % 4] : [95000, 150000, 180000, 250000, 350000, 480000, 720000][i % 7],
    image: i % propertyImages.length,
  };
});
