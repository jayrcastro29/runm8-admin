import axios from './axios'

export async function getEvents (query) {
	const response = await axios(
		`/admin/events?${query}`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}
