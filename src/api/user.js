import axios from './axios'

export async function getTotalUser () {
	const response = await axios(
		`/admin/users?limit=1`,
		'GET'
	)
	if(response.error){
		return null;
  }

	return response.data.user_total
}
