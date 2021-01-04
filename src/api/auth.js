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

export async function logout () {
	const data = await axios(
		'/auth/admin_sign_out',
		'DELETE',
	)
	if(data.error){
		return { error: data.error.message, status: data.error.status }
	}
	return data
}

export async function getProfile () {
	const response = await axios(
		'/profile/me',
		'GET'
	)
	if(response.error){
		return null;
	}
	return response.data.data
}
