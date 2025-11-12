// Dummy data from Google Sheet
// Parent data simulating SQL database
export const parentsData = [
  {
    parentID: 3563,
    donorID: 1001,
    firstName: "John",
    lastName: "Doe",
    address: "123 Main St",
    city: "Brooklyn",
    state: "NY",
    zip: "11201",
    phoneHome: "(718) 555-0100",
    phoneMobile: "(917) 555-0101",
    phoneSpouse: "(718) 555-0102",
    email: "john.doe@email.com",
    snap: ""
  },
  {
    parentID: 3564,
    donorID: 1002,
    firstName: "Sarah",
    lastName: "Smith",
    address: "456 Oak Avenue",
    city: "Queens",
    state: "NY",
    zip: "11375",
    phoneHome: "(718) 555-0200",
    phoneMobile: "(917) 555-0201",
    phoneSpouse: "",
    email: "sarah.smith@email.com",
    snap: "SNAP123456"
  },
  {
    parentID: 3565,
    donorID: 1003,
    firstName: "Michael",
    lastName: "Johnson",
    address: "789 Elm Street",
    city: "Bronx",
    state: "NY",
    zip: "10451",
    phoneHome: "(718) 555-0300",
    phoneMobile: "(917) 555-0301",
    phoneSpouse: "(718) 555-0302",
    email: "michael.j@email.com",
    snap: ""
  },
  {
    parentID: 3566,
    donorID: 1004,
    firstName: "Rachel",
    lastName: "Cohen",
    address: "321 Park Place",
    city: "Staten Island",
    state: "NY",
    zip: "10301",
    phoneHome: "(718) 555-0400",
    phoneMobile: "(917) 555-0401",
    phoneSpouse: "",
    email: "rachel.cohen@email.com",
    snap: "SNAP789012"
  },
  {
    parentID: 3567,
    donorID: 1005,
    firstName: "David",
    lastName: "Lee",
    address: "654 Broadway",
    city: "Manhattan",
    state: "NY",
    zip: "10012",
    phoneHome: "(212) 555-0500",
    phoneMobile: "(646) 555-0501",
    phoneSpouse: "(212) 555-0502",
    email: "david.lee@email.com",
    snap: ""
  }
];

// Eligibility guidelines based on household size
export const eligibilityGuidelines = [
  { householdSize: 1, annualIncome: 30120 },
  { householdSize: 2, annualIncome: 40880 },
  { householdSize: 3, annualIncome: 51640 },
  { householdSize: 4, annualIncome: 62400 },
  { householdSize: 5, annualIncome: 73160 },
  { householdSize: 6, annualIncome: 79828 },
  { householdSize: 7, annualIncome: 90588 },
  { householdSize: 8, annualIncome: 101348 },
  { householdSize: 9, annualIncome: 112108 },
  { householdSize: 10, annualIncome: 122868 }
];
