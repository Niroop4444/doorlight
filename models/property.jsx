// models/Property.js

// models/Property.js

export default class Property {
  constructor({
    id,
    status,
    agent,
    price,
    overview,
    address,
    coordinates,
    details,
    property_images,
  }) {
    this.id = id;
    this.status = status;
    this.agent = agent ? new Agent(agent) : null;
    this.price = price;
    this.overview = overview;
    this.address = address ? new Address(address) : null;
    this.coordinates = coordinates ? new Coordinates(coordinates) : null;
    this.details = details ? new Details(details) : null;

    // ✅ expose as camelCase
    this.propertyImages = property_images
      ? property_images.map((img) => new PropertyImage(img))
      : [];
  }

  static fromJson(json) {
    return new Property(json);
  }
}

// ---------------- Agent ----------------
class Agent {
  constructor({ id, name, phone, email }) {
    this.id = id;
    this.name = name;
    this.phone = phone;
    this.email = email;
  }
}

// ---------------- Address ----------------
class Address {
  constructor({ addressline, city, state, zipcode }) {
    this.addressline = addressline;
    this.city = city;
    this.state = state;
    this.zipcode = zipcode;
  }
}

// ---------------- Coordinates ----------------
class Coordinates {
  constructor({ latitude, longitude }) {
    this.latitude = latitude;
    this.longitude = longitude;
  }
}

// ---------------- Details ----------------
class Details {
  constructor({
    beds,
    baths,
    sqft,
    year_built,
    property_type,
    cooling,
    annual_property_tax_rate,
    parking,
    interior,
    exterior,
    utilities,
    location,
  }) {
    this.beds = beds;
    this.baths = baths;
    this.sqft = sqft;
    this.year_built = year_built;
    this.property_type = property_type;
    this.cooling = cooling;
    this.annual_property_tax_rate = annual_property_tax_rate;
    this.parking = parking ? new Parking(parking) : null;
    this.interior = interior ? new Interior(interior) : null;
    this.exterior = exterior ? new Exterior(exterior) : null;
    this.utilities = utilities ? new Utilities(utilities) : null;
    this.location = location ? new Location(location) : null;
  }
}

// ---------------- Parking ----------------
class Parking {
  constructor({
    annual_houseowner_insurance,
    garage_y_n,
    carport_y_n,
    carport_spaces,
  }) {
    this.annual_houseowner_insurance = annual_houseowner_insurance;
    this.garage_y_n = garage_y_n;
    this.carport_y_n = carport_y_n;
    this.carport_spaces = carport_spaces;
  }
}

// ---------------- Interior ----------------
class Interior {
  constructor({
    bedroom_information,
    bathroom_information,
    heating_cooling_information,
    room_information,
    living_area,
    building_area_total,
    building_area_source,
    stories,
    accessibility_features,
  }) {
    this.bedroom_information = bedroom_information;
    this.bathroom_information = bathroom_information;
    this.heating_cooling_information = heating_cooling_information;
    this.room_information = room_information;
    this.living_area = living_area;
    this.building_area_total = building_area_total;
    this.building_area_source = building_area_source;
    this.stories = stories;
    this.accessibility_features = accessibility_features;
  }
}

// ---------------- Exterior ----------------
class Exterior {
  constructor({ roof, lot_size_source, pool_features }) {
    this.roof = roof;
    this.lot_size_source = lot_size_source;
    this.pool_features = pool_features;
  }
}

// ---------------- Utilities ----------------
class Utilities {
  constructor({ utilities, gas, water_source, sewer }) {
    this.utilities = utilities;
    this.gas = gas;
    this.water_source = water_source;
    this.sewer = sewer;
  }
}

// ---------------- Location ----------------
class Location {
  constructor({
    street_number,
    street_name,
    street_suffix,
    unit_number,
    city,
    state_province,
    postal_code,
    county_parish,
    mls_area_major,
    cross_street,
    directions,
    elementry_school_district,
    high_school_district,
    hoa_information,
    public_facts,
  }) {
    this.street_number = street_number;
    this.street_name = street_name;
    this.street_suffix = street_suffix;
    this.unit_number = unit_number;
    this.city = city;
    this.state_province = state_province;
    this.postal_code = postal_code;
    this.county_parish = county_parish;
    this.mls_area_major = mls_area_major;
    this.cross_street = cross_street;
    this.directions = directions;
    this.elementry_school_district = elementry_school_district;
    this.high_school_district = high_school_district;
    this.hoa_information = hoa_information;
    this.public_facts = public_facts;
  }
}

// ---------------- Property Image ----------------
class PropertyImage {
  constructor({ id, url, alt }) {
    this.id = id;
    this.url = url;
    this.alt = alt;
  }
}
