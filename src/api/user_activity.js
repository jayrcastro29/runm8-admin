import axios from './axios'

export async function getSubmissions ({ limit, page, status }) {
	const response = await axios(
		`/admin/user_activities/submissions?limit=${limit}&page=${page}&status=${status}`,
		'GET'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}

export async function approveSub (id) {
	const response = await axios(
		`/admin/user_activities/submissions/${id}`,
		'POST'
	)
	if(response.error){
		return null;
  }
  
	return response.data
}

export async function rejectSub (id) {
	const response = await axios(
		`/admin/user_activities/submissions/${id}`,
		'PUT'
	)
	if(response.error){
		return null;
  }

	return response.data
}
