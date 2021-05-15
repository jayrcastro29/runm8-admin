import axios from './axios'

export async function getTotalUser () {
	const response = await axios(
		`/admin/users?limit=1&role=user`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data.user_total
}

export async function getNewUsers () {
	const response = await axios(
		`/admin/users/new_users`,
		'GET'
	)

	if(response.error){
		return null;
  }

	return response.data
}

export async function getUserRegAnalytics () {
	const response = await axios(
		`/admin/users/user_analytics`,
		'GET'
	)

	if(response.error){
		return null;
  }

	return response.data
}

export async function getUsers ({ limit, page, role = 'user', active, user }) {
	const response = await axios(
		`/admin/users?limit=${limit}&page=${page}&role=${role}&active=${active}&user=${user}`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data
}

export async function getUserDetails (id) {
	const response = await axios(
		`/admin/users/${id}`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data
}

export async function getUserRankings ({ limit, page, category, gender }) {
	const response = await axios(
		`/admin/users/leaderboards?limit=${limit}&page=${page}&category=${category}&gender=${gender}`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data
}

export async function extractUserEmails () {
	const response = await axios(
		`/admin/users/emails`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response
}

