const getTimeZones = async (place) => {
    const apiKey = "59b429b8796e459c88e61a8477841447";
    const placeName = place;

    try {
        const url = `https://api.opencagedata.com/geocode/v1/json?q=${placeName}&key=${apiKey}`;

        const fetchData = await fetch(url);
        const data = await fetchData.json();

        const timezone = data.results[0].annotations.timezone.offset_string;

        return timezone;
    }
    catch (error) {
        console.log(error);
        return "X";
    }
}

export default getTimeZones

