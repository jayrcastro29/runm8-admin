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

export async function getEventDetails (id) {
	const response = await axios(
		`/event/${id}`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}

export async function createEvent(params){
	const response = await axios(`/admin/events`, 'POST', params)
	if(response.error){
		return { error: response.error }
  }

	return response.data
}

export async function getEventSummary (eventId) {
	const response = await axios(
		`/admin/events/${eventId}/summary`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data	
}

export async function extractFinishers (eventId) {
	const response = await axios(
		`/admin/events/${eventId}/extract_finishers`,
		'GET'
	)
	if(response.error){
		return null;
  }
	console.log(response)
  
	return response
}

export async function extractParticipants (eventId) {
	const response = await axios(
		`/admin/events/${eventId}/extract_participants`,
		'GET'
	)
	if(response.error){
		return null;
  }
	console.log(response)
  
	return response
}
