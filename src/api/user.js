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

export async function getUsers ({ limit, page, role = 'user', active }) {
	const response = await axios(
		`/admin/users?limit=${limit}&page=${page}&role=${role}&active=${active}`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data
}
