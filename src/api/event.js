import axios from './axios'

export async function getEvents ({ limit, page }) {
	const response = await axios(
		`/admin/events?limit=${limit}&page=${page}`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}
