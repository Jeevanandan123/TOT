import axios from 'axios';

const GOOGLE_MAPS_API_KEY = 'AIzaSyBucHHSLvAcbRq3CWGkRzzdYo7Da8hIzCQ';

const reverseGeoCodeService = {};

reverseGeoCodeService.fetchLocations = async (
  latitude,
  longitude
) => {
  try {
    const apiUrl =
      'https://maps.googleapis.com/maps/api/geocode/json';

    const { data } = await axios.get(apiUrl, {
      params: {
        latlng: `${latitude},${longitude}`,
        key: GOOGLE_MAPS_API_KEY,
      },
    });

    return data;
  } catch (error) {
    console.log(
      'REVERSE GEO CODE ERROR --->',
      error
    );

    throw error;
  }
};

export default reverseGeoCodeService;