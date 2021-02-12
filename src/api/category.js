import axios from './axios'

export async function createCategory({ eventId, params }){
	const response = await axios(`/admin/events/${eventId}/category`, 'POST', params)
	if(response.error){
		return { error: response.error }
  }

	return response.data
}
