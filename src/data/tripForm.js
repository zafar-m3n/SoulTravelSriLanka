/*
  Answers offered by the trip form. Budget bands are in pounds, like the
  journey prices, and are per person without international flights.
*/
export const nightPresets = [7, 10, 14, 21]

export const roomOptions = [
  { value: 'Double', hint: 'One large bed' },
  { value: 'Twin', hint: 'Two single beds' },
]

export const flexibleDates = 'My dates are flexible'
export const monthOptions = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const interestOptions = [
  'Wildlife and safaris',
  'Ancient cities and temples',
  'Tea country and train rides',
  'Beaches and the sea',
  'Whale watching',
  'Food and cooking',
  'Wellness and Ayurveda',
  'Adventure',
  'Culture and local life',
  'Photography',
]

export const surpriseRoute = 'Surprise me'
export const placeOptions = [
  'Negombo',
  'Colombo',
  'Anuradhapura',
  'Sigiriya and Dambulla',
  'Polonnaruwa',
  'Kandy',
  'Nuwara Eliya',
  'Ella',
  'Yala',
  'Udawalawe',
  'Mirissa',
  'Galle',
  'Trincomalee',
  'Arugam Bay',
  'Jaffna',
]

export const stayOptions = [
  { value: 'Standard', hint: 'Simple, friendly 3-star stays' },
  { value: 'Comfortable', hint: '4-star hotels, often with a pool' },
  { value: 'Luxury', hint: '5-star hotels and resorts' },
  { value: 'Luxury boutique', hint: 'Small, beautifully designed hideaways' },
  { value: 'A mix', hint: 'Comfortable most nights, a few special ones' },
  { value: 'Villas and homestays', hint: 'Private villas, bungalows and family homes' },
]

export const budgetOptions = ['Under £1,500', '£1,500 to £2,500', '£2,500 to £4,000', '£4,000 to £6,000', 'Over £6,000', 'Not sure, advise me']

export const agentOptions = ['No, directly', 'Yes, through a travel agent', 'I am a travel agent'].map((label) => ({ value: label, label }))
