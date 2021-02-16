import axios from './axios'

export async function getSubmissions ({ limit, page, status, user = '' }) {
	const response = await axios(
		`/admin/user_activities/submissions?
			limit=${limit}&page=${page}&status=${status}&user=${user}`,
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

export async function rejectSub ({ id, param }) {
	const response = await axios(
		`/admin/user_activities/submissions/${id}`,
		'PUT',
		param
	)
	if(response.error){
		return null;
  }

	return response.data
}

export async function getAllRuns ({ id, limit, page }) {
	const response = await axios(
		`/admin/users/${id}/sprints?limit=${limit}&page=${page}`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data
}

export async function deleteSprint (sprintId) {
	const response = await axios(
		`/admin/user_activities/sprints/${sprintId}`,
		'DELETE'
	)
	console.log(response)
	if(response.error){
		return null;
  }

	return response
}
