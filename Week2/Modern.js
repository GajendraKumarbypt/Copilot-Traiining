async function fetchData(url) {
  try {
    // Use the modern Fetch API to make the GET request
    const response = await fetch(url);

    // Check if the response status is not OK (e.g., 404, 500)
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    // Parse the response as text
    const data = await response.text();

    // Return the fetched data
    return data;
  } catch (error) {
    // Log and re-throw the error for further handling
    console.error(error.message);
    throw error;
  }
}
