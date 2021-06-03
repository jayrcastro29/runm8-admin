import axios from './axios'

export async function getEventParticipants ({ id, limit, page, status, view, user }) {
	const response = await axios(
		`/admin/events/${id}/participants?limit=${limit}&page=${page}&status=${status}&view=${view}&user=${user}`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}

export async function rejectPayment (regCode) {
	const response = await axios(
		`/admin/events/${regCode}/payment`,
		'PATCH'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}

export async function activeRegistration (regCode) {
	const response = await axios(
		`/admin/events/${regCode}/activation`,
		'PUT'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}

export async function getParticipantRewards (participantId) {
	const response = await axios(
		`/admin/participants/${participantId}`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}
