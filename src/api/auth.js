import axios from './axios'

export async function login (params) {
	const data = await axios(
		'/auth/admin_sign_in',
		'POST',
		params
	)
	if(data.error){
		return { error: data.error.message, status: data.error.status }
	}
	return data
}
