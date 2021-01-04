import axios from 'axios'
import { BASE_URL } from '../helper/constants'

export default async function (url, method, data = {}) {
	try {
		const response = await axios({
			method, url: BASE_URL + url,
			data,
			responseType: 'json',
			withCredentials: true
		});
		return response
	} catch (error) {
		return error.response.data
	}
}
